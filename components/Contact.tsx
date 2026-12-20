import { site, whatsappLink } from '@/lib/site';
import ContactForm from './ContactForm';
import Slate from './Slate';

export default function Contact() {
  return (
    <section className="sec sec--first contact" id="contact">
      <Slate n="01" label="Cut" note="Get in touch" />

      <div className="contact__grid">
        <div>
          <h2 className="h2 h2--xl reveal">
            Let&rsquo;s create new life <em>together</em>.
          </h2>
          <p className="contact__lede reveal">
            Tell us what you&rsquo;re making. We&rsquo;ll come back with ideas, a plan and a quote.
          </p>
          <ContactForm />
        </div>

        <aside className="card reveal">
          <div className="card__brand">
            <img src="/assets/logo.png" alt="Burj Studio" width={900} height={734} loading="lazy" />
            <span>creating new life</span>
          </div>
          <dl>
            <div>
              <dt>Call</dt>
              <dd>
                {site.phones.map((p, i) => (
                  <span key={p.tel}>
                    {i > 0 && <br />}
                    <a href={`tel:${p.tel}`}>{p.label}</a>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Write</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            <div>
              <dt>Follow</dt>
              <dd>
                <a href={site.instagram.url} target="_blank" rel="noopener">
                  {site.instagram.handle}
                </a>
              </dd>
            </div>
          </dl>
          <div className="card__actions">
            <a className="btn btn--gold" href={whatsappLink()} target="_blank" rel="noopener">
              WhatsApp us
            </a>
            <a className="btn btn--ghost" href={`mailto:${site.email}?subject=Project%20enquiry`}>
              Email us
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
