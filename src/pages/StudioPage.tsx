import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlaqueMaker } from '../components/PlaqueMaker';
import { CartDrawer } from '../components/CartDrawer';
import { AuthModal } from '../components/AuthModal';
import { TrinityProduct, CartItem } from '../types';
import { fetchServerCart, addServerCart } from '../services/api';
import { ShoppingBag, ArrowLeft, Sparkles } from 'lucide-react';

export function StudioPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [userToken, setUserToken] = useState<string | null>(localStorage.getItem('trinity_token'));
  const [userEmail, setUserEmail] = useState<string | null>(localStorage.getItem('trinity_email'));
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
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

  const handleAddToCart = async (product: TrinityProduct, customization: any, totalPrice: number) => {
    const newItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      quantity: 1,
      customization,
      totalUnitPrice: totalPrice,
    };
    setCartItems((prev) => [...prev, newItem]);
    showToast(`Plaque added to cart!`);
    if (userToken) {
      try {
        await addServerCart(userToken, product.id, 1, customization);
      } catch (e) {
        console.warn('Could not sync to backend cart:', e);
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc' }}>
      {/* Toast */}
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
            borderRadius: '999px',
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

      {/* Studio Navbar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backgroundColor: '#0f172a',
          borderBottom: '1px solid rgba(217, 119, 6, 0.25)',
          padding: '0 2rem',
          height: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Left — Back link */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#94a3b8',
            fontSize: '0.88rem',
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = '#fbbf24')}
          onMouseOut={(e) => (e.currentTarget.style.color = '#94a3b8')}
        >
          <ArrowLeft size={16} />
          Back to Store
        </Link>

        {/* Centre — Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Sparkles size={18} color="#d97706" />
          <span
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: '1.1rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #fbbf24, #d97706)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.06em',
            }}
          >
            Trinity 3D Studio
          </span>
        </div>

        {/* Right — Cart + optional auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {!userToken ? (
            <button
              onClick={() => setIsAuthOpen(true)}
              style={{
                fontSize: '0.82rem',
                color: '#94a3b8',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              Sign In
            </button>
          ) : (
            <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{userEmail}</span>
          )}

          <button
            onClick={() => setIsCartOpen(true)}
            style={{
              position: 'relative',
              background: 'none',
              border: '1px solid rgba(217,119,6,0.35)',
              borderRadius: '999px',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#fbbf24',
              fontSize: '0.88rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <ShoppingBag size={16} />
            Cart
            {cartItems.length > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  background: '#d97706',
                  color: '#fff',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Plaque Maker Content */}
      <main style={{ flex: 1 }}>
        <PlaqueMaker onAddToCart={handleAddToCart} />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={(id) => setCartItems((prev) => prev.filter((i) => i.id !== id))}
        onClearCart={() => setCartItems([])}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={({ email, token }) => {
          setUserEmail(email);
          setUserToken(token);
          localStorage.setItem('trinity_token', token);
          localStorage.setItem('trinity_email', email);
          showToast(`Welcome, ${email}`);
        }}
      />
    </div>
  );
}
