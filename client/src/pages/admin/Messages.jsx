import { useEffect, useState } from 'react';
import api from '../../api';
import AdminLayout from '../../components/admin/AdminLayout';

export default function Messages() {
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/admin/messages')
      .then((r) => setMessages(r.data))
      .catch(() => setError('Failed to load messages.'));
  }, []);

  const markRead = async (id) => {
    const { data } = await api.put(`/admin/messages/${id}`);
    setMessages((list) => list.map((m) => (m._id === id ? data : m)));
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    await api.delete(`/admin/messages/${id}`);
    setMessages((list) => list.filter((m) => m._id !== id));
  };

  return (
    <AdminLayout title="Messages">
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      {messages === null ? (
        <p className="text-sm text-muted">Loading messages...</p>
      ) : messages.length === 0 ? (
        <div className="rounded-xl border border-line bg-white p-10 text-center text-sm text-muted">
          No messages yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div
              key={m._id}
              className={`rounded-xl border bg-white p-5 ${
                m.read ? 'border-line' : 'border-accent'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-base font-semibold text-ink">{m.name}</h2>
                    {!m.read && (
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                        Unread
                      </span>
                    )}
                  </div>
                  <a href={`mailto:${m.email}`} className="text-xs text-accent hover:underline">
                    {m.email}
                  </a>
                  {m.createdAt && (
                    <span className="ml-3 text-xs text-muted">
                      {new Date(m.createdAt).toLocaleString()}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {!m.read && (
                    <button
                      type="button"
                      onClick={() => markRead(m._id)}
                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
                    >
                      Mark read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(m._id)}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted">{m.body}</p>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
