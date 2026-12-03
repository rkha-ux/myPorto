import { useEffect, useRef, type CSSProperties, type SVGProps } from 'react';
import { ratioOf } from '../data/imageSizes';

/* Hand-drawn marks. Underlines and loops round words are CSS (.u-squiggle, .u-loop in index.css) so
   they never count as lines of a heading; the drawings below are SVG line art that draws itself once
   (.doodle: every path has pathLength 1). All are decoration, hidden from screen readers. */

type P = SVGProps<SVGSVGElement> & { late?: boolean };
const base = (late?: boolean, className = '') => `doodle ${late ? 'late' : ''} pointer-events-none ${className}`;
const pen = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  pathLength: 1,
};

function Art({ late, className, paths, w = 2.4, view = '0 0 100 100', ...rest }: P & { paths: string[]; w?: number; view?: string }) {
  return (
    <svg viewBox={view} aria-hidden="true" className={base(late, className)} {...rest}>
      {paths.map((p) => (
        <path key={p} {...pen} strokeWidth={w} d={p} />
      ))}
    </svg>
  );
}

/** A curved arrow with a hand-drawn head. */
export const Arrow = (p: P) => (
  <Art {...p} view="0 0 120 80" w={2.5} paths={['M6 10c30-6 66 2 86 24 9 10 13 21 14 34', 'M94 56l12 14 9-17']} />
);

/** A small four-point spark. */
export const Spark = (p: P) => (
  <Art {...p} view="0 0 40 40" w={2.5} paths={['M20 3c1 9 3 14 17 17-14 2-16 6-17 17-2-11-4-15-17-17 13-3 16-8 17-17z']} />
);

/** Onigiri: a rice triangle, its nori band and two sesame seeds. */
export const Onigiri = (p: P) => (
  <Art
    {...p}
    paths={[
      'M50 13c7 0 12 7 18 17l17 30c7 13 1 26-13 26H28c-14 0-20-13-13-26l17-30c6-10 11-17 18-17z',
      'M35 86V64c10 2 20 2 30 0v22',
      'M44 40l3-1',
      'M55 47l3 1',
    ]}
  />
);

/** A bowl of ramen with chopsticks, an egg, a fish-cake swirl and steam. */
export const Ramen = (p: P) => (
  <Art
    {...p}
    paths={[
      'M9 50h82c0 22-18 37-41 37S9 72 9 50z',
      'M39 87l2 6h18l2-6',
      'M20 50c3-7 7 6 11-1s8-6 11 1 8 6 11-1 8-6 11 1 8 6 10-1',
      'M62 44a8 8 0 1 1 16 0',
      'M29 45c-1-6 9-7 9-1s-6 5-6 1',
      'M56 34l36-24',
      'M61 38l36-20',
      'M33 30c-4-5 3-9 0-15',
      'M45 28c-4-5 3-9 0-15',
    ]}
  />
);

/** A torii gate. */
export const Torii = (p: P) => (
  <Art
    {...p}
    paths={[
      'M6 20c28 6 60 6 88 0l-3 9c-26 4-56 4-82 0z',
      'M16 41h68',
      'M50 30v11',
      'M28 30v62',
      'M72 30v62',
      'M23 92h10M67 92h10',
    ]}
  />
);

/** Mount Fuji with its snow line and a sun. */
export const Fuji = (p: P) => (
  <Art
    {...p}
    paths={[
      'M3 86l34-56c4-7 22-7 26 0l34 56',
      'M29 43l7 6 6-6 7 8 6-8 7 6 7-6',
      'M82 22a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    ]}
  />
);

/** A sakura blossom: five notched petals. */
export const Sakura = (p: P) => (
  <Art
    {...p}
    paths={[0, 72, 144, 216, 288].map(
      (a) => {
        const r = (a * Math.PI) / 180;
        const pt = (x: number, y: number) => {
          const X = 50 + x * Math.cos(r) - y * Math.sin(r);
          const Y = 50 + x * Math.sin(r) + y * Math.cos(r);
          return `${X.toFixed(1)} ${Y.toFixed(1)}`;
        };
        return `M${pt(0, -6)}C${pt(-16, -16)} ${pt(-12, -38)} ${pt(-4, -40)}L${pt(0, -34)}L${pt(4, -40)}C${pt(12, -38)} ${pt(16, -16)} ${pt(0, -6)}`;
      },
    ).concat(['M48 50h4'])}
  />
);

/** A paper lantern (chochin). */
export const Lantern = (p: P) => (
  <Art
    {...p}
    paths={[
      'M36 12h28v7H36z',
      'M38 19c-16 16-16 48 0 64h24c16-16 16-48 0-64z',
      'M27 36h46M24 51h52M27 66h46',
      'M36 83h28v6H36z',
      'M50 89v8',
      'M50 4v8',
    ]}
  />
);

/** A row of seigaiha waves. */
export const Waves = (p: P) => (
  <Art
    {...p}
    view="0 0 200 40"
    w={2}
    paths={[
      'M2 38a24 24 0 0 1 48 0a24 24 0 0 1 48 0a24 24 0 0 1 48 0a24 24 0 0 1 48 0',
      'M12 38a14 14 0 0 1 28 0M60 38a14 14 0 0 1 28 0M108 38a14 14 0 0 1 28 0M156 38a14 14 0 0 1 28 0',
    ]}
  />
);


/** Dango: three rice dumplings on a stick. */
export const Dango = (p: P) => (
  <Art {...p} paths={['M50 6v90', 'M61 24a11 11 0 1 1-22 0 11 11 0 0 1 22 0', 'M61 46a11 11 0 1 1-22 0 11 11 0 0 1 22 0', 'M61 68a11 11 0 1 1-22 0 11 11 0 0 1 22 0', 'M45 21l3-2M53 44l3 1']} />
);

/** A piece of nigiri sushi. */
export const Sushi = (p: P) => (
  <Art
    {...p}
    paths={[
      'M14 66c0-10 10-14 36-14s36 4 36 14-10 14-36 14-36-4-36-14z',
      'M10 56c4-14 22-20 44-18s34 8 38 16c-6 6-20 8-40 8S16 64 10 56z',
      'M34 44l6 16M50 41l6 18M66 43l4 16',
    ]}
  />
);

/** A daruma doll. */
export const Daruma = (p: P) => (
  <Art
    {...p}
    paths={[
      'M50 8c24 0 38 20 38 44S72 92 50 92 12 78 12 52 26 8 50 8z',
      'M29 36c4-9 38-9 42 0 3 11-3 25-21 25S26 47 29 36z',
      'M39 43h2M59 43h2',
      'M33 33l9 3M67 33l-9 3',
      'M44 53c3 2 9 2 12 0',
      'M40 76c6-5 14-5 20 0',
    ]}
  />
);

/** A koi fish. */
export const Koi = (p: P) => (
  <Art
    {...p}
    paths={[
      'M8 50c14-17 46-21 66-6 6 4 10 6 12 6-2 0-6 2-12 6-20 15-52 11-66-6z',
      'M86 50l12-14-3 14 3 14z',
      'M42 37c3-8 11-10 15-5M42 63c3 8 11 10 15 5',
      'M22 47h1',
      'M38 50c4-6 12-4 12 2-6 4-10 2-12-2z',
    ]}
  />
);

/** A folding fan. */
export const Fan = (p: P) => (
  <Art
    {...p}
    paths={[
      'M50 88L8 38c26-30 58-30 84 0z',
      'M50 88L22 26M50 88L36 19M50 88V17M50 88l14-69M50 88l28-62',
      'M40 76c6-3 14-3 20 0',
    ]}
  />
);

/** A curling cloud. */
export const Kumo = (p: P) => (
  <Art
    {...p}
    view="0 0 120 70"
    paths={[
      'M12 58c-8-12 6-24 18-16 0-16 24-22 32-8 8-12 32-8 30 10 12-2 20 14 8 18H20c-6 0-9-2-8-4z',
      'M44 50c0-6 10-6 10 0s-8 5-7 1',
      'M74 48c0-5 8-5 8 0',
    ]}
  />
);

/** Two bamboo stalks with leaves. */
export const Bamboo = (p: P) => (
  <Art
    {...p}
    paths={[
      'M32 96V6M56 96V20',
      'M28 30h8M28 58h8M28 82h8M52 42h8M52 70h8',
      'M36 30c14-8 26-6 34 0-12 4-24 4-34 0z',
      'M60 42c10-10 22-12 32-8-10 6-22 10-32 8z',
      'M28 58c-10-6-20-6-26 0 8 4 18 4 26 0z',
    ]}
  />
);

/** A cup of green tea. */
export const Tea = (p: P) => (
  <Art
    {...p}
    paths={[
      'M18 40h64l-6 40c-1 8-8 12-16 12H40c-8 0-15-4-16-12z',
      'M40 30c-4-6 4-10 0-18M58 30c-4-6 4-10 0-18',
      'M28 58c6-4 12 4 18 0s12-4 18 0 10 4 12 0',
    ]}
  />
);

/** A beckoning lucky cat. */
export const Neko = (p: P) => (
  <Art
    {...p}
    paths={[
      'M20 44c0-16 10-24 30-24s30 8 30 24-12 28-30 28-30-12-30-28z',
      'M24 30l2-18 14 11M76 30l-2-18-14 11',
      'M37 43c2-3 5-3 7 0M56 43c2-3 5-3 7 0',
      'M46 53c2 3 6 3 8 0',
      'M12 48l16 2M12 56l16-2M88 48l-16 2M88 56l-16-2',
      'M30 70c-4 8-4 18 2 24h36c6-6 6-16 2-24',
      'M80 66c10-6 12-18 6-24-6-4-12 2-10 8',
    ]}
  />
);

/** A loose spiral. */
export const Swirl = (p: P) => (
  <Art {...p} paths={['M50 50c0-5 8-5 8 1s-10 10-16 2 2-20 16-18 20 18 6 30-34 10-32-12 22-34 44-22']} />
);

/** A zigzag pen stroke. */
export const Zigzag = (p: P) => (
  <Art {...p} view="0 0 120 30" paths={['M4 24l10-18 10 18 10-18 10 18 10-18 10 18 10-18 10 18 10-18 10 18 10-18']} />
);


type Art = (p: P) => JSX.Element;
const SIZE = { s: 'w-[56px]', m: 'w-[84px]', l: 'w-[120px]' };
const TONE = ['text-shu', 'text-navy', 'text-accent'];
/** Playful tilts, dealt in turn so neighbours never lean the same way. */
export const TILT = ['-rotate-6', 'rotate-[4deg]', '-rotate-3', 'rotate-12', '-rotate-[10deg]', 'rotate-6'];
const HOP = ['', '-translate-y-3', '-translate-y-1', '-translate-y-5'];

/**
 * A row of stickers along the foot of a text column: each drawing the same size on one baseline,
 * its name in kana under it. Laptops and up; it sits on the column's bottom line.
 */
/**
 * A little drawn scene for the space under a wide photograph: three things in a row on a pen
 * scribble, the middle one on the scribble, a vertical word at the end. It keeps its shape in a
 * short strip or a tall one, because the row is centred and the drawings cap at the strip's height.
 */
export function Scene({ items, word }: { items: [Art, string][]; word?: string }) {
  return (
    <div aria-hidden="true" className="scene relative mt-6 hidden min-h-[120px] w-full flex-1 items-center justify-between gap-4 px-2 lg:flex">
      <Scribble className="absolute top-1/2 left-[28%] h-[min(88%,220px)] w-[40%] -translate-y-1/2 text-sky/60" />
      {items.map(([C, label], i) => (
        <span key={label + i} className={`relative flex h-full max-h-[190px] flex-col items-center justify-center gap-2 ${i === 1 ? 'flex-1' : ''}`}>
          <C late={i % 2 === 1} className={`h-auto max-h-[70%] ${i === 1 ? 'w-[130px]' : 'w-[96px]'} ${tiltOf(C, i + 1)} ${TONE[(i + 1) % 3]}`} />
          <span className={`kana text-[18px] ${LEAN[(i + 1) % LEAN.length]}`}>{label}</span>
        </span>
      ))}
      {word && <span className="kana-big relative text-[24px] [writing-mode:vertical-rl]">{word}</span>}
    </div>
  );
}

/**
 * What may lean. Things that stand, hang or hold liquid (a gate, a mountain, a lantern, a cup,
 * a bowl, bamboo, water, a cloud) stay upright; loose things lean in turn.
 */
const UPRIGHT = new Set<Art>([Torii, Fuji, Lantern, Tea, Ramen, Bamboo, Waves, Kumo]);
export const tiltOf = (C: Art, i: number) => (UPRIGHT.has(C) ? '' : TILT[i % TILT.length]);
/** Labels under drawings lean only a little, so they still read as words. */
const LEAN = ['-rotate-2', 'rotate-3', '-rotate-3', 'rotate-2'];

export function Shelf({ items, dark = false }: { items: [Art, string][]; dark?: boolean }) {
  return (
    <div aria-hidden="true" className="shelf mt-auto hidden items-end gap-7 pt-10 lg:flex">
      {items.map(([C, label], i) => (
        <span key={label + i} className={`flex flex-col items-start gap-2 ${HOP[i % HOP.length]}`}>
          <C late={i % 2 === 1} className={`${SIZE.m} ${tiltOf(C, i)} ${dark ? (i % 2 ? 'text-sky' : 'text-shu') : TONE[i % 3]}`} />
          <span className={`kana text-[17px] ${LEAN[i % LEAN.length]} ${dark ? '!text-sky' : ''}`}>{label}</span>
        </span>
      ))}
    </div>
  );
}

/** The empty sixth column between a split's text and its picture, given a column of small drawings. */
export function Gutter({ items, word }: { items: Art[]; word?: string }) {
  return (
    <div aria-hidden="true" className="gutter hidden flex-col items-center justify-between py-2 lg:col-start-6 lg:row-start-1 lg:flex">
      {items.map((C, i) => (
        <C key={i} late={i % 2 === 1} className={`${SIZE.s} ${tiltOf(C, i + 3)} ${TONE[(i + 1) % 3]}`} />
      ))}
      {word && <span className="kana-big text-[22px] [writing-mode:vertical-rl]">{word}</span>}
    </div>
  );
}

/** A section's name in Japanese, set by hand above its heading. */
export function MarginWord({ word, dark = false }: { word: string; dark?: boolean }) {
  return (
    <span aria-hidden="true" className={`kana-big mb-2 inline-block w-fit text-[20px] leading-none tracking-[0.12em] ${dark ? '!text-sky' : ''}`}>
      {word}
    </span>
  );
}

type Mark = [(p: P) => JSX.Element, string];

/** Hand-lettered Japanese for the decoration layer: a label beside a drawing, or a vertical word. */
export const J =
  (text: string, vertical = false) =>
  ({ className = '' }: P) => (
    <span className={`kana leading-none ${vertical ? '[writing-mode:vertical-rl] tracking-[0.2em]' : ''} ${className}`}>{text}</span>
  );
/**
 * A section's decoration layer: big hand-drawn things in the empty corners, behind the content
 * (laptops and up; a phone keeps only the drawings inside the content).
 */
export function Layer({ marks }: { marks: Mark[] }) {
  return (
    <div aria-hidden="true" className="doodle-layer pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
      {marks.map(([C, cls], i) => (
        <C key={i} late={i % 2 === 1} className={`absolute ${cls}`} />
      ))}
    </div>
  );
}

/** A dense pen scribble that fills a rounded shape, drawn in one stroke; sits behind a cut-out. */
const SCRIBBLE =
  'M125 69 L153 58 L200 43 L94 108 L83 123 L231 35 L247 34 L68 150 L61 169 L273 35 L299 40 L55 190 L55 206 L312 42 L316 55 L48 225 L47 244 L337 59 L344 66 L49 255 L34 274 L359 75 L372 80 L42 285 L50 299 L376 98 L399 101 L42 320 L44 336 L406 113 L410 127 L56 346 L58 361 L418 132 L426 142 L60 370 L67 384 L424 160 L431 170 L77 396 L86 401 L442 181 L448 196 L86 416 L98 428 L452 208 L450 226 L111 438 L119 444 L452 236 L453 257 L136 453 L139 461 L462 265 L456 287 L161 467 L177 476 L455 303 L451 319 L194 487 L212 487 L446 343 L448 355 L224 495 L253 494 L423 386 L424 403 L277 491 L312 489 L388 440';
export function Scribble({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 520" preserveAspectRatio="none" aria-hidden="true" className={`doodle scribble pointer-events-none ${className}`}>
      <path {...pen} strokeWidth={22} d={SCRIBBLE} />
    </svg>
  );
}

/** A soft organic shape behind a picture. */
const BLOBS = [
  'M421 64c64 49 96 142 74 226-22 85-98 160-190 176S103 437 50 360C-4 283-17 172 36 98 89 24 204-12 286 4c47 9 92 31 135 60z',
  'M456 132c39 79 31 186-28 258s-168 108-258 86C80 454 16 383 3 300-10 216 31 121 105 63 179 4 286-17 358 18c42 21 76 63 98 114z',
  'M402 38c71 37 108 129 96 213-12 83-73 158-153 197-81 39-181 41-249-11C28 386-7 288 1 202 9 116 60 42 137 13 214-17 331 1 402 38z',
];
export function Blob({ variant = 0, className = '' }: { variant?: number; className?: string }) {
  return (
    <svg viewBox="0 0 500 500" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <path fill="currentColor" d={BLOBS[variant % BLOBS.length]} />
    </svg>
  );
}

/** A red hanko seal with Rakha's name in katakana. */
export function Hanko({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`hanko kana-big ${className}`}>
      ラカ
    </span>
  );
}

/**
 * A photograph in a frame of its own shape: landscape pictures in landscape frames, upright ones in
 * upright frames. It fills the box it is given by width or by height, whichever runs out first.
 */
export function Photo({
  src,
  alt,
  className = '',
  imgClass = '',
  eager,
  fit = 'width',
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClass?: string;
  eager?: boolean;
  /** "width": as wide as the box; "height": as tall as the box (an upright picture in a split column). */
  fit?: 'width' | 'height';
  style?: CSSProperties;
}) {
  const r = ratioOf(src);
  return (
    <div
      className={`frame zoom ${fit === 'height' ? 'mx-auto max-h-[70svh] w-auto lg:mx-0 lg:h-full lg:max-h-none lg:max-w-full' : 'w-full max-h-full'} ${className}`}
      style={{ aspectRatio: String(r), ...style }}
    >
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className={imgClass} />
    </div>
  );
}

/** Mounts the element's dealt moment ([data-moment]) with the kit's loader in public/assets/moments. */
export function useMoment<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = window as unknown as { __momentMount?: (el: Element) => Promise<unknown> };
    const run = () => w.__momentMount?.(el);
    if (w.__momentMount) run();
    else {
      window.addEventListener('moments:loaded', run, { once: true });
      if (!document.getElementById('moments-loader')) {
        const s = document.createElement('script');
        s.type = 'module';
        s.id = 'moments-loader';
        s.textContent =
          "import { mount } from '/assets/moments/moments.js'; window.__momentMount = mount; window.dispatchEvent(new Event('moments:loaded'));";
        s.onerror = () => el.classList.add('mo-safe');
        document.head.appendChild(s);
      }
    }
    return () => window.removeEventListener('moments:loaded', run);
  }, []);
  return ref;
}
