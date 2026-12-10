import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import AdminLayout from '../../components/admin/AdminLayout';
import Field from '../../components/admin/Field';
import TagInput from '../../components/admin/TagInput';

function MultiCoverUpload({ covers = [], onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const uploadMany = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    try {
      const uploaded = await Promise.all(
        files.map(async (file) => {
          const fd = new FormData();
          fd.append('file', file);
          const { data } = await api.post('/upload', fd);
          return { url: data.url, alt: '' };
        })
      );
      onChange([...covers, ...uploaded]);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const updateItem = (idx, patch) =>
    onChange(covers.map((item, i) => (i === idx ? { ...item, ...patch } : item)));

  const moveItem = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= covers.length) return;
    const next = [...covers];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-ink">Cover Images ({covers.length})</span>
        <div className="flex flex-wrap items-center gap-2">
          <label className="cursor-pointer rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white hover:opacity-90">
            {uploading ? 'Uploading...' : '+ Upload Images'}
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading}
              onChange={uploadMany}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={() => onChange([...covers, { url: '', alt: '' }])}
            className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
          >
            + Add URL
          </button>
        </div>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {covers.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line bg-white p-4 text-center text-xs text-muted">
          No cover images yet — card will show the default bar chart placeholder.
        </p>
      ) : (
        <div className="space-y-2.5">
          {covers.map((img, i) => (
            <div key={i} className="space-y-2 rounded-lg border border-line bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted">Cover #{i + 1}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => moveItem(i, -1)}
                    className="rounded border border-line px-2 py-0.5 text-xs disabled:opacity-40"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    disabled={i === covers.length - 1}
                    onClick={() => moveItem(i, 1)}
                    className="rounded border border-line px-2 py-0.5 text-xs disabled:opacity-40"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(covers.filter((_, j) => j !== i))}
                    className="rounded border border-line px-2 py-0.5 text-xs text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
              {img.url && (
                <img
                  src={img.url}
                  alt={img.alt || `Cover ${i + 1}`}
                  className="h-24 w-40 rounded border border-line object-cover"
                />
              )}
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="url"
                  value={img.url ?? ''}
                  onChange={(e) => updateItem(i, { url: e.target.value })}
                  placeholder="https://..."
                  className="rounded-lg border border-line px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={img.alt ?? ''}
                  onChange={(e) => updateItem(i, { alt: e.target.value })}
                  placeholder="Alt text for accessibility"
                  className="rounded-lg border border-line px-3 py-1.5 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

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

  const startEdit = (p) => {
    if (editing?._id === p._id) {
      setEditing(null);
      return;
    }
    const covers = p.covers?.length
      ? p.covers
      : p.cover
      ? [{ url: p.cover, alt: p.coverAlt || '' }]
      : [];
    setEditing({ ...p, covers });
  };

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
      const cleanCovers = (editing.covers || []).filter((c) => c?.url?.trim());
      const { data } = await api.put(`/admin/projects/${editing._id}`, {
        title: editing.title,
        summary: editing.summary,
        category: editing.category,
        tags: editing.tags,
        covers: cleanCovers,
        cover: cleanCovers[0]?.url || '',
        coverAlt: cleanCovers[0]?.alt || '',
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
            Case study pages are hardcoded. Edit only each card&apos;s cover images, title, description, category, and tools.
          </p>
        </div>

        {projects === null ? (
          <p className="p-6 text-sm text-muted">Loading project cards...</p>
        ) : (
          <div className="divide-y divide-line">
            {projects.map((p, idx) => {
              const thumb = p.covers?.[0]?.url || p.cover;
              const coverCount = p.covers?.length || (p.cover ? 1 : 0);
              return (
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
                      {thumb ? (
                        <div className="relative shrink-0">
                          <img
                            src={thumb}
                            alt={p.covers?.[0]?.alt || p.coverAlt || p.title}
                            className="h-14 w-20 rounded-lg border border-line object-cover"
                          />
                          {coverCount > 1 && (
                            <span className="absolute -right-1.5 -top-1.5 rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">
                              {coverCount}
                            </span>
                          )}
                        </div>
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
                        onClick={() => startEdit(p)}
                        className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                      >
                        {editing?._id === p._id ? 'Close' : 'Edit Card'}
                      </button>
                    </div>
                  </div>

                  {editing?._id === p._id && (
                    <form onSubmit={saveCard} className="mt-4 space-y-4 rounded-xl border border-line bg-soft p-4">
                      <MultiCoverUpload
                        covers={editing.covers || []}
                        onChange={(covers) => setEditing((old) => ({ ...old, covers }))}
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
              );
            })}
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
