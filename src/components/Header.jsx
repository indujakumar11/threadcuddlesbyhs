import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import Logo from './Logo.jsx';
import WhatsAppQuickMenu from './WhatsAppQuickMenu.jsx';
import { WhatsAppIcon } from './BrandIcons.jsx';
import { categories } from '../data/categories.js';
import { styles, colours } from '../data/collections.js';
import { getCustomOrderWhatsAppUrl, getGeneralWhatsAppUrl } from '../utils/whatsapp.js';
import './Header.css';

/** Main menu — used by the desktop nav and the phone menu. */
export const MENU = [
  {
    label: 'Shop by Category',
    children: [
      { label: 'Shop All', to: '/shop' },
      ...categories.map((c) => ({ label: c.name, to: `/shop?category=${c.slug}` })),
    ],
  },
  { label: 'Shop by Style', children: styles.map((s) => ({ label: s.name, to: `/shop?style=${s.slug}` })) },
  {
    label: 'Shop by Colour',
    children: colours.map((c) => ({ label: c.name, to: `/shop?colour=${c.slug}`, swatch: c.swatch })),
  },
  { label: 'New Arrivals', to: '/shop?list=new', badge: 'New!' },
  { label: 'Custom Orders', href: getCustomOrderWhatsAppUrl(), badge: 'Enquire Now' },
  { label: 'About', to: '/about' },
];

function MenuLink({ item, className, onClick, children }) {
  const body = children ?? item.label;
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {body}
      </a>
    );
  }
  return (
    <Link to={item.to} className={className} onClick={onClick}>
      {body}
    </Link>
  );
}

const Swatch = ({ value }) => <span className="swatch" style={{ background: value }} aria-hidden="true" />;

/** Desktop dropdown: opens on hover, click or keyboard; closes on Escape / outside click. */
function NavDropdown({ item, open, setOpen }) {
  const ref = useRef(null);
  const timer = useRef();
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, setOpen]);
  const enter = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    timer.current = setTimeout(() => setOpen(false), 120);
  };
  return (
    <li
      ref={ref}
      className={`nav-dd ${open ? 'is-open' : ''}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          ref.current?.querySelector('button')?.focus();
        }
      }}
    >
      <button type="button" className="header__link" aria-expanded={open} onClick={() => setOpen(!open)}>
        {item.label}
        <ChevronDown size={14} strokeWidth={1.6} aria-hidden="true" />
      </button>
      <ul className="nav-dd__panel" hidden={!open}>
        {item.children.map((c) => (
          <li key={c.label}>
            <MenuLink item={c} className="nav-dd__link" onClick={() => setOpen(false)}>
              {c.swatch && <Swatch value={c.swatch} />}
              {c.label}
            </MenuLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Header({ hideOnMobile = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // phone menu
  const [level, setLevel] = useState(null); // phone sub-menu index
  const [dd, setDd] = useState(null); // open desktop dropdown index
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  const headerRef = useRef(null);
  const [menuTop, setMenuTop] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close everything whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setLevel(null);
    setDd(null);
    setSearchOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (open && headerRef.current) setMenuTop(headerRef.current.getBoundingClientRect().bottom);
    if (!open) setLevel(null);
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [searchOpen]);

  // Lets other components open search.
  useEffect(() => {
    const openSearch = () => setSearchOpen(true);
    window.addEventListener('tc:open-search', openSearch);
    return () => window.removeEventListener('tc:open-search', openSearch);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/shop?q=${encodeURIComponent(term)}` : '/shop');
    setQ('');
  };

  const isActive = (item) => {
    const here = location.pathname + location.search;
    if (item.children) return item.children.some((c) => c.to && c.to !== '/shop' && here === c.to);
    return item.to && here === item.to;
  };

  const sub = level !== null ? MENU[level] : null;

  return (
    <header
      ref={headerRef}
      className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''} ${hideOnMobile ? 'header--hide-mobile' : ''}`}
    >
      <div className="container header__top">
        <div className="header__side">
          <button
            type="button"
            className="header__icon header__toggle"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} strokeWidth={1.4} /> : <Menu size={24} strokeWidth={1.4} />}
          </button>
          <button type="button" className="header__icon header__search-btn" onClick={() => setSearchOpen(true)} aria-label="Search products">
            <Search size={20} strokeWidth={1.5} />
          </button>
        </div>

        <Link to="/" className="header__logo" aria-label="Thread Cuddles by HS — home">
          <Logo />
        </Link>

        <div className="header__side header__side--right">
          <button type="button" className="header__icon header__search-mobile" onClick={() => setSearchOpen(true)} aria-label="Search products">
            <Search size={22} strokeWidth={1.5} />
          </button>
          <WhatsAppQuickMenu />
        </div>
      </div>

      <nav className="header__nav" aria-label="Main">
        <ul className="container header__nav-list">
          {MENU.map((item, i) =>
            item.children ? (
              <NavDropdown key={item.label} item={item} open={dd === i} setOpen={(v) => setDd((cur) => (v ? i : cur === i ? null : cur))} />
            ) : (
              <li key={item.label}>
                <MenuLink item={item} className={`header__link ${isActive(item) ? 'is-active' : ''}`}>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                  {item.label}
                </MenuLink>
              </li>
            )
          )}
        </ul>
      </nav>

      {/* Search overlay */}
      <div className={`search ${searchOpen ? 'is-open' : ''}`} aria-hidden={!searchOpen} inert={searchOpen ? undefined : ''}>
        <form className="container search__form" role="search" onSubmit={submitSearch}>
          <Search size={20} strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="site-search" className="visually-hidden">Search by product name or ID</label>
          <input
            id="site-search"
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search bangles, brooches… or a product ID like BGL005"
            autoComplete="off"
            enterKeyHint="search"
          />
          <button type="submit" className="btn btn--primary btn--sm">Search</button>
          <button type="button" className="header__icon" onClick={() => setSearchOpen(false)} aria-label="Close search">
            <X size={20} strokeWidth={1.5} />
          </button>
        </form>
      </div>

      {/* Phone menu: full screen, with a second level for each "Shop by…" group */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        style={{ top: menuTop, height: `calc(100dvh - ${menuTop}px)` }}
        aria-hidden={!open}
        inert={open ? undefined : ''}
      >
        <div className={`mobile-menu__levels ${sub ? 'is-sub' : ''}`}>
          <nav className="mobile-menu__level" aria-label="Menu" inert={sub ? '' : undefined}>
            {MENU.map((item, i) =>
              item.children ? (
                <button type="button" key={item.label} className="mobile-menu__link" onClick={() => setLevel(i)}>
                  {item.label}
                  <ArrowRight size={22} strokeWidth={1.3} aria-hidden="true" />
                </button>
              ) : (
                <MenuLink key={item.label} item={item} className="mobile-menu__link">
                  <span>
                    {item.label}
                    {item.badge && <span className="nav-badge nav-badge--inline">{item.badge}</span>}
                  </span>
                </MenuLink>
              )
            )}
          </nav>
          <nav className="mobile-menu__level" aria-label={sub?.label ?? 'Sub menu'} inert={sub ? undefined : ''}>
            {sub && (
              <>
                <button type="button" className="mobile-menu__back" onClick={() => setLevel(null)}>
                  <ArrowLeft size={20} strokeWidth={1.4} aria-hidden="true" /> {sub.label}
                </button>
                {sub.children.map((c) => (
                  <MenuLink key={c.label} item={c} className="mobile-menu__link mobile-menu__link--sub">
                    <span>
                      {c.swatch && <Swatch value={c.swatch} />}
                      {c.label}
                    </span>
                  </MenuLink>
                ))}
              </>
            )}
          </nav>
        </div>
        <div className="mobile-menu__foot">
          <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="mobile-menu__wa">
            <WhatsAppIcon size={20} /> Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
