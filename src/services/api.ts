import { TrinityProduct } from '../types';

import { resolveApiBaseUrl, readApiJson } from './apiResponse';

const API_BASE_URL = resolveApiBaseUrl(import.meta.env.VITE_API_BASE_URL, import.meta.env.PROD);

/**
 * Standard API Client adhering to Section 3 of technical_specification.md
 * Injects X-Store-ID: trinity header
 */
export const fetchTrinityProducts = async (fallbackProducts: TrinityProduct[]): Promise<TrinityProduct[]> => {
  try {
    const res = await fetch(`${API_BASE_URL}/trinity/products`, {
      headers: {
        'Content-Type': 'application/json',
        'X-Store-ID': 'trinity',
      },
    });

    if (!res.ok) {
      console.warn(`API returned ${res.status}. Falling back to curated catalog.`);
      return fallbackProducts;
    }

    const data = await readApiJson(res);
    if (Array.isArray(data)) {
      return data;
    }
    return fallbackProducts;
  } catch (err) {
    console.warn('Backend API connection unavailable, operating in offline/standalone mode:', err);
    return fallbackProducts;
  }
};

export const submitTrinityOrder = async (orderPayload: {
  product_id: string;
  quantity: number;
  customer_email: string;
  shipping_address: Record<string, any>;
  custom_engraving_data: Record<string, any>;
}) => {
  const payload = {
    ...orderPayload,
    store_id: 'trinity',
  };

  try {
    const res = await fetch(`${API_BASE_URL}/trinity/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Store-ID': 'trinity',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Order submission failed with status ${res.status}`);
    }

    return await readApiJson(res);
  } catch (err) {
    console.log('Simulating offline fallback order for Trinity development prototype:', payload);
    return {
      success: true,
      order_id: 'TRN-' + Math.floor(100000 + Math.random() * 900000),
      message: 'Order simulated in development mode.',
      data: payload
    };
  }
};

export const requestOtp = async (email: string) => {
  const res = await fetch(`${API_BASE_URL}/trinity/auth/otp/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) {
    const data = await readApiJson(res).catch(() => ({}));
    throw new Error(data.error || 'Failed to request OTP');
  }
  return await readApiJson(res);
};

export const verifyOtp = async (email: string, code: string) => {
  const res = await fetch(`${API_BASE_URL}/trinity/auth/otp/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code }),
  });
  if (!res.ok) {
    const data = await readApiJson(res).catch(() => ({}));
    throw new Error(data.error || 'Invalid OTP');
  }
  return await readApiJson(res);
};

export const fetchTrinityOrders = async (token: string) => {
  const res = await fetch(`${API_BASE_URL}/trinity/orders`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new Error('Failed to fetch orders');
  }
  return await readApiJson(res);
};

export const fetchServerCart = async (token: string) => {
  const res = await fetch(`${API_BASE_URL}/trinity/cart`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) return [];
  return await readApiJson(res);
};

export const addServerCart = async (token: string, productId: string, quantity: number, customData: any) => {
  const res = await fetch(`${API_BASE_URL}/trinity/cart`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      product_id: productId,
      quantity,
      custom_engraving_data: customData,
    }),
  });
  if (!res.ok) throw new Error('Failed to save to remote cart');
  return await readApiJson(res);
};
