import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useFetch } from '../hooks';
import ProjectCard from '../components/ProjectCard';
import Chips from '../components/Chips';
import { HARDCODED_ECOMMERCE_CARD } from '../data/ecommerceCaseStudy';
import { HARDCODED_SUPPLY_CHAIN_CARD } from '../data/supplyChainCaseStudy';
import { HARDCODED_AIRTEL_CARD } from '../data/airtelCaseStudy';

const DEFAULT_CARDS = [
  HARDCODED_ECOMMERCE_CARD,
  HARDCODED_SUPPLY_CHAIN_CARD,
  HARDCODED_AIRTEL_CARD,
];

const isImageUrl = (url) => /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(url || '');

export default function Home({ site: propSite }) {
  const fetchedSite = useFetch(propSite ? null : '/site');
  const site = propSite ?? fetchedSite;
  const featured = useFetch('/projects?featured=1');
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    if (!showResume) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setShowResume(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showResume]);

  const hero = site?.hero || {};
  const sections = site?.sections || { stats: true, featured: true, skills: true, cta: true };
  const stats = site?.stats || [];
  const skills = site?.skills || [];
  const contact = site?.contact || {};
  const seo = site?.seo || {};

  return (
    <>
      <Helmet>
        <title>{seo.title || 'Data Analyst Portfolio'}</title>
        {seo.description && <meta name="description" content={seo.description} />}
      </Helmet>

      {site === false && (
        <div className="border-b border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700">
          Unable to load portfolio settings. Please check your connection and refresh.
        </div>
      )}

      {/* Hero */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl flex-col-reverse items-start justify-between gap-8 px-4 py-16 sm:px-6 sm:py-24 md:flex-row md:items-center">
          <div className="min-w-0 flex-1">
            {hero.role && (
              <span className="anim-up inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                {hero.role}
              </span>
            )}
            <h1 className="anim-up anim-delay-1 mt-4 max-w-3xl font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              {hero.headline || 'Turning raw data into clear business decisions.'}
            </h1>
            <p className="anim-up anim-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {hero.intro ||
                'Data analyst building SQL pipelines, analytical models, and executive dashboards.'}
            </p>
            <div className="anim-up anim-delay-3 mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-sm active:translate-y-0"
              >
                {hero.primaryBtn || 'View Projects'}
              </Link>
              <Link
                to="/about"
                className="rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink active:translate-y-0"
              >
                {hero.secondaryBtn || 'About & Contact'}
              </Link>
              {hero.resumeUrl && (
                <button
                  type="button"
                  onClick={() => setShowResume(true)}
                  className="rounded-lg border border-accent bg-accent-soft px-5 py-2.5 text-sm font-medium text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-white active:translate-y-0"
                >
                  View Resume
                </button>
              )}
            </div>
          </div>

          {hero.photo && (
            <img
              src={hero.photo}
              alt={hero.photoAlt || hero.role || 'Profile photo'}
              className="anim-up anim-delay-2 h-32 w-32 shrink-0 rounded-full border-2 border-line object-cover shadow-sm transition-transform duration-300 hover:scale-[1.03] sm:h-44 sm:w-44 md:h-52 md:w-52"
            />
          )}
        </div>
      </section>

      {/* Stat strip */}
      {sections.stats !== false && stats.length > 0 && (
        <section data-reveal className="border-b border-line bg-soft">
          <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-line px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            {stats.map((s, i) => (
              <div key={i} className="py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                <div className="font-display text-3xl font-bold text-ink">{s.value}</div>
                <div className="mt-1 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured projects */}
      {sections.featured !== false && (
        <section data-reveal className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">Featured Projects</h2>
              <p className="mt-1 text-sm text-muted">Selected case studies and analytical work.</p>
            </div>
            <Link to="/projects" className="text-sm font-medium text-accent hover:underline">
              All projects &rarr;
            </Link>
          </div>

          {featured === null || featured === false ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DEFAULT_CARDS.map((p) => (
                <ProjectCard key={p._id} project={p} />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(featured.length > 0 ? featured : DEFAULT_CARDS).slice(0, 3).map((p) => (
                <ProjectCard key={p._id} project={p} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Skills */}
      {sections.skills !== false && skills.length > 0 && (
        <section data-reveal className="border-t border-line bg-soft">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
            <h2 className="font-display text-2xl font-bold text-ink">Skills &amp; Stack</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group, i) => (
                <div key={i} data-reveal className="card-lift rounded-xl border border-line bg-white p-5">
                  <h3 className="font-display text-base font-semibold text-ink">{group.group}</h3>
                  <div className="mt-3">
                    <Chips items={(group.items || []).filter(Boolean)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact banner */}
      {sections.cta !== false && (
        <section data-reveal className="border-t border-line bg-white">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">Let&apos;s work together</h2>
              <p className="mt-2 max-w-xl text-sm text-muted">
                {contact.blurb || 'Have a dataset, product question, or role in mind? Reach out.'}
              </p>
            </div>
            <Link
              to="/about#contact"
              className="shrink-0 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-sm"
            >
              Get in touch
            </Link>
          </div>
        </section>
      )}

      {/* Resume viewer modal */}
      {showResume && hero.resumeUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          onClick={() => setShowResume(false)}
          className="anim-enter fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="anim-modal flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
              <h2 className="font-display text-base font-semibold text-ink">Resume</h2>
              <div className="flex items-center gap-3">
                <a
                  href="/api/resume"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
                >
                  Open in New Tab
                </a>
                <button
                  type="button"
                  onClick={() => setShowResume(false)}
                  className="rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-soft">
              {isImageUrl(hero.resumeUrl) ? (
                <img src={hero.resumeUrl} alt="Resume" className="mx-auto max-w-full p-4" />
              ) : (
                <iframe
                  src="/api/resume"
                  title="Uploaded Resume"
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
