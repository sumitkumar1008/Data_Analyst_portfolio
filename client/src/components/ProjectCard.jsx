import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BarThumb from './BarThumb';
import Chips from './Chips';

export default function ProjectCard({ project }) {
  const imgs = (
    project.covers?.length
      ? project.covers
      : project.cover
      ? [{ url: project.cover, alt: project.coverAlt }]
      : []
  ).filter((x) => x?.url);

  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setIdx(0);
  }, [imgs.length]);

  useEffect(() => {
    if (imgs.length <= 1 || paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % imgs.length), 3500);
    return () => clearInterval(t);
  }, [imgs.length, paused]);

  const activeIdx = imgs.length ? idx % imgs.length : 0;

  const step = (e, dir) => {
    e.preventDefault();
    e.stopPropagation();
    setIdx((i) => (i + dir + imgs.length) % imgs.length);
  };

  return (
    <Link
      to={`/projects/${project.slug}`}
      data-reveal
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="card-lift group flex flex-col overflow-hidden rounded-xl border border-line bg-white hover:border-accent"
    >
      <div className="relative h-44 overflow-hidden border-b border-line bg-soft">
        {imgs.length === 0 ? (
          <BarThumb />
        ) : (
          <>
            <div
              style={{ transform: `translateX(-${activeIdx * 100}%)` }}
              className="flex h-full transition-transform duration-500 ease-out"
            >
              {imgs.map((img, i) => (
                <img
                  key={`${img.url}-${i}`}
                  src={img.url}
                  alt={img.alt || project.title}
                  className="h-full w-full shrink-0 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ))}
            </div>

            {imgs.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous cover image"
                  onClick={(e) => step(e, -1)}
                  className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/85 px-2 py-1 text-xs font-bold text-ink shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:bg-white"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  aria-label="Next cover image"
                  onClick={(e) => step(e, 1)}
                  className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/85 px-2 py-1 text-xs font-bold text-ink shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:bg-white"
                >
                  &rarr;
                </button>
                <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink/55 px-2.5 py-1 backdrop-blur-sm">
                  {imgs.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Show cover image ${i + 1} of ${imgs.length}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setIdx(i);
                      }}
                      className={`h-1.5 rounded-full transition-all ${
                        i === activeIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/85'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        {project.category && (
          <span className="w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
            {project.category}
          </span>
        )}
        <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent">
          {project.title}
        </h3>
        {project.summary && (
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>
        )}
        <Chips items={project.tags || []} />
      </div>
    </Link>
  );
}
