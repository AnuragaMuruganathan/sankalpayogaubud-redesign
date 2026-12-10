import { createElement, Fragment } from 'react';

/** Heading whose words rise inside their own line box (no overflow outside the heading). */
export default function Words({
  as = 'h2',
  text,
  className,
  id,
}: {
  as?: 'h1' | 'h2' | 'h3';
  text: string;
  className?: string;
  id?: string;
}) {
  const words = text.split(' ');
  return createElement(
    as,
    { className, id, 'data-reveal': 'words', 'aria-label': text },
    words.map((w, i) => (
      <Fragment key={i}>
        <span className="w" aria-hidden="true"><span className="wi">{w}</span></span>
        {i < words.length - 1 ? ' ' : null}
      </Fragment>
    )),
  );
}
