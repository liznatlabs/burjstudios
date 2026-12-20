import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="cta" style={{ minHeight: '100svh', display: 'grid', alignContent: 'center' }}>
      <p className="cta__kicker">Scene missing</p>
      <h1 className="h2 h2--xl">
        Cut. This page isn&rsquo;t in the <em>reel</em>.
      </h1>
      <div className="cta__btns">
        <Link className="btn btn--gold" href="/">
          Back to home
        </Link>
        <Link className="btn btn--ghost" href="/contact">
          Contact us
        </Link>
      </div>
    </section>
  );
}
