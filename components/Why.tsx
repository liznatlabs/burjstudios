import { reasons } from '@/lib/site';
import Slate from './Slate';

export default function Why({ n = '04' }: { n?: string }) {
  return (
    <section className="sec why" id="why">
      <Slate n={n} label="Why us" note="Why Burj Studios" />
      <blockquote className="promise reveal">
        We don&rsquo;t just create content. We create <em>experiences</em>, build brands and tell stories that make an
        impact.
      </blockquote>
      <p className="swipe-hint" aria-hidden="true">Swipe →</p>
      <ul className="whys">
        {reasons.map((reason, i) => (
          <li className="reel-card reveal" key={reason.text}>
            <img src={reason.image} alt="" loading="lazy" style={{ objectPosition: reason.position }} />
            <i>{String(i + 1).padStart(2, '0')}</i>
            <span>{reason.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
