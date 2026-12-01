import React, { useState, useRef } from 'react';
import { Sparkles, Eye, ShoppingBag, AlignLeft } from 'lucide-react';
import { TrinityProduct } from '../types';

export type FrameSize = '10x10' | '15x15';
export type ColorChoice = 'black' | 'white' | 'brown' | 'red';
export type BackgroundTheme = 'mountain' | 'sun' | 'night';

interface PlaqueMakerProps {
  onAddToCart: (product: TrinityProduct, customData: any, totalPrice: number) => void;
}

const COLOR_MAP: Record<ColorChoice, { name: string; hex: string; border: string }> = {
  black: { name: 'Obsidian Black', hex: '#18181b', border: '#3f3f46' },
  white: { name: 'Alabaster White', hex: '#f8fafc', border: '#cbd5e1' },
  brown: { name: 'Rustic Cedar Brown', hex: '#5c3a21', border: '#784825' },
  red: { name: 'Sanctuary Crimson Red', hex: '#991b1b', border: '#b91c1c' },
};

const FRAME_PRICES: Record<FrameSize, { price: number; label: string; dimensions: string }> = {
  '10x10': { price: 129900, label: '10 cm x 10 cm (Desk Stand)', dimensions: '100 x 100 x 18 mm' },
  '15x15': { price: 189900, label: '15 cm x 15 cm (Mantelpiece / Wall)', dimensions: '150 x 150 x 22 mm' },
};

export const PlaqueMaker: React.FC<PlaqueMakerProps> = ({ onAddToCart }) => {
  const [frameSize, setFrameSize] = useState<FrameSize>('10x10');
  const [frameColor, setFrameColor] = useState<ColorChoice>('black');
  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundTheme>('mountain');
  const [backgroundColor, setBackgroundColor] = useState<ColorChoice>('brown');
  const [customText, setCustomText] = useState('Faith Can Move Mountains');
  const [textColor, setTextColor] = useState<ColorChoice>('white');
  const [footerNote, setFooterNote] = useState('');

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const currentPrice = FRAME_PRICES[frameSize].price;

  const handleInsertNewLine = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const newVal = customText.substring(0, start) + '\n' + customText.substring(end);
    setCustomText(newVal);
    requestAnimationFrame(() => {
      ta.selectionStart = start + 1;
      ta.selectionEnd = start + 1;
      ta.focus();
    });
  };

  const handleAddPlaqueToCart = () => {
    const virtualProduct: TrinityProduct = {
      id: `plaque-${frameSize}`,
      name: `Custom 3D Plaque (${frameSize.replace('x', 'x')} cm)`,
      tagline: `3D Layered Plaque - ${backgroundTheme.toUpperCase()} theme`,
      description: `Bespoke 3D printed sacred plaque with ${backgroundTheme} relief background and gothic embossed scripture.`,
      price: currentPrice,
      image_url: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=800&q=80',
      images: [],
      categories: ['Custom Plaques', '3D Studio'],
      is_available: true,
      size_details: FRAME_PRICES[frameSize].dimensions,
      rating: 5.0,
      reviewCount: 1,
      customization_schema: { supportsEngraving: true },
    };

    const customizationData = {
      isPlaqueMaker: true,
      frameSize,
      frameColor,
      backgroundTheme,
      backgroundColor,
      customText,
      footerNote,
      textColor,
      fontFamily: 'MedievalSharp, serif',
      material: `Frame: ${COLOR_MAP[frameColor].name} | Art: ${COLOR_MAP[backgroundColor].name} | Text: ${COLOR_MAP[textColor].name}`,
      verseText: customText,
    };

    onAddToCart(virtualProduct, customizationData, currentPrice);
  };

  const renderThemeArt = () => {
    const artColor = COLOR_MAP[backgroundColor].hex;
    const isArtDark = backgroundColor === 'black' || backgroundColor === 'brown' || backgroundColor === 'red';

    if (backgroundTheme === 'mountain') {
      return (
        <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isArtDark ? '#0f172a' : '#f1f5f9'} />
              <stop offset="100%" stopColor={isArtDark ? '#1e293b' : '#e2e8f0'} />
            </linearGradient>
            <filter id="shadow">
              <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.4" />
            </filter>
          </defs>
          <rect width="200" height="200" fill="url(#skyGrad)" />
          <polygon points="10,200 65,115 110,155 170,95 200,125 200,200" fill={artColor} opacity="0.45" />
          <polygon points="0,200 45,130 90,175 140,110 200,165 200,200 0,200" fill={artColor} opacity="0.75" />
          <polygon points="-10,200 35,145 75,100 120,155 165,85 210,200" fill={artColor} filter="url(#shadow)" />
          <rect x="163" y="68" width="4" height="24" fill={isArtDark ? '#fde68a' : '#b45309'} rx="1" />
          <rect x="156" y="74" width="18" height="4" fill={isArtDark ? '#fde68a' : '#b45309'} rx="1" />
        </svg>
      );
    }

    if (backgroundTheme === 'sun') {
      return (
        <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="sunGlow" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor={artColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={isArtDark ? '#090d16' : '#faf9f6'} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" fill={isArtDark ? '#090d16' : '#faf9f6'} />
          <circle cx="100" cy="80" r="70" fill="url(#sunGlow)" />
          <circle cx="100" cy="80" r="32" fill={artColor} />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="100"
              y1="80"
              x2={100 + 48 * Math.cos((deg * Math.PI) / 180)}
              y2={80 + 48 * Math.sin((deg * Math.PI) / 180)}
              stroke={artColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.8"
            />
          ))}
          <path d="M-10 150 Q100 120 210 150 L210 200 L-10 200 Z" fill={artColor} opacity="0.6" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        <rect width="200" height="200" fill={isArtDark ? '#090d16' : '#1e293b'} />
        <circle cx="35" cy="40" r="1.5" fill="#fef3c7" opacity="0.9" />
        <circle cx="70" cy="25" r="2" fill="#ffffff" opacity="0.8" />
        <circle cx="150" cy="35" r="1.5" fill="#fef3c7" opacity="0.9" />
        <circle cx="165" cy="70" r="2.5" fill="#ffffff" opacity="0.8" />
        <circle cx="45" cy="90" r="1.5" fill="#ffffff" opacity="0.7" />
        <circle cx="120" cy="100" r="1" fill="#fef3c7" opacity="0.6" />
        <path
          d="M 125 35 A 25 25 0 0 0 95 65 A 25 25 0 0 0 125 95 A 18 18 0 0 1 125 35 Z"
          fill={artColor}
          filter="drop-shadow(0 0 8px rgba(254, 243, 199, 0.5))"
        />
        <path d="M0 160 Q60 130 130 165 T200 155 L200 200 L0 200 Z" fill={artColor} opacity="0.5" />
        <path d="M0 180 Q80 160 150 185 T200 175 L200 200 L0 200 Z" fill={artColor} />
      </svg>
    );
  };

  const isArtDark = backgroundColor === 'black' || backgroundColor === 'brown' || backgroundColor === 'red';

  return (
    <section
      id="3d-studio"
      style={{
        padding: '5rem 0',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="gold-badge" style={{ marginBottom: '8px' }}>
            <Sparkles size={14} /> 3D Studio &amp; Plaque Maker
          </span>
          <h2 style={{ fontSize: '2.5rem', color: '#0f172a', marginBottom: '0.5rem' }}>
            Create Your Custom 3D Layered Plaque
          </h2>
          <p style={{ color: '#64748b', maxWidth: '640px', margin: '0 auto', fontSize: '1.05rem' }}>
            Choose your frame size, customize with multi-tier background scenes, and add your scripture rendered in embossed Gothic typography.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Live Preview Panel */}
          <div
            style={{
              backgroundColor: '#0f172a',
              borderRadius: 'var(--radius-lg)',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '520px',
              position: 'relative',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid rgba(217, 119, 6, 0.3)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '16px',
                left: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#fbbf24',
                fontSize: '0.78rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              <Eye size={16} />
              <span>Real-time 3D Plaque Render ({frameSize.replace('x', 'x')} cm)</span>
            </div>

            {/* Plaque Frame */}
            <div
              style={{
                width: frameSize === '10x10' ? '280px' : '340px',
                height: frameSize === '10x10' ? '280px' : '340px',
                borderRadius: '16px',
                backgroundColor: COLOR_MAP[frameColor].hex,
                border: `10px solid ${COLOR_MAP[frameColor].border}`,
                boxShadow: `
                  0 25px 50px -12px rgba(0, 0, 0, 0.6),
                  inset 0 4px 10px rgba(255, 255, 255, 0.15),
                  inset 0 -4px 10px rgba(0, 0, 0, 0.5)
                `,
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: 'rotateX(8deg) rotateY(-4deg)',
                perspective: '1000px',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  overflow: 'hidden',
                  borderRadius: '6px',
                  boxShadow: 'inset 0 0 16px rgba(0, 0, 0, 0.6)',
                }}
              >
                {renderThemeArt()}

                {/* Text + Footer overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '1.25rem 1rem 1rem',
                    textAlign: 'center',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'MedievalSharp', cursive, Georgia, serif",
                      fontSize: frameSize === '10x10' ? '1.05rem' : '1.25rem',
                      lineHeight: 1.35,
                      fontWeight: 700,
                      color: COLOR_MAP[textColor].hex,
                      letterSpacing: '0.04em',
                      textShadow:
                        textColor === 'white'
                          ? '0 2px 4px rgba(0,0,0,0.9), 0 0 8px rgba(0,0,0,0.6)'
                          : '0 1px 2px rgba(255,255,255,0.4)',
                      wordBreak: 'break-word',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {customText || 'Enter your custom text'}
                  </div>

                  {footerNote.trim() && (
                    <div
                      style={{
                        marginTop: '6px',
                        fontSize: '0.65rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: isArtDark ? '#fbbf24' : '#fef3c7',
                        fontWeight: 600,
                        opacity: 0.9,
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                      }}
                    >
                      {footerNote}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                fontSize: '0.78rem',
                color: '#94a3b8',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              <span>Frame: <strong>{COLOR_MAP[frameColor].name}</strong></span>
              <span>•</span>
              <span>Theme: <strong>{backgroundTheme.toUpperCase()}</strong> ({COLOR_MAP[backgroundColor].name})</span>
            </div>
          </div>

          {/* Configuration Panel */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {/* Step 1: Frame Size */}
            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                  1. Select Frame Dimension
                </label>
                <span style={{ fontSize: '0.82rem', color: '#d97706', fontWeight: 600 }}>Fixed Pricing</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {(['10x10', '15x15'] as FrameSize[]).map((size) => {
                  const isSelected = frameSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setFrameSize(size)}
                      style={{
                        padding: '12px',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #d97706' : '1px solid #e2e8f0',
                        backgroundColor: isSelected ? 'rgba(217, 119, 6, 0.08)' : '#f8fafc',
                        textAlign: 'left',
                        transition: 'var(--transition)',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
                        {size.replace('x', ' x ')} cm
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
                        {FRAME_PRICES[size].label}
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: '#d97706', marginTop: '6px' }}>
                        Rs.{(FRAME_PRICES[size].price / 100).toLocaleString('en-IN')}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div style={{ marginTop: '12px' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748b', display: 'block', marginBottom: '6px' }}>
                  Frame Color (4 Colors):
                </span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {(['black', 'white', 'brown', 'red'] as ColorChoice[]).map((col) => {
                    const isSelected = frameColor === col;
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setFrameColor(col)}
                        title={COLOR_MAP[col].name}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: COLOR_MAP[col].hex,
                          border: isSelected ? '3px solid #d97706' : '2px solid #e2e8f0',
                          boxShadow: isSelected ? '0 0 8px rgba(217, 119, 6, 0.5)' : 'none',
                          cursor: 'pointer',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Background Theme */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                2. Choose 3D Background Relief Theme
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {(['mountain', 'sun', 'night'] as BackgroundTheme[]).map((theme) => {
                  const isSelected = backgroundTheme === theme;
                  return (
                    <button
                      key={theme}
                      type="button"
                      onClick={() => setBackgroundTheme(theme)}
                      style={{
                        padding: '10px 8px',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #d97706' : '1px solid #e2e8f0',
                        backgroundColor: isSelected ? 'rgba(217, 119, 6, 0.08)' : '#f8fafc',
                        textAlign: 'center',
                        textTransform: 'capitalize',
                        fontWeight: 600,
                        fontSize: '0.88rem',
                        color: isSelected ? '#d97706' : '#1e293b',
                        transition: 'var(--transition)',
                        cursor: 'pointer',
                      }}
                    >
                      {theme === 'mountain' && '🏔️ '}
                      {theme === 'sun' && '☀️ '}
                      {theme === 'night' && '🌙 '}
                      {theme}
                    </button>
                  );
                })}
              </div>
              <div style={{ marginTop: '12px' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748b', display: 'block', marginBottom: '6px' }}>
                  Art Theme Color:
                </span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {(['black', 'white', 'brown', 'red'] as ColorChoice[]).map((col) => {
                    const isSelected = backgroundColor === col;
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setBackgroundColor(col)}
                        title={COLOR_MAP[col].name}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: COLOR_MAP[col].hex,
                          border: isSelected ? '3px solid #d97706' : '2px solid #e2e8f0',
                          boxShadow: isSelected ? '0 0 8px rgba(217, 119, 6, 0.5)' : 'none',
                          cursor: 'pointer',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 3: Inscription Text — no char limit, multi-line */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                  3. Sacred Inscription Text
                </label>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontStyle: 'italic' }}>
                  Font: Gothic (MedievalSharp)
                </span>
              </div>
              <div style={{ position: 'relative' }}>
                <textarea
                  ref={textareaRef}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter scripture, verse or dedication..."
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.95rem',
                    fontFamily: "'MedievalSharp', cursive, Georgia, serif",
                    resize: 'vertical',
                    lineHeight: 1.5,
                    boxSizing: 'border-box',
                    paddingBottom: '36px',
                  }}
                />
                <button
                  type="button"
                  onClick={handleInsertNewLine}
                  title="Insert a new line at cursor"
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    right: '8px',
                    background: 'linear-gradient(135deg, #d97706, #b45309)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    padding: '5px 10px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                  }}
                >
                  <AlignLeft size={12} />
                  New Line
                </button>
              </div>
              <div style={{ marginTop: '10px' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748b', display: 'block', marginBottom: '6px' }}>
                  Lettering Emboss Color:
                </span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {(['black', 'white', 'brown', 'red'] as ColorChoice[]).map((col) => {
                    const isSelected = textColor === col;
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setTextColor(col)}
                        title={COLOR_MAP[col].name}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: COLOR_MAP[col].hex,
                          border: isSelected ? '3px solid #d97706' : '2px solid #e2e8f0',
                          boxShadow: isSelected ? '0 0 8px rgba(217, 119, 6, 0.5)' : 'none',
                          cursor: 'pointer',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Footer Note */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                4. Footer Note{' '}
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 400 }}>
                  (optional caption at bottom of plaque)
                </span>
              </label>
              <input
                type="text"
                value={footerNote}
                onChange={(e) => setFooterNote(e.target.value)}
                placeholder="e.g. In loving memory of... or leave blank"
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.88rem',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Add to Cart */}
            <div
              style={{
                borderTop: '1px solid #e2e8f0',
                paddingTop: '1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <span style={{ fontSize: '0.78rem', color: '#64748b', display: 'block' }}>
                  Total Customized Plaque Price
                </span>
                <span style={{ fontSize: '1.65rem', fontWeight: 700, color: '#0f172a' }}>
                  Rs.{(currentPrice / 100).toLocaleString('en-IN')}
                </span>
              </div>
              <button
                type="button"
                onClick={handleAddPlaqueToCart}
                style={{
                  background: 'linear-gradient(135deg, #d97706, #b45309)',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  padding: '12px 24px',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: '0 4px 14px rgba(217, 119, 6, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'var(--transition)',
                  border: 'none',
                  cursor: 'pointer',
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <ShoppingBag size={18} />
                <span>Add Plaque to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
