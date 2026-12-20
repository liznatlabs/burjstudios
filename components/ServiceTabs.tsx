'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/lib/services';

const two = (n: number) => String(n).padStart(2, '0');

export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pipeRef = useRef<HTMLDivElement>(null);

  /* /services#s11 opens service 11 */
  useEffect(() => {
    const fromHash = () => {
      const m = /^#s(\d+)$/.exec(window.location.hash);
      const i = m ? Number(m[1]) - 1 : -1;
      if (i >= 0 && i < services.length) {
        setActive(i);
        window.setTimeout(() => pipeRef.current?.scrollIntoView({ block: 'start' }), 60);
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  // keep the selected chip in view on the phone layout
  useEffect(() => {
    if (window.matchMedia('(max-width: 980px)').matches) {
      tabRefs.current[active]?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = services.length - 1;
    let j = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = i === last ? 0 : i + 1;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = i === 0 ? last : i - 1;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = last;
    if (j > -1) {
      e.preventDefault();
      setActive(j);
      tabRefs.current[j]?.focus();
    }
  };

  return (
    <div className="pipe reveal" ref={pipeRef}>
      <div className="pipe__tabs" role="tablist" aria-label="Services">
        {services.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`t${s.id}`}
            aria-selected={i === active}
            aria-controls={`p${s.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <small>{two(s.id)}</small>
            {s.short}
          </button>
        ))}
      </div>

      <div className="pipe__panels">
        {services.map((s, i) => (
          <article
            key={s.id}
            className={`panel${i === active ? ' is-active' : ''}`}
            id={`p${s.id}`}
            role="tabpanel"
            aria-labelledby={`t${s.id}`}
          >
            <header>
              <small>Service {two(s.id)}</small>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
            </header>
            {s.groups.map((group, g) => (
              <div key={g}>
                {group.title && <h4>{group.title}</h4>}
                <ul className="items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            {s.note && (
              <p className="panel__note">
                <b>{s.note.lead}</b> {s.note.text}
              </p>
            )}
            {s.partner && (
              <p className="panel__note">
                {s.partner.text}{' '}
                <a href={s.partner.url} target="_blank" rel="noopener">
                  {s.partner.name} ↗
                </a>
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
