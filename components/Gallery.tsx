'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import Img from './Img';
import Icon from './Icon';
import { trapTab } from './trap';

export type Photo = { img: string; alt: string };

/** Two image rows drifting in opposite directions; any photo opens a lightbox. No counters. */
export function Marquee({ items }: { items: Photo[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className="mq">
        {rows.map((row, r) => (
          <div className={`mq-row${r ? ' rev' : ''}`} key={r}>
            <div className="mq-track">
              {[...row, ...row].map((ph, k) => {
                const idx = r * half + (k % row.length);
                const dup = k >= row.length;
                return (
                  <button key={k} className="mq-item" onClick={() => setOpen(idx)} tabIndex={dup ? -1 : 0}
                    aria-hidden={dup || undefined} aria-label={dup ? undefined : `Open photo: ${ph.alt}`}>
                    <Img name={ph.img} alt={dup ? '' : ph.alt} sizes="(min-width: 1024px) 640px, 90vw" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Lightbox images={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}

export function Lightbox({ images, index, onClose, onIndex }: {
  images: Photo[]; index: number | null; onClose: () => void; onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const go = useCallback((d: number) => {
    if (index === null) return;
    onIndex((index + d + images.length) % images.length);
  }, [index, images.length, onIndex]);

  useEffect(() => {
    if (index === null) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.classList.add('menu-open');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      trapTab(e, boxRef.current);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
      prev?.focus();
    };
  }, [index, go, onClose]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div ref={boxRef} className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} className="lb-img" initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <Img name={images[index].img} alt={images[index].alt} sizes="90vw" priority />
            </motion.div>
          </AnimatePresence>
          <button ref={closeRef} className="lb-btn lb-close" onClick={onClose} aria-label="Close"><Icon name="close" size={22} /></button>
          <button className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo"><Icon name="left" size={22} /></button>
          <button className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo"><Icon name="right" size={22} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Static photo strip used on detail pages, opening the same lightbox. */
export function PhotoStrip({ images, label }: { images: string[]; label: string }) {
  const items: Photo[] = images.map((img, k) => ({ img, alt: `${label}, photo ${k + 1} of ${images.length}` }));
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className="strip" data-reveal="stagger" style={{ ['--n' as string]: images.length }}>
        {images.map((name, k) => (
          <button key={name} className="strip-item" onClick={() => setOpen(k)} aria-label={`Open ${items[k].alt}`}>
            <Img name={name} alt={items[k].alt} sizes="(min-width: 1024px) 1280px, 160vw" />
          </button>
        ))}
      </div>
      <Lightbox images={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
