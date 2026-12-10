import { useState } from 'react';

export default function TagInput({ label, value = [], onChange, placeholder = 'Add item...' }) {
  const [draft, setDraft] = useState('');

  const add = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (!value.includes(trimmed)) onChange([...value, trimmed]);
    setDraft('');
  };

  const remove = (idx) => {
    onChange(value.filter((_, i) => i !== idx));
  };

  return (
    <div>
      {label && <span className="block text-sm font-medium text-ink">{label}</span>}
      <div className="mt-1 flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
        />
        <button
          type="button"
          onClick={add}
          className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-medium text-ink hover:border-ink"
        >
          Add
        </button>
      </div>
      {value.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {value.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent"
            >
              {item}
              <button
                type="button"
                aria-label={`Remove ${item}`}
                onClick={() => remove(i)}
                className="text-accent/70 hover:text-accent"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
