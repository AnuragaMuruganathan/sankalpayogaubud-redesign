import manifest from '@/lib/images.json';

type Entry = { w: number[]; r: number };
const M = manifest as Record<string, Entry>;

export function imgSrc(name: string, want = 1280) {
  const e = M[name];
  if (!e) return '';
  const w = e.w.find((x) => x >= want) ?? e.w[e.w.length - 1];
  return name === 'logo' ? '/img/logo.webp' : `/img/${name}-${w}.webp`;
}

export function ratio(name: string) {
  return M[name]?.r ?? 1.5;
}

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  pos?: string;
  style?: React.CSSProperties;
};

/** Pre-sized local WebP with srcset. No Vercel image optimisation involved. */
export default function Img({ name, alt, sizes = '100vw', className, priority, pos, style }: Props) {
  const e = M[name];
  if (!e) return null;
  const big = e.w[e.w.length - 1];
  const h = Math.round(big / e.r);
  return (
    <img
      src={imgSrc(name, big)}
      srcSet={e.w.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={big}
      height={h}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ objectPosition: pos, ...style }}
    />
  );
}
