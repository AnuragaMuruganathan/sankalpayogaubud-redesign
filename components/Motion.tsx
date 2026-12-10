'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll reveals driven by data-reveal attributes. Only transform, opacity and clip-path
 * are animated, every element stays inside its own section, and each plays once.
 * Initial hidden states live in CSS under html.motion, so nothing flashes before hydration.
 */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motionReady = '1';
    if (!root.classList.contains('motion')) return;

    const ctx = gsap.context(() => {
      const ease = 'power3.out';
      const at = (el: Element) => ({ trigger: el, start: 'top 92%', once: true });

      gsap.utils.toArray<HTMLElement>('[data-reveal="words"]').forEach((el) => {
        const inHero = !!el.closest('.hero');
        gsap.to(el.querySelectorAll('.wi'), {
          y: 0, duration: 0.9, ease, stagger: 0.06, delay: inHero ? 0.15 : 0,
          scrollTrigger: inHero ? undefined : at(el),
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        const inHero = !!el.closest('.hero');
        gsap.to(el, {
          opacity: 1, y: 0, duration: 0.7, ease, delay: inHero ? 0.55 : 0.05,
          scrollTrigger: inHero ? undefined : at(el),
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.out', scrollTrigger: at(el) });
        const img = el.querySelector('img');
        if (img) gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power3.out', scrollTrigger: at(el) });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
        gsap.to(el.children, { opacity: 1, y: 0, duration: 0.6, ease, stagger: 0.07, scrollTrigger: at(el) });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [path]);

  return null;
}
