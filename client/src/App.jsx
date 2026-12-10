import { useEffect } from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useFetch } from './hooks';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import EcommerceCaseStudy from './pages/projects/EcommerceCaseStudy';
import SupplyChainCaseStudy from './pages/projects/SupplyChainCaseStudy';
import AirtelCaseStudy from './pages/projects/AirtelCaseStudy';
import About from './pages/About';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ProfileEditor from './pages/admin/ProfileEditor';
import Messages from './pages/admin/Messages';

function Guard({ children }) {
  const me = useFetch('/auth/me');
  if (me === null) {
    return <div className="p-8 text-center text-sm text-muted">Checking session...</div>;
  }
  return me ? children : <Navigate to="/admin/login" replace />;
}

function PublicLayout({ children }) {
  const site = useFetch('/site');
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <Nav site={site} />
      <main key={pathname} className="flex-1 anim-enter">
        {children(site)}
      </main>
      <Footer site={site} />
    </div>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink">Page not found</h1>
      <p className="mt-2 text-sm text-muted">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-6 inline-block text-sm font-medium text-accent hover:underline">
        &larr; Back home
      </Link>
    </div>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    const unrevealed = () => document.querySelectorAll('[data-reveal]:not([data-revealed])');
    if (typeof IntersectionObserver === 'undefined') {
      unrevealed().forEach((el) => el.setAttribute('data-revealed', 'true'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    const scan = () => unrevealed().forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname, hash]);

  return (
    <Routes>
      <Route path="/" element={<PublicLayout>{(site) => <Home site={site} />}</PublicLayout>} />
      <Route
        path="/projects"
        element={<PublicLayout>{(site) => <Projects site={site} />}</PublicLayout>}
      />
      <Route
        path="/projects/ecommerce-analytics-customer-segmentation"
        element={<PublicLayout>{() => <EcommerceCaseStudy />}</PublicLayout>}
      />
      <Route
        path="/projects/supply-chain-risk-decision-dashboard"
        element={<PublicLayout>{() => <SupplyChainCaseStudy />}</PublicLayout>}
      />
      <Route
        path="/projects/airtel-operations-plan-performance"
        element={<PublicLayout>{() => <AirtelCaseStudy />}</PublicLayout>}
      />
      <Route
        path="/about"
        element={<PublicLayout>{(site) => <About site={site} />}</PublicLayout>}
      />
      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <Guard>
            <Dashboard />
          </Guard>
        }
      />
      <Route
        path="/admin/profile"
        element={
          <Guard>
            <ProfileEditor />
          </Guard>
        }
      />
      <Route
        path="/admin/messages"
        element={
          <Guard>
            <Messages />
          </Guard>
        }
      />
      <Route path="*" element={<PublicLayout>{() => <NotFound />}</PublicLayout>} />
    </Routes>
  );
}
