import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronDown, Copy, Hand, MessageCircle, Palette, Share2 } from 'lucide-react';
import ProductGallery from '../components/ProductGallery.jsx';
import ProductSection from '../components/ProductSection.jsx';
import { WhatsAppIcon } from '../components/BrandIcons.jsx';
import NotFound from './NotFound.jsx';
import { getProductById, getRelatedProducts, getNewArrivals } from '../data/products.js';
import { getCategoryBySlug } from '../data/categories.js';
import { siteConfig } from '../config/siteConfig.js';
import { formatPrice } from '../utils/format.js';
import { getProductWhatsAppUrl, getProductPageUrl } from '../utils/whatsapp.js';
import { useSeo } from '../hooks/useSeo.js';
import './ProductDetails.css';

const TRUST_ICONS = { hand: Hand, palette: Palette, chat: MessageCircle };

/** Description + details that fold behind "Show more" when they are long. */
function Collapsible({ children }) {
  const ref = useRef(null);
  const [long, setLong] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el) setLong(el.scrollHeight > el.clientHeight + 8);
  }, [children]);
  return (
    <div className={`pdp__about ${open ? 'is-open' : ''} ${long ? 'is-long' : ''}`}>
      <div ref={ref} className="pdp__about-body">
        {children}
      </div>
      {long && (
        <button type="button" className="pdp__more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Show less' : 'Show more'} <ChevronDown size={15} strokeWidth={1.6} />
        </button>
      )}
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const [copied, setCopied] = useState('');

  useSeo(
    product
      ? { title: `${product.name} (${product.id})`, description: product.description, image: product.images[0] }
      : { title: 'Product not found' }
  );

  if (!product) {
    return (
      <NotFound
        title="This piece couldn’t be found"
        text={`We couldn’t find a product with the ID “${id}”. It may have been renamed or is no longer listed.`}
      />
    );
  }

  // an old (merged) ID: send the visitor to the product's current address
  if (product.id.toLowerCase() !== String(id).toLowerCase()) {
    return <Navigate to={`/product/${product.id}`} replace />;
  }

  const category = getCategoryBySlug(product.category);
  const price = formatPrice(product.price);
  const related = getRelatedProducts(product, 4);
  const newOnes = getNewArrivals().filter((p) => p.id !== product.id).slice(0, 8);
  const waUrl = getProductWhatsAppUrl(product);

  const flash = (msg) => {
    setCopied(msg);
    setTimeout(() => setCopied(''), 1800);
  };
  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(product.id);
      flash('id');
    } catch {
      /* clipboard unavailable — ignore */
    }
  };
  const share = async () => {
    const url = getProductPageUrl(product);
    try {
      if (navigator.share) await navigator.share({ title: product.name, text: `${product.name} (${product.id})`, url });
      else {
        await navigator.clipboard.writeText(url);
        flash('link');
      }
    } catch {
      /* share cancelled — ignore */
    }
  };
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate(category ? `/shop?category=${category.slug}` : '/shop'));

  return (
    <main id="main" className="page pdp" key={product.id}>
      <div className="container">
        <nav className="pdp__crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            {category && <li><Link to={`/shop?category=${category.slug}`}>{category.name}</Link></li>}
            <li aria-current="page">{product.id}</li>
          </ol>
        </nav>

        <div className="pdp__grid">
          <div className="pdp__head">
            <button type="button" className="pdp__back" onClick={goBack} aria-label="Go back">
              <ArrowLeft size={20} strokeWidth={1.6} />
            </button>
            <div>
              <h1 className="pdp__title">{product.name}</h1>
              <div className="pdp__meta">
                <button type="button" className="pdp__id" onClick={copyId} title="Copy product ID">
                  ID: <strong>{product.id}</strong>
                  {copied === 'id' ? <Check size={13} strokeWidth={1.8} /> : <Copy size={13} strokeWidth={1.5} />}
                  <span className="visually-hidden" aria-live="polite">{copied === 'id' ? 'Copied' : ''}</span>
                </button>
                <span className={`pdp__stock ${product.available ? 'is-available' : 'is-unavailable'}`}>
                  <span className="dot" aria-hidden="true" />
                  {product.available ? 'Available to order' : 'Currently unavailable'}
                </span>
              </div>
            </div>
          </div>

          <div className="pdp__gallery">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          <div className="pdp__info">
            {price && <p className="pdp__price">{price}</p>}

            <ul className="pdp__trust">
              {(siteConfig.trust ?? []).map((t) => {
                const Icon = TRUST_ICONS[t.icon] ?? Check;
                return (
                  <li key={t.title}>
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>
                      <strong>{t.title}</strong>
                      <small>{t.text}</small>
                    </span>
                  </li>
                );
              })}
            </ul>

            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="pdp__wa">
              <WhatsAppIcon size={20} /> Enquire on WhatsApp
            </a>
            <p className="pdp__hint">
              Your message will include the product ID <strong>{product.id}</strong> so we can help you quickly.
            </p>

            <h2 className="pdp__about-title">About the product</h2>
            <Collapsible>
              <p>{product.description}</p>
              {product.features?.length > 0 && (
                <ul className="pdp__features">
                  {product.features.map((f) => (
                    <li key={f}>
                      <Check size={15} strokeWidth={1.6} aria-hidden="true" /> {f}
                    </li>
                  ))}
                </ul>
              )}
              {category && (
                <p className="pdp__cat">
                  Category: <Link to={`/shop?category=${category.slug}`}>{category.name}</Link>
                </p>
              )}
            </Collapsible>

            <button type="button" className="pdp__share" onClick={share}>
              <Share2 size={16} strokeWidth={1.6} /> {copied === 'link' ? 'Link copied' : 'Share'}
            </button>
          </div>
        </div>
      </div>

      <ProductSection
        id="related"
        title="You may also like"
        products={related}
        viewAllTo={category ? `/shop?category=${category.slug}` : '/shop'}
      />
      <ProductSection id="pdp-new" title="New Arrivals" emoji="✨" products={newOnes} viewAllTo="/shop?list=new" tone="cream" />

      {/* Phones: sticky enquiry bar + floating WhatsApp bubble */}
      <div className="pdp__sticky">
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="pdp__wa pdp__wa--sticky">
          <WhatsAppIcon size={20} /> Enquire on WhatsApp
        </a>
      </div>
      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="pdp__bubble" aria-label={`Chat about ${product.id} on WhatsApp`}>
        <WhatsAppIcon size={28} />
      </a>
    </main>
  );
}
