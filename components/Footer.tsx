import Link from 'next/link';
import { nav, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__brand">
        <img src="/assets/logo.png" alt="" width={78} height={64} loading="lazy" />
        <div>
          <b>{site.name}</b>
          <span>{site.tagline}</span>
        </div>
      </div>
      <nav aria-label="Footer">
        <Link href="/">Home</Link>
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <Link href="/contact">Contact</Link>
      </nav>
      <p>
        &copy; {new Date().getFullYear()} {site.name}, Bangalore.
        <span className="foot__partner">
          In partnership with{' '}
          <a className="foot__credit" href={site.developer.url} target="_blank" rel="noopener">
            {site.developer.name}
          </a>
        </span>
      </p>
    </footer>
  );
}
