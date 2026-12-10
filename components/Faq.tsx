'use client';

import { useId, useState } from 'react';
import Icon from './Icon';

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="faq-list" data-reveal="stagger">
      {items.map((it, k) => {
        const on = open === k;
        return (
          <div className={`faq-item${on ? ' is-open' : ''}`} key={k}>
            <h3>
              <button aria-expanded={on} aria-controls={`${id}-${k}`} id={`${id}-b${k}`}
                onClick={() => setOpen(on ? -1 : k)}>
                <span>{it.q}</span>
                <Icon name={on ? 'minus' : 'plus'} size={20} />
              </button>
            </h3>
            <div className="faq-a" id={`${id}-${k}`} role="region" aria-labelledby={`${id}-b${k}`} inert={!on}>
              <div><p>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
