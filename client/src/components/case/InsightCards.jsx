import Section from './Section';

export default function InsightCards({ title, cards, renderGraphic }) {
  return (
    <Section title={title}>
      <div className="mt-4 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 min-[880px]:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="card-lift flex flex-col rounded-[12px] border border-[#DDE3EA] bg-white p-4"
          >
            {renderGraphic(card)}
            <h3 className="mt-3 text-sm font-bold text-[#14243B]">{card.title}</h3>
            {card.text && (
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#3B4757]">{card.text}</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
