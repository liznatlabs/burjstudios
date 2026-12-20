import Link from 'next/link';
import { formats, site } from '@/lib/site';
import Slate from './Slate';

export default function Work({ teaser = false, n = '03', first = false }: { teaser?: boolean; n?: string; first?: boolean }) {
  return (
    <section className={`sec work${first ? ' sec--first' : ''}`} id="action">
      <Slate n={n} label="Action" note="The work" />
      <h2 className="h2 reveal">
        Rolling. <em>Speed.</em> Action.
      </h2>

      <a className="reel reveal" href={site.instagram.url} target="_blank" rel="noopener">
        <img src="/assets/phoenix.jpg" alt="Burj Studio showreel: a phoenix rising in golden embers" loading="lazy" />
        <span className="reel__play" aria-hidden="true" />
        <span className="reel__label">
          <b>Our showreel</b>
          <small>Watch on Instagram ↗</small>
        </span>
      </a>

      {teaser ? (
        <p className="more reveal">
          <Link className="btn btn--ghost" href="/work">
            See what we make →
          </Link>
        </p>
      ) : (
        /* Placeholder pictures: swap each image in lib/site.ts for a real still from Burj Studio's own work */
        <ul className="shots">
          {formats.map((f, i) => (
            <li className="shot reveal" key={f.title}>
              <img src={f.image} alt={f.alt} loading="lazy" style={{ objectPosition: f.position }} />
              <small>Format {String(i + 1).padStart(2, '0')}</small>
              <b>{f.title}</b>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
