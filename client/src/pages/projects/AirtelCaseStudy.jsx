import { Helmet } from 'react-helmet-async';
import { caseStudy as d, charts } from '../../data/airtelCaseStudy';
import { INDIA_MAP } from '../../data/maps';
import CaseHeader from '../../components/case/CaseHeader';
import KpiRow from '../../components/case/KpiRow';
import Section from '../../components/case/Section';
import PipelineFlow from '../../components/case/PipelineFlow';
import InsightCards from '../../components/case/InsightCards';
import DataTable from '../../components/case/DataTable';
import ImpactCards from '../../components/case/ImpactCards';
import GallerySection from '../../components/case/GallerySection';
import Icon from '../../components/case/Icon';

function MetaLines({ lines }) {
  return (
    <section className="space-y-2 rounded-[14px] border border-[#DDE3EA] bg-white px-5 py-4 text-center">
      {lines.map((row, idx) => (
        <div key={idx} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-xs text-[#3B4757]">
          {row.map((item) => (
            <div key={item.text} className="flex items-center gap-1.5">
              <Icon name={item.icon} className="h-4 w-4 shrink-0 text-[#D32027]" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

const STATE_FILL = {
  Maharashtra: '#E4756A',
  Karnataka: '#C0392B',
  'Andhra Pradesh': '#F0A59C',
};

const MAP_LABELS = {
  Delhi: 'DL',
  Maharashtra: 'MH',
  Karnataka: 'KA',
  'Andhra Pradesh': 'AP',
};

function AnalysisGraphic({ card }) {
  if (card.chart === 'ageing') {
    return (
      <svg viewBox="0 0 190 95" className="h-28 w-full" role="img" aria-label="Horizontal bars showing plan ageing buckets from 0-30 days to 365+ days">
        {charts.ageing.map((row, i) => (
          <g key={row.label}>
            <text x="58" y={16 + i * 17} textAnchor="end" fontSize="8.5" fill="#3B4757">
              {row.label}
            </text>
            <rect x="64" y={8 + i * 17} width="120" height="10" rx="2" fill="#EEF2F6" />
            <rect x="64" y={8 + i * 17} width={(row.w / 100) * 120} height="10" rx="2" fill={row.color} />
          </g>
        ))}
      </svg>
    );
  }

  if (card.chart === 'stage') {
    return (
      <div>
        <svg viewBox="0 0 190 88" className="h-24 w-full" role="img" aria-label="Four vertical stage bars led by Implementation">
          {charts.stageSmall.map((s, i) => {
            const bh = (s.h / 100) * 56;
            const x = 14 + i * 44;
            return (
              <g key={s.label}>
                <rect x={x} y={64 - bh} width="26" height={bh} rx="2" fill={s.color} />
                <text x={x + 13} y={76} textAnchor="middle" fontSize="6.5" fill="#3B4757">
                  {s.label.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
        {card.caption && (
          <p className="text-center text-[11px] font-medium text-[#64748B]">{card.caption}</p>
        )}
      </div>
    );
  }

  if (card.chart === 'map') {
    const labelStates = INDIA_MAP.filter((s) => MAP_LABELS[s.name]);
    return (
      <div>
        <svg viewBox="0 0 160 175" className="mx-auto h-36 w-full" role="img" aria-label="India map highlighting Maharashtra, Karnataka, Andhra Pradesh, and Delhi">
          {INDIA_MAP.map((st) => (
            <path
              key={st.name}
              d={st.d}
              fill={STATE_FILL[st.name] || '#E2E8F0'}
              stroke="#FFFFFF"
              strokeWidth="0.6"
            />
          ))}
          {labelStates.map((st) => (
            <g key={st.name}>
              {st.name === 'Delhi' && (
                <circle cx={st.cx} cy={st.cy} r="3.2" fill="#D32027" stroke="#FFFFFF" strokeWidth="1" />
              )}
              <text
                x={st.name === 'Delhi' ? st.cx + 6 : st.cx}
                y={st.name === 'Delhi' ? st.cy + 2 : st.cy + 2}
                textAnchor={st.name === 'Delhi' ? 'start' : 'middle'}
                fontSize="7"
                fontWeight="700"
                fill="#14243B"
              >
                {MAP_LABELS[st.name]}
              </text>
            </g>
          ))}
        </svg>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-3 text-[10px] text-[#3B4757]">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#6B7B93]" /> High-volume telecom circles
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#E4756A]" /> High ageing and volume
          </span>
        </div>
      </div>
    );
  }

  const openPts = charts.trend.weeklyOpen.map((v, i) => `${12 + i * 18},${80 - (v / 100) * 68}`).join(' ');
  const closedPts = charts.trend.closedPlans.map((v, i) => `${12 + i * 18},${80 - (v / 100) * 68}`).join(' ');
  return (
    <div>
      <svg viewBox="0 0 190 88" className="h-24 w-full" role="img" aria-label="Dual trend lines comparing Weekly Open and Closed Plans">
        <line x1="8" y1="80" x2="182" y2="80" stroke="#DDE3EA" strokeWidth="1" />
        <polyline fill="none" stroke="#6B7B93" strokeWidth="2" points={openPts} />
        <polyline fill="none" stroke="#D32027" strokeWidth="2" points={closedPts} />
      </svg>
      <div className="mt-1 flex items-center justify-center gap-4 text-[10px] text-[#3B4757]">
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-3 bg-[#6B7B93]" /> Weekly Open
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-3 bg-[#D32027]" /> Closed Plans
        </span>
      </div>
    </div>
  );
}

function Diagnostics({ data, charts: chartData }) {
  return (
    <Section title={data.title}>
      <div className="mt-4 flex flex-col gap-5 min-[880px]:flex-row min-[880px]:items-start">
        <div className="rounded-[12px] border border-[#DDE3EA] bg-white p-4 min-[880px]:w-[44%]">
          <h3 className="text-xs font-bold text-[#14243B]">{data.chartTitle}</h3>
          <svg
            viewBox="0 0 260 155"
            className="mt-3 w-full"
            role="img"
            aria-label="Column chart of open plans by stage led by Implementation with 3,961 plans"
          >
            <line x1="8" y1="120" x2="252" y2="120" stroke="#CBD5E1" strokeWidth="1" />
            {chartData.stageLarge.map((col, i) => {
              const bh = (col.h / 100) * 92;
              const x = 14 + i * 48;
              const y = 120 - bh;
              return (
                <g key={col.label}>
                  <text x={x + 19} y={y - 5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#14243B">
                    {col.count.toLocaleString()}
                  </text>
                  <rect x={x} y={y} width="38" height={bh} rx="3" fill={col.color} />
                  <text x={x + 19} y={y + 12} textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#FFFFFF">
                    {col.risk}
                  </text>
                  <text x={x + 19} y="133" textAnchor="middle" fontSize="7" fontWeight="600" fill="#3B4757">
                    {col.label.split(' ')[0]}
                  </text>
                  {col.label.includes(' ') && (
                    <text x={x + 19} y="142" textAnchor="middle" fontSize="6.5" fill="#64748B">
                      {col.label.split(' ').slice(1).join(' ')}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <DataTable
          headers={data.table.headers}
          rows={data.table.rows}
          renderRow={([dim, finding, action]) => (
            <tr key={dim}>
              <td className="px-3 py-2.5 text-xs font-bold text-[#14243B]">{dim}</td>
              <td className="px-3 py-2.5 text-xs">{finding}</td>
              <td className="px-3 py-2.5 text-xs">{action}</td>
            </tr>
          )}
        />
      </div>
    </Section>
  );
}

export default function AirtelCaseStudy() {
  return (
    <>
      <Helmet>
        <title>Airtel Operations &amp; Plan Performance Dashboard | Dhrubajit Debnath</title>
        <meta name="description" content={d.subtitle} />
      </Helmet>

      <main className="bg-[#F4F7FA] px-4 py-10">
        <div className="mx-auto max-w-[880px] space-y-5">
          <CaseHeader accent="red" tag={d.tag} title={d.title} subtitle={d.subtitle} />
          <GallerySection slug="airtel-operations-plan-performance" title={d.title} />
          <MetaLines lines={d.metaLines} />
          <KpiRow items={d.kpis} centered accent="red" />
          <PipelineFlow data={d.pipeline} five accent="red" />
          <InsightCards
            title={d.analysis.title}
            cards={d.analysis.cards}
            renderGraphic={(card) => <AnalysisGraphic card={card} />}
          />
          <Diagnostics data={d.diagnostics} charts={charts} />
          <ImpactCards data={d.impact} accent="red" />
          <p className="text-center text-sm text-slate-500">{d.footer}</p>
        </div>
      </main>
    </>
  );
}
