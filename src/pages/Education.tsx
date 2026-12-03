import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Entry, { Dashes } from '../components/Entry';
import { Daruma, Fuji, Koi, Lantern, MarginWord, Sakura, Shelf, Tea } from '../components/Doodle';
import { educationId, metaLine } from '../components/Ledger';

const { education, skills, englishScores, certifications } = portfolioData;

export default function Education() {
  return (
    <>
      <section className="hero screen" style={{ ['--h' as string]: 1 }} data-enter>
        <div className="wrap h-full">
          <div className="hero-text grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
            <MarginWord word="学歴" />
            <h1 className="t-h1">
              Informatics in Bandung, two summers in{' '}
              <span className="u-loop">Korea</span>
            </h1>
            <p className="lead mt-6 max-w-[40ch]">
              A bachelor’s in Informatics, International Class, at Telkom University, with summer schools at Hanyang
              and Jeju National University in 2026.
            </p>
                      <Shelf items={[[Fuji, '富士山'], [Sakura, '桜'], [Tea, 'お茶']]} />
</div>

          <nav aria-label="Schools" className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-line">
              {education.map((ed) => (
                <li key={educationId(ed)} className="border-b border-line">
                  <a href={`#${educationId(ed)}`} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
                    <span>
                      <span className="link-draw text-lg leading-snug text-navy">{ed.institution}</span>
                      <span className="meta block">{ed.degree}</span>
                    </span>
                    <span className="meta sm:pt-1">{ed.gpa ? `GPA ${ed.gpa}` : ed.location}</span>
                  </a>
                </li>
              ))}
              <li className="border-b border-line">
                <a href="#skills" className="grid gap-1 py-5">
                  <span className="link-draw justify-self-start text-lg text-navy">Skills, English scores and certificates</span>
                </a>
              </li>
            </ol>
          </nav>
          </div>
        </div>
      </section>

      {education.map((ed, i) => {
        const facts = [ed.gpa && `GPA ${ed.gpa}`, ed.expectedGraduation && `graduating ${ed.expectedGraduation}`]
          .filter(Boolean)
          .join(', ');
        return (
          <Entry
            key={educationId(ed)}
            id={educationId(ed)}
            index={i}
            kicker={facts ? facts.charAt(0).toUpperCase() + facts.slice(1) : 'Summer school'}
            title={ed.degree}
            org={ed.institution}
            meta={metaLine(ed.start, ed.end, ed.location)}
            image={ed.image}
            logo={ed.logo}
            alt={ed.imageCaption ?? `${ed.institution} logo`}
          >
            {ed.coursework.length > 0 && (
              <p className="mb-5">
                <span className="text-muted">Courses: </span>
                {ed.coursework.join(', ')}.
              </p>
            )}
            <Dashes items={ed.highlights} />
          </Entry>
        );
      })}

      <section id="skills" className="screen" style={{ ['--h' as string]: 1 }}>
        <div className="wrap flex h-full flex-col">
          <MarginWord word="技術" />
          <h2 className="t-h2 max-w-[22ch]">Skills, English scores and certificates</h2>

          <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-6">
            <div>
              <h3 className="t-h3">Skills</h3>
              <dl className="mt-5 space-y-4">
                {skills.map((g) => (
                  <div key={g.category}>
                    <dt className="meta">{g.category}</dt>
                    <dd className="text-ink">{g.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="t-h3">English</h3>
              <dl className="mt-5 space-y-4">
                {englishScores.map((s) => (
                  <div key={s.test}>
                    <dt className="meta">{s.test}</dt>
                    <dd className="text-2xl tracking-tight text-navy tabular-nums">{s.score}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="t-h3">Certificates</h3>
              <ul className="mt-5 space-y-4">
                {certifications.map((c) => (
                  <li key={c.title}>
                    {c.credentialUrl ? (
                      <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 text-ink">
                        {c.title} <ArrowUpRight size={15} strokeWidth={1.75} />
                      </a>
                    ) : (
                      <p className="text-ink">{c.title}</p>
                    )}
                    <p className="meta">
                      {c.issuer}
                      {c.date && ` · ${c.date}`}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div aria-hidden="true" className="mt-auto hidden items-end gap-12 pt-8 lg:flex">
            <Shelf items={[[Daruma, 'だるま'], [Koi, '鯉'], [Lantern, '提灯']]} />
            <span className="kana mb-14 -rotate-[7deg] text-[24px]">がんばれ！ 英語も</span>
          </div>
        </div>
      </section>
    </>
  );
}
