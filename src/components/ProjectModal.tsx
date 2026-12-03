import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;
  const { caseStudy: cs } = project;

  const meta: [string, string][] = [
    ['Client', project.client],
    ['Role', project.role],
    ['Year', project.year],
    ['Tools', project.tools.join(', ')],
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex justify-end bg-ink/45"
      onClick={onClose}
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up h-full w-full max-w-3xl overflow-y-auto border-l border-line bg-bg"
      >
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-bg px-6 sm:px-10">
          <span className="meta">{project.category} · {project.year}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-sky/50 text-navy transition-colors hover:bg-navy hover:text-bg"
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        <div className="px-6 py-10 sm:px-10 sm:py-12">
          <p className="meta">{project.client}</p>
          <h2 className="t-h2 mt-2">
            {project.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">{project.tagline}</p>

          <p className="meta mt-6">{project.scope.join(', ')}</p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 sm:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="meta">{k}</dt>
                <dd className="mt-1 text-[15px] leading-snug text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="frame mt-8 aspect-video">
            <img src={project.thumbnail} alt={`${project.title} main screens`} />
          </div>

          <Section title="Context">
            <p className="leading-relaxed text-ink">{cs.context}</p>
          </Section>

          <Section title="The challenge">
            <blockquote className="border-l-2 border-accent pl-5 text-lg leading-relaxed text-navy">
              {cs.challenge}
            </blockquote>
          </Section>

          <Section title="The approach">
            <ol className="divide-y divide-line border-y border-line">
              {cs.approach.map((step) => (
                <li key={step.phase} className="grid gap-2 py-5 sm:grid-cols-[44px_1fr] sm:gap-4">
                  <span className="meta pt-0.5">{step.phase}</span>
                  <div>
                    <h4 className="text-lg text-navy">{step.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          {cs.gallery.length > 0 && (
            <Section title="Screens">
              <div className="flex flex-col gap-8">
                {cs.gallery.map((item) => (
                  <div key={item.src} className="frame aspect-video !rounded-2xl">
                    <img src={item.src} alt={item.caption} loading="lazy" />
                  </div>
                ))}
              </div>
            </Section>
          )}

          <Section title="Deliverables">
            <ul className="space-y-2.5">
              {cs.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Outcome">
            <p className="leading-relaxed text-ink">{cs.outcome}</p>
            {cs.metrics && cs.metrics.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-line pt-6">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse">
                    <dt className="meta mt-1">{m.label}</dt>
                    <dd className="text-3xl tracking-tight text-navy">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Section>

          {project.links && project.links.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-8">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  {l.label} <ArrowUpRight size={15} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 grid gap-4 border-t border-line pt-7 sm:grid-cols-[150px_1fr] sm:gap-8">
      <h3 className="text-[15px] text-muted">{title}</h3>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
