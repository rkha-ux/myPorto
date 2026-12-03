import { portfolioData } from '../data/portfolioData';
import Entry, { Dashes } from '../components/Entry';
import { Lantern, MarginWord, Neko, Shelf, Torii } from '../components/Doodle';

import { dateRange, experienceId, metaLine } from '../components/Ledger';

const { experience } = portfolioData;

export default function Experience() {
  return (
    <>
      <section className="hero screen" style={{ ['--h' as string]: 1 }} data-enter>
        <div className="wrap h-full">
          <div className="hero-text grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
            <MarginWord word="経歴" />
            <h1 className="t-h1">
              Teaching, lab and{' '}
              <span className="u-squiggle">design work</span>
            </h1>
            <p className="lead mt-6 max-w-[40ch]">
              Five roles at Telkom University since 2025: two lab posts, a UI/UX internship and two student
              organisations.
            </p>
                      <Shelf items={[[Torii, '鳥居'], [Lantern, '提灯'], [Neko, '招き猫']]} />
</div>

          <nav aria-label="Roles" className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-line">
              {experience.map((e) => (
                <li key={experienceId(e)} className="border-b border-line">
                  <a
                    href={`#${experienceId(e)}`}
                    className="group grid gap-1 py-5 transition-colors sm:grid-cols-[1fr_auto] sm:gap-6"
                  >
                    <span>
                      <span className="link-draw text-lg leading-snug text-navy">{e.role}</span>
                      <span className="meta block">{e.organization}</span>
                    </span>
                    <span className="meta sm:pt-1">{dateRange(e.start, e.end)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          </div>
        </div>
      </section>

      {experience.map((e, i) => (
        <Entry
          key={experienceId(e)}
          id={experienceId(e)}
          index={i}
          kicker={e.group === 'Experience' ? 'Work' : 'Leadership and organisations'}
          title={e.role}
          org={e.organization}
          meta={metaLine(e.start, e.end, e.location)}
          image={e.image}
          alt={e.imageCaption ?? `${e.organization}`}
        >
          {e.description && <p className="mb-4">{e.description}</p>}
          <Dashes items={e.responsibilities} />
        </Entry>
      ))}
    </>
  );
}
