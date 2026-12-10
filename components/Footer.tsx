import Link from 'next/link';
import { NAV, SITE } from '@/lib/data';
import FooterHeight from './FooterHeight';

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <FooterHeight />
      <div className="foot-row">
        <Link href="/" className="foot-brand" aria-label="Sankalpa Yoga Ubud, home">
          <img src="/img/logo-light.webp" alt="Sankalpa, yoga retreat and meditation center" width={520} height={125} loading="lazy" />
        </Link>
        <nav className="foot-nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`/#${n.id}`}>{n.label}</a>
          ))}
        </nav>
      </div>
      <div className="foot-row foot-meta">
        <p>© 2026 {SITE.name}. All rights reserved.</p>
        <p>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </div>
    </footer>
  );
}
