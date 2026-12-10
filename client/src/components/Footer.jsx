import { Link } from 'react-router-dom';

export default function Footer({ site }) {
  const contact = site?.contact || {};
  const title = site?.seo?.title || site?.hero?.role || 'Data Analyst Portfolio';

  return (
    <footer className="border-t border-line bg-soft">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {title}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link to="/projects" className="hover:text-ink">
            Projects
          </Link>
          <Link to="/about" className="hover:text-ink">
            About
          </Link>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="hover:text-ink">
              Email
            </a>
          )}
          {contact.linkedin && (
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
          )}
          {contact.github && (
            <a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-ink">
              GitHub
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
