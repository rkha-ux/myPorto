import { useState } from 'react';
import { PROJECT_CATEGORIES, portfolioData, type ProjectCategory } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';
import { Blob, Dango, Daruma, Fan, Gutter, Koi, Kumo, MarginWord, Neko, Onigiri, Ramen, Sakura, Shelf, Spark, Sushi, Tea } from '../components/Doodle';
import { useProjectModal } from '../hooks/useProjectModal';
import Shot from '../components/Img';

type Filter = 'All' | ProjectCategory;
const FILTERS: Filter[] = ['All', ...PROJECT_CATEGORIES];
const { projects } = portfolioData;
const count = (f: Filter) => (f === 'All' ? projects.length : projects.filter((p) => p.category === f).length);

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const { active, open, close } = useProjectModal();
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="hero screen" style={{ ['--h' as string]: 1 }} data-enter>
        <div className="wrap h-full">
          <div className="hero-text grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
            <MarginWord word="プロジェクト" />
            <h1 className="t-h1">
              UI/UX case studies for{' '}
              <span className="u-squiggle">web and mobile</span>
            </h1>
            <p className="lead mt-6 max-w-[40ch]">
              A journal platform, a multi-bank wallet and a study-abroad tool. Each one opens with its context, the
              problem, the screens and what shipped.
            </p>
            <div role="tablist" aria-label="Filter by platform" className="mt-8 inline-flex max-w-full gap-1 rounded-full bg-sky/45 p-1">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`h-10 whitespace-nowrap rounded-full px-2.5 text-[14px] min-[360px]:px-3.5 min-[360px]:text-[15px] transition-colors sm:px-5 ${
                    filter === f ? 'bg-navy text-bg' : 'text-ink hover:bg-sky'
                  }`}
                >
                  {f} <span className="tabular-nums opacity-70">{count(f)}</span>
                </button>
              ))}
            </div>
                      <Shelf items={[[Sushi, 'すし'], [Dango, 'だんご'], [Fan, '扇子']]} />
</div>

          <div className="relative min-h-[320px] lg:col-span-6 lg:col-start-7 lg:h-full">
            <Blob variant={2} className="absolute inset-[6%] h-[88%] w-[88%] text-sky" />
            <Ramen late className="absolute right-[4%] bottom-[2%] z-20 w-[18%] text-shu" />
            <Onigiri className="absolute top-[2%] right-[8%] z-20 w-[12%] -rotate-12 text-accent" />
            <Spark late className="absolute bottom-[30%] left-0 z-20 w-8 text-accent" />
            {projects.map((p, i) => {
              const src = p.caseStudy.gallery[2]?.src ?? p.thumbnail;
              const place = [
                'left-0 top-0 w-[62%]',
                'right-0 top-[32%] w-[58%]',
                'left-[10%] bottom-0 w-[56%]',
              ][i % 3];
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => open(p)}
                  aria-label={`Open ${p.title}`}
                  className={`frame zoom absolute aspect-video !rounded-2xl border-4 border-card shadow-[0_1px_0_var(--color-line)] transition-transform hover:z-10 ${place}`}
                >
                  <Shot src={src} alt="" sizes="(min-width: 1024px) 25vw, 60vw" />
                </button>
              );
            })}
          </div>
          </div>
        </div>
      </section>

      {visible.map((p, i) => (
        <section key={p.slug} id={p.slug} className="screen" style={{ ['--h' as string]: 1 }}>
          <div className="wrap grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
              <MarginWord word={['研究', 'お金', '留学'][projects.indexOf(p) % 3]} />
              <p className="meta">
                {String(projects.indexOf(p) + 1).padStart(2, '0')} · {p.category} · {p.year}
              </p>
              <h2 className="t-h2 mt-3">{p.title}</h2>
              <p className="mt-3 text-lg text-ink">{p.client}</p>
              <p className="mt-6 max-w-[46ch] text-ink">{p.tagline}</p>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
                <div>
                  <dt className="meta">Role</dt>
                  <dd className="text-ink">{p.role}</dd>
                </div>
                <div>
                  <dt className="meta">Tools</dt>
                  <dd className="text-ink">{p.tools.join(', ')}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="meta">Scope</dt>
                  <dd className="text-ink">{p.scope.join(', ')}</dd>
                </div>
              </dl>
              <button type="button" onClick={() => open(p)} className="btn btn-primary mt-8">
                Read the {p.title} case study
              </button>
                          <Shelf items={[[[Ramen, Onigiri, Dango][i % 3], ['ラーメン', 'おにぎり', 'だんご'][i % 3]], [[Koi, Daruma, Neko][i % 3], ['鯉', 'だるま', '招き猫'][i % 3]], [[Sakura, Fan, Tea][i % 3], ['桜', '扇子', 'お茶'][i % 3]]]} />
</div>
            <Gutter items={[[Kumo, Fan, Sushi][i % 3], Sakura]} />

            <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
              <button type="button" onClick={() => open(p)} aria-label={`Open ${p.title}`} className="frame zoom block aspect-video">
                <Shot src={p.thumbnail} alt={`${p.title} main screens`} loading={i === 0 ? 'eager' : 'lazy'} />
              </button>
              {p.caseStudy.gallery[0] && (
                <div className="frame zoom aspect-video">
                  <Shot src={p.caseStudy.gallery[0].src} alt={p.caseStudy.gallery[0].caption} loading="lazy" />
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <ProjectModal project={active} onClose={close} />
    </>
  );
}
