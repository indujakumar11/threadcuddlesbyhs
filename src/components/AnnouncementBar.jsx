import { siteConfig } from '../config/siteConfig.js';
import './AnnouncementBar.css';

/** Dark strip at the top of every page; the messages scroll past continuously. */
export default function AnnouncementBar() {
  const messages = siteConfig.announcements ?? [];
  if (!messages.length) return null;
  // Repeated so the strip is always full; the second half is a copy for a seamless loop.
  const run = Array.from({ length: 4 }, () => messages).flat();
  const group = (hidden) => (
    <div className="announce__group" aria-hidden={hidden || undefined}>
      {run.map((m, i) => (
        <span key={i} className="announce__msg">
          {m}
          <span className="announce__dot" aria-hidden="true">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="announce" role="region" aria-label="Announcements">
      <p className="visually-hidden">{messages.join(' · ')}</p>
      <div className="announce__track" aria-hidden="true">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
