import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard.jsx';
import './ProductSection.css';

/**
 * A titled block of product cards: a grid on desktop, a sideways-swipe row on
 * phones (set `swipe={false}` to keep the 2-column grid on phones too).
 */
export default function ProductSection({ title, emoji, products, viewAllTo, viewAllLabel = 'View all', tone, swipe = true, id }) {
  if (!products?.length) return null;
  return (
    <section className={`block ${tone === 'cream' ? 'block--cream' : ''}`} aria-labelledby={id} id={id ? `${id}-section` : undefined}>
      <div className="container">
        <div className="block-head">
          <h2 className="block-head__title" id={id}>
            {title} {emoji && <span aria-hidden="true">{emoji}</span>}
          </h2>
          {viewAllTo && (
            <Link to={viewAllTo} className="block-head__link">
              {viewAllLabel} <ArrowRight size={15} strokeWidth={1.6} />
            </Link>
          )}
        </div>
      </div>
      <ul className={`psec ${swipe ? 'psec--swipe' : ''}`}>
        {products.map((p) => (
          <li key={p.id} className="psec__item">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
