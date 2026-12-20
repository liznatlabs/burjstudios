import Link from 'next/link';
import { services } from '@/lib/services';
import Slate from './Slate';

/** Home page overview: one tile per service, each opening that service on /services. */
export default function ServiceGrid() {
  return (
    <section className="sec services">
      <Slate n="02" label="Camera" note="What we do" />
      <h2 className="h2 reveal">
        Fourteen services. <em>One</em> team.
      </h2>
      <ul className="svc-grid">
        {services.map((s) => (
          <li className="reveal" key={s.id}>
            <Link href={`/services#s${s.id}`}>
              {s.image && <img src={s.image} alt="" loading="lazy" />}
              <small>{String(s.id).padStart(2, '0')}</small>
              <b>{s.short}</b>
              <i aria-hidden="true">→</i>
            </Link>
          </li>
        ))}
      </ul>
      <p className="more reveal">
        <Link className="btn btn--gold" href="/services">
          Explore all services
        </Link>
      </p>
    </section>
  );
}
