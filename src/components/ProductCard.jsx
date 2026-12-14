import { Link } from 'react-router-dom';
import { getCategoryBySlug } from '../data/categories.js';
import { formatPrice } from '../utils/format.js';
import { smallImage, handleImageError, PLACEHOLDER_IMAGE } from '../utils/images.js';
import './ProductCard.css';

/** Whole card is one link to the product page (no buttons on the card). */
export default function ProductCard({ product }) {
  const price = formatPrice(product.price);
  const category = getCategoryBySlug(product.category);
  const cover = product.images?.[0];
  const second = product.images?.[1];
  const pills = [product.newArrival && 'New', product.popular && 'Bestseller'].filter(Boolean);

  return (
    <Link to={`/product/${product.id}`} className="product-card" title={product.name}>
      <span className="product-card__media">
        <img
          src={cover ? smallImage(cover) : PLACEHOLDER_IMAGE}
          alt={`${product.name} — handmade ${category?.name.toLowerCase() ?? 'accessory'}`}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
          className="product-card__img"
        />
        {second && (
          <img src={smallImage(second)} alt="" aria-hidden="true" loading="lazy" decoding="async" className="product-card__img product-card__img--alt" />
        )}
        {!product.available ? (
          <span className="product-card__pill product-card__pill--out">Currently unavailable</span>
        ) : (
          pills.length > 0 && (
            <span className="product-card__pills">
              {pills.map((p) => (
                <span key={p} className={`product-card__pill ${p === 'New' ? 'product-card__pill--new' : ''}`}>{p}</span>
              ))}
            </span>
          )
        )}
      </span>
      <span className="product-card__body">
        <span className="product-card__name">{product.name}</span>
        <span className="product-card__id">ID: {product.id}</span>
        {price && <span className="product-card__price">{price}</span>}
      </span>
    </Link>
  );
}
