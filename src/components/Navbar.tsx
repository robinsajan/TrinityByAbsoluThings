import { Link } from 'react-router-dom';
import { CatalogMenu } from './CatalogMenu';
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Cross, Menu, X } from 'lucide-react';

interface NavbarProps {
  categories?: string[];
  cartCount: number;
  userEmail: string | null;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenOrders: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  categories = [],
  cartCount,
  userEmail,
  onOpenCart,
  onOpenAuth,
  onOpenOrders,
  onLogout,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinkStyle: React.CSSProperties = {
    color: '#e2e8f0',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'color 0.2s',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        backgroundColor: isScrolled ? 'rgba(15, 23, 42, 0.97)' : '#0F172A',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(217, 119, 6, 0.25)',
        color: '#FAF9F6',
      }}
    >
      {/* Top Promo Banner */}
      <div
        style={{
          background: 'linear-gradient(90deg, #b45309, #d97706, #b45309)',
          padding: '5px 16px',
          textAlign: 'center',
          fontSize: '0.78rem',
          fontWeight: 500,
          letterSpacing: '0.04em',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Sparkles size={13} />
        <span>Free Pan-India Delivery • Handcrafted Scripture Engraving on orders over ₹1,999</span>
      </div>

      {/* Main Navbar Row */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '68px',
        }}
      >
        {/* ── Brand Logo ── */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0, textDecoration: 'none' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #1e293b, #0f172a)',
              border: '1px solid #d97706',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#d97706',
              boxShadow: '0 0 14px rgba(217, 119, 6, 0.3)',
            }}
          >
            <Cross size={20} />
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.55rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                color: '#f8fafc',
                lineHeight: 1,
              }}
            >
              TRINITY
            </div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8', letterSpacing: '0.06em' }}>
              by AbsoluThings
            </div>
          </div>
        </Link>

        {/* ── Right Side: Nav Links + Auth + Cart (desktop) ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          {/* Nav links — hidden on mobile */}
          <nav
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '22px',
            }}
          >
            <CatalogMenu categories={categories} />
          </nav>

          {/* Divider — desktop only */}
          <div
            className="desktop-nav"
            style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.12)' }}
          />

          {/* Auth */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {userEmail ? (
              <>
                <button
                  onClick={onOpenOrders}
                  style={{
                    color: '#fbbf24',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    padding: '7px 14px',
                    borderRadius: '999px',
                    background: 'rgba(217, 119, 6, 0.12)',
                    border: '1px solid rgba(217, 119, 6, 0.3)',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(217,119,6,0.22)')}
                  onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(217,119,6,0.12)')}
                >
                  Orders
                </button>
                <button
                  onClick={onLogout}
                  title={userEmail}
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.82rem',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={onOpenAuth}
                style={{
                  color: '#FAF9F6',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  padding: '8px 16px',
                  borderRadius: '999px',
                  background: 'none',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = '#fbbf24')}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)')}
              >
                Log In
              </button>
            )}
          </div>

          {/* Cart button — always visible */}
          <button
            onClick={onOpenCart}
            id="open-cart-btn"
            style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #d97706, #b45309)',
              color: '#ffffff',
              padding: '9px 16px',
              borderRadius: '999px',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontWeight: 600,
              fontSize: '0.88rem',
              boxShadow: '0 4px 14px rgba(217, 119, 6, 0.4)',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              flexShrink: 0,
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <ShoppingBag size={17} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span
                style={{
                  background: '#ffffff',
                  color: '#b45309',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Hamburger — mobile only */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileOpen((o) => !o)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: '#f8fafc',
              cursor: 'pointer',
              padding: '6px',
            }}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown Menu ── */}
      {isMobileOpen && (
        <div
          style={{
            backgroundColor: '#0f172a',
            borderTop: '1px solid rgba(217,119,6,0.2)',
            padding: '1.25rem 1.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <CatalogMenu categories={categories} onSelect={() => setIsMobileOpen(false)} />

          <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />

          {userEmail ? (
            <>
              <button
                onClick={() => { onOpenOrders(); setIsMobileOpen(false); }}
                style={{
                  color: '#fbbf24',
                  background: 'none',
                  border: 'none',
                  fontSize: '1rem',
                  fontWeight: 500,
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                My Orders
              </button>
              <button
                onClick={() => { onLogout(); setIsMobileOpen(false); }}
                style={{
                  color: '#94a3b8',
                  background: 'none',
                  border: 'none',
                  fontSize: '0.9rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Sign Out ({userEmail})
              </button>
            </>
          ) : (
            <button
              onClick={() => { onOpenAuth(); setIsMobileOpen(false); }}
              style={{
                color: '#FAF9F6',
                border: '1px solid rgba(255,255,255,0.25)',
                background: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                padding: '10px 0',
                borderRadius: '999px',
                cursor: 'pointer',
              }}
            >
              Log In
            </button>
          )}
        </div>
      )}

      {/* Inline responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
};
