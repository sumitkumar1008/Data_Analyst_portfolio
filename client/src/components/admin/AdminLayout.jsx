import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import api from '../../api';

const navCls = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-soft hover:text-ink'
  }`;

export default function AdminLayout({ title, actions, children }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = async () => {
    await api.post('/auth/logout').catch(() => {});
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-soft text-ink md:flex">
      <aside className="border-b border-line bg-white md:w-60 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-4 py-4 md:px-5">
          <Link to="/admin" className="font-display text-base font-bold text-ink">
            Portfolio Admin
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close admin menu' : 'Open admin menu'}
            className="inline-flex items-center justify-center rounded-lg border border-line p-1.5 text-ink hover:border-ink md:hidden"
          >
            {menuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        <nav className={`${menuOpen ? 'block' : 'hidden'} space-y-1 px-3 pb-4 md:block`}>
          <NavLink to="/admin" end className={navCls} onClick={() => setMenuOpen(false)}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/profile" className={navCls} onClick={() => setMenuOpen(false)}>
            Home &amp; Profile
          </NavLink>
          <NavLink to="/admin/messages" className={navCls} onClick={() => setMenuOpen(false)}>
            Messages
          </NavLink>
          <div className="my-3 border-t border-line pt-3">
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-soft hover:text-ink"
            >
              View Public Site &rarr;
            </Link>
            <button
              type="button"
              onClick={logout}
              className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
            >
              Sign out
            </button>
          </div>
        </nav>
      </aside>

      <main className="anim-enter flex-1 p-4 sm:p-6 lg:p-8">
        {(title || actions) && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            {title && <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>}
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
