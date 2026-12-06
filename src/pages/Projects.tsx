import { useState } from 'react';
import { graphicDesign, personalProjects, portfolioData, type Project } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';
import { Blob, Dango, Daruma, Fan, Gutter, Koi, Kumo, Lantern, MarginWord, Neko, Onigiri, Ramen, Sakura, Shelf, Spark, Sushi, Tea, Torii } from '../components/Doodle';
import { useProjectModal } from '../hooks/useProjectModal';
import Shot from '../components/Img';

/** UI/UX case studies first, then personal builds, then the posters, each group in its own run of screens. */
const FILTERS = ['All', 'UI/UX', 'Personal', 'Graphics'] as const;
type Filter = (typeof FILTERS)[number];
const { projects } = portfolioData;
const COUNT: Record<Filter, number> = {
  All: projects.length + personalProjects.length + 1,
  'UI/UX': projects.length,
  Personal: personalProjects.length,
  Graphics: 1,
};

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const { active, open, close } = useProjectModal();
  const show = (f: Filter) => filter === 'All' || filter === f;

  return (
    <>
      <section className="hero screen" style={{ ['--h' as string]: 1 }} data-enter>
        <div className="wrap h-full">
          <div className="hero-text grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
            <MarginWord word="プロジェクト" />
            <h1 className="t-h1">
              UI/UX case studies, plus{' '}
              <span className="u-squiggle">things I build</span>
            </h1>
            <p className="lead mt-6 max-w-[40ch]">
              A journal platform, a multi-bank wallet, a study-abroad tool and a train app for Japan come first. After
              them: Kuro Sensei, a voice tutor I built to practise my Japanese, and event posters for the student council.
            </p>
            <div role="tablist" aria-label="Filter projects" className="mt-8 inline-flex max-w-full gap-1 self-start rounded-full bg-sky/45 p-1">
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
                  {f} <span className="tabular-nums opacity-70 max-[419px]:hidden">{COUNT[f]}</span>
                </button>
              ))}
            </div>
                      <Shelf items={[[Sushi, 'すし'], [Dango, 'だんご'], [Fan, '扇子']]} />
</div>

          <div className="relative min-h-[320px] lg:col-span-6 lg:col-start-7 lg:h-full">
            <Blob variant={2} className="absolute inset-[6%] h-[88%] w-[88%] text-sky" />
            <Ramen late className="absolute bottom-[1%] left-[4%] z-20 w-[15%] text-shu" />
            <Onigiri className="absolute top-[2%] right-[8%] z-20 w-[12%] -rotate-12 text-accent" />
            <Spark late className="absolute top-[56%] right-[12%] z-20 w-8 text-accent" />
            {projects.map((p, i) => {
              const src = p.caseStudy.gallery[2]?.src ?? p.thumbnail;
              const place = [
                'left-0 top-[4%] w-[54%]',
                'right-0 top-[22%] w-[52%]',
                'left-[3%] top-[48%] w-[52%]',
                'right-[5%] bottom-[3%] w-[54%]',
              ][i % 4];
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

      {show('UI/UX') &&
        projects.map((p, i) => (
          <ProjectSection
            key={p.slug}
            p={p}
            i={i}
            word={['研究', 'お金', '留学', '駅'][i % 4]}
            meta={`${String(i + 1).padStart(2, '0')} · UI/UX · ${p.category} · ${p.year}`}
            onOpen={open}
            {...(p.slug === 'ekihub' && {
              shelf: [[Torii, '鳥居'], [Lantern, '提灯'], [Ramen, 'ラーメン']] as ShelfItems,
              gutter: [Kumo, Spark],
              gutterWord: 'えき',
            })}
          />
        ))}
      {show('Personal') &&
        personalProjects.map((p, i) => (
          <ProjectSection
            key={p.slug}
            p={p}
            i={i + 1}
            word="日本語"
            meta={`Personal project · Web app · ${p.year}`}
            onOpen={open}
            shelf={[[Daruma, 'だるま'], [Koi, '鯉'], [Sushi, 'すし']]}
            gutter={[Kumo, Sakura]}
            gutterWord="がんばろう"
          />
        ))}
      {show('Graphics') && <GraphicsSection />}

      <ProjectModal project={active} onClose={close} />
    </>
  );
}

type ShelfItems = Parameters<typeof Shelf>[0]['items'];
type GutterItems = Parameters<typeof Gutter>[0]['items'];

/** One case study on one screen: the facts on the left, two screens on the right. */
function ProjectSection({
  p,
  i,
  word,
  meta,
  onOpen,
  shelf,
  gutter,
  gutterWord,
}: {
  p: Project;
  i: number;
  word: string;
  meta: string;
  onOpen: (p: Project) => void;
  shelf?: ShelfItems;
  gutter?: GutterItems;
  gutterWord?: string;
}) {
  return (
    <section id={p.slug} className="screen" style={{ ['--h' as string]: 1 }}>
      <div className="wrap grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
          <MarginWord word={word} />
          <p className="meta">{meta}</p>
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
          <button type="button" onClick={() => onOpen(p)} className="btn btn-primary mt-8">
            Read the {p.title} case study
          </button>
          <Shelf items={shelf ?? [[[Ramen, Onigiri, Dango][i % 3], ['ラーメン', 'おにぎり', 'だんご'][i % 3]], [[Koi, Daruma, Neko][i % 3], ['鯉', 'だるま', '招き猫'][i % 3]], [[Sakura, Fan, Tea][i % 3], ['桜', '扇子', 'お茶'][i % 3]]]} />
        </div>
        <Gutter items={gutter ?? [[Kumo, Fan, Sushi][i % 3], Sakura]} word={gutterWord} />

        <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          <button type="button" onClick={() => onOpen(p)} aria-label={`Open ${p.title}`} className="frame zoom block aspect-video">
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
  );
}

/** Graphic design: two event posters in their own 4:5 frames, beside the same facts a case study has. */
function GraphicsSection() {
  const g = graphicDesign;
  return (
    <section id="graphic-design" className="screen" style={{ ['--h' as string]: 1 }}>
      <div className="wrap grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
          <MarginWord word="デザイン" />
          <p className="meta">Graphic design · Posters · {g.year}</p>
          <h2 className="t-h2 mt-3">{g.title}</h2>
          <p className="mt-3 text-lg text-ink">{g.client}</p>
          <p className="mt-6 max-w-[46ch] text-ink">{g.tagline}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
            <div>
              <dt className="meta">Role</dt>
              <dd className="text-ink">{g.role}</dd>
            </div>
            <div>
              <dt className="meta">Tools</dt>
              <dd className="text-ink">{g.tools.join(', ')}</dd>
            </div>
            <div className="col-span-2">
              <dt className="meta">Scope</dt>
              <dd className="text-ink">{g.scope.join(', ')}</dd>
            </div>
          </dl>
          <Shelf items={[[Onigiri, 'おにぎり'], [Fan, '扇子'], [Tea, 'お茶']]} />
        </div>
        <Gutter items={[Spark, Sakura]} word="ポスター" />

        <div className="relative grid grid-cols-2 items-start gap-4 lg:col-span-6 lg:col-start-7 lg:block lg:h-full">
          <Blob variant={1} className="absolute inset-[14%_6%_10%_10%] hidden h-[76%] w-[84%] text-sky/70 lg:block" />
          {g.pieces.map((p, i) => (
            <a
              key={p.src}
              href={p.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open the full poster: ${p.alt}`}
              className={`frame zoom block aspect-[4/5] max-lg:!rounded-xl lg:absolute lg:w-[min(56%,calc((100svh-var(--pad-t)-var(--pad-b))*0.56))] lg:!rounded-2xl lg:border-4 lg:border-card lg:shadow-[0_1px_0_var(--color-line)] lg:hover:z-10 ${
                i === 0 ? 'lg:top-0 lg:left-0' : 'lg:right-0 lg:bottom-0'
              }`}
            >
              <Shot src={p.src} alt={p.alt} loading="lazy" sizes="(min-width: 1024px) 30vw, 45vw" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
