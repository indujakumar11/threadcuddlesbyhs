import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons.jsx';
import WhatsAppQuickMenu from './WhatsAppQuickMenu.jsx';
import './MobileTabBar.css';

/** Sticky bottom navigation for phones. Hidden on product pages (they have their own enquiry bar). */
export default function MobileTabBar() {
  const { pathname, search } = useLocation();
  if (pathname.startsWith('/product/')) return null;
  const isNew = pathname === '/shop' && new URLSearchParams(search).get('list') === 'new';
  const tab = (to, label, Icon, active) => (
    <Link to={to} className={`tabbar__item ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
      <Icon size={21} strokeWidth={1.5} />
      <span>{label}</span>
    </Link>
  );
  return (
    <nav className="tabbar" aria-label="Quick navigation">
      {tab('/', 'Home', Home, pathname === '/')}
      {tab('/categories', 'Collections', LayoutGrid, pathname === '/categories')}
      {tab('/shop?list=new', 'New', Sparkles, isNew)}
      <WhatsAppQuickMenu
        variant="sheet"
        className="tabbar__wa"
        renderTrigger={(props) => (
          <button {...props} className="tabbar__item tabbar__item--wa">
            <WhatsAppIcon size={21} />
            <span>WhatsApp</span>
          </button>
        )}
      />
    </nav>
  );
}
