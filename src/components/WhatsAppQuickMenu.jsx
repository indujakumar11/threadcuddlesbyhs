import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, X } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons.jsx';
import { getQuickMessageLinks } from '../utils/whatsapp.js';
import './WhatsAppQuickMenu.css';

/**
 * WhatsApp button that opens a list of ready-made messages
 * (general enquiry, custom order, bulk, order status).
 *  - variant="dropdown": small panel under the button (header)
 *  - variant="sheet":    panel sliding up from the bottom (phone tab bar),
 *                        rendered at page level so it covers the whole screen
 * `renderTrigger` lets the caller draw its own button; it receives the props to spread.
 */
export default function WhatsAppQuickMenu({ variant = 'dropdown', className = '', renderTrigger }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const panelId = useId();
  const links = getQuickMessageLinks();
  const sheet = variant === 'sheet';

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onDown = (e) =>
      !rootRef.current?.contains(e.target) && !panelRef.current?.contains(e.target) && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const triggerProps = {
    type: 'button',
    'aria-expanded': open,
    'aria-controls': panelId,
    'aria-label': 'Chat with us on WhatsApp',
    onClick: () => setOpen((o) => !o),
  };

  const panel = (
    <div ref={panelRef} id={panelId} className="waq__panel" role="menu" aria-label="WhatsApp messages" hidden={!open}>
      <div className="waq__head">
        <WhatsAppIcon size={18} />
        <span>Chat with us on WhatsApp</span>
        {sheet && (
          <button type="button" className="waq__close" onClick={() => setOpen(false)} aria-label="Close">
            <X size={18} strokeWidth={1.6} />
          </button>
        )}
      </div>
      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <a role="menuitem" href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              {l.label}
              <ChevronRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div ref={rootRef} className={`waq waq--${variant} ${open ? 'is-open' : ''} ${className}`}>
      {renderTrigger ? (
        renderTrigger(triggerProps)
      ) : (
        <button {...triggerProps} className="waq__trigger">
          <WhatsAppIcon size={26} />
        </button>
      )}
      {sheet
        ? createPortal(
            <div className={`waq waq--sheet ${open ? 'is-open' : ''}`}>
              <div className="waq__backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
              {panel}
            </div>,
            document.body
          )
        : panel}
    </div>
  );
}
