import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="sec dt-hero" aria-labelledby="nf-h">
      <div className="dt-copy">
        <h1 id="nf-h">This page has moved on</h1>
        <p className="lede">The page you were looking for isn’t here. Let’s take you back to the shala.</p>
        <div className="btns"><Link className="btn btn-solid" href="/">Back to home</Link></div>
      </div>
      <div className="media"><img src="/img/i3-960.webp" alt="The timber shala in Sayan" width={960} height={622} /></div>
    </section>
  );
}
