'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Img, { imgSrc } from './Img';

type Slide = { img: string; alt: string; pos: string };

/** Crossfading hero photos with a slow zoom. No counters, no play/pause controls. */
export default function HeroSlides({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') setI((v) => (v + 1) % slides.length);
    }, 6500);
    return () => clearInterval(t);
  }, [reduce, slides.length]);

  return (
    <div className="hero-media" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="hero-slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.div
            className="hero-zoom"
            initial={{ scale: reduce ? 1 : 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: 'linear' }}
          >
            <Img name={slides[i].img} alt="" sizes="(max-width: 1023px) 300vw, 100vw" priority={i === 0} pos={slides[i].pos} />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      {/* Warm the cache for the next slide so the crossfade never shows a blank frame. */}
      <link rel="prefetch" as="image" href={imgSrc(slides[(i + 1) % slides.length].img, 1920)} />
    </div>
  );
}
