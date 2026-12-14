import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { smallImage, handleImageError } from '../utils/images.js';
import './CollectionTiles.css';

/** Square photo tiles with the name and an arrow on the photo. items: [{ label, to, image, count? }] */
export default function CollectionTiles({ items }) {
  return (
    <ul className="tiles">
      {items.map((t) => (
        <li key={t.to}>
          <Link to={t.to} className="tile">
            <img src={smallImage(t.image)} alt="" loading="lazy" decoding="async" onError={handleImageError} />
            <span className="tile__label">
              {t.label} <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
            {t.count != null && <span className="tile__count">{t.count} {t.count === 1 ? 'design' : 'designs'}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Round colour dots with names. items: [{ label, to, swatch, count }] */
export function ColourChips({ items }) {
  return (
    <ul className="colour-chips">
      {items.map((c) => (
        <li key={c.to}>
          <Link to={c.to} className="colour-chip">
            <span className="colour-chip__dot" style={{ background: c.swatch }} aria-hidden="true" />
            <span className="colour-chip__name">{c.label}</span>
            <span className="colour-chip__count">{c.count}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
