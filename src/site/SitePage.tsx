import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NotFound from '../pages/NotFound';

type PageData = { css: string; fonts: string[]; html: string };

const pages = import.meta.glob<PageData>('./pages/*.json', { eager: true, import: 'default' });
const page = (name: string) => pages[`./pages/${name}.json`];

const EMAIL = 'rakhaanargyawibowo@student.telkomuniversity.ac.id';
const LINKS: Record<string, [string, string]> = {
  copy: [EMAIL, 'Email copied'],
  copyFoot: [EMAIL, 'Email copied'],
  copyLi: ['https://www.linkedin.com/in/rakha-anargya-wibowo-a38b05326', 'Link copied'],
  copyIg: ['https://www.instagram.com/your-handle', 'Link copied'],
};
const RAILS: Record<string, [string, number]> = {
  webPrev: ['web', -1], webNext: ['web', 1],
  mobPrev: ['mobile', -1], mobNext: ['mobile', 1],
  gfxPrev: ['graphic', -1], gfxNext: ['graphic', 1],
};

// The classic site's base styles colour every heading navy; let the designs set their own.
const RESET_CSS = `.site-frame :where(h1,h2,h3,h4){color:inherit;font-weight:inherit;text-wrap:inherit}\n.site-frame{line-height:normal;font-size:16px;color:#141414}\n`;

// Shared bubble style, so pages that were designed without it still get the "copied" pop.
const BUBBLE_CSS = `
.site-bub{position:absolute;left:50%;bottom:calc(100% + 12px);z-index:30;padding:7px 12px;border-radius:999px;font:600 12px/1 'Host Grotesk',sans-serif;white-space:nowrap;color:#141414;background:linear-gradient(135deg,rgba(255,255,255,.95),rgba(255,255,255,.75));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid #fff;box-shadow:0 8px 24px rgba(20,20,20,.14);pointer-events:none;transform-origin:50% 130%;animation:sitebubpop .5s cubic-bezier(.3,1.6,.5,1) both,sitebubout .3s ease-in 1.8s forwards}
.site-bub::after{content:"";position:absolute;left:50%;top:100%;width:10px;height:10px;background:rgba(255,255,255,.85);border-right:1px solid #fff;border-bottom:1px solid #fff;transform:translate(-50%,-55%) rotate(45deg);border-radius:0 0 3px 0}
@keyframes sitebubpop{0%{opacity:0;transform:translateX(-50%) translateY(10px) scale(.3)}60%{opacity:1;transform:translateX(-50%) translateY(-3px) scale(1.12)}100%{opacity:1;transform:translateX(-50%) scale(1)}}
@keyframes sitebubout{to{opacity:0;transform:translateX(-50%) translateY(-6px) scale(.9)}}
@media (prefers-reduced-motion: reduce){.site-bub{animation:none}}
.site-frame{width:1440px;margin:0 auto;position:relative}
`;

function SiteFrame({ name }: { name: string }) {
  const data = page(name);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(1);

  // Designs are drawn at 1440px wide; scale down to fit narrower windows.
  useLayoutEffect(() => {
    const fit = () => setZoom(Math.min(1, document.documentElement.clientWidth / 1440));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    if (!data) return;
    const style = document.createElement('style');
    style.textContent = RESET_CSS + data.css + BUBBLE_CSS;
    document.head.appendChild(style);
    const links = data.fonts.map((tag) => {
      const href = /href="([^"]+)"/.exec(tag)?.[1]?.replace(/&amp;/g, '&');
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      if (href) l.href = href;
      document.head.appendChild(l);
      return l;
    });
    window.scrollTo(0, 0);
    return () => {
      style.remove();
      links.forEach((l) => l.remove());
    };
  }, [data]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-act], a[href]');
      if (!el || !root.contains(el)) return;
      const act = el.dataset.act;
      if (act && LINKS[act]) {
        const [text, label] = LINKS[act];
        navigator.clipboard?.writeText(text).catch(() => {});
        el.querySelectorAll('.site-bub').forEach((b) => b.remove());
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        el.style.overflow = 'visible';
        const bub = document.createElement('span');
        bub.className = 'site-bub';
        bub.setAttribute('role', 'status');
        bub.textContent = label;
        el.appendChild(bub);
        window.setTimeout(() => bub.remove(), 2200);
        return;
      }
      if (act && RAILS[act]) {
        const [id, dir] = RAILS[act];
        document.getElementById(id)?.scrollBy({ left: dir * 636, behavior: 'smooth' });
        return;
      }
      const href = el.getAttribute('href') || '';
      if (href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      } else if (href === '#') {
        e.preventDefault();
      } else if (href.startsWith('/') && !href.startsWith('/site/') && !el.hasAttribute('download') && !/\.\w+$/.test(href)) {
        e.preventDefault();
        navigate(href);
      }
    };
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, [navigate, name]);

  if (!data) return <NotFound />;
  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>
      <div ref={ref} className="site-frame" style={{ zoom }} dangerouslySetInnerHTML={{ __html: data.html }} />
    </div>
  );
}

export function SiteHome() {
  return <SiteFrame key="home" name="home" />;
}

export function SiteProject() {
  const { slug = '' } = useParams();
  return <SiteFrame key={slug} name={slug} />;
}

export function SiteCase() {
  const { slug = '' } = useParams();
  return <SiteFrame key={`${slug}-case`} name={`${slug}-case`} />;
}
