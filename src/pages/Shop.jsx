import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { filterProducts } from '../data/products.js';
import { categories, getCategoryBySlug } from '../data/categories.js';
import { styles, colours, lists, getStyleBySlug, getColourBySlug } from '../data/collections.js';
import { useSeo } from '../hooks/useSeo.js';
import './Shop.css';

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'new', label: 'Newest first' },
  { value: 'az', label: 'Name, A–Z' },
  { value: 'za', label: 'Name, Z–A' },
];

const FILTER_KEYS = ['list', 'category', 'style', 'colour', 'q'];

function sortProducts(list, sort) {
  const out = [...list];
  if (sort === 'az') out.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'za') out.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === 'new') out.sort((a, b) => Number(Boolean(b.newArrival)) - Number(Boolean(a.newArrival)));
  if (sort === 'featured') out.sort((a, b) => Number(Boolean(b.featured || b.popular)) - Number(Boolean(a.featured || a.popular)));
  return out;
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const f = Object.fromEntries(FILTER_KEYS.map((k) => [k, params.get(k) || undefined]));
  f.query = f.q; // filterProducts() calls the search text `query`
  const sort = params.get('sort') || 'featured';
  const [drawer, setDrawer] = useState(false);

  const category = getCategoryBySlug(f.category);
  const style = getStyleBySlug(f.style);
  const colour = getColourBySlug(f.colour);
  const list = lists[f.list];

  const title = list
    ? `${list.name} ${list.emoji}`
    : [colour?.name, style?.name, category?.name ?? 'Designs'].filter(Boolean).join(' ').replace(/^Designs$/, 'All Designs');

  useSeo({
    title: list?.name ?? (title === 'All Designs' ? 'Shop all designs' : title),
    description: category?.description ?? 'Browse every handmade bangle, hair accessory and saree pin by Thread Cuddles by HS.',
  });

  const results = useMemo(() => sortProducts(filterProducts(f), sort), [params]); // eslint-disable-line react-hooks/exhaustive-deps

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    setParams(next);
  };
  const clearAll = () => setParams(sort !== 'featured' ? { sort } : {});

  // lock page scroll while the phone filter panel is open
  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setDrawer(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawer]);

  const groups = [
    { key: 'category', label: 'Category', options: categories.map((c) => ({ value: c.slug, label: c.name })) },
    { key: 'style', label: 'Style', options: styles.map((s) => ({ value: s.slug, label: s.name })) },
    { key: 'colour', label: 'Colour', options: colours.map((c) => ({ value: c.slug, label: c.name, swatch: c.swatch })) },
  ];

  const active = [
    list && { key: 'list', label: list.name },
    category && { key: 'category', label: category.name },
    style && { key: 'style', label: style.name },
    colour && { key: 'colour', label: colour.name },
    f.q && { key: 'q', label: `“${f.q}”` },
  ].filter(Boolean);

  const filters = (
    <div className="filters">
      {groups.map((g) => (
        <fieldset key={g.key} className="filters__group">
          <legend>{g.label}</legend>
          <ul>
            {g.options.map((o) => {
              const count = filterProducts({ ...f, [g.key]: o.value }).length;
              const on = f[g.key] === o.value;
              return (
                <li key={o.value}>
                  <button
                    type="button"
                    className={`filters__opt ${on ? 'is-on' : ''}`}
                    aria-pressed={on}
                    disabled={!count && !on}
                    onClick={() => setParam(g.key, o.value)}
                  >
                    <span className="filters__box" aria-hidden="true" />
                    {o.swatch && <span className="swatch" style={{ background: o.swatch }} aria-hidden="true" />}
                    <span className="filters__name">{o.label}</span>
                    <span className="filters__count">({count})</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );

  const sortSelect = (id) => (
    <label className="shop__sort" htmlFor={id}>
      <span>Sort by:</span>
      <select id={id} value={sort} onChange={(e) => setParam('sort', e.target.value === 'featured' ? '' : e.target.value)}>
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
    </label>
  );

  return (
    <main id="main" className="page shop">
      <div className="container">
        <h1 className="shop__title">{title}</h1>

        <div className="shop__layout">
          <aside className="shop__sidebar" aria-label="Filters">
            <p className="shop__filter-label">Filter:</p>
            {filters}
          </aside>

          <div className="shop__main">
            <div className="shop__bar">
              <button type="button" className="shop__filter-btn" onClick={() => setDrawer(true)}>
                <SlidersHorizontal size={18} strokeWidth={1.5} /> Filter and sort
              </button>
              <div className="shop__bar-right">
                {sortSelect('sort-desktop')}
                <span className="shop__count" aria-live="polite">
                  {results.length} {results.length === 1 ? 'product' : 'products'}
                </span>
              </div>
            </div>

            {active.length > 0 && (
              <div className="shop__active">
                {active.map((a) => (
                  <button key={a.key} type="button" className="shop__chip" onClick={() => setParam(a.key, '')} aria-label={`Remove filter ${a.label}`}>
                    {a.label} <X size={14} strokeWidth={1.8} />
                  </button>
                ))}
                <button type="button" className="shop__clear" onClick={clearAll}>Clear all</button>
              </div>
            )}

            {results.length > 0 ? (
              <ul className="shop__grid" key={params.toString()}>
                {results.map((p, i) => (
                  <li key={p.id} className="shop__item" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                    <ProductCard product={p} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="shop__empty">
                <h2>No pieces found</h2>
                <p>Try removing a filter — or ask us on WhatsApp, we love custom requests.</p>
                <div className="shop__empty-actions">
                  <button type="button" className="btn btn--outline" onClick={clearAll}>Clear filters</button>
                  <WhatsAppButton label="Ask on WhatsApp" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Phone filter panel */}
      <div className={`shop-drawer ${drawer ? 'is-open' : ''}`} aria-hidden={!drawer} inert={drawer ? undefined : ''}>
        <div className="shop-drawer__backdrop" onClick={() => setDrawer(false)} />
        <div className="shop-drawer__panel" role="dialog" aria-modal="true" aria-label="Filter and sort">
          <div className="shop-drawer__head">
            <strong>Filter and sort</strong>
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters">
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>
          <div className="shop-drawer__body">
            {sortSelect('sort-mobile')}
            {filters}
          </div>
          <div className="shop-drawer__foot">
            <button type="button" className="btn btn--outline" onClick={clearAll}>Clear all</button>
            <button type="button" className="btn btn--primary" onClick={() => setDrawer(false)}>
              Show {results.length} {results.length === 1 ? 'product' : 'products'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
