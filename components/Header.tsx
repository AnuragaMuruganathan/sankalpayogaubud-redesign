'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV, wa } from '@/lib/data';
import Icon from './Icon';
import { trapTab } from './trap';

export default function Header() {
  const path = usePathname();
  const home = path === '/';
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const headRef = useRef<HTMLElement>(null);

  // Highlight the section in view on the home page.
  useEffect(() => {
    if (!home) return setActive('');
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      trapTab(e, headRef.current);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className="site-header" ref={headRef}>
      <div className="bar">
        <Link href="/" className="brand" aria-label="Sankalpa Yoga Ubud, home">
          <img src="/img/logo.webp" alt="Sankalpa, yoga retreat and meditation center" width={520} height={125} />
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={href(n.id)} className={active === n.id ? 'is-active' : undefined}
              aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-solid head-cta" href={wa()} target="_blank" rel="noopener noreferrer">
          <Icon name="wa" size={18} /> Book a class
        </a>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </div>
      <div id="mobile-menu" className={`drawer${open ? ' is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={href(n.id)} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>
        <a className="btn btn-solid" href={wa()} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          <Icon name="wa" size={18} /> Book a class
        </a>
      </div>
    </header>
  );
}
