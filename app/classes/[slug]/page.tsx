import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CLASSES, wa } from '@/lib/data';
import Img from '@/components/Img';
import Icon from '@/components/Icon';
import Words from '@/components/Words';

export const dynamicParams = false;
export function generateStaticParams() {
  return CLASSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CLASSES.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.intro } : {};
}

export default async function ClassPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CLASSES.find((x) => x.slug === slug);
  if (!c) notFound();
  const other = CLASSES.find((x) => x.slug !== c.slug)!;
  const cols = c.styles.length > 8 ? 5 : 4;

  return (
    <>
      <section className="sec dt-hero" aria-labelledby="cl-h">
        <div className="dt-copy">
          <Words as="h1" id="cl-h" text={c.title} />
          <p className="lede" data-reveal="fade">{c.intro}</p>
          <ul className="price-rows" data-reveal="stagger">
            {c.prices.map(([k, v]) => (<li key={k}><span>{k}</span><span>{v}</span></li>))}
          </ul>
          <ul className="ticks" data-reveal="stagger">
            {c.include.map((t) => (<li key={t}><Icon name="check" size={18} />{t}</li>))}
          </ul>
          <div className="btns" data-reveal="fade">
            <a className="btn btn-solid" href={wa(c.title)} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Book on WhatsApp</a>
            <Link className="btn btn-line" href={`/classes/${other.slug}`}>See {other.title.toLowerCase()} <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
        <div className="mosaic">
          {c.photos.slice(0, 3).map((p, k) => (
            <div className="media" data-reveal="clip" key={p}>
              <Img name={p} alt={`${c.title} at Sankalpa Yoga Ubud`} sizes="(min-width: 1024px) 1280px, 160vw" priority={k === 0} />
            </div>
          ))}
        </div>
      </section>

      <section className="sec sand styles" aria-labelledby="sty-h">
        <div className="sec-head">
          <Words id="sty-h" text={c.slug === 'regular' ? 'This week’s classes' : 'Choose your practice'} />
          <p className="lede" data-reveal="fade">
            {c.slug === 'regular' ? 'Every Tuesday and Saturday, morning and late afternoon.' : 'Any style below, at a time that suits you, for 60 or 90 minutes.'}
          </p>
        </div>
        <div className="sty-grid" style={{ ['--cols' as string]: cols }} data-reveal="stagger">
          {c.styles.map((s) => (
            <article className="sty" key={s.name}>
              <div className="media zoom"><Img name={s.img} alt={`${s.name} in the Sayan shala`} sizes="(min-width: 1024px) 640px, 160vw" /></div>
              <div className="sty-body">
                <h3>{s.name}{s.time && <small>{s.time}</small>}</h3>
                <p>{s.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec info-sec" aria-labelledby="price-h">
        <div className="info">
          <div data-reveal="fade">
            <h2 id="price-h">What to bring</h2>
            <ul className="ticks one">{c.bring.map((t) => (<li key={t}><Icon name="check" size={18} />{t}</li>))}</ul>
          </div>
          <div data-reveal="fade">
            <h2>Not included</h2>
            <ul className="ticks one muted">{c.exclude.map((t) => (<li key={t}><Icon name="minus" size={18} />{t}</li>))}</ul>
          </div>
          <div className="terms" data-reveal="fade">
            <div className="terms-top">
              <h2>Good to know</h2>
              <ul className="ticks one">{c.terms.map((t) => (<li key={t}><Icon name="check" size={18} />{t}</li>))}</ul>
            </div>
            <dl className="terms-when">
              {c.when.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
            <div className="terms-foot">
              <p className="terms-price"><small>from</small> {c.from} <small>{c.unit}</small></p>
              <a className="btn btn-light" href={wa(c.title)} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Reserve a spot</a>
            </div>
          </div>
        </div>
        <div className="media info-photo" data-reveal="clip">
          <Img name={c.photos[3]} alt={`${c.title} in the Sayan shala`} sizes="(min-width: 1024px) 1280px, 160vw" />
        </div>
      </section>
    </>
  );
}
