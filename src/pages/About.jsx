import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons.jsx';
import { siteConfig } from '../config/siteConfig.js';
import { products } from '../data/products.js';
import { categories } from '../data/categories.js';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp.js';
import { smallImage, srcSet, handleImageError } from '../utils/images.js';
import { useSeo } from '../hooks/useSeo.js';
import './About.css';

export default function About() {
  const { about } = siteConfig;
  useSeo({ title: 'About', description: about.text[0] });

  return (
    <main id="main" className="page about-page">
      <div className="container about-page__inner">
        <div className="about-page__media">
          <img
            src={smallImage(about.image)}
            srcSet={srcSet(about.image)}
            sizes="(max-width: 900px) 92vw, 44vw"
            alt="A colourful assortment of handmade silk thread bangle sets"
            onError={handleImageError}
          />
        </div>
        <div className="about-page__copy">
          <p className="about-page__eyebrow">Our story</p>
          <h1 className="about-page__title">{about.title}</h1>
          {about.text.map((para, i) => (
            <p key={i} className={i === 0 ? 'about-page__lead' : 'about-page__text'}>{para}</p>
          ))}
          <dl className="about-page__stats">
            <div><dt>Handmade</dt><dd>100%</dd></div>
            <div><dt>Designs</dt><dd>{products.length}+</dd></div>
            <div><dt>Collections</dt><dd>{categories.length}</dd></div>
          </dl>
          <div className="about-page__actions">
            <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="about-page__wa">
              <WhatsAppIcon size={19} /> Chat with us on WhatsApp
            </a>
            <Link to="/shop" className="block-head__link">
              Browse all designs <ArrowRight size={15} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
