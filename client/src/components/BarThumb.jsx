export default function BarThumb() {
  const bars = [38, 62, 48, 82, 56, 92, 70];
  return (
    <div
      aria-hidden="true"
      className="flex h-44 w-full items-end justify-center gap-3 bg-accent-soft px-8 pb-6 pt-8"
    >
      {bars.map((h, i) => (
        <div
          key={i}
          style={{ height: `${h}%` }}
          className={`w-5 rounded-t transition-transform duration-300 ease-out group-hover:-translate-y-1 ${
            i === 5 ? 'bg-accent' : 'bg-chart-light'
          }`}
        />
      ))}
    </div>
  );
}
