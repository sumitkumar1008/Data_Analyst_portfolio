import Section from './Section';
import Icon from './Icon';

export default function PipelineFlow({ data, five = false, accent = 'teal' }) {
  const iconCls = accent === 'red' ? 'h-5 w-5 text-[#D32027]' : 'h-5 w-5 text-[#2F5E94]';

  if (five) {
    return (
      <Section title={data.title}>
        <div className="mt-4 grid grid-cols-1 gap-3 min-[560px]:grid-cols-3 min-[880px]:grid-cols-5">
          {data.steps.map((step, i) => {
            const isLast = i === data.steps.length - 1;
            return (
              <div key={step.title} className="flex flex-col items-center gap-2 min-[560px]:flex-row">
                <div
                  className={`h-full w-full flex-1 rounded-[10px] bg-white p-3.5 ${
                    isLast ? 'border-2 border-[#14243B]' : 'border border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex justify-center">
                    <Icon name={step.icon} className={iconCls} />
                  </div>
                  <h3 className="mt-2 text-center text-[13px] font-bold text-[#14243B]">
                    {step.title}
                  </h3>
                  <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[12px] text-[#3B4757]">
                    {step.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
                {!isLast && (
                  <span aria-hidden="true" className="shrink-0 text-base font-bold text-[#6B7B93]">
                    <span className="min-[560px]:hidden">&darr;</span>
                    <span className="hidden min-[560px]:inline">&rarr;</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {data.flow && (
          <div className="mt-4 rounded-[10px] border border-[#DDE3EA] bg-[#EEF2F6] px-4 py-2.5 text-center text-xs font-medium text-[#3B4757] sm:text-[13px]">
            <strong className="font-bold text-[#14243B]">Process Flow:</strong>{' '}
            {data.flow.replace(/^Process Flow:\s*/, '')}
          </div>
        )}
      </Section>
    );
  }

  return (
    <Section title={data.title}>
      <div className="mt-4 flex flex-col items-stretch gap-2.5 min-[560px]:flex-row min-[560px]:items-stretch">
        {data.steps.map((step, i) => {
          const isScoring = Boolean(step.bullets);
          return (
            <div key={step.title} className="flex flex-1 flex-col items-center gap-2 min-[560px]:flex-row">
              <div
                className={`flex h-full w-full flex-1 flex-col rounded-[10px] p-3.5 ${
                  isScoring
                    ? 'border border-[#F2B8B5] bg-[#FFF8F8]'
                    : 'border border-[#9DBBE0] bg-white'
                }`}
              >
                <div className="flex items-start gap-2">
                  <Icon
                    name={step.icon}
                    className={`h-5 w-5 shrink-0 ${
                      isScoring ? 'text-[#D32F2F]' : 'text-[#2F5E94]'
                    }`}
                  />
                  <h3 className="text-[13px] font-bold leading-snug text-[#14243B]">
                    {step.title}
                  </h3>
                </div>
                {step.text && (
                  <p className="mt-2 text-[12px] leading-relaxed text-[#3B4757]">{step.text}</p>
                )}
                {step.intro && (
                  <p className="mt-2 text-[12px] font-medium text-[#14243B]">{step.intro}</p>
                )}
                {step.bullets && (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12px] text-[#3B4757]">
                    {step.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
              {i < data.steps.length - 1 && (
                <span aria-hidden="true" className="shrink-0 text-base font-bold text-[#2F5E94]">
                  <span className="min-[560px]:hidden">&darr;</span>
                  <span className="hidden min-[560px]:inline">&rarr;</span>
                </span>
              )}
            </div>
          );
        })}
      </div>

      {data.callout && (
        <div className="mt-3 flex justify-end">
          <div className="w-full rounded-[10px] border border-[#DDE3EA] bg-[#EEF2F6] px-4 py-2.5 text-xs text-[#3B4757] min-[560px]:w-auto">
            <strong className="font-bold text-[#14243B]">{data.callout.bold}</strong>{' '}
            <span>{data.callout.text}</span>
          </div>
        </div>
      )}
    </Section>
  );
}
