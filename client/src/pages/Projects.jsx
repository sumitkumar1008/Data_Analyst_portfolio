import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import api from '../api';
import Chips from '../components/Chips';
import ProjectCard from '../components/ProjectCard';
import { HARDCODED_ECOMMERCE_CARD } from '../data/ecommerceCaseStudy';
import { HARDCODED_SUPPLY_CHAIN_CARD } from '../data/supplyChainCaseStudy';
import { HARDCODED_AIRTEL_CARD } from '../data/airtelCaseStudy';

const DEFAULT_CARDS = [
  HARDCODED_ECOMMERCE_CARD,
  HARDCODED_SUPPLY_CHAIN_CARD,
  HARDCODED_AIRTEL_CARD,
];

export default function Projects({ site }) {
  const [projects, setProjects] = useState(null);
  const [categories, setCategories] = useState(['All']);
  const [category, setCategory] = useState('All');
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get('/projects')
      .then((r) => {
        if (!active) return;
        const list = r.data.length > 0 ? r.data : DEFAULT_CARDS;
        const cats = [...new Set(list.map((p) => p.category).filter(Boolean))];
        setCategories(['All', ...cats]);
        setProjects(list);
      })
      .catch(() => {
        if (!active) return;
        setProjects(DEFAULT_CARDS);
        setCategories(['All', 'Dashboard']);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCategory = (next) => {
    setCategory(next);
    setError(false);
    setProjects(null);
    const url = next === 'All' ? '/projects' : `/projects?category=${encodeURIComponent(next)}`;
    api
      .get(url)
      .then((r) => {
        if (r.data.length > 0 || next !== 'All') {
          setProjects(r.data);
        } else {
          setProjects(DEFAULT_CARDS);
        }
      })
      .catch(() => setError(true));
  };

  return (
    <>
      <Helmet>
        <title>Projects | {site?.seo?.title || 'Data Analyst Portfolio'}</title>
      </Helmet>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="anim-up font-display text-3xl font-bold text-ink sm:text-4xl">Projects</h1>
        <p className="anim-up anim-delay-1 mt-2 max-w-2xl text-sm text-muted sm:text-base">
          Case studies spanning exploratory analysis, experimentation, and interactive dashboards.
        </p>

        {categories.length > 1 && (
          <div className="mt-6">
            <Chips items={categories} active={category} onSelect={handleCategory} />
          </div>
        )}

        {error ? (
          <p className="mt-10 text-sm text-red-600">Failed to load projects. Please try again.</p>
        ) : projects === null ? (
          <p className="mt-10 text-sm text-muted">Loading projects...</p>
        ) : projects.length === 0 ? (
          <div className="mt-10 rounded-xl border border-line bg-soft p-10 text-center text-sm text-muted">
            No published projects found in this category.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
