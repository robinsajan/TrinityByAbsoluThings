import { Link } from 'react-router-dom';
import { Cross } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{ backgroundColor: '#080d1a', color: '#94a3b8', padding: '2.5rem 0 1.5rem' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#faf9f6', textDecoration: 'none', fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 700 }}>
              <Cross size={20} color="#d97706" /> TRINITY
            </Link>
            <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>Faith-inspired decor by AbsoluThings.</p>
          </div>
          <nav aria-label="Footer" style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', fontSize: '0.9rem' }}>
            <Link to="/catalog" style={{ color: '#e2e8f0', textDecoration: 'none' }}>Shop collection</Link>
            <a href="https://absoluthings.co.in" style={{ color: '#e2e8f0', textDecoration: 'none' }}>AbsoluThings</a>
          </nav>
        </div>
        <p style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem', fontSize: '0.8rem' }}>
          &copy; {new Date().getFullYear()} Trinity by AbsoluThings. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
