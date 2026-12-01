import React, { useEffect, useState } from 'react';
import { X, PackageCheck, Clock, Calendar, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import { fetchTrinityOrders } from '../services/api';

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  token: string;
  email: string;
}

export const OrdersModal: React.FC<OrdersModalProps> = ({ isOpen, onClose, token, email }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && token) {
      setLoading(true);
      fetchTrinityOrders(token)
        .then((res) => {
          setOrders(res.past_orders || []);
        })
        .catch((err) => {
          setError(err.message || 'Failed to load orders');
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, token]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 110,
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
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-gold)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0f172a, #1e293b)',
            padding: '1.25rem 1.75rem',
            color: '#FAF9F6',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(217, 119, 6, 0.3)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(217, 119, 6, 0.2)',
                color: '#fbbf24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PackageCheck size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Your Sacred Order History</h3>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Account: {email}</p>
            </div>
          </div>
          <button onClick={onClose} style={{ color: '#94a3b8' }}>
            <X size={20} />
          </button>
        </div>

        {/* Orders list */}
        <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1 }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: '#64748b' }}>
              <Clock className="animate-spin" size={28} style={{ margin: '0 auto 12px' }} />
              <p>Fetching your orders from the AbsoluThings database...</p>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#dc2626' }}>
              <AlertCircle size={32} style={{ margin: '0 auto 8px' }} />
              <p>{error}</p>
            </div>
          ) : orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#94a3b8' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🕊</div>
              <h4 style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '4px' }}>No Orders Found</h4>
              <p style={{ fontSize: '0.85rem' }}>You haven’t placed any orders yet with this account.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '14px' }}>
              {orders.map((o) => (
                <div
                  key={o.id}
                  style={{
                    border: '1px solid #e2e8f0',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem',
                    backgroundColor: '#f8fafc',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
                        {o.order_no}
                      </span>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                          fontWeight: 600,
                          backgroundColor: o.status === 'Confirmed' ? '#dcfce7' : '#fef3c7',
                          color: o.status === 'Confirmed' ? '#15803d' : '#b45309',
                        }}
                      >
                        {o.status}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      {o.created_at ? new Date(o.created_at).toLocaleDateString() : 'Recent'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '6px',
                        backgroundColor: '#0f172a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#d4af37',
                        fontSize: '1.25rem',
                      }}
                    >
                      ✝
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#1e293b' }}>
                        {o.product?.name || `Product (${o.product_id})`}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        Qty: {o.quantity} • Delivery to PIN: {o.pincode}
                      </div>
                      {o.custom_engraving_data?.verseText && (
                        <div style={{ fontSize: '0.74rem', color: '#d97706', fontStyle: 'italic', marginTop: '3px' }}>
                          Engraving: "{o.custom_engraving_data.verseText}"
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
