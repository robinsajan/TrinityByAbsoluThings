import React, { useState } from 'react';
import { TrinityProduct, MaterialOption } from '../types';
import { MATERIALS, SCRIPTURE_PRESETS } from '../mockData';
import { Sliders, Sparkles, Check, Heart, Shield, RefreshCw } from 'lucide-react';

interface ConfiguratorProps {
  products: TrinityProduct[];
  onAddToCart: (product: TrinityProduct, customData: any, totalPrice: number) => void;
}

export const VerseConfigurator: React.FC<ConfiguratorProps> = ({ products, onAddToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState<TrinityProduct>(products[0] || {} as TrinityProduct);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialOption>(MATERIALS[0]);
  const [verseText, setVerseText] = useState('Joshua 24:15 - "As for me and my house, we will serve the Lord."');
  const [dedicationName, setDedicationName] = useState('The D’Souza Family');
  const [ledColor, setLedColor] = useState(
    selectedProduct.customization_schema?.ledColorOptions?.[0] || 'Warm Golden Amber (2700K)'
  );
  const [isEngravingActive, setIsEngravingActive] = useState(true);
  const [activeTab, setActiveTab] = useState<'preview' | 'scriptures'>('preview');

  // Calculate dynamic price
  const basePrice = selectedProduct.price || 0;
  const materialExtra = selectedMaterial.priceModifier || 0;
  const engravingFee = isEngravingActive ? 15000 : 0; // ₹150 for custom engraving
  const totalPrice = basePrice + materialExtra + engravingFee;

  const handleApplyPreset = (preset: { ref: string; text: string }) => {
    setVerseText(`${preset.ref} - "${preset.text}"`);
    setActiveTab('preview');
  };

  const handleAdd = () => {
    onAddToCart(
      selectedProduct,
      {
        material: selectedMaterial.name,
        verseText: isEngravingActive ? verseText : undefined,
        dedicationName: isEngravingActive ? dedicationName : undefined,
        ledColor: selectedProduct.customization_schema?.supportsLed ? ledColor : undefined,
      },
      totalPrice
    );
  };

  return (
    <section
      id="bespoke"
      style={{
        padding: '5rem 0',
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
      }}
    >
      <div className="container">
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="gold-badge">
            <Sparkles size={14} /> Section 3.1 Specification
          </span>
          <h2
            style={{
              fontSize: '2.5rem',
              color: '#0f172a',
              marginTop: '0.75rem',
              marginBottom: '0.5rem',
            }}
          >
            Live 3D Engraving & Verse Configurator
          </h2>
          <p style={{ color: '#64748b', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            Personalize your sacred piece with deep-relief engraved Scripture, premium artisanal filaments, and warm ambient illumination.
          </p>
        </div>

        {/* 2-Column Interactive Configurator Studio */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Live Visual Embossing Preview Box */}
          <div
            style={{
              background: '#0f172a',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              color: '#ffffff',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '480px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(217, 119, 6, 0.3)',
            }}
          >
            {/* Ambient LED Glow Simulator */}
            {selectedProduct.customization_schema?.supportsLed && (
              <div
                style={{
                  position: 'absolute',
                  top: '40%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '320px',
                  height: '320px',
                  background:
                    ledColor.includes('Warm')
                      ? 'radial-gradient(circle, rgba(245, 158, 11, 0.35) 0%, transparent 70%)'
                      : ledColor.includes('Candle')
                      ? 'radial-gradient(circle, rgba(217, 119, 6, 0.45) 0%, transparent 70%)'
                      : 'radial-gradient(circle, rgba(255, 255, 255, 0.35) 0%, transparent 70%)',
                  filter: 'blur(45px)',
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Top Bar Preview Badges */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
              <span
                style={{
                  fontSize: '0.78rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#fbbf24',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    display: 'inline-block',
                  }}
                />
                Live 3D Surface Slicer Simulation
              </span>
              <span
                style={{
                  fontSize: '0.78rem',
                  color: '#94a3b8',
                  background: 'rgba(255,255,255,0.06)',
                  padding: '3px 8px',
                  borderRadius: '4px',
                }}
              >
                {selectedMaterial.name}
              </span>
            </div>

            {/* Visual Embossing Canvas */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                margin: '2rem 0',
                textAlign: 'center',
                padding: '2.5rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor:
                  selectedMaterial.id === 'silk-gold'
                    ? '#1a1811'
                    : selectedMaterial.id === 'marble-pla'
                    ? '#1e2430'
                    : selectedMaterial.id === 'wood-pla'
                    ? '#221813'
                    : '#090d16',
                border: `2px solid ${selectedMaterial.colorHex}55`,
                boxShadow: `inset 0 0 40px ${selectedMaterial.colorHex}15`,
              }}
            >
              {/* Product Representation Icon/Image */}
              <div
                style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                  color: selectedMaterial.colorHex,
                  filter: `drop-shadow(0 0 16px ${selectedMaterial.colorHex}88)`,
                }}
              >
                ✝
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  fontWeight: 600,
                  color: selectedMaterial.colorHex,
                  marginBottom: '0.75rem',
                  letterSpacing: '0.02em',
                }}
              >
                {selectedProduct.name}
              </div>

              {/* Embossed Verse Text Preview with 3D tactile relief effect */}
              {isEngravingActive && (
                <div
                  style={{
                    marginTop: '1.25rem',
                    padding: '1rem',
                    background: 'rgba(0, 0, 0, 0.4)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px dashed rgba(217, 119, 6, 0.4)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.95rem',
                      fontStyle: 'italic',
                      lineHeight: 1.5,
                      color: '#FAF9F6',
                      textShadow: '0 1px 1px #000000, 0 -1px 1px rgba(255,255,255,0.2)',
                    }}
                  >
                    "{verseText || 'Enter custom scripture verse below...'}"
                  </div>

                  {dedicationName && (
                    <div
                      style={{
                        marginTop: '0.6rem',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: '#fbbf24',
                        fontWeight: 600,
                      }}
                    >
                      — Dedicated to: {dedicationName} —
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Status specs */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                paddingTop: '1rem',
                fontSize: '0.8rem',
                color: '#94a3b8',
                zIndex: 2,
              }}
            >
              <div>Dimensions: {selectedProduct.size_details}</div>
              <div>Tolerance: ±0.1mm</div>
            </div>
          </div>

          {/* Right Column: Configuration Controls Form */}
          <div
            style={{
              background: '#f8fafc',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
            }}
          >
            {/* Step 1: Base Piece Selection */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: '#1e293b', marginBottom: '8px' }}>
                1. Select Sacred Base Design
              </label>
              <select
                value={selectedProduct.id}
                onChange={(e) => {
                  const found = products.find((p) => p.id === e.target.value);
                  if (found) setSelectedProduct(found);
                }}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  color: '#0f172a',
                }}
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — ₹{(p.price / 100).toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Material / Finish Selection (Spec 3.1) */}
            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1e293b' }}>
                  2. Select Filament Material finish
                </label>
                <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                  {selectedMaterial.priceModifier > 0 ? `+₹${selectedMaterial.priceModifier / 100}` : 'Standard'}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                {MATERIALS.map((mat) => {
                  const isSelected = selectedMaterial.id === mat.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setSelectedMaterial(mat)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #d97706' : '1px solid #e2e8f0',
                        background: isSelected ? 'rgba(217, 119, 6, 0.08)' : '#ffffff',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        transition: 'var(--transition)',
                      }}
                    >
                      <span
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          backgroundColor: mat.colorHex,
                          border: '1px solid rgba(0,0,0,0.15)',
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1e293b', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                          {mat.name}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{mat.badge}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: LED Ambient Light Option (If supported) */}
            {selectedProduct.customization_schema?.supportsLed && (
              <div style={{ marginBottom: '1.75rem' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: '#1e293b', marginBottom: '8px' }}>
                  3. LED Radiance Color Temperature
                </label>
                <select
                  value={ledColor}
                  onChange={(e) => setLedColor(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    fontSize: '0.92rem',
                    color: '#0f172a',
                  }}
                >
                  {selectedProduct.customization_schema.ledColorOptions?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Step 4: Scripture Engraving Personalization */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <label style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>4. 3D Scripture & Dedication Inscription</span>
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setActiveTab('scriptures')}
                    style={{
                      fontSize: '0.78rem',
                      color: '#d97706',
                      fontWeight: 600,
                      background: 'rgba(217, 119, 6, 0.1)',
                      padding: '3px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    Browse Presets
                  </button>
                </div>
              </div>

              {activeTab === 'scriptures' ? (
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px',
                    maxHeight: '180px',
                    overflowY: 'auto',
                    marginBottom: '12px',
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', marginBottom: '8px' }}>
                    Select a curated biblical verse:
                  </div>
                  {SCRIPTURE_PRESETS.map((p) => (
                    <div
                      key={p.ref}
                      onClick={() => handleApplyPreset(p)}
                      style={{
                        padding: '6px 8px',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        fontSize: '0.82rem',
                        borderBottom: '1px solid #f1f5f9',
                        transition: 'var(--transition)',
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#fef3c7')}
                      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <strong style={{ color: '#b45309' }}>{p.ref}</strong>: "{p.text}"
                    </div>
                  ))}
                </div>
              ) : null}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <textarea
                  value={verseText}
                  onChange={(e) => setVerseText(e.target.value)}
                  placeholder="Enter Scripture, prayer, or blessing to engrave..."
                  rows={2}
                  maxLength={selectedProduct.customization_schema?.maxVerseChars || 100}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.88rem',
                    fontFamily: 'inherit',
                  }}
                />
                <input
                  type="text"
                  value={dedicationName}
                  onChange={(e) => setDedicationName(e.target.value)}
                  placeholder="Dedication: e.g. For Lucas on his Baptism"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.88rem',
                  }}
                />
              </div>
            </div>

            {/* Total Price and Action */}
            <div
              style={{
                borderTop: '1px solid #e2e8f0',
                paddingTop: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Customized Total (incl. GST)</div>
                <div style={{ fontSize: '1.65rem', fontWeight: 700, color: '#0f172a' }}>
                  ₹{(totalPrice / 100).toLocaleString('en-IN')}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                style={{
                  background: 'linear-gradient(135deg, #d97706, #b45309)',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  padding: '12px 24px',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: '0 4px 14px rgba(217, 119, 6, 0.3)',
                  transition: 'var(--transition)',
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                Add Custom Piece to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
