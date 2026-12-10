import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PACKAGES, wa } from '@/lib/data';
import Img, { ratio } from '@/components/Img';
import Icon from '@/components/Icon';
import Words from '@/components/Words';
import { PhotoStrip } from '@/components/Gallery';

export const dynamicParams = false;
export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PACKAGES.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.intro } : {};
}

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PACKAGES.find((x) => x.slug === slug);
  if (!p) notFound();
  const usd = p.prices.some((r) => r[2]);
  const portrait = ratio(p.cover) < 1;

  return (
    <>
      <section className="sec dt-hero pd-hero" aria-labelledby="pk-h">
        <div className={`mosaic${portrait ? '' : ' two'}`} style={{ gridTemplateColumns: portrait ? '1.1fr 1fr' : undefined }}>
          <div className="media" data-reveal="clip">
            <Img name={p.cover} alt={p.title} sizes="(min-width: 1024px) 1280px, 160vw" priority />
          </div>
          {portrait ? (
            <div className="mosaic" style={{ gridTemplateColumns: '1fr', gridTemplateRows: '1fr 1fr', height: '100%' }}>
              {p.photos.slice(0, 2).map((ph) => (
                <div className="media" data-reveal="clip" key={ph}><Img name={ph} alt={p.title} sizes="(min-width: 1024px) 1280px, 160vw" /></div>
              ))}
            </div>
          ) : (
            p.photos.slice(0, 2).map((ph) => (
              <div className="media" data-reveal="clip" key={ph}><Img name={ph} alt={p.title} sizes="(min-width: 1024px) 1280px, 160vw" /></div>
            ))
          )}
        </div>
        <div className="dt-copy">
          <Words as="h1" id="pk-h" text={p.title} />
          <p className="lede" data-reveal="fade">{p.intro}</p>
          <div className="facts" data-reveal="stagger">
            <div className="fact"><span>Starting from</span><strong>{p.from}</strong></div>
            {p.duration && <div className="fact"><span>Duration</span><strong>{p.duration}</strong></div>}
            <div className="fact"><span>Format</span><strong>Private experience</strong></div>
          </div>
          <ul className="ticks" data-reveal="stagger">
            {p.highlights.map((h) => (<li key={h}><Icon name="check" size={18} />{h}</li>))}
          </ul>
          <div className="btns" data-reveal="fade">
            <a className="btn btn-solid" href={wa(p.title)} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Book on WhatsApp</a>
            <a className="btn btn-line" href="/#packages">All packages <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </section>

      {p.itinerary ? (
        <>
          <section className="sec sand" aria-labelledby="plan-h">
            <div className="plan" style={{ height: '100%' }}>
              <div data-reveal="fade">
                <h2 id="plan-h">Your day</h2>
                <ul className="steps fill">{p.itinerary.map(([t, s]) => (<li key={t + s}><span>{t}</span><span>{s}</span></li>))}</ul>
              </div>
              <div data-reveal="fade">
                <h2>Price per person</h2>
                <PriceRows p={p} usd={usd} />
                {p.note && <p className="small">{p.note}</p>}
                <a className="btn btn-solid" href={wa(p.title)} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Check availability</a>
              </div>
              <div data-reveal="fade">
                <h2>Included</h2>
                <ul className="ticks one fill" style={{ flexGrow: p.include.length }}>{p.include.map((t) => (<li key={t}><Icon name="check" size={18} />{t}</li>))}</ul>
                <ul className="ticks one muted fill" style={{ flexGrow: p.exclude.length }}>{p.exclude.map((t) => (<li key={t}><Icon name="minus" size={18} />{t}</li>))}</ul>
              </div>
            </div>
          </section>

          <section className="sec photos" aria-labelledby="ph-h">
            <div className="sec-head">
              <Words id="ph-h" text="A glimpse of the day" />
              <a className="btn btn-line" href={wa(p.title)} target="_blank" rel="noopener noreferrer" data-reveal="fade"><Icon name="wa" size={18} /> Ask a question</a>
            </div>
            <PhotoStrip images={p.photos.slice(2, 8)} label={p.title} />
          </section>
        </>
      ) : (
        <section className="sec sand info-sec" aria-labelledby="plan-h">
          <div className="info">
            <div data-reveal="fade">
              <h2 id="plan-h">Price per person</h2>
              <PriceRows p={p} usd={usd} />
            </div>
            <div data-reveal="fade">
              <h2>Included</h2>
              <ul className="ticks one">{p.include.map((t) => (<li key={t}><Icon name="check" size={18} />{t}</li>))}</ul>
            </div>
            <div className="terms" data-reveal="fade">
              <h2>Not included</h2>
              <ul className="ticks one">{p.exclude.map((t) => (<li key={t}><Icon name="minus" size={18} />{t}</li>))}</ul>
              {p.note && <p>{p.note}</p>}
              <a className="btn btn-light" href={wa(p.title)} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Check availability</a>
            </div>
          </div>
          <div className="media info-photo" data-reveal="clip">
            <Img name={p.photos[2] ?? p.cover} alt={p.title} sizes="(min-width: 1024px) 1280px, 160vw" />
          </div>
        </section>
      )}
    </>
  );
}

function PriceRows({ p, usd }: { p: { prices: [string, string, string?][] }; usd: boolean }) {
  return (
    <ul className={`price-rows fill${usd ? ' usd' : ''}`}>
      {p.prices.map(([k, v, u]) => (
        <li key={k}><span>{k}</span><span>{v}</span>{usd && <span>{u}</span>}</li>
      ))}
    </ul>
  );
}
