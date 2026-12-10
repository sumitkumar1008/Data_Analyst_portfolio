import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const linkCls = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-accent' : 'text-muted hover:text-ink'
  }`;

export default function Nav({ site }) {
  const [open, setOpen] = useState(false);
  const brand = site?.seo?.title || site?.hero?.role || 'Data Portfolio';

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="font-display text-lg font-bold tracking-tight text-ink">
          {brand}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 sm:flex">
          <NavLink to="/" end className={linkCls}>
            Home
          </NavLink>
          <NavLink to="/projects" className={linkCls}>
            Projects
          </NavLink>
          <NavLink to="/about" className={linkCls}>
            About &amp; Contact
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium text-ink sm:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="anim-enter border-t border-line bg-white px-4 py-3 sm:hidden">
          <div className="flex flex-col gap-3">
            <NavLink to="/" end className={linkCls} onClick={() => setOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/projects" className={linkCls} onClick={() => setOpen(false)}>
              Projects
            </NavLink>
            <NavLink to="/about" className={linkCls} onClick={() => setOpen(false)}>
              About &amp; Contact
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
