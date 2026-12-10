import { useEffect, useState } from 'react';
import api from '../../api';
import { useForm } from '../../hooks';
import AdminLayout from '../../components/admin/AdminLayout';
import Field from '../../components/admin/Field';
import ImageUpload from '../../components/admin/ImageUpload';
import TagInput from '../../components/admin/TagInput';

const TABS = ['Hero', 'About', 'Skills', 'Experience', 'Contact', 'SEO'];

const DEFAULT_SITE = {
  hero: {
    role: '',
    headline: '',
    intro: '',
    primaryBtn: '',
    secondaryBtn: '',
    resumeUrl: '',
    photo: '',
    photoAlt: '',
  },
  stats: [],
  sections: { stats: true, featured: true, skills: true, cta: true },
  about: { photo: '', photoAlt: '', paragraphs: [''] },
  skills: [],
  experience: [],
  education: [],
  certifications: [],
  contact: { email: '', linkedin: '', github: '', blurb: '' },
  seo: { title: '', description: '' },
};

export default function ProfileEditor() {
  const [site, set, setSite] = useForm(null);
  const [tab, setTab] = useState('Hero');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/site')
      .then((r) => setSite({ ...DEFAULT_SITE, ...r.data }))
      .catch(() => setError('Failed to load site settings.'));
  }, [setSite]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    setError('');
    try {
      const { data } = await api.put('/site', site);
      setSite({ ...DEFAULT_SITE, ...data });
      setNotice('Profile settings saved.');
    } catch {
      setError('Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (site === null) {
    return (
      <AdminLayout title="Home & Profile">
        {error ? <p className="text-sm text-red-600">{error}</p> : <p className="text-sm text-muted">Loading...</p>}
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Home & Profile"
      actions={
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      }
    >
      {notice && <p className="mb-4 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-800">{notice}</p>}
      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}

      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              tab === t ? 'bg-accent text-white' : 'border border-line bg-white text-muted hover:text-ink'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <form onSubmit={save} className="space-y-5 rounded-xl border border-line bg-white p-6 xl:col-span-2">
          {tab === 'Hero' && (
            <>
              <Field label="Role Badge" value={site.hero?.role} onChange={(v) => set('hero.role', v)} />
              <Field
                label="Headline"
                value={site.hero?.headline}
                onChange={(v) => set('hero.headline', v)}
              />
              <Field
                label="Intro"
                type="textarea"
                rows={3}
                value={site.hero?.intro}
                onChange={(v) => set('hero.intro', v)}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Primary Button"
                  value={site.hero?.primaryBtn}
                  onChange={(v) => set('hero.primaryBtn', v)}
                />
                <Field
                  label="Secondary Button"
                  value={site.hero?.secondaryBtn}
                  onChange={(v) => set('hero.secondaryBtn', v)}
                />
              </div>
              <ImageUpload
                label="Hero Profile Image (Circle)"
                value={site.hero?.photo}
                onChange={(v) => set('hero.photo', v)}
                altValue={site.hero?.photoAlt}
                onAltChange={(v) => set('hero.photoAlt', v)}
              />
              <ImageUpload
                label="Resume (PDF or Image)"
                value={site.hero?.resumeUrl}
                onChange={(v) => set('hero.resumeUrl', v)}
                accept=".pdf,application/pdf,image/*"
                isFile
              />

              <div className="border-t border-line pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">Home Stats</span>
                  <button
                    type="button"
                    onClick={() => set('stats', [...(site.stats || []), { value: '', label: '' }])}
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + Add stat
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {(site.stats || []).map((st, i) => (
                    <div key={i} className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                      <input
                        type="text"
                        value={st.value}
                        onChange={(e) => set(`stats.${i}.value`, e.target.value)}
                        placeholder="Value (e.g. 4+)"
                        className="rounded-lg border border-line px-3 py-1.5 text-sm sm:col-span-2"
                      />
                      <input
                        type="text"
                        value={st.label}
                        onChange={(e) => set(`stats.${i}.label`, e.target.value)}
                        placeholder="Label"
                        className="rounded-lg border border-line px-3 py-1.5 text-sm sm:col-span-2"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          set(
                            'stats',
                            site.stats.filter((_, j) => j !== i)
                          )
                        }
                        className="rounded border border-line px-2.5 py-1.5 text-xs text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-line pt-4">
                <span className="block text-sm font-semibold text-ink">Visible Home Sections</span>
                <div className="grid grid-cols-2 gap-3">
                  <Field
                    type="checkbox"
                    label="Show stats strip"
                    value={site.sections?.stats !== false}
                    onChange={(v) => set('sections.stats', v)}
                  />
                  <Field
                    type="checkbox"
                    label="Show featured projects"
                    value={site.sections?.featured !== false}
                    onChange={(v) => set('sections.featured', v)}
                  />
                  <Field
                    type="checkbox"
                    label="Show skills"
                    value={site.sections?.skills !== false}
                    onChange={(v) => set('sections.skills', v)}
                  />
                  <Field
                    type="checkbox"
                    label="Show contact CTA"
                    value={site.sections?.cta !== false}
                    onChange={(v) => set('sections.cta', v)}
                  />
                </div>
              </div>
            </>
          )}

          {tab === 'About' && (
            <>
              <ImageUpload
                label="Profile Photo (leave empty to reuse Hero image)"
                value={site.about?.photo}
                onChange={(v) => set('about.photo', v)}
                altValue={site.about?.photoAlt}
                onAltChange={(v) => set('about.photoAlt', v)}
              />
              <div className="space-y-3 border-t border-line pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">Bio Paragraphs</span>
                  <button
                    type="button"
                    onClick={() =>
                      set('about.paragraphs', [...(site.about?.paragraphs || []), ''])
                    }
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + Add paragraph
                  </button>
                </div>
                {(site.about?.paragraphs || []).map((p, i) => (
                  <div key={i} className="space-y-1">
                    <textarea
                      rows={3}
                      value={p}
                      onChange={(e) => {
                        const next = site.about.paragraphs.map((x, j) =>
                          j === i ? e.target.value : x
                        );
                        set('about.paragraphs', next);
                      }}
                      className="w-full rounded-lg border border-line px-3 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        set(
                          'about.paragraphs',
                          site.about.paragraphs.filter((_, j) => j !== i)
                        )
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove paragraph
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'Skills' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-ink">Skill Groups</span>
                <button
                  type="button"
                  onClick={() => set('skills', [...(site.skills || []), { group: '', items: [] }])}
                  className="text-xs font-medium text-accent hover:underline"
                >
                  + Add group
                </button>
              </div>
              {(site.skills || []).map((g, i) => (
                <div key={i} className="space-y-3 rounded-xl border border-line bg-soft p-4">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={g.group}
                      onChange={(e) => set(`skills.${i}.group`, e.target.value)}
                      placeholder="Group name (e.g. SQL & Warehousing)"
                      className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-1.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        set(
                          'skills',
                          site.skills.filter((_, j) => j !== i)
                        )
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <TagInput
                    value={g.items || []}
                    onChange={(items) => set(`skills.${i}.items`, items)}
                    placeholder="Add skill"
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'Experience' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">Work Experience</span>
                  <button
                    type="button"
                    onClick={() =>
                      set('experience', [
                        ...(site.experience || []),
                        { title: '', company: '', period: '', summary: '' },
                      ])
                    }
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + Add role
                  </button>
                </div>
                {(site.experience || []).map((ex, i) => (
                  <div key={i} className="space-y-3 rounded-xl border border-line bg-soft p-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Field
                        label="Title"
                        value={ex.title}
                        onChange={(v) => set(`experience.${i}.title`, v)}
                      />
                      <Field
                        label="Company"
                        value={ex.company}
                        onChange={(v) => set(`experience.${i}.company`, v)}
                      />
                      <Field
                        label="Period"
                        value={ex.period}
                        onChange={(v) => set(`experience.${i}.period`, v)}
                      />
                    </div>
                    <Field
                      label="Summary"
                      type="textarea"
                      rows={2}
                      value={ex.summary}
                      onChange={(v) => set(`experience.${i}.summary`, v)}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        set(
                          'experience',
                          site.experience.filter((_, j) => j !== i)
                        )
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove role
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-line pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">Education</span>
                  <button
                    type="button"
                    onClick={() =>
                      set('education', [...(site.education || []), { name: '', year: '' }])
                    }
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + Add education
                  </button>
                </div>
                {(site.education || []).map((ed, i) => (
                  <div key={i} className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                    <input
                      type="text"
                      value={ed.name}
                      onChange={(e) => set(`education.${i}.name`, e.target.value)}
                      placeholder="Degree or institution"
                      className="rounded-lg border border-line px-3 py-1.5 text-sm sm:col-span-3"
                    />
                    <input
                      type="text"
                      value={ed.year}
                      onChange={(e) => set(`education.${i}.year`, e.target.value)}
                      placeholder="Year"
                      className="rounded-lg border border-line px-3 py-1.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        set(
                          'education',
                          site.education.filter((_, j) => j !== i)
                        )
                      }
                      className="rounded border border-line px-2 py-1.5 text-xs text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-line pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">Certifications</span>
                  <button
                    type="button"
                    onClick={() =>
                      set('certifications', [
                        ...(site.certifications || []),
                        { name: '', year: '', url: '' },
                      ])
                    }
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    + Add certification
                  </button>
                </div>
                {(site.certifications || []).map((cert, i) => (
                  <div key={i} className="space-y-2 rounded-xl border border-line bg-soft p-3">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) => set(`certifications.${i}.name`, e.target.value)}
                        placeholder="Certification name & issuer"
                        className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm sm:col-span-3"
                      />
                      <input
                        type="text"
                        value={cert.year}
                        onChange={(e) => set(`certifications.${i}.year`, e.target.value)}
                        placeholder="Year"
                        className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          set(
                            'certifications',
                            site.certifications.filter((_, j) => j !== i)
                          )
                        }
                        className="rounded border border-line bg-white px-2 py-1.5 text-xs text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="url"
                      value={cert.url ?? ''}
                      onChange={(e) => set(`certifications.${i}.url`, e.target.value)}
                      placeholder="Certificate URL (https://...)"
                      className="w-full rounded-lg border border-line bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'Contact' && (
            <>
              <Field
                label="Contact Email"
                type="email"
                value={site.contact?.email}
                onChange={(v) => set('contact.email', v)}
              />
              <Field
                label="LinkedIn URL"
                type="url"
                value={site.contact?.linkedin}
                onChange={(v) => set('contact.linkedin', v)}
              />
              <Field
                label="GitHub URL"
                type="url"
                value={site.contact?.github}
                onChange={(v) => set('contact.github', v)}
              />
              <Field
                label="Contact Blurb"
                type="textarea"
                rows={3}
                value={site.contact?.blurb}
                onChange={(v) => set('contact.blurb', v)}
              />
            </>
          )}

          {tab === 'SEO' && (
            <>
              <Field label="Site Title" value={site.seo?.title} onChange={(v) => set('seo.title', v)} />
              <Field
                label="Meta Description"
                type="textarea"
                rows={3}
                value={site.seo?.description}
                onChange={(v) => set('seo.description', v)}
              />
            </>
          )}
        </form>

        {/* Live preview */}
        <aside className="rounded-xl border border-line bg-white p-5">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">
              Live Preview
            </span>
            <span className="rounded bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
              {tab}
            </span>
          </div>

          <div className="space-y-4 text-sm">
            {site.hero?.photo && (
              <img
                src={site.hero.photo}
                alt={site.hero.photoAlt || site.hero.role || 'Hero profile preview'}
                className="h-16 w-16 rounded-full border border-line object-cover"
              />
            )}
            {site.hero?.role && (
              <span className="inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                {site.hero.role}
              </span>
            )}
            <h3 className="font-display text-xl font-bold text-ink">
              {site.hero?.headline || 'Headline preview'}
            </h3>
            <p className="text-xs leading-relaxed text-muted">
              {site.hero?.intro || 'Intro text appears here.'}
            </p>

            {site.sections?.stats !== false && (site.stats || []).length > 0 && (
              <div className="grid grid-cols-3 gap-2 rounded-lg bg-soft p-3">
                {site.stats.slice(0, 3).map((s, i) => (
                  <div key={i}>
                    <div className="font-display text-sm font-bold text-ink">{s.value || '—'}</div>
                    <div className="text-[11px] text-muted">{s.label || 'Label'}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-line pt-3 text-xs text-muted">
              <p className="font-medium text-ink">{site.seo?.title || 'Site Title'}</p>
              <p className="mt-0.5">{site.seo?.description || 'Meta description preview'}</p>
            </div>
          </div>
        </aside>
      </div>
    </AdminLayout>
  );
}
