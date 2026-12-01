import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { ProductView } from './components/ProductView';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { OrdersModal } from './components/OrdersModal';
import { Footer } from './components/Footer';
import { INITIAL_PRODUCTS } from './mockData';
import { TrinityProduct, CartItem } from './types';
import { fetchTrinityProducts, fetchServerCart, addServerCart } from './services/api';

export function App() {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const isCatalog = location.pathname === '/catalog';
  const [productsLoading, setProductsLoading] = useState(true);
  const [products, setProducts] = useState<TrinityProduct[]>(INITIAL_PRODUCTS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [userToken, setUserToken] = useState<string | null>(localStorage.getItem('trinity_token'));
  const [userEmail, setUserEmail] = useState<string | null>(localStorage.getItem('trinity_email'));
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    // Attempt fetching products scoped to store_id = 'trinity'
    fetchTrinityProducts(INITIAL_PRODUCTS).then((data) => {
      if (Array.isArray(data)) {
        setProducts(data);
      }
      setProductsLoading(false);
    });

    if (userToken) {
      fetchServerCart(userToken).then((remoteCart) => {
        if (Array.isArray(remoteCart) && remoteCart.length > 0) {
          const mapped: CartItem[] = remoteCart.map((rc: any) => ({
            id: `server-${rc.id}`,
            product: rc.product,
            quantity: rc.quantity,
            customization: rc.custom_engraving_data || {},
            totalUnitPrice: rc.product?.price || 0,
          }));
          setCartItems(mapped);
        }
      });
    }
  }, [userToken]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleLogout = () => {
    localStorage.removeItem('trinity_token');
    localStorage.removeItem('trinity_email');
    setUserToken(null);
    setUserEmail(null);
    showToast('Signed out from Trinity session.');
  };

  const handleAddToCart = async (product: TrinityProduct, customization: any, totalPrice: number) => {
    const newItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      quantity: 1,
      customization,
      totalUnitPrice: totalPrice,
    };
    setCartItems((prev) => [...prev, newItem]);
    showToast(`Added "${product.name}" to cart!`);

    if (userToken) {
      try {
        await addServerCart(userToken, product.id, 1, customization);
      } catch (e) {
        console.warn('Could not sync to backend cart:', e);
      }
    }
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSelectProductToCustomize = (product: TrinityProduct) => {
    const element = document.getElementById('bespoke');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    showToast(`Selected "${product.name}" for live 3D personalization.`);
  };

  return (
    <div className="bg-sacred-pattern" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: '#0f172a',
            color: '#FAF9F6',
            border: '1px solid #d97706',
            padding: '12px 20px',
            borderRadius: 'var(--radius-full)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
            zIndex: 200,
            fontSize: '0.88rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <span style={{ color: '#fbbf24' }}>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Navbar */}
      <Navbar
        categories={Array.from(new Set(products.flatMap((product) => product.categories || []))).sort()}
        cartCount={cartItems.length}
        userEmail={userEmail}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onLogout={handleLogout}
      />

      <main style={{ flex: 1 }}>
        {productId ? (
          <ProductView key={productId} product={products.find((product) => product.id === productId)} loading={productsLoading} onAddToCart={(product) => handleAddToCart(product, {}, product.price)} />
        ) : isCatalog ? (
          <Catalog products={products} onAddToCart={(product) => handleAddToCart(product, {}, product.price)} />
        ) : (
          <Hero onExplore={() => navigate('/catalog')} />
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />


      {/* OTP Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={({ email, token }) => {
          setUserEmail(email);
          setUserToken(token);
          showToast(`Welcome to Trinity, ${email}`);
        }}
      />

      {/* Order History Modal */}
      <OrdersModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        token={userToken || ''}
        email={userEmail || ''}
      />

      {/* Global Storefront Footer */}
      <Footer />
    </div>
  );
}

export default App;
