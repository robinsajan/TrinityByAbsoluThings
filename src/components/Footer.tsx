import React from 'react';
import { Cross, ShieldCheck, Heart, Sparkles, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: '#080d1a',
        color: '#94a3b8',
        borderTop: '1px solid rgba(217, 119, 6, 0.25)',
        padding: '4rem 0 2.5rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3rem',
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: '#1e293b',
                  border: '1px solid #d97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#d97706',
                }}
              >
                <Cross size={18} />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#FAF9F6',
                  letterSpacing: '0.04em',
                }}
              >
                TRINITY
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: '#64748b' }}>
              Faith-inspired 3D printed sacred art, illuminated LED crosses, and bespoke scripture plaques.
              Proudly crafted by AbsoluThings.
            </p>
          </div>

          {/* Storefront Navigation */}
          <div>
            <h4 style={{ color: '#FAF9F6', fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem' }}>
              Storefronts & Architecture
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.85rem', display: 'grid', gap: '8px' }}>
              <li>
                <span style={{ color: '#d97706', fontWeight: 600 }}>• Trinity by AbsoluThings</span>{' '}
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>(Current Storefront)</span>
              </li>
              <li>
                <a
                  href="http://localhost:3000"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: '#94a3b8',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.color = '#fbbf24')}
                  onMouseOut={(e) => (e.currentTarget.style.color = '#94a3b8')}
                >
                  <span>AbsoluThings Core Portal (3D Printing & Parts)</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li style={{ color: '#64748b', fontSize: '0.8rem' }}>
                Shared FastAPI Backend: <code>X-Store-ID: trinity</code>
              </li>
            </ul>
          </div>

          {/* Guarantee */}
          <div>
            <h4 style={{ color: '#FAF9F6', fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem' }}>
              Sacred Craft Guarantee
            </h4>
            <div style={{ fontSize: '0.85rem', lineHeight: 1.6, color: '#64748b' }}>
              <p style={{ marginBottom: '8px' }}>
                ✓ 100% Biodegradable Silk & Composite Filaments
              </p>
              <p style={{ marginBottom: '8px' }}>
                ✓ Certified Low-Heat 5V LED Safe Illumination
              </p>
              <p>✓ Inspected and blessed before secure pan-India dispatch</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: '#64748b',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div>&copy; 2026 Trinity by AbsoluThings. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Craftsmanship</span>
            <span>Made with Faith in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
