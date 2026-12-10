import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import api from '../api';
import { useFetch } from '../hooks';

const isSafeLink = (url) =>
  typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://'));

export default function About({ site: propSite }) {
  const fetchedSite = useFetch(propSite ? null : '/site');
  const site = propSite ?? fetchedSite;

  const [form, setForm] = useState({ name: '', email: '', body: '', website: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const about = site?.about || {};
  const experience = site?.experience || [];
  const education = site?.education || [];
  const certifications = site?.certifications || [];
  const contact = site?.contact || {};
  const profilePhoto = about.photo || site?.hero?.photo;
  const profilePhotoAlt = about.photoAlt || site?.hero?.photoAlt || site?.hero?.role || 'Profile photo';

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.post('/contact', form);
      setStatus('sent');
      setForm({ name: '', email: '', body: '', website: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Helmet>
        <title>About &amp; Contact | {site?.seo?.title || 'Data Analyst Portfolio'}</title>
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {site === false && (
          <p className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            Unable to load profile details right now.
          </p>
        )}
        {/* Bio */}
        <section className="grid gap-10 md:grid-cols-3">
          <div className="anim-up">
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt={profilePhotoAlt}
                className="aspect-square w-full max-w-xs rounded-2xl border border-line object-cover shadow-sm transition-transform duration-300 hover:scale-[1.02]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex aspect-square w-full max-w-xs items-center justify-center rounded-2xl border border-line bg-accent-soft font-display text-4xl font-bold text-accent"
              >
                {(site?.hero?.role || 'DA').slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>

          <div className="anim-up anim-delay-1 space-y-4 md:col-span-2">
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">About Me</h1>
            {(about.paragraphs || []).filter(Boolean).length > 0 ? (
              about.paragraphs
                .filter(Boolean)
                .map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-muted">
                    {p}
                  </p>
                ))
            ) : (
              <p className="text-base leading-relaxed text-muted">
                {site?.hero?.intro || 'Data analyst passionate about metrics, modeling, and storytelling.'}
              </p>
            )}
          </div>
        </section>

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mt-14 border-t border-line pt-12">
            <h2 className="font-display text-2xl font-bold text-ink">Experience</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {experience.map((item, i) => (
                <div key={i} className="rounded-xl border border-line bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                    <span className="text-xs font-medium text-muted">{item.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-accent">{item.company}</p>
                  {item.summary && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Certifications */}
        {(education.length > 0 || certifications.length > 0) && (
          <section data-reveal className="mt-14 grid gap-10 border-t border-line pt-12 md:grid-cols-2">
            {education.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">Education</h2>
                <div className="mt-6 space-y-4">
                  {education.map((edu, i) => (
                    <div
                      key={i}
                      className="card-lift flex items-start justify-between gap-4 rounded-xl border border-line bg-soft p-5"
                    >
                      <span className="font-medium text-ink">{edu.name}</span>
                      <span className="shrink-0 text-sm text-muted">{edu.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certifications.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">Certifications</h2>
                <div className="mt-6 space-y-4">
                  {certifications.map((cert, i) => (
                    <div
                      key={i}
                      className="card-lift flex items-start justify-between gap-4 rounded-xl border border-line bg-soft p-5"
                    >
                      <div className="space-y-1">
                        <div className="font-medium text-ink">{cert.name}</div>
                        {isSafeLink(cert.url) && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block text-xs font-medium text-accent hover:underline"
                          >
                            View Certificate &rarr;
                          </a>
                        )}
                      </div>
                      <span className="shrink-0 text-sm text-muted">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Contact */}
        <section id="contact" data-reveal className="mt-14 grid gap-10 border-t border-line pt-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {contact.blurb || 'Send a message using the form or reach out directly.'}
            </p>
            <div className="mt-6 space-y-2 text-sm">
              {contact.email && (
                <p>
                  <span className="text-muted">Email: </span>
                  <a href={`mailto:${contact.email}`} className="font-medium text-accent hover:underline">
                    {contact.email}
                  </a>
                </p>
              )}
              {contact.linkedin && (
                <p>
                  <span className="text-muted">LinkedIn: </span>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-accent hover:underline"
                  >
                    Profile
                  </a>
                </p>
              )}
              {contact.github && (
                <p>
                  <span className="text-muted">GitHub: </span>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-accent hover:underline"
                  >
                    Repositories
                  </a>
                </p>
              )}
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4 rounded-xl border border-line bg-soft p-6">
            {/* Honeypot input */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="contact-body" className="block text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="contact-body"
                rows={4}
                required
                value={form.body}
                onChange={(e) => setForm({ ...form, body: e.target.value })}
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <p className="text-sm font-medium text-green-700">Message sent! Thanks for reaching out.</p>
            )}
            {status === 'error' && (
              <p className="text-sm font-medium text-red-600">
                Could not send message. Please check your inputs and try again.
              </p>
            )}
          </form>
        </section>
      </div>
    </>
  );
}
