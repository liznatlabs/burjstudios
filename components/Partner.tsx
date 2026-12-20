import { site } from '@/lib/site';

/** A quiet partnership line: Burj Studios x Liznat Labs. */
export default function Partner() {
  return (
    <a className="partner reveal" href={site.developer.url} target="_blank" rel="noopener">
      <span className="partner__label">Technology partner</span>
      <span className="partner__names">
        Burj Studios <i aria-hidden="true">&times;</i> <b>{site.developer.name}</b>
      </span>
      <span className="partner__text">Websites, SaaS and digital products are built together with {site.developer.name}.</span>
      <span className="partner__link" aria-hidden="true">liznatlabs.com ↗</span>
    </a>
  );
}
