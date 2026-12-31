import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projects } from './data';

/** Two photos of each project in use, so the wave goes round all the projects twice without repeating a picture. */
const ORDER = ['sendkicks', 'wepay', 'interlect', 'ekihub', 'chottobot', 'shp'];
const FIRST: Record<string, 1 | 2> = { sendkicks: 1, wepay: 2, interlect: 1, ekihub: 2, chottobot: 2, shp: 1 };
const CARDS = [0, 1].flatMap((round) =>
  ORDER.map((slug) => ({
    p: projects.find((x) => x.slug === slug)!,
    src: `/site/hero/${slug}-${round ? 3 - FIRST[slug] : FIRST[slug]}.webp`,
    first: !round,
  })),
);
const STEP = 360 / CARDS.length;
/** Dark layers stacked behind the picture; they give the card its thickness. */
const EDGE = [0, 1, 2, 3, 4, 5];

const DRIFT = 9; // degrees per second when nobody is touching it
const GLIDE = 1.5; // how quickly a swipe eases back into the slow flow
// The wave the cards ride, in canvas pixels. Its crest sits in the middle, behind "Designer", with a dip on each side.
const GAP = 560; // distance from one card to the next
const LENGTH = 3; // cards from crest to crest
const HEIGHT = 78; // how far cards rise and dip
const DEPTH = 130; // how far they come forward on the crest
const YAW = 40; // degrees they turn left or right on the slopes
const ROLL = 10; // degrees they lean along the slope
const LIFT = 46; // how far a card comes forward under the mouse
const [CARD_W, CARD_H, CORNER] = [480, 270, 22]; // same as .oc in site.css
const EYE = 2000; // same as the perspective on .stage
const EYE_Y = -0.3 * CARD_H; // its perspective-origin (20%), measured from the middle of the stage
const STIFF = 26; // spring for the entrance and for bringing a focused card to the middle
const DAMP = 2 * Math.sqrt(STIFF);

const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

/** The hero's wave of project cards: flows on its own, follows a drag, swipe or trackpad, and every card opens its project. */
export function Orbit() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current!;
    const el = ring.current!;
    const ink = st.parentElement!.querySelector<HTMLElement>('.hero-ink');
    const cards = [...el.querySelectorAll<HTMLElement>('.oc')];
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rot = calm ? 0 : 75; // where we are along the wave, STEP per card; starts off to the side and flows in
    let vel = 0;
    let target: number | null = 0;
    let dir = -1; // the slow flow carries on in the direction of the last swipe
    const lift = cards.map(() => 0);
    let hover = -1; // index of the card under the mouse
    let tilt = 0;
    let tiltTo = 0;
    let raf = 0;
    let wheelEnd = 0;
    let last = 0;
    let perDeg = 10; // screen pixels a card moves per degree
    let size = 1; // card scale: 1 on desktop, smaller on phones
    let swell = 0; // a fast swipe makes the wave bigger

    const measure = () => {
      size = parseFloat(getComputedStyle(st).getPropertyValue('--rs')) || 1;
      const k = st.getBoundingClientRect().width / st.offsetWidth || 1;
      perDeg = (GAP * size * k) / STEP;
    };

    /** Outline of a card as it appears on screen, so the word in front can turn white exactly where the card is. */
    const outline = (x: number, y: number, z: number, roll: number, yaw: number, up: number, ox: number, oy: number) => {
      const rad = Math.PI / 180;
      const [cr, sr, cy, sy] = [Math.cos(roll * rad), Math.sin(roll * rad), Math.cos(yaw * rad), Math.sin(yaw * rad)];
      const [ct, stl] = [Math.cos(tilt * rad), Math.sin(tilt * rad)];
      const [w, h, c, e] = [(CARD_W * size) / 2, (CARD_H * size) / 2, CORNER * size, EYE_Y * size];
      const at = (px: number, py: number) => {
        const X = px * cy + up * sy;
        const Z = z - px * sy + up * cy;
        const X2 = x + X * cr - py * sr;
        const Y2 = y + X * sr + py * cr;
        const f = EYE / (EYE - (Y2 * stl + Z * ct));
        return `${(X2 * f + ox).toFixed(1)} ${(e + (Y2 * ct - Z * stl - e) * f + oy).toFixed(1)}`;
      };
      return `M${at(c - w, -h)}L${at(w - c, -h)}Q${at(w, -h)} ${at(w, c - h)}L${at(w, h - c)}Q${at(w, h)} ${at(w - c, h)}L${at(c - w, h)}Q${at(-w, h)} ${at(-w, h - c)}L${at(-w, c - h)}Q${at(-w, -h)} ${at(c - w, -h)}Z`;
    };

    const paint = (now = 0) => {
      // Where the middle of the stage is, in the word's own pixels.
      const a = st.getBoundingClientRect();
      const b = ink?.getBoundingClientRect();
      const k = ink && b ? b.width / ink.offsetWidth || 1 : 1;
      const ox = b ? (a.left + a.width / 2 - b.left) / k : 0;
      const oy = b ? (a.top + a.height / 2 - b.top) / k : 0;
      let cut = '';
      el.style.transform = `rotateX(${tilt.toFixed(3)}deg)`;
      const sway = calm ? 0 : Math.sin(now / 1900) * 0.3; // the wave itself never sits still
      const big = 1 + Math.abs(swell) * 0.45;
      cards.forEach((c, i) => {
        const u = wrap(rot + i * STEP) / STEP; // cards away from the middle
        const off = Math.abs(u) > 2.3;
        c.classList.toggle('off', off);
        if (off) return;
        const p = (u / LENGTH) * Math.PI * 2 + sway;
        const slope = Math.sin(p); // + on the way down to the right, - on the way up from the left
        const yaw = slope * YAW * big + swell * 14;
        const x = u * GAP * size;
        const y = -Math.cos(p) * HEIGHT * big * size;
        const z = (Math.cos(p) - 1) * DEPTH * size;
        const roll = slope * ROLL * big;
        c.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateZ(${roll.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg) translateZ(${lift[i].toFixed(2)}px)`;
        if (Math.abs(u) < 1.2) cut += outline(x, y, z, roll, yaw, lift[i], ox, oy);
        c.style.setProperty('--shade', Math.max(0, Math.min(1, 1.5 - Math.abs(u))).toFixed(3));
        c.style.setProperty('--sheen', `${(50 - yaw * 1.4).toFixed(1)}%`);
        c.style.setProperty('--dim', Math.min(0.3, Math.abs(yaw) / 160).toFixed(3));
        c.style.setProperty('--name', Math.max(0, Math.min(1, 1.9 - Math.abs(u) * 2.4)).toFixed(3));
      });
      if (ink) ink.style.clipPath = cut ? `path('${cut}')` : 'inset(100%)';
    };

    const tick = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000 || 0.016);
      last = now;
      if (!drag?.moving) {
        if (target !== null) {
          vel += (-STIFF * (rot - target) - DAMP * vel) * dt;
          rot += vel * dt;
          if (Math.abs(rot - target) < 0.4 && Math.abs(vel) < 3) {
            rot = target;
            target = null;
          }
        } else {
          // Never quite stops: it only slows under the mouse so a card is easy to click.
          const pace = calm || wheelEnd || el.querySelector(':focus-visible') ? 0 : hover >= 0 ? 0.3 : 1;
          vel += (dir * DRIFT * pace - vel) * Math.min(1, dt * GLIDE);
          rot += vel * dt;
        }
      }
      lift.forEach((v, i) => { lift[i] = v + ((i === hover ? LIFT * size : 0) - v) * Math.min(1, dt * 7); });
      tilt += (tiltTo - tilt) * Math.min(1, dt * 4);
      swell += (Math.max(-1, Math.min(1, vel / 160)) - swell) * Math.min(1, dt * 5);
      paint(now);
      raf = requestAnimationFrame(tick);
    };

    // Drag and swipe
    let drag: { id: number; x: number; y: number; rot: number; moving: boolean; trail: [number, number][] } | null = null;
    let swallowClick = false;

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || drag) return;
      swallowClick = false;
      measure();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rot, moving: false, trail: [[e.timeStamp, rot]] };
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && !calm) tiltTo = -(e.clientY / window.innerHeight - 0.5) * 3;
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.moving) {
        if (Math.abs(dx) < 6) return;
        drag.moving = true;
        drag.x += Math.sign(dx) * 6; // carry on from where the drag was recognised, without a jump
        drag.rot = rot;
        drag.trail = [[drag.trail[0][0], rot]];
        target = null;
        st.setPointerCapture(e.pointerId);
        st.classList.add('grab');
      }
      rot = drag.rot + (e.clientX - drag.x) / perDeg;
      const [t0, r0] = drag.trail[0];
      if (e.timeStamp - t0 > 4) vel = ((rot - r0) / (e.timeStamp - t0)) * 1000; // feeds the swell while dragging
      drag.trail.push([e.timeStamp, rot]);
      if (drag.trail.length > 8) drag.trail.shift();
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { moving, trail } = drag;
      drag = null;
      st.classList.remove('grab');
      if (!moving) return;
      swallowClick = true; // a swipe that ends on a card must not open it
      window.setTimeout(() => { swallowClick = false; }, 80);
      // Speed over the last moments before letting go; holding still first means no throw.
      const b = trail[trail.length - 1];
      const a = trail.find(([t]) => b[0] - t < 90) ?? b;
      vel = b[0] - a[0] > 4 && e.timeStamp - b[0] < 90 ? Math.max(-420, Math.min(420, ((b[1] - a[1]) / (b[0] - a[0])) * 1000)) : 0;
      if (calm) vel = 0;
      if (Math.abs(vel) > 4) dir = Math.sign(vel);
    };
    const click = (e: MouseEvent) => {
      if (!swallowClick) return;
      e.preventDefault();
      e.stopPropagation();
      swallowClick = false;
    };

    // Two-finger swipe on a trackpad. Vertical scrolling is left alone.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (!wheelEnd) measure();
      target = null;
      vel = 0;
      rot -= e.deltaX / perDeg;
      dir = -Math.sign(e.deltaX);
      window.clearTimeout(wheelEnd);
      wheelEnd = window.setTimeout(() => { wheelEnd = 0; }, 110);
    };

    const over = (e: PointerEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>('.oc');
      hover = e.pointerType === 'mouse' && c ? cards.indexOf(c) : -1;
    };
    const leave = () => { hover = -1; tiltTo = 0; };
    // Tabbing to a card brings it to the front.
    const focus = (e: FocusEvent) => {
      const i = cards.indexOf((e.target as HTMLElement).closest('.oc') as HTMLElement);
      if (i < 0 || !(e.target as HTMLElement).matches(':focus-visible')) return;
      target = rot - wrap(rot + i * STEP);
    };

    // Only run while the hero is on screen.
    const io = new IntersectionObserver(([en]) => {
      cancelAnimationFrame(raf);
      if (en.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    measure();
    paint();
    window.addEventListener('resize', measure);
    io.observe(st);
    st.addEventListener('pointerdown', down);
    st.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    st.addEventListener('click', click, true);
    st.addEventListener('wheel', wheel, { passive: false });
    st.addEventListener('pointerover', over);
    st.addEventListener('pointerleave', leave);
    st.addEventListener('focusin', focus);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(wheelEnd);
      io.disconnect();
      window.removeEventListener('resize', measure);
      st.removeEventListener('pointerdown', down);
      st.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      st.removeEventListener('click', click, true);
      st.removeEventListener('wheel', wheel);
      st.removeEventListener('pointerover', over);
      st.removeEventListener('pointerleave', leave);
      st.removeEventListener('focusin', focus);
    };
  }, []);

  return (
    <div className="stage" ref={stage} role="group" aria-label="Featured projects">
      <div className="orbit" ref={ring}>
        {CARDS.map(({ p, src, first }) => (
          <Link
            key={src}
            className="oc"
            to={`/work/${p.slug}`}
            draggable={false}
            aria-label={first ? p.title : undefined}
            aria-hidden={first ? undefined : true}
            tabIndex={first ? undefined : -1}
          >
            <span className="oc-in">
            {EDGE.map((n) => <span key={n} className="oc-e" style={{ '--n': n } as React.CSSProperties} />)}
            <span className="oc-f">
              <img src={src} alt="" width={1200} height={675} draggable={false} />
              <span className="oc-n">{p.title}<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10l6-6M5 4h5v5" /></svg></span>
            </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
