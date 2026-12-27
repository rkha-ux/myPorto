import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CV, EMAIL, INSTAGRAM, LINKEDIN, project, type Project } from './data';
import './site.css';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;800&family=Archivo:wdth,wght@62..125,800..900&family=Instrument+Sans:wght@400..700&family=Instrument+Serif:ital@0;1&family=Host+Grotesk:wght@400..800&family=Mochiy+Pop+One&family=Barlow+Semi+Condensed:wght@600;700&family=B612+Mono:wght@400;700&family=Noto+Sans+KR:wght@700&family=Noto+Sans+JP:wght@700&display=swap';

/** Slow entrance: every block marked data-rv rises, fades and sharpens as it reaches the screen. */
function useReveal(root: React.RefObject<HTMLElement>, key: string) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>('[data-rv]')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((i) => i.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
          .forEach((t, i) => {
            t.style.setProperty('--rv-d', `${Math.min(i * 110, 880)}ms`);
            t.classList.add('in');
            io.unobserve(t);
          });
      },
      { rootMargin: '0px', threshold: 0 },
    );
    const raf = requestAnimationFrame(() => items.forEach((i) => io.observe(i)));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [root, key]);
}

/** Eased scroll to a page position: quick to start, gentle to land, longer for longer trips. */
export function glideTo(top: number) {
  const from = window.scrollY;
  const to = Math.max(0, Math.min(top, document.documentElement.scrollHeight - window.innerHeight));
  const dist = to - from;
  if (Math.abs(dist) < 2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0, to); return; }
  const dur = Math.min(1400, 600 + Math.abs(dist) * 0.18);
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const t0 = performance.now();
  let stop = false;
  const cancel = () => { stop = true; };
  window.addEventListener('wheel', cancel, { once: true, passive: true });
  window.addEventListener('touchstart', cancel, { once: true, passive: true });
  const step = (now: number) => {
    if (stop) return;
    const t = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, from + dist * ease(t));
    if (t < 1) requestAnimationFrame(step);
    else { window.removeEventListener('wheel', cancel); window.removeEventListener('touchstart', cancel); }
  };
  requestAnimationFrame(step);
}

/** Links to a section on the current page (#about, /#work, or / for the top) glide there instead of jumping. */
function onPageLink(e: React.MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as HTMLElement).closest('a');
  if (!a || a.target || a.hasAttribute('download')) return;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
  if (!url.hash) { e.preventDefault(); glideTo(0); return; }
  const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!el) return;
  e.preventDefault();
  glideTo(el.getBoundingClientRect().top + window.scrollY);
}

export function Page({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (document.querySelector('link[data-site-fonts]')) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = FONTS;
    l.dataset.siteFonts = '';
    document.head.appendChild(l);
  }, []);
  useEffect(() => {
    // A reload always starts at the header: no browser scroll memory, no leftover #section.
    window.history.scrollRestoration = 'manual';
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === 'reload' && window.location.hash) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
  }, []);
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [id]);
  useReveal(ref, id);
  return (
    <div ref={ref} className="ns" onClickCapture={onPageLink}>
      <Nav key={id} />
      {children}
    </div>
  );
}

/** How red the page is at height y (viewport px): 1 on the red gradients, 0 on white, blended through their fades. */
function rednessAt(y: number) {
  let r = 0;
  const zone = (el: Element | null, solidFrom: number, solidTo: number, fadeIn: number, fadeOut: number) => {
    if (!el) return;
    const b = el.getBoundingClientRect();
    const a = b.top + solidFrom * b.height, z = b.top + solidTo * b.height;
    let v = 0;
    if (y >= a && y <= z) v = 1;
    else if (y < a && fadeIn > 0) v = 1 - (a - y) / (fadeIn * b.height);
    else if (y > z && fadeOut > 0) v = 1 - (y - z) / (fadeOut * b.height);
    r = Math.max(r, Math.min(1, Math.max(0, v)));
  };
  zone(document.querySelector('.ns .hero'), 0, 0.62, 0, 0.3);
  zone(document.querySelector('.ns .topband'), 0, 0.25, 0, 0.6);
  zone(document.querySelector('.ns .foot'), 0.22, 1, 0.22, 0);
  return r;
}

export function Nav() {
  // The nav floats at the top and tints itself from what is under it: red glass over the red gradients, light glass over white.
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      const t = rednessAt(b.top + b.height / 2);
      // Text flips over a narrower band than the glass, so it never sits grey-on-pink mid-fade.
      const k = Math.min(1, Math.max(0, (t - 0.38) / 0.24));
      el.style.setProperty('--t', t.toFixed(3));
      el.style.setProperty('--tt', (k * k * (3 - 2 * k)).toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <nav aria-label="Main" className="nav" ref={ref}>
      <Link to="/" className="nav-brand">Rakha</Link>
      <div className="nav-links">
        <Link to="/#work">Work</Link>
        <Link to="/#about">About</Link>
        <a href="#contact">Contact</a>
      </div>
      <a href={CV} download className="nav-cv">Download CV</a>
    </nav>
  );
}

/** A pill that copies text and pops a small "copied" bubble above itself. */
export function CopyPill({ text, label, className, children, ariaLabel }: { text: string; label: string; className: string; children: ReactNode; ariaLabel: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!n) return;
    const t = window.setTimeout(() => setN(0), 2200);
    return () => window.clearTimeout(t);
  }, [n]);
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      onClick={() => {
        navigator.clipboard?.writeText(text).catch(() => {});
        setN((x) => x + 1);
      }}
    >
      {n > 0 && (
        <span key={n} className="bub" role="status">
          {label}
        </span>
      )}
      {children}
    </button>
  );
}

export const CopyIcon = () => (
  <span className="cp" aria-hidden="true">
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="4.5" y="4.5" width="8" height="8" rx="2" />
      <path d="M9.5 2.5v-.5a1 1 0 0 0-1-1H2.5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" />
    </svg>
  </span>
);

export function Footer() {
  return (
    <footer id="contact" className="foot">
      <div className="wrap foot-in">
        <h2 data-rv>Let&apos;s create something special</h2>
        <div data-rv>
          <CopyPill text={EMAIL} label="Email copied" className="foot-mail glass-w" ariaLabel="Copy email address">
            <span className="foot-mail-t">{EMAIL}</span>
            <CopyIcon />
          </CopyPill>
        </div>
        <div className="foot-bar" data-rv>
          <span className="foot-links">
            <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a>
          </span>
          <span>Currently available for work</span>
          <span>© Rakha Anargya Wibowo</span>
        </div>
      </div>
    </footer>
  );
}

const initials = (name: string) => name.replace(/[^A-Z]/g, '').slice(0, 2) || name.slice(0, 2).toUpperCase();

export function NextProject({ current }: { current: Project }) {
  const next = project(current.next);
  if (!next) return null;
  return (
    <section className="wrap next-sec" aria-labelledby="next-h">
      <h2 id="next-h" className="h-big" data-rv>Next project</h2>
      <Link className="next" to={`/work/${next.slug}`} data-rv>
        <span className="next-shot shot">
          <img src={next.cover} alt={`${next.title} screens`} loading="lazy" />
        </span>
        <span className="next-meta">
          <span className="next-mark" aria-hidden="true">
            {next.logo ? <img src={next.logo} alt="" /> : initials(next.name)}
          </span>
          <span className="next-text">
            <span className="next-name">{next.title}</span>
            <span className="next-kind">{next.kind} · {next.year}</span>
          </span>
          <span className="next-go" aria-hidden="true">→</span>
        </span>
      </Link>
    </section>
  );
}

export function Facts({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="facts">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
