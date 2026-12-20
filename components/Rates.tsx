import { rates } from '@/lib/site';
import Slate from './Slate';

export default function Rates() {
  return (
    <section className="sec sec--first rates" id="rates">
      <Slate n="01" label="Rates" note="Where budgets start" />
      <h2 className="h2 reveal">
        Every service is <em>cut to fit</em> your brief and budget.
      </h2>

      <div className="tickets">
        {rates.map((r) => (
          <article className={`ticket${r.feature ? ' ticket--feature' : ''} reveal`} key={r.title}>
            <header>
              <small>{r.kicker}</small>
              <h3>{r.title}</h3>
              <p>{r.detail}</p>
            </header>
            <div className="ticket__price">
              <span>{r.from}</span>
              <i>to</i>
              <span>{r.to}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="rates__note reveal">
        Influencer and model fees for Instagram Reels are charged separately. You get a full, detailed quotation after
        we talk through your project.
      </p>
    </section>
  );
}
