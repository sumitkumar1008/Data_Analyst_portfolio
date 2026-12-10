export default function Chips({ items = [], active, onSelect }) {
  if (!items.length) return null;

  if (onSelect) {
    return (
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isSelected = active === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onSelect(item)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] ${
                isSelected
                  ? 'border-accent bg-accent text-white shadow-sm'
                  : 'border-line bg-white text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full bg-soft px-2.5 py-1 text-xs font-medium text-muted"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
