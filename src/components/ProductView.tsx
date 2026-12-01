import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrinityProduct } from '../types';
interface Props { product?: TrinityProduct; loading: boolean; onAddToCart: (product: TrinityProduct) => void; }
export function ProductView({ product, loading, onAddToCart }: Props) {
  const [activeImage, setActiveImage] = useState('');
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const images = Array.from(new Set([product?.image_url, ...(product?.images || [])].filter((url): url is string => Boolean(url))));
  const image = images.includes(activeImage) ? activeImage : images[0];
  useEffect(() => { window.scrollTo(0, 0); }, [product?.id]);
  if (loading) return <div className="container product-detail" role="status">Loading product…</div>;
  if (!product) return <div className="container product-detail"><h1>Product not found</h1><Link to="/catalog">Back to catalog</Link></div>;
  return <section className="container product-detail">
    <Link to="/catalog" className="product-back">← Back to catalog</Link>
    <div className="product-detail-grid">
      <div>
        <div className="product-main-image">
          {image && !failedImages.includes(image) ? <img src={image} alt={product.name} onError={() => setFailedImages((previous) => [...previous, image])} /> : <span className="product-placeholder">Image unavailable</span>}
        </div>
        {images.length > 1 && <div className="product-thumbnails" aria-label="Product images">
          {images.map((url, index) => <button key={url} onClick={() => setActiveImage(url)} aria-label={`View image ${index + 1} of ${product.name}`} aria-pressed={image === url} className={image === url ? 'selected' : ''}><img src={url} alt={`Product view ${index + 1}`} /></button>)}
        </div>}
      </div>
      <div className="product-information">
        <span className="product-category">{product.categories?.join(' · ')}</span>
        <h1>{product.name}</h1>
        {product.tagline && <p>{product.tagline}</p>}
        <strong className="product-price">₹{(product.price / 100).toLocaleString('en-IN')}</strong>
        <p>{product.is_available ? 'Available to order' : 'Currently unavailable'}</p>
        <h2>About this piece</h2>
        <p className="product-description">{product.description || 'More details coming soon.'}</p>
        {product.size_details && <p><strong>Dimensions:</strong> {product.size_details}</p>}
        <button className="product-primary" disabled={!product.is_available} onClick={() => onAddToCart(product)}>{product.is_available ? 'Add to cart' : 'Currently unavailable'}</button>
      </div>
    </div>
  </section>;
}
