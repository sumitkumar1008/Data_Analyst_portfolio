import { Helmet } from 'react-helmet-async';
import { caseStudy as d, charts } from '../../data/supplyChainCaseStudy';
import { EUROPE_MAP } from '../../data/maps';
import CaseHeader from '../../components/case/CaseHeader';
import KpiRow from '../../components/case/KpiRow';
import Section from '../../components/case/Section';
import PipelineFlow from '../../components/case/PipelineFlow';
import InsightCards from '../../components/case/InsightCards';
import DataTable from '../../components/case/DataTable';
import ImpactCards from '../../components/case/ImpactCards';
import GallerySection from '../../components/case/GallerySection';
import Icon from '../../components/case/Icon';

function MetaRow({ items }) {
  return (
    <section className="grid grid-cols-1 gap-4 rounded-[14px] border border-[#DDE3EA] bg-white p-5 min-[560px]:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="flex items-start gap-2.5">
          <Icon name={item.icon} className="mt-0.5 h-5 w-5 shrink-0 text-[#2F5E94]" />
          <div className="min-w-0 text-xs leading-relaxed text-[#3B4757]">
            <div className="font-bold text-[#14243B]">{item.label}</div>
            <div>{item.text}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

function InsightGraphic({ type }) {
  if (type === 'truck-gauge') {
    const cx = 56;
    const cy = 54;
    const r = 38;
    const polar = (pct) => {
      const ang = Math.PI * (1 - pct / 100);
      return [cx + r * Math.cos(ang), cy - r * Math.sin(ang)];
    };
    const segs = charts.gauge.segments.map((s, i) => {
      const from = i === 0 ? 0 : charts.gauge.segments[i - 1].to;
      const [x1, y1] = polar(from);
      const [x2, y2] = polar(s.to);
      return { d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`, color: s.color };
    });
    const [nx, ny] = polar(charts.gauge.value);

    return (
      <div className="flex items-center justify-between gap-2">
        <Icon name="truck" className="h-7 w-7 shrink-0 text-[#2F5E94]" />
        <svg viewBox="0 0 112 64" className="h-16 w-28" role="img" aria-label="Semicircle gauge showing 54.83% late delivery rate">
          {segs.map((s, i) => (
            <path key={i} d={s.d} fill="none" stroke={s.color} strokeWidth="9" />
          ))}
          <line x1={cx} y1={cy} x2={nx.toFixed(1)} y2={ny.toFixed(1)} stroke="#14243B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="3.5" fill="#14243B" />
        </svg>
      </div>
    );
  }

  if (type === 'europe-bars') {
    return (
      <div className="flex items-center justify-between gap-2">
        <svg viewBox="0 0 120 105" className="h-16 w-20 shrink-0" role="img" aria-label="Map of Europe highlighting Western Europe in red">
          {EUROPE_MAP.map((c) => (
            <path
              key={c.name}
              d={c.d}
              fill={c.western ? '#D32F2F' : '#F2B8B5'}
              stroke="#FFFFFF"
              strokeWidth="0.5"
            />
          ))}
        </svg>
        <svg viewBox="0 0 75 56" className="h-14 w-20" role="img" aria-label="Five regional risk bars">
          {charts.europeBars.map((b, i) => {
            const bh = (b.h / 100) * 46;
            return <rect key={i} x={4 + i * 14} y={52 - bh} width="10" height={bh} rx="1.5" fill={b.color} />;
          })}
        </svg>
      </div>
    );
  }

  if (type === 'clipboard-bars') {
    return (
      <div className="flex items-center justify-between gap-2">
        <Icon name="clipboard" className="h-7 w-7 shrink-0 text-[#2F5E94]" />
        <svg viewBox="0 0 72 56" className="h-14 w-20" role="img" aria-label="Three shipping class late rate bars with First Class highest in red">
          {charts.classBars.map((b, i) => {
            const bh = (b.h / 100) * 46;
            return <rect key={i} x={10 + i * 20} y={52 - bh} width="13" height={bh} rx="1.5" fill={b.color} />;
          })}
        </svg>
      </div>
    );
  }

  const pts = charts.severity.map((v, i) => [6 + i * 11, 50 - (v / 100) * 42]);
  const line = pts.map(([x, y]) => `${x},${y.toFixed(1)}`).join(' ');
  const area = `${pts[0][0]},52 ${line} ${pts[pts.length - 1][0]},52`;
  return (
    <div className="flex items-center justify-between gap-2">
      <Icon name="chart" className="h-7 w-7 shrink-0 text-[#2F5E94]" />
      <svg viewBox="0 0 100 56" className="h-14 w-24" role="img" aria-label="Rising severity exposure trend line">
        <polygon points={area} fill="#F2B8B5" opacity="0.55" />
        <polyline fill="none" stroke="#D32F2F" strokeWidth="2.2" points={line} />
      </svg>
    </div>
  );
}

function RiskMatrix({ data, charts: chartData }) {
  return (
    <Section title={data.title}>
      <div className="mt-4 flex flex-col gap-5 min-[880px]:flex-row min-[880px]:items-start">
        <div className="rounded-[12px] border border-[#DDE3EA] bg-white p-4 min-[880px]:w-[38%]">
          <h3 className="text-xs font-bold text-[#14243B]">{data.chartTitle}</h3>
          <div className="mt-3 space-y-3">
            {data.bars.map((bar, i) => {
              const fill = bar.tone === 'amber' ? 'bg-[#D97706]' : 'bg-[#D32F2F]';
              const tagColor = bar.tone === 'amber' ? 'text-[#B45309]' : 'text-[#D32F2F]';
              return (
                <div key={bar.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#14243B]">{bar.label}</span>
                    <span className={`font-bold ${tagColor}`}>{bar.tag}</span>
                  </div>
                  <div className="h-6 w-full overflow-hidden rounded bg-[#EEF2F6]">
                    <div
                      style={{ width: `${chartData.riskBars[i]}%` }}
                      className={`flex h-full items-center justify-end rounded px-2 text-[11px] font-bold text-white ${fill}`}
                    >
                      {bar.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <DataTable
          headers={data.table.headers}
          rows={data.table.rows}
          renderRow={(row) => (
            <tr key={row.entity}>
              <td className="px-3 py-2.5 font-bold text-[#14243B]">{row.entity}</td>
              <td className="px-3 py-2.5 text-center">
                <div className={`text-xs font-bold ${row.tone === 'amber' ? 'text-[#B45309]' : 'text-[#D32F2F]'}`}>
                  {row.level}
                </div>
                <div className={`text-[11px] font-semibold ${row.tone === 'amber' ? 'text-[#B45309]' : 'text-[#D32F2F]'}`}>
                  {row.levelNote}
                </div>
              </td>
              <td className="px-3 py-2.5 text-xs">{row.driver}</td>
              <td className="px-3 py-2.5 text-xs">{row.action}</td>
            </tr>
          )}
        />
      </div>
    </Section>
  );
}

export default function SupplyChainCaseStudy() {
  return (
    <>
      <Helmet>
        <title>Supply Chain Risk &amp; Performance Decision Dashboard | Dhrubajit Debnath</title>
        <meta name="description" content={d.subtitle} />
      </Helmet>

      <main className="bg-[#F4F7FA] px-4 py-10">
        <div className="mx-auto max-w-[880px] space-y-5">
          <CaseHeader accent="teal" tag={d.tag} title={d.title} subtitle={d.subtitle} />
          <GallerySection slug="supply-chain-risk-decision-dashboard" title={d.title} />
          <MetaRow items={d.meta} />
          <KpiRow items={d.kpis} />
          <PipelineFlow data={d.pipeline} accent="teal" />
          <InsightCards
            title={d.insights.title}
            cards={d.insights.cards}
            renderGraphic={(card) => <InsightGraphic type={card.graphic} />}
          />
          <RiskMatrix data={d.matrix} charts={charts} />
          <ImpactCards data={d.impact} accent="teal" />
          <p className="text-center text-sm text-slate-500">{d.footer}</p>
        </div>
      </main>
    </>
  );
}
