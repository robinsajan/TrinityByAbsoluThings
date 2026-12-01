import React from 'react';
import { Sparkles, Shield, HeartHandshake } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section
      style={{
        position: 'relative',
        padding: '5rem 0 6rem',
        background: 'linear-gradient(180deg, #0F172A 0%, #152238 60%, #FAF9F6 100%)',
        color: '#FAF9F6',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Glow Spheres */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '450px',
          background: 'radial-gradient(ellipse at center, rgba(217, 119, 6, 0.22) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
          <span className="gold-badge" style={{ background: 'rgba(217, 119, 6, 0.2)', color: '#fde68a', borderColor: '#d97706' }}>
            <Sparkles size={14} /> Sacred 3D Craftsmanship & Illumination
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            maxWidth: '900px',
            margin: '0 auto 1.5rem',
            color: '#ffffff',
          }}
        >
          Bring Sacred Grace to Your Space With <span className="gold-text">Faith-Infused Light</span>
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: '#cbd5e1',
            maxWidth: '680px',
            margin: '0 auto 2.5rem',
            fontWeight: 300,
            lineHeight: 1.7,
          }}
        >
          Architectural LED crosses, personalized scripture plaques, and sacred desk devotionals.
          Sculpted with micron-level 3D additive precision and customized with your beloved scriptures.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '3.5rem',
          }}
        >
          <button
            onClick={onExplore}
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '1rem',
              padding: '14px 32px',
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 8px 24px rgba(217, 119, 6, 0.4)',
              transition: 'var(--transition)',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            Explore Catalog
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            maxWidth: '1050px',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(217, 119, 6, 0.25)',
              backdropFilter: 'blur(10px)',
              padding: '1.25rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              textAlign: 'left',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ color: '#fbbf24', marginTop: '2px' }}>
              <Sparkles size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f8fafc', marginBottom: '4px' }}>
                Laser-Sharp Relief
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.4 }}>
                0.08mm layer heights for tactile scripture lettering that endures generations.
              </p>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(217, 119, 6, 0.25)',
              backdropFilter: 'blur(10px)',
              padding: '1.25rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              textAlign: 'left',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ color: '#fbbf24', marginTop: '2px' }}>
              <Shield size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f8fafc', marginBottom: '4px' }}>
                Archival Bio-Resins
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.4 }}>
                Silk Gold, Marble and Organic Wood PLA composite non-toxic filaments.
              </p>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(217, 119, 6, 0.25)',
              backdropFilter: 'blur(10px)',
              padding: '1.25rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              textAlign: 'left',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ color: '#fbbf24', marginTop: '2px' }}>
              <HeartHandshake size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#f8fafc', marginBottom: '4px' }}>
                Personalized Devotion
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.4 }}>
                Custom scripture verse, baptism dedication, or family name on every piece.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
