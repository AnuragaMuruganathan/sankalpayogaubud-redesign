import Link from 'next/link';
import { ARTICLES, CLASSES, FAQ, GALLERY, HERO_SLIDES, PACKAGES, PILLARS, SITE, TIMETABLE, isoDate, wa } from '@/lib/data';
import Img from '@/components/Img';
import Icon from '@/components/Icon';
import Words from '@/components/Words';
import HeroSlides from '@/components/HeroSlides';
import PackageIndex from '@/components/PackageIndex';
import Faq from '@/components/Faq';
import { Marquee } from '@/components/Gallery';
import MapEmbed from '@/components/MapEmbed';

export default function Home() {
  const [regular, priv] = CLASSES;
  const [feature, ...rest] = ARTICLES;
  return (
    <>
      <section id="home" className="hero" aria-label="Welcome">
        <HeroSlides slides={HERO_SLIDES} />
        <div className="hero-shade" />
        <div className="hero-copy">
          <Words as="h1" text="Awaken your spirit in the heart of Ubud" />
          <p data-reveal="fade">Yoga, healing and Balinese rituals that restore balance, peace and connection within yourself.</p>
          <div className="btns" data-reveal="fade">
            <a className="btn btn-solid" href={wa()} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" size={18} /> Book your class
            </a>
            <a className="btn btn-ghost" href="#packages">Explore packages <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </section>

      <section id="classes" className="sec classes" aria-labelledby="classes-h">
        <div className="cl-text">
          <Words id="classes-h" text="Practice anytime, at your own pace." />
          <p className="lede" data-reveal="fade">Small group classes every Tuesday and Saturday, or a private session shaped around you.</p>
          <div className="tt" data-reveal="stagger">
            {TIMETABLE.map((d) => (
              <div className="tt-day" key={d.day}>
                <h3>{d.day}</h3>
                <ul>
                  {d.rows.map(([t, c]) => (
                    <li key={t}><span>{t}</span><span>{c}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="cl-cards">
          {[
            { c: regular, line: 'Drop-in, 3-class and 5-class cards', img: 'i65', pos: '40% 50%' },
            { c: priv, line: 'One-to-one or groups of up to 15', img: 'i74', pos: '55% 50%' },
          ].map(({ c, line, img, pos }) => (
            <Link key={c.slug} href={`/classes/${c.slug}`} className="cl-card">
              <div className="media" data-reveal="clip">
                <Img name={img} alt={c.title} sizes="(min-width: 1024px) 1280px, 160vw" pos={pos} />
              </div>
              <div className="cl-info">
                <h3>{c.title}</h3>
                <p>{line}</p>
                <div className="cl-price"><span>from {c.from}</span><Icon name="arrow" size={22} /></div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="studio" className="sec sand studio" aria-labelledby="studio-h">
        <Words id="studio-h" text="More than a class, a mindful journey." className="st-head" />
        <div className="st-intro" data-reveal="fade">
          <p className="lede">A sanctuary in Sayan to align your intention, body and mind through yoga, meditation and healing.</p>
          <a className="btn btn-line" href={wa()} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Contact us</a>
        </div>
        <div className="media st-a" data-reveal="clip">
          <Img name="i70" alt="Students practising in the open timber shala" sizes="(min-width: 1024px) 1280px, 160vw" pos="50% 60%" />
        </div>
        <div className="media st-b" data-reveal="clip">
          <Img name="i66" alt="Low lunge class with jungle views through the shala windows" sizes="(min-width: 1024px) 1280px, 160vw" pos="38% 50%" />
        </div>
        <ul className="st-pillars" data-reveal="stagger">
          {PILLARS.map((p) => (
            <li key={p.t}><h3>{p.t}</h3><p>{p.d}</p></li>
          ))}
        </ul>
      </section>

      <section id="packages" className="sec dark packages" aria-labelledby="packages-h">
        <div className="pk-head">
          <Words id="packages-h" text="Designed for body, mind and peace." />
          <p className="lede" data-reveal="fade">Private day journeys pairing yoga with Bali’s rituals, food and landscapes.</p>
        </div>
        <PackageIndex items={PACKAGES} />
      </section>

      <section id="gallery" className="sec gallery" aria-labelledby="gallery-h">
        <div className="ga-head">
          <Words id="gallery-h" text="Moments from the shala" />
          <p className="lede" data-reveal="fade">Classes, rituals and quiet mornings in Sayan. Select any photo to view it larger.</p>
        </div>
        <Marquee items={GALLERY} />
      </section>

      <section id="faq" className="sec sand faq" aria-labelledby="faq-h">
        <div className="media faq-photo" data-reveal="clip">
          <Img name="i20" alt="Sound healing with singing bowls" sizes="(min-width: 1024px) 1280px, 160vw" pos="50% 50%" />
        </div>
        <div className="faq-side">
          <Words id="faq-h" text="Frequently asked questions" />
          <Faq items={FAQ} />
          <div className="faq-ask" data-reveal="fade">
            <p>Still have a question?</p>
            <a className="btn btn-solid" href={wa()} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      <section id="journal" className="sec journal" aria-labelledby="journal-h">
        <div className="sec-head">
          <Words id="journal-h" text="Insights to guide your yoga journey." />
          <p className="lede" data-reveal="fade">Notes on intention, healing and practising in Ubud.</p>
        </div>
        <div className="jr-grid">
          <Link href={`/journal/${feature.slug}`} className="jr-card big">
            <div className="media" data-reveal="clip"><Img name={feature.img} alt={feature.title} sizes="(min-width: 1024px) 1280px, 160vw" /></div>
            <div className="jr-body">
              <time className="jr-date" dateTime={isoDate(feature.date)}>{feature.date}</time>
              <h3>{feature.title}</h3>
              <p>{feature.excerpt}</p>
            </div>
          </Link>
          {rest.map((a) => (
            <Link key={a.slug} href={`/journal/${a.slug}`} className="jr-card row">
              <div className="media" data-reveal="clip"><Img name={a.img} alt={a.title} sizes="(min-width: 1024px) 1280px, 160vw" /></div>
              <div className="jr-body">
                <time className="jr-date" dateTime={isoDate(a.date)}>{a.date}</time>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="contact" className="sec sand contact" aria-labelledby="contact-h">
        <div className="ct-text">
          <Words id="contact-h" text="Visit us in Sayan, Ubud" />
          <ul className="ct-list" data-reveal="stagger">
            <li><a href={SITE.maps} target="_blank" rel="noopener noreferrer"><Icon name="pin" />{SITE.address}</a></li>
            <li><a href={wa()} target="_blank" rel="noopener noreferrer"><Icon name="wa" />WhatsApp {SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`}><Icon name="mail" />{SITE.email}</a></li>
            <li><span><Icon name="clock" />Classes every Tuesday and Saturday, 07:00 to 18:00</span></li>
            <li><a href={SITE.tripadvisor} target="_blank" rel="noopener noreferrer"><Icon name="star" />Read our reviews on Tripadvisor</a></li>
          </ul>
          <div className="btns" data-reveal="fade">
            <a className="btn btn-solid" href={wa()} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={18} /> Chat on WhatsApp</a>
            <a className="btn btn-line" href={SITE.maps} target="_blank" rel="noopener noreferrer">Get directions <Icon name="arrow" size={18} /></a>
          </div>
        </div>
        <div className="ct-map" data-reveal="clip">
          <MapEmbed src={SITE.mapEmbed} address="Sankalpa Yoga Ubud, Sayan" img="i106" />
        </div>
      </section>
    </>
  );
}
