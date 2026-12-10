import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARTICLES, wa, isoDate } from '@/lib/data';
import Img from '@/components/Img';
import Icon from '@/components/Icon';
import Words from '@/components/Words';

export const dynamicParams = false;
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = ARTICLES.filter((x) => x.slug !== a.slug);

  return (
    <>
      <section className="sec dt-hero" aria-labelledby="ar-h">
        <div className="dt-copy">
          <Words as="h1" id="ar-h" text={a.title} />
          <p className="jr-date" data-reveal="fade">Sankalpa Yoga Ubud, <time dateTime={isoDate(a.date)}>{a.date}</time></p>
          <p className="lede" data-reveal="fade">{a.lead}</p>
          <ul className="toc" data-reveal="stagger" aria-label="In this article">
            {a.points.slice(0, 3).map((p) => (<li key={p.h}><Icon name="check" size={18} />{p.h}</li>))}
          </ul>
          <div className="btns" data-reveal="fade">
            <a className="btn btn-solid" href={wa()} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Book a class</a>
            <a className="btn btn-line" href="/#journal">All articles <Icon name="arrow" size={18} /></a>
          </div>
        </div>
        <div className="media" data-reveal="clip">
          <Img name={a.img} alt={a.title} sizes="(min-width: 1024px) 1280px, 160vw" priority />
        </div>
      </section>

      <section className="sec sand points" aria-labelledby="pt-h">
        <div className="media pt-photo" data-reveal="clip">
          <Img name={a.img2} alt="Practice at Sankalpa Yoga Ubud" sizes="(min-width: 1024px) 1280px, 160vw" />
        </div>
        <div className="pt-side">
          <Words id="pt-h" text="In short" />
          <div className="pt-list" data-reveal="stagger">
            {a.points.map((p) => (
              <article className="pt" key={p.h}>
                <h3>{p.h}</h3>
                <p>{p.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec more" aria-labelledby="more-h">
        <Words id="more-h" text="Keep reading" />
        <div className="more-grid">
          {others.map((o) => (
            <Link key={o.slug} href={`/journal/${o.slug}`} className="jr-card">
              <div className="media" data-reveal="clip"><Img name={o.img} alt={o.title} sizes="(min-width: 1024px) 1280px, 160vw" /></div>
              <div className="jr-body">
                <time className="jr-date" dateTime={isoDate(o.date)}>{o.date}</time>
                <h3>{o.title}</h3>
                <p>{o.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
