'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

type Ember = { x: number; y: number; r: number; vy: number; sway: number; sw: number; hot: boolean };

const pad = (v: number) => String(v).padStart(2, '0');

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timecodeRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState<number | null>(null); // film-leader countdown, null = hidden
  const [ready, setReady] = useState(false);

  /* film leader 3-2-1, once per browser session */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem('burj-leader') === '1';
      sessionStorage.setItem('burj-leader', '1');
    } catch {}
    if (reduce || seen) {
      setReady(true);
      return;
    }
    let n = 3;
    setCount(n);
    const tick = window.setInterval(() => {
      n -= 1;
      if (n <= 0) {
        window.clearInterval(tick);
        setReady(true);
      } else setCount(n);
    }, 420);
    return () => window.clearInterval(tick);
  }, []);

  /* timecode, pointer tilt + spotlight, scroll progress */
  useEffect(() => {
    const hero = heroRef.current, stage = stageRef.current, spot = spotRef.current, tc = timecodeRef.current;
    if (!hero || !stage || !spot) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const t0 = performance.now();
    const clock = window.setInterval(() => {
      const f = Math.floor((performance.now() - t0) / (1000 / 24));
      const s = Math.floor(f / 24), m = Math.floor(s / 60);
      if (tc) tc.textContent = `${pad(Math.floor(m / 60))}:${pad(m % 60)}:${pad(s % 60)}:${pad(f % 24)}`;
    }, 1000 / 24);

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      stage.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      stage.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    };
    const onLeave = () => {
      stage.style.setProperty('--px', '0');
      stage.style.setProperty('--py', '0');
    };

    // the stage stays pinned while --p runs from 0 to 1
    let ticking = false;
    const progress = () => {
      ticking = false;
      const total = hero.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / total)) : 0;
      stage.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(progress);
      }
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', progress);
    progress();
    return () => {
      window.clearInterval(clock);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', progress);
    };
  }, []);

  /* rising embers */
  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let W = 0, H = 0, raf = 0, running = false;
    let parts: Ember[] = [];
    const spawn = (anywhere: boolean): Ember => {
      const spread = (Math.random() + Math.random() + Math.random()) / 3; // bias to the centre
      return {
        x: W * spread + (Math.random() - 0.5) * W * 0.25,
        y: anywhere ? Math.random() * H : H + Math.random() * 40,
        r: Math.random() * 1.9 + 0.4,
        vy: Math.random() * 0.9 + 0.25,
        sway: Math.random() * Math.PI * 2,
        sw: Math.random() * 0.02 + 0.006,
        hot: Math.random() < 0.22,
      };
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want = Math.round(Math.min(170, W / 8));
      while (parts.length < want) parts.push(spawn(true));
      parts.length = want;
    };
    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.y -= p.vy;
        p.sway += p.sw;
        p.x += Math.sin(p.sway) * 0.5;
        const a = Math.pow(Math.max(0, Math.min(1, p.y / H)), 1.6) * 0.95;
        if (p.y < -10 || a < 0.01) {
          parts[i] = spawn(false);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = p.hot ? `rgba(255,120,60,${a})` : `rgba(246,217,143,${a})`;
        ctx.shadowColor = p.hot ? 'rgba(226,55,31,.9)' : 'rgba(217,180,90,.9)';
        ctx.shadowBlur = 10;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    const io = new IntersectionObserver((entries) => (entries[0].isIntersecting ? start() : stop()));
    io.observe(cv);
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <>
      {count !== null && (
        <div className={`leader${ready ? ' is-done' : ''}`} aria-hidden="true" onClick={() => setReady(true)}>
          <div className="leader__ring">
            <span className="leader__num">{count}</span>
            <i className="leader__sweep" />
          </div>
          <p className="leader__label">Burj Studio &middot; Reel 01</p>
        </div>
      )}

      <section className={`hero${ready ? ' is-ready' : ''}`} id="hero" ref={heroRef}>
        <div className="hero__stage" ref={stageRef}>
          <canvas className="hero__embers" ref={canvasRef} aria-hidden="true" />
          <div className="hero__spot" ref={spotRef} aria-hidden="true" />
          <div className="hero__ring" aria-hidden="true" />
          <i className="rule rule--l" aria-hidden="true" />
          <i className="rule rule--b" aria-hidden="true" />

          <div className="hud hud--tl" aria-hidden="true">
            <span className="rec" />
            REC <b ref={timecodeRef}>00:00:00:00</b>
          </div>
          <div className="hud hud--tr" aria-hidden="true">
            Scene 01 &middot; Take 01 &middot; 24 fps
          </div>

          <h1 className="hero__stack">
            <span className="sr">Burj Studio: </span>
            <span className="word word--back">
              <span>Creating</span>
            </span>
            <span className="hero__eagle" aria-hidden="true">
              <img src="/assets/logo.png" alt="" width={900} height={734} />
            </span>
            <span className="word word--front">
              <span>New life</span>
            </span>
          </h1>

          <div className="hero__foot">
            <div>
              <p className="eyebrow">Creative production &middot; Digital marketing &middot; Advertising &middot; Branding</p>
              <p className="hero__lede">
                End-to-end visual storytelling, advertising, branding and marketing for businesses, brands and individuals.
              </p>
            </div>
            <a className="scroll" href="#intro" aria-label="Scroll down">
              <span />
              Roll
            </a>
            <div className="hero__cta">
              <Link className="btn btn--gold" href="/contact">
                Start a project
              </Link>
              <Link className="btn btn--ghost" href="/work">
                <span className="play" />
                See the work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
