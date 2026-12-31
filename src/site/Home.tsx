import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { about, albumCover, albums, CV, EMAIL, INSTAGRAM, LINKEDIN, trips } from './data';
import { CopyIcon, CopyPill, Footer, Page, glideTo } from './ui';
import { Orbit } from './Orbit';
import passport from './passport.json';

/** Photo stickers that appear beside the open passport, from the trip photos. */
const STICKERS = [
  { key: 'kyoto', label: 'Kyoto', src: trips[0].src },
  { key: 'seoul', label: 'Seoul', src: trips[2].src },
  { key: 'jeju', label: 'Jeju', src: trips[3].src },
  { key: 'snow', label: 'Amanohashidate', src: trips[1].src },
];

/** Closed passport with the stamps around it; clicking opens it and the stamps land on the pages. */
function Passport() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`ppx${open ? ' open' : ''}`}>
      <span dangerouslySetInnerHTML={{ __html: passport.defs }} />
      <div className="ppx-in">
        {STICKERS.map((s) => (
          <figure key={s.key} className={`psk psk-${s.key}`} aria-hidden="true"><img src={s.src} alt="" /><figcaption>{s.label}</figcaption></figure>
        ))}
        <button
          type="button"
          className="pbk"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close the passport' : 'Open the passport'}
          dangerouslySetInnerHTML={{ __html: passport.book }}
        />
        <div dangerouslySetInnerHTML={{ __html: passport.stamps }} />
        <p className="pht" aria-hidden="true">{open ? 'Click the passport to close it' : 'Click the passport to open it'}</p>
      </div>
    </div>
  );
}

function Hero() {
  // From 900px up the hero is the canvas poster (1440 x 1100) scaled to the window width;
  // below that it becomes a stacked phone layout with a smaller ring.
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const fit = () => {
      const w = document.documentElement.clientWidth;
      const el = ref.current;
      if (!el) return;
      el.style.setProperty('--s', (w / 1440).toFixed(4));
      el.style.setProperty('--rs', w >= 900 ? '1' : Math.max(0.55, Math.min(0.82, w / 640)).toFixed(3));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <header className="hero" ref={ref}>

      <div className="hero-box">
      <div className="hero-type">
        <p className="hero-hi" data-rv>こんにちは</p>
        <h1 className="hero-h">
          <span className="hero-product" data-rv>PRODUCT</span>
          <span className="hero-designer" data-rv>Designer<span className="hero-ink" aria-hidden="true">Designer</span></span>
        </h1>
      </div>
      <Orbit />
      <div className="hero-foot">
        <p className="hero-line" data-rv>Creating visually stunning designs with taste and passion.</p>
        <div className="hero-cta" data-rv>
          <a href="#work" className="glass-w pill-sm">Selected products →</a>
          <a href="#contact" className="glass-w pill-sm">Contact me</a>
        </div>
        <p className="hero-loc" data-rv>Bandung, Indonesia</p>
      </div>
      </div>
    </header>
  );
}

/** Records in their sleeves on a walnut shelf. Each one opens its project; the record lifts out on hover. */
function Work() {
  const wide = albums.length % 3 ? 2 : 3; // albums per shelf on wide screens; phones always get two
  const rows = (n: number) => Math.ceil(albums.length / n);
  return (
    <section id="work" className="work" aria-labelledby="w-h">
      <div className="wrap">
        <h2 id="w-h" className="big-h work-h" data-rv><span>Selected</span> <span>Work</span></h2>
        <ul className={`shelf${wide === 2 ? ' two' : ''}`}>
          {albums.map((p, i) => (
            <li key={p.slug} data-rv style={{ '--r2': Math.floor(i / 2) + 1, '--c2': (i % 2) + 1, '--rw': Math.floor(i / wide) + 1, '--cw': (i % wide) + 1 } as React.CSSProperties}>
              <Link className="album" to={`/work/${p.slug}`}>
                <span className="sleeve-box">
                  <span className="vinyl" aria-hidden="true"><i style={{ backgroundImage: `url(${albumCover(p.slug)})` }} /></span>
                  <span className="sleeve"><img src={albumCover(p.slug)} alt={`${p.title} album cover`} width="1000" height="1000" loading="lazy" /></span>
                </span>
              </Link>
            </li>
          ))}
          {Array.from({ length: rows(2) }, (_, i) => <li key={`ledge-${i}`} className={`ledge${i >= rows(wide) ? ' phone' : ''}`} style={{ '--row': i + 1 } as React.CSSProperties} aria-hidden="true" />)}
        </ul>
      </div>
    </section>
  );
}

const LinkedInIcon = () => (
  <svg viewBox="0 0 16 16" fill="#fff" aria-hidden="true"><path d="M3.6 5.6h-2V14h2V5.6zM2.6 1.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM14.4 9.3c0-2.3-1.2-3.8-3.2-3.8-1 0-1.8.5-2.1 1.1v-1H7V14h2.1V9.7c0-1.1.4-1.9 1.4-1.9s1.3.8 1.3 1.9V14h2.1V9.3z" /></svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="1.6" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="3.5" /><circle cx="8" cy="8" r="2.8" /><circle cx="11.6" cy="4.4" r=".6" fill="#fff" stroke="none" /></svg>
);

function About() {
  return (
    <div className="abt">
      <section id="about" className="wrap about" aria-labelledby="a-h">
        <div className="portrait" data-rv>
          <img src={about.portrait} alt="Rakha Anargya Wibowo" />
        </div>
        <div className="statement">
          <h2 id="a-h" className="name" data-rv>
            <span>Rakha</span>
            <span>Anargya</span>
            <span>Wibowo.</span>
          </h2>
          <p className="intro" data-rv>{about.intro}</p>
          <div className="actions" data-rv>
            <a className="gl red" href={CV} download>Download CV</a>
            <CopyPill text={EMAIL} label="Email copied" className="gl mail" ariaLabel="Copy email address">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3.5" width="14" height="11" rx="2" /><path d="M2.5 5l6.5 5 6.5-5" /></svg>
              <span className="mail-t">{EMAIL}</span>
              <CopyIcon />
            </CopyPill>
            <CopyPill text={LINKEDIN} label="Link copied" className="gl sm li" ariaLabel="Copy LinkedIn link">
              <span className="ic" style={{ background: '#0a66c2' }}><LinkedInIcon /></span>LinkedIn<CopyIcon />
            </CopyPill>
            <CopyPill text={INSTAGRAM} label="Link copied" className="gl sm ig" ariaLabel="Copy Instagram link">
              <span className="ic" style={{ background: 'linear-gradient(45deg,#f9a825,#e1306c 55%,#833ab4)' }}><InstagramIcon /></span>Instagram<CopyIcon />
            </CopyPill>
          </div>
        </div>
      </section>

      <section className="wrap edu" aria-labelledby="e-h">
        <h3 id="e-h" className="big-h" data-rv>Education</h3>
        <div className="edu-grid">
          <div data-rv><Passport /></div>
        </div>
      </section>

      <section className="trips" aria-label="Trips" data-rv>
        <div className="strip">
          {[...trips, ...trips, ...trips, ...trips].map((t, i) => (
            <figure key={i} className="trip" aria-hidden={i >= trips.length ? true : undefined}>
              <span className="trip-img"><img src={t.src} alt={i < trips.length ? t.alt : ''} loading="lazy" /></span>
              <figcaption>{t.place} <span className="jp">{t.jp}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function SiteHome() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) glideTo(el.getBoundingClientRect().top + window.scrollY);
      // Drop the #section from the address so a reload starts at the top again.
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }, 60);
    return () => window.clearTimeout(t);
  }, [hash]);
  return (
    <Page id="home">
      <Hero />
      <main>
        <Work />
        <About />
      </main>
      <Footer />
    </Page>
  );
}
