import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { TrinityProduct } from '../types';

interface CatalogProps { products: TrinityProduct[]; onAddToCart: (product: TrinityProduct) => void; }
export const Catalog: React.FC<CatalogProps> = ({ products, onAddToCart }) => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const categories = Array.from(new Set(products.flatMap((product) => product.categories || []))).sort();
  const selected = category;
  const filtered = products.filter((product) => !selected || product.categories?.includes(selected));
  return (
    <section id="catalog" className="catalog-section"><div className="container">
      <div className="catalog-heading">
        <span className="gold-badge">The Trinity Collection</span>
        <h2>Sacred Decor &amp; Illuminated Art</h2>
        <p>Discover pieces for your home, prayer space, and meaningful gifts.</p>
        <p className="product-category">{selected || 'All categories'}</p>
        <p aria-live="polite">{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
      </div>
      <div className="catalog-grid">
        {filtered.map((product) => {
          const url = `/products/${encodeURIComponent(product.id)}`;
          return <article key={product.id} className="catalog-card">
            <Link to={url} className="product-image-link" aria-label={`View ${product.name}`}>
              {product.image_url || product.images?.[0] ? <img src={product.image_url || product.images[0]} alt={product.name} loading="lazy" /> : <span className="product-placeholder">✝</span>}
            </Link>
            <div className="catalog-card-body">
              <span className="product-category">{product.categories?.join(' · ')}</span>
              <h3><Link to={url}>{product.name}</Link></h3>
              <p>{product.tagline || product.description}</p>
              {product.size_details && <p>Size: {product.size_details}</p>}
              <strong className="product-price">₹{(product.price / 100).toLocaleString('en-IN')}</strong>
              <div className="product-actions">
                <Link to={url} className="product-secondary">View product</Link>
                <button className="product-primary" disabled={!product.is_available} onClick={() => onAddToCart(product)}>{product.is_available ? 'Add to cart' : 'Unavailable'}</button>
              </div>
            </div>
          </article>;
        })}
      </div>
      {!filtered.length && <p className="catalog-heading">No products in this category yet.</p>}
    </div></section>
  );
};
