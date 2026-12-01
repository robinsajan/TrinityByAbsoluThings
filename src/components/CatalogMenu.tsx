import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export function CatalogMenu({ categories, onSelect }: { categories: string[]; onSelect?: () => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname, location.search]);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);
  return <div ref={root} className="catalog-menu" onKeyDown={(event) => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); } }}>
    <button ref={trigger} type="button" className="catalog-menu-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>Catalog <ChevronDown size={15} /></button>
    {open && <div className="catalog-menu-list">
      <Link to="/catalog" onClick={() => { setOpen(false); onSelect?.(); }}>All products</Link>
      {categories.map((category) => <Link key={category} to={`/catalog?category=${encodeURIComponent(category)}`} onClick={() => { setOpen(false); onSelect?.(); }}>{category}</Link>)}
    </div>}
  </div>;
}
