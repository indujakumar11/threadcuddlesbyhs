import { Link } from 'react-router-dom';
import ProductSection from '../components/ProductSection.jsx';
import CollectionTiles, { ColourChips } from '../components/CollectionTiles.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { categories } from '../data/categories.js';
import { styles, colours } from '../data/collections.js';
import { products, filterProducts, getNewArrivals, getBestSellers } from '../data/products.js';
import { smallImage, handleImageError } from '../utils/images.js';
import { asset } from '../utils/asset.js';
import { useSeo } from '../hooks/useSeo.js';
import './Home.css';

export default function Home() {
  useSeo({
    title: null,
    description:
      'Handmade silk thread bangles, kundan bangles, brooches, saree pins and hair accessories by Thread Cuddles by HS. Browse and enquire on WhatsApp.',
  });
  const { showcase } = siteConfig;

  const categoryTiles = [
    ...categories.map((c) => ({ label: c.name, to: `/shop?category=${c.slug}`, image: c.image, count: filterProducts({ category: c.slug }).length })),
    { label: 'Shop All', to: '/shop', image: asset('images/bangles/img_6584.webp'), count: products.length },
  ];
  const styleTiles = styles
    .map((s) => ({ label: s.name, to: `/shop?style=${s.slug}`, image: s.image, count: filterProducts({ style: s.slug }).length }))
    .filter((t) => t.count > 0);
  const colourChips = colours
    .map((c) => ({ label: c.name, to: `/shop?colour=${c.slug}`, swatch: c.swatch, count: filterProducts({ colour: c.slug }).length }))
    .filter((c) => c.count > 0);

  return (
    <main id="main" className="page home">
      {/* ── Showcase panel (in place of a hero) ── */}
      <section className="showcase-wrap" aria-labelledby="showcase-title">
        <div className="container">
          <div className="showcase">
            <div className="showcase__head">
              <p className="showcase__eyebrow">{showcase.eyebrow}</p>
              <h1 className="showcase__title" id="showcase-title">{showcase.title}</h1>
              <span className="showcase__rule" aria-hidden="true"><span>✦</span></span>
              <p className="showcase__text">{showcase.text}</p>
            </div>
            <ul className="showcase__tiles">
              {showcase.tiles.map((t) => (
                <li key={t.to}>
                  <Link to={t.to} className="showcase-tile">
                    <span className="showcase-tile__label">{t.label}</span>
                    <span className="showcase-tile__media">
                      <img src={smallImage(t.image)} alt="" decoding="async" onError={handleImageError} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProductSection id="new-arrivals" title="New Arrivals" emoji="✨" products={getNewArrivals().slice(0, 8)} viewAllTo="/shop?list=new" tone="cream" />

      <section className="block" aria-labelledby="by-category">
        <div className="container">
          <div className="block-head">
            <h2 className="block-head__title" id="by-category">Shop by Category</h2>
          </div>
          <CollectionTiles items={categoryTiles} />
        </div>
      </section>

      <ProductSection id="best-sellers" title="Best Sellers" emoji="🔥" products={getBestSellers()} viewAllTo="/shop?list=bestsellers" tone="cream" />

      <section className="block" aria-labelledby="by-style">
        <div className="container">
          <div className="block-head">
            <h2 className="block-head__title" id="by-style">Shop by Style</h2>
          </div>
          <CollectionTiles items={styleTiles} />
        </div>
      </section>

      <section className="block block--cream" aria-labelledby="by-colour">
        <div className="container">
          <div className="block-head">
            <h2 className="block-head__title" id="by-colour">Shop by Colour</h2>
          </div>
          <ColourChips items={colourChips} />
        </div>
      </section>
    </main>
  );
}
