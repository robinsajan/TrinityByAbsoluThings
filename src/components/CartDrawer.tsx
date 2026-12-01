import React, { useState } from 'react';
import { X, Trash2, ShieldCheck, ArrowRight, Truck, Check } from 'lucide-react';
import { CartItem } from '../types';
import { submitTrinityOrder } from '../services/api';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [pincode, setPincode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState<any>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.totalUnitPrice * item.quantity, 0);
  const gstTax = Math.round(subtotal * 0.18); // 18% GST calculation as specified in 3.1
  const freeShippingThreshold = 199900; // Free shipping over ₹1,999
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingFee = isFreeShipping ? 0 : 15000; // ₹150 flat shipping
  const grandTotal = subtotal + gstTax + shippingFee;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerEmail || !pincode) {
      alert('Please provide your email and delivery pincode.');
      return;
    }

    setIsSubmitting(true);
    try {
      // Send with X-Store-ID: trinity and store_id: trinity
      const primaryItem = items[0];
      const res = await submitTrinityOrder({
        product_id: primaryItem.product.id,
        quantity: primaryItem.quantity,
        customer_email: customerEmail,
        shipping_address: {
          name: customerName,
          address: addressLine,
          pincode: pincode,
        },
        custom_engraving_data: {
          items: items.map((i) => ({
            id: i.product.id,
            name: i.product.name,
            customization: i.customization,
            price: i.totalUnitPrice,
          })),
        },
      });

      setOrderComplete(res);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#d4af37', '#f59e0b', '#0f172a'],
      });
      onClearCart();
    } catch (err) {
      console.error(err);
      alert('Order could not be submitted right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(5px)',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#ffffff',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          animation: 'slideIn 0.3s ease',
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--border-light)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#0f172a',
            color: '#FAF9F6',
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Your Sacred Cart</h3>
            <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
              {items.length} {items.length === 1 ? 'handcrafted piece' : 'pieces'}
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              color: '#94a3b8',
              padding: '6px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {orderComplete ? (
          <div style={{ padding: '3rem 2rem', textAlign: 'center', margin: 'auto 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(217, 119, 6, 0.15)',
                color: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
              }}
            >
              <Check size={36} />
            </div>
            <h3 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '8px' }}>
              Order Placed with Grace!
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Thank you for trusting Trinity by AbsoluThings. Your piece is queued for custom slicing and fabrication.
              Tracking code: <strong>{orderComplete.order_id || 'TRN-88231'}</strong>
            </p>
            <button
              onClick={() => {
                setOrderComplete(null);
                onClose();
              }}
              style={{
                background: '#0f172a',
                color: '#ffffff',
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <>
            {/* Shipping Progress Indicator (Section 3.1) */}
            <div style={{ background: '#f8fafc', padding: '12px 20px', borderBottom: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                <span style={{ color: '#1e293b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Truck size={14} color="#d97706" />
                  {isFreeShipping ? 'Free Delivery Unlocked!' : `Add ₹${((freeShippingThreshold - subtotal) / 100).toLocaleString('en-IN')} for Free Delivery`}
                </span>
                <span style={{ color: '#d97706', fontWeight: 700 }}>
                  {Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))}%
                </span>
              </div>
              <div style={{ height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    backgroundColor: '#d97706',
                    width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#94a3b8' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🕯</div>
                  <h4 style={{ fontSize: '1.1rem', color: '#475569', marginBottom: '6px' }}>Your cart is empty</h4>
                  <p style={{ fontSize: '0.85rem' }}>Explore our illuminated crosses and customizable scripture plaques.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '12px 0',
                      borderBottom: '1px solid #f1f5f9',
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: '#0f172a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#d4af37',
                        fontSize: '1.5rem',
                        flexShrink: 0,
                      }}
                    >
                      ✝
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>
                          {item.product.name}
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          style={{ color: '#94a3b8', padding: '2px' }}
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {item.customization.isPlaqueMaker ? (
                        <div style={{ marginTop: '4px', display: 'grid', gap: '3px', fontSize: '0.74rem' }}>
                          <div style={{ color: '#d97706', fontWeight: 600 }}>
                            3D Plaque: {item.customization.frameSize.replace('x', '×')} cm ({item.customization.frameColor} frame)
                          </div>
                          <div style={{ color: '#475569' }}>
                            Theme: <strong style={{ textTransform: 'capitalize' }}>{item.customization.backgroundTheme}</strong> ({item.customization.backgroundColor})
                          </div>
                          <div style={{ color: '#0f172a', fontStyle: 'italic', fontFamily: "'MedievalSharp', cursive, serif" }}>
                            "{item.customization.customText}" ({item.customization.textColor} lettering)
                          </div>
                        </div>
                      ) : (
                        <>
                          <div style={{ fontSize: '0.78rem', color: '#d97706', margin: '2px 0' }}>
                            Finish: {item.customization.material}
                          </div>
                          {item.customization.verseText && (
                            <div style={{ fontSize: '0.74rem', color: '#64748b', fontStyle: 'italic', lineHeight: 1.3 }}>
                              "{item.customization.verseText}"
                            </div>
                          )}
                        </>
                      )}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Qty: {item.quantity}</span>
                        <span style={{ fontWeight: 600, fontSize: '0.92rem', color: '#0f172a' }}>
                          ₹{((item.totalUnitPrice * item.quantity) / 100).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Checkout Form & Tax Summary */}
            {items.length > 0 && (
              <div
                style={{
                  borderTop: '1px solid var(--border-light)',
                  padding: '1.25rem 1.5rem',
                  backgroundColor: '#f8fafc',
                }}
              >
                {/* Cost Breakdown */}
                <div style={{ fontSize: '0.82rem', display: 'grid', gap: '6px', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
                    <span>Subtotal</span>
                    <span>₹{(subtotal / 100).toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
                    <span>Estimated GST (18%)</span>
                    <span>₹{(gstTax / 100).toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
                    <span>Shipping (Pan-India)</span>
                    <span>{isFreeShipping ? 'FREE' : `₹${shippingFee / 100}`}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: '#0f172a',
                      borderTop: '1px solid #e2e8f0',
                      paddingTop: '6px',
                    }}
                  >
                    <span>Grand Total</span>
                    <span>₹{(grandTotal / 100).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Quick Delivery Details */}
                <form onSubmit={handleCheckout} style={{ display: 'grid', gap: '8px' }}>
                  <input
                    type="email"
                    required
                    placeholder="Recipient Email for updates"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.82rem',
                    }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Pincode (for fabrication dispatch)"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.82rem',
                    }}
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      background: 'linear-gradient(135deg, #d97706, #b45309)',
                      color: '#ffffff',
                      padding: '12px',
                      borderRadius: 'var(--radius-full)',
                      fontWeight: 600,
                      fontSize: '0.92rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      marginTop: '6px',
                      boxShadow: '0 4px 12px rgba(217, 119, 6, 0.3)',
                    }}
                  >
                    <span>{isSubmitting ? 'Submitting Gracefully...' : 'Place Trinity Order'}</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
