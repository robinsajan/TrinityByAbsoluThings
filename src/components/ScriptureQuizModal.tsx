import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { TrinityProduct } from '../types';

interface QuizProps {
  isOpen: boolean;
  onClose: () => void;
  products: TrinityProduct[];
  onSelectProduct: (product: TrinityProduct) => void;
}

export const ScriptureQuizModal: React.FC<QuizProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState<string>('');
  const [spiritualTheme, setSpiritualTheme] = useState<string>('');
  const [budgetTier, setBudgetTier] = useState<string>('');

  if (!isOpen) return null;

  const occasions = [
    { id: 'Baptism', label: 'Baptism & Confirmation', desc: 'Sacred blessings for a new spiritual journey' },
    { id: 'Housewarming', label: 'Home Blessing & Housewarming', desc: 'Consecrating a Christian home & living room' },
    { id: 'Desk', label: 'Workplace & Study Desk', desc: 'Daily peaceful reminder in corporate / home office' },
    { id: 'Memorial', label: 'Memorial & Solace', desc: 'Hope and comfort in remembrance' },
  ];

  const themes = [
    { id: 'Peace', label: 'Peace & Rest (Psalm 23)', verse: '"The Lord is my shepherd..."' },
    { id: 'Strength', label: 'Courage & Strength (Phil 4:13)', verse: '"I can do all things through Christ..."' },
    { id: 'Protection', label: 'Armor & Divine Protection (Eph 6)', verse: '"Put on the full armor of God..."' },
    { id: 'Blessing', label: 'Priestly Blessing (Numbers 6)', verse: '"The Lord bless you and keep you..."' },
  ];

  const budgets = [
    { id: 'under-1500', label: 'Under ₹1,500', desc: 'Thoughtful plaques & desk keepsakes' },
    { id: '1500-2500', label: '₹1,500 - ₹2,500', desc: 'Illuminated LED ambient crosses' },
    { id: 'bespoke', label: 'Artisanal Multilayer Lightboxes', desc: 'Centerpiece architectural decor' },
  ];

  const handleReset = () => {
    setStep(1);
    setOccasion('');
    setSpiritualTheme('');
    setBudgetTier('');
  };

  // Find best match product
  const getRecommendedProducts = () => {
    if (occasion === 'Housewarming' || occasion === 'Baptism') {
      return products.slice(0, 2);
    }
    return products.slice(1, 3);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '620px',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-gold)',
          overflow: 'hidden',
          animation: 'fadeUp 0.3s ease',
        }}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0f172a, #1e293b)',
            padding: '1.5rem 1.75rem',
            color: '#FAF9F6',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(217, 119, 6, 0.3)',
          }}
        >
          <div>
            <span className="gold-badge" style={{ fontSize: '0.72rem', padding: '2px 8px', marginBottom: '6px' }}>
              <Sparkles size={12} /> Guided Gifting Wizard
            </span>
            <h3 style={{ fontSize: '1.35rem', color: '#ffffff', fontWeight: 600 }}>
              Scripture & Gift Matcher Quiz
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              color: '#94a3b8',
              padding: '6px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)',
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = '#ffffff')}
            onMouseOut={(e) => (e.currentTarget.style.color = '#94a3b8')}
          >
            <X size={20} />
          </button>
        </div>

        {/* Quiz Steps Body */}
        <div style={{ padding: '2rem 1.75rem' }}>
          {step === 1 && (
            <div>
              <div style={{ fontSize: '0.8rem', color: '#d97706', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Step 1 of 3
              </div>
              <h4 style={{ fontSize: '1.25rem', color: '#0f172a', margin: '6px 0 16px' }}>
                What sacred occasion are you celebrating?
              </h4>
              <div style={{ display: 'grid', gap: '10px' }}>
                {occasions.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => {
                      setOccasion(o.id);
                      setStep(2);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid #e2e8f0',
                      background: occasion === o.id ? '#fef3c7' : '#f8fafc',
                      transition: 'var(--transition)',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.borderColor = '#d97706')}
                    onMouseOut={(e) => (e.currentTarget.style.borderColor = '#e2e8f0')}
                  >
                    <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>{o.label}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>{o.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ fontSize: '0.8rem', color: '#d97706', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Step 2 of 3
              </div>
              <h4 style={{ fontSize: '1.25rem', color: '#0f172a', margin: '6px 0 16px' }}>
                Which spiritual verse theme speaks to the recipient?
              </h4>
              <div style={{ display: 'grid', gap: '10px' }}>
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setSpiritualTheme(t.id);
                      setStep(3);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid #e2e8f0',
                      background: spiritualTheme === t.id ? '#fef3c7' : '#f8fafc',
                      transition: 'var(--transition)',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.borderColor = '#d97706')}
                    onMouseOut={(e) => (e.currentTarget.style.borderColor = '#e2e8f0')}
                  >
                    <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>{t.label}</div>
                    <div style={{ fontSize: '0.8rem', color: '#b45309', fontStyle: 'italic', marginTop: '2px' }}>{t.verse}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ fontSize: '0.8rem', color: '#d97706', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Step 3 of 3
              </div>
              <h4 style={{ fontSize: '1.25rem', color: '#0f172a', margin: '6px 0 16px' }}>
                Select preferred budget or presentation tier:
              </h4>
              <div style={{ display: 'grid', gap: '10px' }}>
                {budgets.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      setBudgetTier(b.id);
                      setStep(4);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid #e2e8f0',
                      background: budgetTier === b.id ? '#fef3c7' : '#f8fafc',
                      transition: 'var(--transition)',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.borderColor = '#d97706')}
                    onMouseOut={(e) => (e.currentTarget.style.borderColor = '#e2e8f0')}
                  >
                    <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>{b.label}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>{b.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <CheckCircle2 size={44} color="#d97706" style={{ margin: '0 auto 8px' }} />
                <h4 style={{ fontSize: '1.35rem', color: '#0f172a' }}>Personalized Divine Matches</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  Hand-selected for {occasion} with {spiritualTheme} scripture engraving.
                </p>
              </div>

              <div style={{ display: 'grid', gap: '14px', marginBottom: '1.5rem' }}>
                {getRecommendedProducts().map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 16px',
                      border: '1px solid #e2e8f0',
                      borderRadius: 'var(--radius-md)',
                      background: '#f8fafc',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{item.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        ₹{(item.price / 100).toLocaleString('en-IN')} • {item.size_details}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onSelectProduct(item);
                        onClose();
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #d97706, #b45309)',
                        color: '#ffffff',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        padding: '8px 14px',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span>Customize This</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={handleReset}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  margin: '0 auto',
                  fontSize: '0.82rem',
                  color: '#64748b',
                }}
              >
                <RotateCcw size={14} />
                <span>Restart Gifting Wizard</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
