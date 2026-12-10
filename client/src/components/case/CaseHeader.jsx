export default function CaseHeader({ accent = 'teal', tag, title, subtitle, centered = true }) {
  const pillCls = accent === 'red' ? 'bg-[#D32027]' : 'bg-[#0B7F72]';
  return (
    <header className={`rounded-[14px] border border-[#DDE3EA] bg-white p-6 sm:p-7 ${centered ? 'text-center' : ''}`}>
      <span
        className={`inline-block rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white ${pillCls}`}
      >
        {tag}
      </span>
      <h1
        className={`mt-3 font-bold uppercase leading-tight tracking-tight text-[#14243B] ${
          accent === 'red'
            ? 'text-[20px] min-[880px]:text-[28px]'
            : 'text-[22px] min-[880px]:text-[30px]'
        }`}
      >
        {title}
      </h1>
      <p className="mt-2 text-sm font-normal text-[#3B4757] sm:text-base">{subtitle}</p>
      <div className="mt-5 border-t border-[#DDE3EA]" />
    </header>
  );
}
