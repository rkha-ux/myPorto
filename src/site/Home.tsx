import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { about, CV, EMAIL, INSTAGRAM, LINKEDIN, passportArt, posters, projects, trips, visas } from './data';
import { CopyIcon, CopyPill, Footer, Page, glideTo } from './ui';
import { WAVES } from './waves';

/** The RA mark from the favicon, drawn on the passport cover. */
const RA = 'M108.5 40Q85 49 73 54Q61 59 58 59.5Q55 60 54 61Q53 62 66.5 63.5Q80 65 104 71Q128 77 131 74Q134 71 145.5 65Q157 59 157.5 58Q158 57 184 45.5Q210 34 232 27Q254 20 262.5 20Q271 20 270.5 24.5Q270 29 268 33Q266 37 265 37.5Q264 38 261 43.5Q258 49 254 53Q250 57 250 58Q250 59 235 74.5Q220 90 219 90Q218 90 212.5 95Q207 100 202 102Q197 104 198 105Q199 106 198.5 107.5Q198 109 174 118Q150 127 149 128Q148 129 145 129.5Q142 130 141 131Q140 132 126 136.5Q112 141 107.5 141.5Q103 142 102.5 139.5Q102 137 110 127.5Q118 118 120 114Q122 110 122 106.5Q122 103 120.5 101Q119 99 96 92Q73 85 56 77Q39 69 39 82.5Q39 96 35 109.5Q31 123 27.5 130Q24 137 19.5 142.5Q15 148 15 149Q15 150 10.5 154Q6 158 3.5 158.5Q1 159 1 155Q1 151 5.5 142Q10 133 14 122Q18 111 20.5 96.5Q23 82 22.5 74Q22 66 19.5 56.5Q17 47 14 40.5Q11 34 5.5 26Q0 18 0 16Q0 14 1.5 12.5Q3 11 7.5 9Q12 7 25 4.5Q38 2 51 1Q64 0 84 0Q104 0 126 2.5Q148 5 153.5 6.5Q159 8 163.5 11Q168 14 168 15Q168 16 166.5 16Q165 16 163 17.5Q161 19 159.5 19Q158 19 145 25Q132 31 108.5 40Z M20 26.5Q27 34 30 39Q33 44 35 51Q37 58 37.5 59Q38 60 39 60Q40 60 43 57Q46 54 53.5 49.5Q61 45 62 43.5Q63 42 71.5 36.5Q80 31 82.5 28Q85 25 86 25Q87 25 87 24Q87 23 88.5 22Q90 21 90 19Q90 17 88 16Q86 15 81.5 15Q77 15 45 17Q13 19 20 26.5Z M216 65Q220 61 226 54Q232 47 209.5 57Q187 67 171 72.5Q155 78 149 79Q143 80 143 81Q143 82 156 86Q169 90 181.5 96Q194 102 194 99.5Q194 97 196.5 92Q199 87 202.5 83Q206 79 207 76.5Q208 74 210 72.5Q212 71 212 70Q212 69 216 65Z';

/** Photo stickers on the visa page, from the trip photos. */
const STICKERS = [
  { key: 'kyoto', label: 'Kyoto', src: trips[0].src },
  { key: 'seoul', label: 'Seoul', src: trips[2].src },
  { key: 'jeju', label: 'Jeju', src: trips[3].src },
  { key: 'snow', label: '雪の日', src: trips[1].src },
];

const RING = ['shp', 'wepay', 'interlect', 'ekihub'].map((s) => projects.find((p) => p.slug === s)!);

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
      el.style.setProperty('--rs', w >= 900 ? '1' : Math.max(0.42, Math.min(0.66, w / 1440 * 1.2)).toFixed(3));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  // 16 cards around the ring: the four projects, repeated.
  const cards = Array.from({ length: 16 }, (_, i) => ({ p: RING[i % 4], a: i * 22.5, live: i < 4 }));
  return (
    <header className="hero" ref={ref}>

      <div className="hero-box">
      <div className="hero-type">
        <p className="hero-hi" data-rv>こんにちは</p>
        <h1 className="hero-h">
          <span className="hero-product" data-rv>PRODUCT</span>
          <span className="hero-designer" data-rv>Designer</span>
        </h1>
      </div>
      <div className="stage" aria-label="Featured projects">
        <div className="ring">
          {cards.map(({ p, a, live }) => (
            <Link
              key={a}
              className={`c ${p.kind.startsWith('Mobile') ? 'app' : 'web'}`}
              style={{ '--a': `${a}deg` } as React.CSSProperties}
              to={`/work/${p.slug}`}
              aria-label={live ? p.title : undefined}
              aria-hidden={live ? undefined : true}
              tabIndex={live ? undefined : -1}
            >
              <img src={p.cover} alt="" />
            </Link>
          ))}
        </div>
      </div>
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

function Rail({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <div className="rail-block">
      <div className="sec" data-rv>
        <h3>{title}</h3>
        <span className="arrs">
          <button type="button" className="arr" onClick={() => go(-1)} aria-label={`Previous ${title.toLowerCase()} projects`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
          </button>
          <button type="button" className="arr" onClick={() => go(1)} aria-label={`Next ${title.toLowerCase()} projects`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
          </button>
        </span>
      </div>
      <div ref={ref} id={id} className="rail" data-rv>
        {children}
      </div>
    </div>
  );
}

function Work() {
  const web = projects.filter((p) => !p.kind.startsWith('Mobile'));
  const mobile = projects.filter((p) => p.kind.startsWith('Mobile'));
  const card = (p: (typeof projects)[number]) => (
    <Link key={p.slug} className="tile" to={`/work/${p.slug}`}>
      <span className="shot">
        <img src={p.cover} alt={`${p.title} screens`} loading="lazy" />
        <span className="shade" aria-hidden="true" />
        <span className="cap">
          <span className="cap-t"><b>{p.title}</b><small>{p.kind}</small></span>
          <span className="yr">{p.year}</span>
        </span>
      </span>
    </Link>
  );
  return (
    <section id="work" className="work" aria-labelledby="w-h">
      <div className="waves-wrap fade-b" dangerouslySetInnerHTML={{ __html: WAVES }} />
      <div className="wrap">
        <h2 id="w-h" className="h-sec" data-rv>My Work</h2>
        <Rail id="web" title="Web">{web.map(card)}</Rail>
        <Rail id="mobile" title="Mobile">{mobile.map(card)}</Rail>
        <Rail id="graphic" title="Graphic design">
          {posters.map((p) => (
            <div key={p.src} className="tile poster">
              <span className="shot">
                <img src={p.src} alt={p.alt} loading="lazy" />
                <span className="shade" aria-hidden="true" />
                <span className="cap"><b>{p.title}</b><span className="yr">{p.year}</span></span>
              </span>
            </div>
          ))}
        </Rail>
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
      <div className="waves-wrap flip fade-tb" dangerouslySetInnerHTML={{ __html: WAVES }} />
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
        <h3 id="e-h" className="h-sec" data-rv>Education</h3>
        <div className="edu-grid">
          <span className="star s1" aria-hidden="true" />
          <span className="star dk s2" aria-hidden="true" />
          <span className="star s3" aria-hidden="true" />
          <span className="star dk s4" aria-hidden="true" />
          <span className="star s5" aria-hidden="true" />
          <span className="star s6" aria-hidden="true" />
          <span className="star s7" aria-hidden="true" />
          <span className="star dk s8" aria-hidden="true" />
          <div className="passport" data-rv>
            <span className="pp-country"><em>Republic of</em><span>Product</span><span>Designer</span></span>
            <svg className="pp-ra" viewBox="0 0 278 164" aria-hidden="true"><path d={RA} fill="currentColor" stroke="currentColor" strokeWidth=".75" strokeLinejoin="round" fillRule="evenodd" /></svg>
            <span className="pp-title">PASSPORT</span>
            <span className="pp-chip" dangerouslySetInnerHTML={{ __html: passportArt.chip }} />
          </div>
          <div className="sheet" data-rv>
            <span className="sheet-h">VISAS</span>
            {STICKERS.map((s) => (
              <figure key={s.label} className={`ps ps-${s.key}`} aria-hidden="true"><img src={s.src} alt="" /><figcaption>{s.label}</figcaption></figure>
            ))}
            <div className="stamps">
              {visas.map((v) => (
                <div key={v.key} className={`stamp st-${v.key}`} data-rv>
                  <span className="flag" dangerouslySetInnerHTML={{ __html: v.flag }} />
                  <span className="st-mid">
                    <span className="logo"><img src={v.logo} alt={`${v.name} logo`} /></span>
                    <b>{v.name}</b>
                    <span>{v.note}</span>
                  </span>
                  <small>{v.date}</small>
                </div>
              ))}
            </div>
          </div>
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
