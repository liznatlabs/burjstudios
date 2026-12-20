import Link from 'next/link';
import Partner from './Partner';
import Slate from './Slate';

/** `teaser` is the short version used on the home page. */
export default function About({ teaser = false, first = false }: { teaser?: boolean; first?: boolean }) {
  return (
    <section className={`sec about${first ? ' sec--first' : ''}`} id="intro">
      <Slate n="01" label="Lights" note="The studio" />

      <div className="about__grid">
        <div className="about__copy">
          <h2 className="h2 reveal">
            Conceptualise. Create. Connect. <em>Grow</em>.
          </h2>
          <p className="reveal">
            Burj Studios is a creative production and digital marketing company delivering end-to-end visual
            storytelling, advertising, branding and marketing solutions.
          </p>
          <p className="reveal">
            We help businesses, brands, entrepreneurs and individuals build powerful identities through creativity,
            cinematic production and strategic digital marketing.
          </p>

          <ul className="facts reveal">
            <li>
              <b>14</b>
              <span>services under one roof</span>
            </li>
            <li>
              <b>7</b>
              <span>steps from discovery to growth</span>
            </li>
            <li>
              <b>1</b>
              <span>team from concept to completion</span>
            </li>
          </ul>
          {teaser && (
            <p className="more reveal">
              <Link className="btn btn--ghost" href="/about">
                About the studio →
              </Link>
            </p>
          )}
        </div>

        <figure className="founder reveal">
          <div className="founder__img">
            <img src="/assets/founder-1.jpg" alt="Faizu Ahmed, founder of Burj Studio" loading="lazy" />
          </div>
          <figcaption>
            <span className="founder__role">Founder &amp; CEO &middot; Film Director</span>
            <span className="founder__name">Faizu Ahmed</span>
          </figcaption>
        </figure>
      </div>

      {!teaser && (
        <div className="vm">
          <article className="vm__card reel-card reveal">
            <img src="/assets/phoenix.jpg" alt="" loading="lazy" />
            <h3>Vision</h3>
            <p>
              To be among the leading names in the nation&rsquo;s ad film production: a creative powerhouse that turns
              ideas into visual stories, inspiring audiences and elevating brands worldwide.
            </p>
          </article>
          <figure className="vm__img reveal">
            <img
              src="/assets/dream.jpg"
              alt="A figure standing in an empty cinema, facing a screen that reads The Dream"
              loading="lazy"
            />
          </figure>
          <article className="vm__card reel-card reveal">
            <img src="/assets/fmt-reels.jpg" alt="" loading="lazy" style={{ objectPosition: '50% 40%' }} />
            <h3>Mission</h3>
            <p>
              To deliver innovative, high-quality video and media through storytelling, technology and passion, and to
              grow through creativity and quality of service. Every project should be unforgettable.
            </p>
          </article>
        </div>
      )}
      {!teaser && <Partner />}
    </section>
  );
}
