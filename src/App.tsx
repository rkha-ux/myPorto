import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Education from './pages/Education';
import NotFound from './pages/NotFound';
import SiteHome from './site/Home';
import { SiteCase, SiteProject } from './site/Project';

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const { title, description } = portfolioData.meta;
    document.title = title;
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = description;
  }, []);

  useEffect(() => {
    // Deep links like /experience#role-id land on that entry; everything else starts at the top.
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    // Below 1024px sections grow with their content; round each one up to whole screens so a screen
    // never shows two sections (the laptop layout fixes heights in CSS).
    const snap = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>('main > section.screen:not(.hero), footer.closing').forEach((el) => {
        el.style.minHeight = '';
        if (window.innerWidth >= 1024) return;
        const n = Math.max(1, Math.ceil((el.offsetHeight - 2) / vh));
        el.style.minHeight = `${n * vh}px`;
      });
    };
    snap();
    document.fonts?.ready.then(snap);
    window.addEventListener('load', snap);
    window.addEventListener('resize', snap);
    return () => {
      window.removeEventListener('load', snap);
      window.removeEventListener('resize', snap);
    };
  }, [pathname]);

  // The redesigned pages (home, project and case study pages) bring their own nav and footer.
  const redesign = pathname === '/' || pathname.startsWith('/work/');
  if (redesign) {
    return (
      <Routes>
        <Route path="/" element={<SiteHome />} />
        <Route path="/work/:slug" element={<SiteProject />} />
        <Route path="/work/:slug/case-study" element={<SiteCase />} />
      </Routes>
    );
  }

  return (
    <div className="contents">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Navbar />
      <main key={pathname} id="main">
        <Routes>
          <Route path="/classic" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/education" element={<Education />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
