# Technical Specification: Multi-Storefront Architecture & Backend Extensions

**Project Name:** AbsoluThings Platform Expansion  
**Date:** October 2026  
**Document Version:** 1.0.0  
**Target Systems:** Shared Backend API (FastAPI + Supabase) & Dual Frontends (`absoluthings.co.in` & `trinity.absoluthings.co.in`)  
**Core Directive:** Strictly additive modifications. Zero removals, zero breaking changes to existing database tables, API contracts, or business logic.

---

## 1. System Overview & Architecture Plan

The system utilizes a single, robust shared backend API service to power two distinct, brand-focused frontend client applications:

1. **AbsoluThings Frontend (`absoluthings.co.in`)**: General custom 3D printing, functional tech accessories, and order tracking.
2. **Trinity Frontend (`trinity.absoluthings.co.in`)**: Faith-inspired 3D printed desk art, illuminated LED crosses, scripture plaques, and sacred home decor.

```
                                  +---------------------------------------+
                                  |       Shared FastAPI Backend          |
                                  |   (Railway / Supabase PostgreSQL)     |
                                  +-------------------+-------------------+
                                                      |
                                  +-------------------+-------------------+
                                  |   Storefront Routing / Context ID     |
                                  +---------+-------------------+---------+
                                            |                   |
                           +----------------+                   +----------------+
                           |                                                     |
                           v                                                     v
               +-----------------------+                             +-----------------------+
               |  AbsoluThings Portal  |                             |     Trinity Portal    |
               | (General 3D Printing) |                             | (Christian Sacred Decor)
               +-----------------------+                             +-----------------------+
```

---

## 2. Backend Extensions (Additive-Only)

To support multiple storefronts, the shared API layer and database schema will be extended without modifying or removing any legacy fields or routes.

### 2.1 Database Schema Migrations (PostgreSQL / Supabase)

All migrations use non-destructive operations (`ADD COLUMN IF NOT EXISTS`) with default values matching the legacy store behavior.

```sql
-- 1. Extend products table with storefront scoping and custom configuration schemas
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS store_id VARCHAR(50) DEFAULT 'absoluthings',
ADD COLUMN IF NOT EXISTS categories TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS customization_schema JSONB DEFAULT '{}'::jsonb;

-- 2. Extend orders table with storefront tracking and custom engraving metadata
ALTER TABLE orders 
ADD COLUMN IF NOT EXISTS store_id VARCHAR(50) DEFAULT 'absoluthings',
ADD COLUMN IF NOT EXISTS custom_engraving_data JSONB DEFAULT '{}'::jsonb;

-- 3. Create Storefront Metadata Registry (Additive Table)
CREATE TABLE IF NOT EXISTS storefronts (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    domain VARCHAR(255) NOT NULL,
    theme_config JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial storefront identifiers
INSERT INTO storefronts (id, name, domain, theme_config) 
VALUES 
('absoluthings', 'AbsoluThings Core', 'absoluthings.co.in', '{"primary_color": "#1E293B", "accent_color": "#F59E0B"}'),
('trinity', 'Trinity by AbsoluThings', 'trinity.absoluthings.co.in', '{"primary_color": "#0F172A", "accent_color": "#D97706"}')
ON CONFLICT (id) DO NOTHING;
```

---

### 2.2 FastAPI Extensions

Existing endpoints remain untouched. The backend will accept optional storefront identifiers via request headers or query parameters to filter data.

#### Product Retrieval Route Extension (`routers/products.py`)

```python
from fastapi import APIRouter, Query, Header
from typing import Optional, List

router = APIRouter(prefix="/products", tags=["Products"])

@router.get("/")
async def get_products(
    store_id: Optional[str] = Query(None, description="Filter products by storefront ('absoluthings' | 'trinity')"),
    x_store_id: Optional[str] = Header(None, alias="X-Store-ID")
):
    """
    Backward-Compatible Endpoint:
    If no store filter is provided, defaults to returning 'absoluthings' or all items.
    """
    target_store = store_id or x_store_id or "absoluthings"
    
    # Query logic retrieves store-specific items or universally available ('all') products
    query = supabase.table("products").select("*").in_("store_id", [target_store, "all"])
    response = query.execute()
    return response.data
```

#### Order Processing Extension (`routers/orders.py`)

```python
from pydantic import BaseModel
from typing import Optional, Dict, Any

class OrderCreateRequest(BaseModel):
    product_id: str
    quantity: int
    customer_email: str
    shipping_address: Dict[str, Any]
    # Additive Optional Payload Extensions
    store_id: Optional[str] = "absoluthings"
    custom_engraving_data: Optional[Dict[str, Any]] = None

@router.post("/")
async def create_order(payload: OrderCreateRequest):
    order_data = payload.dict()
    response = supabase.table("orders").insert(order_data).execute()
    return response.data
```

---

## 3. Frontend Architecture Specifications

Both web applications are built independently but communicate with the unified backend service using explicit API context headers.

### Shared API Client Interface

```typescript
// shared/api/client.ts
import axios from 'axios';

export const createApiClient = (storeId: 'absoluthings' | 'trinity') => {
  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.absoluthings.co.in/v1',
    headers: {
      'Content-Type': 'application/json',
      'X-Store-ID': storeId,
    },
  });
};
```

---

### 3.1 Storefront 1: Trinity Web Application (`trinity.absoluthings.co.in`)

* **Niche & Identity:** Sacred 3D printed Christian decor, illuminated LED nativity lightboxes, desk verse plaques, and custom prayer rosaries.
* **Design Palette:** Deep Royal Navy (`#0F172A`), Warm Metallic Gold (`#D97706`), Soft Ivory Background (`#FAF9F6`).
* **Key Components & Features:**
  1. **3D Engraving & Verse Configurator:** Live preview component for custom scripture and family name embossing.
  2. **Scripture & Gift Matcher Quiz:** Guided wizard filtering products by occasion (Baptism, Housewarming, Desk) and budget.
  3. **Material Selector:** Silk Gold, Marble PLA, Wood PLA, and Matte Slate finishes.
  4. **Interactive Cart Drawer:** Features subtotal calculation, GST tax estimation, and shipping progress indicators.

---

### 3.2 Storefront 2: AbsoluThings Web Application (`absoluthings.co.in`)

* **Niche & Identity:** General 3D printing services, functional desk accessories, custom STL printing requests, and order tracking.
* **Design Palette:** Slate Gray (`#1E293B`), Electric Amber (`#F59E0B`), Modern Crisp White (`#FFFFFF`).
* **Key Components & Features:**
  1. **Custom Model Uploader:** Drag-and-drop tool for `.stl` / `.obj` files with instant volume, weight, and price estimates.
  2. **General Product Catalog:** Tech holders, cable management solutions, mechanical parts.
  3. **AbsoluTracker Status Lookup:** Dedicated order tracking page for manufacturing and delivery milestones.

---

## 4. API Integration & Routing Matrix

| Action | API Endpoint | AbsoluThings Payload/Behavior | Trinity Payload/Behavior |
| :--- | :--- | :--- | :--- |
| **Fetch Catalog** | `GET /products` | Header `X-Store-ID: absoluthings` | Header `X-Store-ID: trinity` |
| **Fetch Product** | `GET /products/{id}` | Standard product metadata | Returns scripture & LED customization options |
| **Place Order** | `POST /orders` | `{ "store_id": "absoluthings" }` | `{ "store_id": "trinity", "custom_engraving_data": {...} }` |
| **Track Order** | `GET /orders/{id}` | Manufacturing progress & slicing data | Order status & shipping milestones |

---

## 5. Non-Breaking Safety Guidelines

1. **Fallback Defaults:** Any database record or API call lacking a `store_id` will default to `'absoluthings'`, ensuring existing client applications operate without disruption.
2. **CORS Configuration:** Backend CORS configuration updated to accept traffic from both domains and localhost developer environments:
   ```python
   origins = [
       "https://absoluthings.co.in",
       "https://trinity.absoluthings.co.in",
       "http://localhost:3000",
       "http://localhost:3001"
   ]
   ```