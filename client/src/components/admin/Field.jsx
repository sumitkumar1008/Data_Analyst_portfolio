import { useId } from 'react';

export default function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  rows = 4,
  required = false,
  hint,
}) {
  const id = useId();
  const baseCls =
    'mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none';

  if (type === 'checkbox') {
    return (
      <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded border-line text-accent"
        />
        <span>{label}</span>
      </label>
    );
  }

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
        </label>
      )}
      {type === 'textarea' ? (
        <textarea
          id={id}
          rows={rows}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={baseCls}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={baseCls}
        />
      )}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
