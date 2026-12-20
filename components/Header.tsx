'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/site';

const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

export default function Header() {
  const pathname = clean(usePathname());
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the menu on navigation and on Escape; lock scroll while it is open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`top${stuck ? ' is-stuck' : ''}`} id="top">
      <Link className="brand" href="/" aria-label="Burj Studio, home">
        <img src="/assets/logo-mark.png" alt="" width={60} height={49} />
        <span className="brand__name">Burj Studio</span>
      </Link>
      <nav className={`nav${open ? ' is-open' : ''}`} id="nav" aria-label="Main">
        {nav.map((item, i) => (
          <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
            <small>{String(i + 1).padStart(2, '0')}</small>
            {item.label}
          </Link>
        ))}
        <Link className="nav__cta" href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined}>
          Start a project
        </Link>
      </nav>
      <button
        className="burger"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen((v) => !v)}
      >
        <i />
        <i />
      </button>
    </header>
  );
}
