import Section from './Section';
import Icon from './Icon';

export default function ImpactCards({ data, accent = 'teal' }) {
  const iconCls = accent === 'red' ? 'h-5 w-5 shrink-0 text-[#D32027]' : 'h-5 w-5 shrink-0 text-[#2F5E94]';

  return (
    <Section title={data.title}>
      <div className="mt-4 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 min-[880px]:grid-cols-4">
        {data.cards.map((card) => (
          <div key={card.title} className="card-lift rounded-[12px] border border-[#DDE3EA] bg-white p-4">
            <div className="flex items-start gap-2">
              <Icon name={card.icon} className={iconCls} />
              <h3 className="text-sm font-bold leading-snug text-[#14243B]">{card.title}</h3>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[#3B4757]">{card.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
