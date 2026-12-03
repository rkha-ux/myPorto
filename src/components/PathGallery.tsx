import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { educationId, experienceId, metaLine } from './Ledger';
import { Blob, Dango, Fan, Fuji, Gutter, Koi, Lantern, MarginWord, Photo, Sakura, Scene, Shelf, Tea } from './Doodle';
import { ratioOf } from '../data/imageSizes';

type Tab = 'Experience' | 'Education';
const TABS: Tab[] = ['Experience', 'Education'];

interface Item {
  key: string;
  title: string;
  org: string;
  when: string;
  image?: string;
  logo?: string;
  to: string;
}

const { experience, education } = portfolioData;

const ITEMS: Record<Tab, Item[]> = {
  Experience: experience.map((e) => ({
    key: experienceId(e),
    title: e.role,
    org: e.organization,
    when: metaLine(e.start, e.end),
    image: e.image,
    to: `/experience#${experienceId(e)}`,
  })),
  Education: education.map((ed) => ({
    key: educationId(ed),
    title: ed.degree,
    org: ed.institution,
    when: metaLine(ed.start, ed.end, ed.location),
    image: ed.image,
    logo: ed.logo,
    to: `/education#${educationId(ed)}`,
  })),
};


/** Home: the roles and the schools, one tab at a time; the photograph follows the row you point at. */
export default function PathGallery() {
  const [tab, setTab] = useState<Tab>('Experience');
  const [pick, setPick] = useState(0);
  const items = ITEMS[tab];
  const shown = items[pick] ?? items[0];
  const choose = (t: Tab) => {
    setTab(t);
    setPick(0);
  };

  return (
    <section id="path" className="screen" style={{ ['--h' as string]: 1 }}>
      <div className="wrap grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
          <MarginWord word="経歴と学歴" />
          <h2 className="t-h2">Roles and schools since 2024</h2>
          <div role="tablist" aria-label="Experience or education" className="mt-6 flex w-full gap-1 self-start rounded-full bg-sky/45 p-1 sm:w-auto">
            {TABS.map((t) => (
              <button
                key={t}
                role="tab"
                id={`tab-${t}`}
                aria-selected={tab === t}
                aria-controls={`panel-${t}`}
                onClick={() => choose(t)}
                className={`h-10 flex-1 rounded-full px-5 text-[15px] transition-colors sm:flex-none ${
                  tab === t ? 'bg-navy text-bg' : 'text-ink hover:bg-sky'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <ul id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="animate-fade-up mt-8 space-y-5">
            {items.map((item, i) => (
              <li key={item.key}>
                <Link
                  to={item.to}
                  onMouseEnter={() => setPick(i)}
                  onFocus={() => setPick(i)}
                  className="group block"
                >
                  <span className={`link-draw text-lg leading-snug ${i === pick ? 'text-navy' : 'text-ink'}`}>{item.title}</span>
                  <span className="meta block">
                    {item.org} · {item.when}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
                  <Shelf items={[[Koi, '鯉'], [Fan, '扇子'], [Dango, 'だんご']]} />
</div>
        <Gutter items={[Tea, Sakura]} word="がんばって" />

        <div className="relative min-h-[320px] lg:col-span-6 lg:col-start-7 lg:h-full">
          {shown.image ? (
            <div key={shown.key} className="animate-fade-up flex h-full flex-col items-start gap-8">
              <Photo
                src={shown.image}
                alt={`${shown.org}, ${shown.title}`}
                fit={ratioOf(shown.image) < 1.2 ? 'height' : 'width'}
                className={ratioOf(shown.image) < 1.2 ? '' : 'lg:max-h-[60%]'}
              />
              {ratioOf(shown.image) >= 1.2 && (
                <Scene items={[[Lantern, '提灯'], [Fuji, '富士山'], [Sakura, '桜']]} word="旅" />
              )}
            </div>
          ) : (
            <div key={shown.key} className="frame animate-fade-up grid aspect-[4/3] place-items-center">
              <Blob variant={pick} className="absolute inset-[12%] h-[76%] w-[76%] text-bg" />
              {shown.logo && <img src={shown.logo} alt={shown.org} className="relative !h-auto w-[34%] !object-contain" />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
