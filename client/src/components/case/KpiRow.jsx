const TONES = {
  navy: 'text-[#14243B]',
  red: 'text-[#D32F2F]',
  teal: 'text-[#0B7F72]',
  'airtel-red': 'text-[#D32027]',
};

export default function KpiRow({ items, centered = false, accent }) {
  return (
    <section data-reveal className="grid grid-cols-2 gap-4 min-[880px]:grid-cols-4">
      {items.map((item, i) => {
        const tone = item.tone || (accent === 'red' ? 'airtel-red' : 'navy');
        return (
          <div
            key={i}
            className={`card-lift rounded-[14px] border border-[#DDE3EA] bg-white p-4 sm:p-5 ${
              centered ? 'text-center' : ''
            }`}
          >
            <div
              className={`font-bold leading-tight ${
                centered ? 'text-xl min-[560px]:text-2xl sm:text-[32px]' : 'text-xl min-[560px]:text-2xl sm:text-[34px]'
              } ${TONES[tone] || TONES.navy}`}
            >
              {item.value}
            </div>
            {item.title && (
              <div className="mt-1 text-base font-bold text-[#14243B] sm:text-[20px]">
                {item.title}
              </div>
            )}
            <div className={`mt-1 font-medium ${centered ? 'text-[15px] text-[#14243B]' : 'text-xs text-[#64748B] sm:text-sm'}`}>
              {item.label}
            </div>
          </div>
        );
      })}
    </section>
  );
}
