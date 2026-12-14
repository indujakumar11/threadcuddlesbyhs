import CollectionTiles, { ColourChips } from '../components/CollectionTiles.jsx';
import { categories } from '../data/categories.js';
import { styles, colours } from '../data/collections.js';
import { products, filterProducts } from '../data/products.js';
import { asset } from '../utils/asset.js';
import { useSeo } from '../hooks/useSeo.js';
import './Categories.css';

/** All the ways to browse, on one page (the phone tab bar's "Collections"). */
export default function Categories() {
  useSeo({
    title: 'Collections',
    description: 'Browse Thread Cuddles by HS by category, style and colour — silk thread bangles, kundan, brooches, saree pins and hair accessories.',
  });

  const groups = [
    {
      title: 'Shop by Category',
      items: [
        ...categories.map((c) => ({ label: c.name, to: `/shop?category=${c.slug}`, image: c.image, count: filterProducts({ category: c.slug }).length })),
        { label: 'Shop All', to: '/shop', image: asset('images/bangles/img_6584.webp'), count: products.length },
      ],
    },
    {
      title: 'Shop by Style',
      items: styles
        .map((s) => ({ label: s.name, to: `/shop?style=${s.slug}`, image: s.image, count: filterProducts({ style: s.slug }).length }))
        .filter((t) => t.count > 0),
    },
    {
      title: 'Picks',
      items: [
        { label: 'New Arrivals ✨', to: '/shop?list=new', image: asset('images/bangles/img_6575.webp'), count: filterProducts({ list: 'new' }).length },
        { label: 'Best Sellers 🔥', to: '/shop?list=bestsellers', image: asset('images/bangles/img_6552.webp'), count: filterProducts({ list: 'bestsellers' }).length },
      ],
    },
  ];
  const colourChips = colours
    .map((c) => ({ label: c.name, to: `/shop?colour=${c.slug}`, swatch: c.swatch, count: filterProducts({ colour: c.slug }).length }))
    .filter((c) => c.count > 0);

  return (
    <main id="main" className="page collections">
      <div className="container">
        <h1 className="collections__title">Collections</h1>
        {groups.map((g) => (
          <section key={g.title} className="collections__group" aria-label={g.title}>
            <h2 className="block-head__title">{g.title}</h2>
            <CollectionTiles items={g.items} />
          </section>
        ))}
        <section className="collections__group" aria-label="Shop by Colour">
          <h2 className="block-head__title">Shop by Colour</h2>
          <ColourChips items={colourChips} />
        </section>
      </div>
    </main>
  );
}
