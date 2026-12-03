import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import BrandLogo from './BrandLogo';

const { navigation, profile } = portfolioData;
const label = (path: string, l: string) => (path === '/' ? 'Home' : l);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <nav aria-label="Main">
      <div className="wrap grid h-[72px] grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          onClick={() => pathname === '/' && window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Rakha Anargya Wibowo, home"
          className="justify-self-start text-navy transition-colors hover:text-accent"
        >
          <BrandLogo className="h-7 w-auto" />
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `link-draw pb-1 text-[15px] transition-colors ${isActive ? 'text-navy' : 'text-muted hover:text-navy'}`
                }
              >
                {label(item.path, item.label)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-self-end gap-2">
          <a href={`mailto:${profile.email}`} className="btn btn-primary hidden !h-10 !px-4 text-sm md:inline-flex">
            Email Rakha
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-navy transition-colors hover:bg-sky/50 md:hidden"
          >
            {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
      <div id="mobile-menu" className="animate-fade-up border-t border-line bg-bg md:hidden">
        <div>
          <ul className="wrap flex flex-col py-2">
            {navigation.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex h-12 items-center text-lg ${isActive ? 'text-navy' : 'text-muted'}`
                  }
                >
                  {label(item.path, item.label)}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 pb-4">
              <a href={`mailto:${profile.email}`} className="btn btn-primary w-full">
                Email Rakha
              </a>
            </li>
          </ul>
        </div>
      </div>
      )}
      </nav>
    </header>
  );
}
