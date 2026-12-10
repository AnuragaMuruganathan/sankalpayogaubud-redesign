'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import type { Pkg } from '@/lib/data';
import Img from './Img';
import Icon from './Icon';

/** Editorial index of the packages: hovering or focusing a title swaps the cover beside it.
 *  On touch-size screens each row carries its own thumbnail instead of the shared cover. */
export default function PackageIndex({ items }: { items: Pkg[] }) {
  const [i, setI] = useState(0);
  const p = items[i];
  const still = useReducedMotion();
  return (
    <div className="pk-grid">
      <ul className="pk-list" data-reveal="stagger">
        {items.map((it, k) => (
          <li key={it.slug}>
            <Link
              href={`/packages/${it.slug}`}
              className={`pk-item${k === i ? ' is-on' : ''}`}
              onMouseEnter={() => setI(k)}
              onFocus={() => setI(k)}
            >
              <span className="pk-thumb" aria-hidden="true"><Img name={it.cover} alt="" sizes="72px" /></span>
              <span className="pk-name">{it.title}</span>
              <span className="pk-from">from {it.from}</span>
              <Icon name="arrow" size={20} className="pk-arrow" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="pk-stage" data-reveal="clip">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={p.slug}
            className="pk-photo"
            initial={still ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={still ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: still ? 0.2 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <Img name={p.cover} alt={p.title} sizes="(min-width: 1024px) 1280px, 160vw" />
          </motion.div>
        </AnimatePresence>
        <div className="pk-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.slug} initial={{ opacity: 0, y: still ? 0 : 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: still ? 0 : -6 }} transition={{ duration: 0.3 }}>
              <p className="pk-short">{p.short}</p>
              <div className="pk-meta">
                {p.duration && <span><Icon name="clock" size={16} /> {p.duration}</span>}
                <span>from {p.from} / person</span>
              </div>
            </motion.div>
          </AnimatePresence>
          <Link href={`/packages/${p.slug}`} className="btn btn-light">View package <Icon name="arrow" size={18} /></Link>
        </div>
      </div>
    </div>
  );
}
