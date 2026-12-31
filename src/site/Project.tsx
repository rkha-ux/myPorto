import { Link, useParams } from 'react-router-dom';
import NotFound from '../pages/NotFound';
import { project } from './data';
import { Facts, Footer, NextProject, Page } from './ui';

export function SiteProject() {
  const { slug = '' } = useParams();
  const p = project(slug);
  if (!p) return <NotFound />;
  return (
    <Page id={`p-${slug}`}>
      <div className="topband" aria-hidden="true" />

      <main>
        <header className="wrap pj-head">
          <h1 className="h-big pj-title" data-rv>
            {p.logo && <img className="pj-logo" src={p.logo} alt="" />}
            {p.name}
          </h1>
          <div className="pj-side">
            <p className="lede" data-rv>{p.summary}</p>
            <div data-rv><Facts rows={p.facts} /></div>
          </div>
        </header>
        <section className={`wrap pj-imgs${p.images.length > 8 ? ' pairs' : ''}`} aria-label="Project images">
          {p.images.map((im) => (
            <div key={im.src} className="shot big" data-rv>
              <img src={im.src} alt={im.alt} loading="lazy" />
            </div>
          ))}
        </section>
        {p.credits && <p className="wrap credits" data-rv>{p.credits}</p>}
        <section className="wrap more" aria-labelledby="more-h">
          <h2 id="more-h" data-rv>Looking for more details?</h2>
          <Link className="pill" to={`/work/${p.slug}/case-study`} data-rv>Read case study</Link>
        </section>
        <NextProject current={p} />
      </main>
      <Footer />
    </Page>
  );
}

export function SiteCase() {
  const { slug = '' } = useParams();
  const p = project(slug);
  if (!p) return <NotFound />;
  const c = p.case;
  const showReflection = c.reflection && !c.reflection.startsWith('[');
  return (
    <Page id={`c-${slug}`}>
      <div className="topband" aria-hidden="true" />

      <main>
        <div className="wrap">
          <Link className="back" to={`/work/${p.slug}`} data-rv>← Back to {p.name}</Link>
        </div>
        <header className="wrap pj-head">
          <div>
            <span className="eyebrow" data-rv>Case study</span>
            <h1 className="h-big" data-rv>{p.name}</h1>
          </div>
          <div className="pj-side">
            <p className="lede" data-rv>{c.lede}</p>
            <div data-rv><Facts rows={c.facts} /></div>
          </div>
        </header>
        <div className="wrap">
          <div className="shot big" data-rv><img src={c.hero.src} alt={c.hero.alt} /></div>
        </div>

        <nav className="toc-wrap" aria-label="Case study sections">
          <div className="toc glass-l">
            <a href="#problem">Problem</a>
            <a href="#decisions">Decisions</a>
            <a href="#process">Process</a>
            <a href="#outcome">Outcome</a>
          </div>
        </nav>

        <section id="problem" className="wrap cs-sec cs-split" aria-labelledby="pr-h">
          <h2 id="pr-h" className="h-sec" data-rv>The problem</h2>
          <div className="cs-body">
            {c.problem.map((t) => <p key={t} data-rv>{t}</p>)}
          </div>
        </section>

        <section id="decisions" className="wrap cs-sec" aria-labelledby="de-h">
          <h2 id="de-h" className="h-sec" data-rv>{c.decisionsTitle}</h2>
          {c.decisions.map((d, i) => (
            <article key={d.title} className="dec">
              <div className="dec-text">
                <span className="num" data-rv>{String(i + 1).padStart(2, '0')}</span>
                <h3 data-rv>{d.title}</h3>
                <dl>
                  {d.rows.map((r) => (
                    <div key={r.label} data-rv><dt>{r.label}</dt><dd>{r.value}</dd></div>
                  ))}
                </dl>
              </div>
              <div className="shot" data-rv><img src={d.image.src} alt={d.image.alt} loading="lazy" /></div>
            </article>
          ))}
        </section>

        <section id="process" className="wrap cs-sec" aria-labelledby="ps-h">
          <h2 id="ps-h" className="h-sec" data-rv>Process</h2>
          <div className="process">
            {c.process.map((s) => (
              <figure key={s.label} data-rv>
                <div className="shot"><img src={s.image.src} alt={s.image.alt} loading="lazy" /></div>
                <figcaption className="eyebrow">{s.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="outcome" className="wrap cs-sec cs-split" aria-labelledby="oc-h">
          <h2 id="oc-h" className="h-sec" data-rv>Outcome</h2>
          <div className="cs-body">
            <p className="lede" data-rv>{c.outcome}</p>
            <div className="metrics">
              {c.metrics.map((m) => (
                <div key={m.value} data-rv><span className="m-v">{m.value}</span><span className="m-l">{m.label}</span></div>
              ))}
            </div>
            {showReflection && (
              <div className="reflect" data-rv>
                <span className="eyebrow">What I&apos;d do differently</span>
                <p>{c.reflection}</p>
              </div>
            )}
            <div data-rv><Link className="pill" to={`/work/${p.slug}`}>Back to project</Link></div>
            {p.credits && <p className="credits" data-rv>{p.credits}</p>}
          </div>
        </section>
        <NextProject current={p} />
      </main>
      <Footer />
    </Page>
  );
}
