import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import AdminLayout from '../../components/admin/AdminLayout';
import Field from '../../components/admin/Field';
import ImageUpload from '../../components/admin/ImageUpload';
import TagInput from '../../components/admin/TagInput';

export default function Dashboard() {
  const [projects, setProjects] = useState(null);
  const [messages, setMessages] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/admin/projects'), api.get('/admin/messages')])
      .then(([p, m]) => {
        setProjects(p.data);
        setMessages(m.data);
      })
      .catch(() => setError('Failed to load dashboard data.'));
  }, []);

  const unreadCount = messages ? messages.filter((m) => !m.read).length : 0;

  const toggleFeatured = async (project) => {
    const { data } = await api.put(`/admin/projects/${project._id}`, {
      featured: !project.featured,
    });
    setProjects((list) => list.map((p) => (p._id === project._id ? data : p)));
  };

  const move = async (index, dir) => {
    const target = index + dir;
    if (!projects || target < 0 || target >= projects.length) return;
    const reordered = [...projects];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    const withOrder = reordered.map((p, i) => ({ ...p, order: i }));
    setProjects(withOrder);
    await Promise.all([
      api.put(`/admin/projects/${withOrder[index]._id}`, { order: withOrder[index].order }),
      api.put(`/admin/projects/${withOrder[target]._id}`, { order: withOrder[target].order }),
    ]);
  };

  const saveCard = async (e) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setNotice('');
    setError('');
    try {
      const { data } = await api.put(`/admin/projects/${editing._id}`, {
        title: editing.title,
        summary: editing.summary,
        category: editing.category,
        tags: editing.tags,
        cover: editing.cover,
        coverAlt: editing.coverAlt,
        featured: editing.featured,
      });
      setProjects((list) => list.map((p) => (p._id === data._id ? data : p)));
      setEditing(null);
      setNotice(`Updated card for "${data.title}".`);
    } catch {
      setError('Failed to update project card.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Dashboard"
      actions={
        <Link
          to="/admin/profile"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Edit Home &amp; Profile
        </Link>
      }
    >
      {notice && <p className="mb-4 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-800">{notice}</p>}
      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link to="/admin/profile" className="rounded-xl border border-line bg-white p-5 hover:border-accent">
          <p className="text-xs font-medium text-muted">Profile &amp; Resume</p>
          <p className="mt-1 font-display text-lg font-bold text-ink">Home, About, Skills &amp; Certs</p>
          <span className="mt-2 inline-block text-xs font-medium text-accent">Manage settings &rarr;</span>
        </Link>

        <Link to="/admin/messages" className="rounded-xl border border-line bg-white p-5 hover:border-accent">
          <p className="text-xs font-medium text-muted">Unread Messages</p>
          <p className="mt-1 font-display text-2xl font-bold text-accent">
            {messages ? unreadCount : '—'}
          </p>
        </Link>

        <Link to="/admin/messages" className="rounded-xl border border-line bg-white p-5 hover:border-accent">
          <p className="text-xs font-medium text-muted">Total Messages</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            {messages ? messages.length : '—'}
          </p>
        </Link>
      </div>

      {/* Project Cards (Cover & Description Only) */}
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-white">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-base font-semibold text-ink">Project Cards</h2>
          <p className="mt-0.5 text-xs text-muted">
            Case study pages are hardcoded. Edit only each card&apos;s cover image, title, description, category, and tools.
          </p>
        </div>

        {projects === null ? (
          <p className="p-6 text-sm text-muted">Loading project cards...</p>
        ) : (
          <div className="divide-y divide-line">
            {projects.map((p, idx) => (
              <div key={p._id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex shrink-0 flex-col gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => move(idx, -1)}
                        aria-label={`Move ${p.title} up`}
                        className="rounded border border-line px-2 py-0.5 text-xs disabled:opacity-30"
                      >
                        &uarr;
                      </button>
                      <button
                        type="button"
                        disabled={idx === projects.length - 1}
                        onClick={() => move(idx, 1)}
                        aria-label={`Move ${p.title} down`}
                        className="rounded border border-line px-2 py-0.5 text-xs disabled:opacity-30"
                      >
                        &darr;
                      </button>
                    </div>
                    {p.cover ? (
                      <img
                        src={p.cover}
                        alt={p.coverAlt || p.title}
                        className="h-14 w-20 shrink-0 rounded-lg border border-line object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg border border-line bg-accent-soft text-[10px] font-medium text-accent">
                        Bar Chart
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-ink">{p.title}</div>
                      <div className="line-clamp-2 text-xs text-muted">{p.summary}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(p)}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        p.featured ? 'bg-accent-soft text-accent' : 'bg-soft text-muted'
                      }`}
                    >
                      {p.featured ? 'Featured' : 'Standard'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(editing?._id === p._id ? null : { ...p })}
                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                    >
                      {editing?._id === p._id ? 'Close' : 'Edit Card'}
                    </button>
                  </div>
                </div>

                {editing?._id === p._id && (
                  <form onSubmit={saveCard} className="mt-4 space-y-4 rounded-xl border border-line bg-soft p-4">
                    <ImageUpload
                      label="Cover Image"
                      value={editing.cover}
                      onChange={(v) => setEditing((old) => ({ ...old, cover: v }))}
                      altValue={editing.coverAlt}
                      onAltChange={(v) => setEditing((old) => ({ ...old, coverAlt: v }))}
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Card Title"
                        required
                        value={editing.title}
                        onChange={(v) => setEditing((old) => ({ ...old, title: v }))}
                      />
                      <Field
                        label="Category"
                        value={editing.category}
                        onChange={(v) => setEditing((old) => ({ ...old, category: v }))}
                      />
                    </div>
                    <Field
                      label="Card Description"
                      type="textarea"
                      rows={3}
                      value={editing.summary}
                      onChange={(v) => setEditing((old) => ({ ...old, summary: v }))}
                    />
                    <TagInput
                      label="Tools"
                      value={editing.tags || []}
                      onChange={(v) => setEditing((old) => ({ ...old, tags: v }))}
                      placeholder="Add tool"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className="rounded-lg border border-line bg-white px-4 py-2 text-xs font-medium text-muted hover:text-ink"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        className="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-white hover:opacity-90 disabled:opacity-60"
                      >
                        {saving ? 'Saving...' : 'Save Card'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Messages */}
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-base font-semibold text-ink">Recent Messages</h2>
          <Link to="/admin/messages" className="text-xs font-medium text-accent hover:underline">
            View all &rarr;
          </Link>
        </div>

        {messages === null ? (
          <p className="p-6 text-sm text-muted">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">No contact messages yet.</p>
        ) : (
          <div className="divide-y divide-line">
            {messages.slice(0, 5).map((m) => (
              <div key={m._id} className="flex items-start justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ink">{m.name}</span>
                    {!m.read && (
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted">{m.body}</p>
                </div>
                <span className="shrink-0 text-xs text-muted">{m.email}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
