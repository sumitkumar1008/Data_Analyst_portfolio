import { Link } from 'react-router-dom';
import BarThumb from './BarThumb';
import Chips from './Chips';

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      data-reveal
      className="card-lift group flex flex-col overflow-hidden rounded-xl border border-line bg-white hover:border-accent"
    >
      <div className="overflow-hidden border-b border-line bg-soft">
        {project.cover ? (
          <img
            src={project.cover}
            alt={project.coverAlt || project.title}
            className="h-44 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <BarThumb />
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
