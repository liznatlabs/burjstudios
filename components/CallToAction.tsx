import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';

export default function CallToAction() {
  return (
    <section className="cta">
      <p className="cta__kicker reveal">{site.tagline}</p>
      <h2 className="h2 h2--xl reveal">
        Let&rsquo;s create new life <em>together</em>.
      </h2>
      <div className="cta__btns reveal">
        <Link className="btn btn--gold" href="/contact">
          Start a project
        </Link>
        <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noopener">
          WhatsApp us
        </a>
      </div>
    </section>
  );
}
