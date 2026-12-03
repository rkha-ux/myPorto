import type { ReactNode } from 'react';
import { Bamboo, Blob, Dango, Daruma, Fan, Fuji, Gutter, Koi, Kumo, Lantern, MarginWord, Neko, Onigiri, Photo, Ramen, Sakura, Scene, Shelf, Sushi, Swirl, Tea, tiltOf, Torii } from './Doodle';
import { ratioOf } from '../data/imageSizes';

const ART = [Torii, Ramen, Lantern, Onigiri, Fuji, Sakura];
const ART_NAMES = ['鳥居', 'ラーメン', '提灯', 'おにぎり', '富士山', '桜'];
const MORE = [Daruma, Sushi, Koi, Tea, Fan, Neko, Dango, Bamboo, Kumo, Swirl];
const NAMES = ['だるま', 'すし', '鯉', 'お茶', '扇子', '招き猫', 'だんご', '竹', '雲', 'うずまき'];
const WORDS = ['がんばる', '一生懸命', '楽しい！', '勉強中', 'ありがとう', '夢'];

interface Props {
  id: string;
  kicker: string;
  title: string;
  org: string;
  meta: string;
  image?: string;
  logo?: string;
  alt: string;
  index: number;
  children: ReactNode;
}

/** One role or one school, one screen: the words left, its picture right. */
export default function Entry({ id, kicker, title, org, meta, image, logo, alt, index, children }: Props) {
  return (
    <section id={id} className="screen" style={{ ['--h' as string]: 1 }}>
      <div className="wrap grid h-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col lg:col-span-5 lg:row-start-1 lg:h-full">
          <MarginWord word={WORDS[index % WORDS.length]} />
          <p className="meta">{kicker}</p>
          <h2 className="t-h2 mt-3">{title}</h2>
          <p className="mt-3 text-lg text-ink">{org}</p>
          <p className="meta mt-1">{meta}</p>
          <div className="mt-8 border-t border-line pt-6 text-ink">{children}</div>
          <Shelf items={[[MORE[index % MORE.length], NAMES[index % NAMES.length]], [MORE[(index + 3) % MORE.length], NAMES[(index + 3) % NAMES.length]], [MORE[(index + 6) % MORE.length], NAMES[(index + 6) % NAMES.length]]]} />
        </div>
        <Gutter items={[ART[index % ART.length], MORE[(index + 8) % MORE.length]]} />

        <div className="relative lg:col-span-6 lg:col-start-7">
          {image ? (
            ratioOf(image) < 1.2 ? (
              <div className="flex h-full items-start gap-6">
                <Photo src={image} alt={alt} eager={index === 0} fit="height" />
                <Beside index={index} />
              </div>
            ) : (
              <div className="flex h-full flex-col items-start">
                <Photo src={image} alt={alt} eager={index === 0} fit="width" />
                <Scene items={[[MORE[(index + 1) % MORE.length], NAMES[(index + 1) % NAMES.length]], [ART[(index + 2) % ART.length], ART_NAMES[(index + 2) % ART.length]], [MORE[(index + 5) % MORE.length], NAMES[(index + 5) % NAMES.length]]]} word={WORDS[(index + 2) % WORDS.length]} />
              </div>
            )
          ) : (
            <div className="frame grid aspect-[4/3] place-items-center !bg-sky/40">
              <Blob variant={index} className="absolute inset-[10%] h-[80%] w-[80%] text-bg" />
              {logo && <img src={logo} alt={alt} loading="lazy" className="relative !h-auto !w-[38%] !object-contain" />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


/** Beside a tall photograph, the strip left over gets a column of drawings and a vertical word. */
function Beside({ index }: { index: number }) {
  const A = MORE[(index + 2) % MORE.length];
  const B = ART[(index + 4) % ART.length];
  return (
    <div aria-hidden="true" className="hidden h-full min-w-[72px] flex-1 flex-col items-center justify-between py-2 lg:flex">
      <span className="flex flex-col items-center gap-2">
        <A className={`w-[72px] ${tiltOf(A, 1)} text-shu`} />
        <span className="kana -rotate-2 text-[18px]">{NAMES[(index + 2) % NAMES.length]}</span>
      </span>
      <span className="kana-big text-[24px] [writing-mode:vertical-rl]">{WORDS[(index + 3) % WORDS.length]}</span>
      <B late className={`w-[72px] ${tiltOf(B, 2)} text-navy`} />
    </div>
  );
}

/** A short list with a hand-drawn dash. */
export function Dashes({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <svg viewBox="0 0 16 8" aria-hidden="true" className="mt-[11px] h-2 w-4 shrink-0 text-accent">
            <path d="M1 5c3-3 5 1 8-1s4-2 6 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
