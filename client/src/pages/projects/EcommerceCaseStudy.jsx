import { Helmet } from 'react-helmet-async';
import { caseStudy as d, charts } from '../../data/ecommerceCaseStudy';
import GallerySection from '../../components/case/GallerySection';

const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function MetaIcon({ name }) {
  if (name === 'user') {
    return (
      <svg className="h-4 w-4 text-[#64748B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.118a7.5 7.5 0 0115 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.5-1.632z" />
      </svg>
    );
  }
  if (name === 'calendar') {
    return (
      <svg className="h-4 w-4 text-[#64748B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4 text-[#64748B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );
}

function Header({ d: info }) {
  return (
    <header className="rounded-[14px] border border-[#DDE3EA] bg-white p-6 sm:p-7">
      <span className="inline-block rounded-full bg-[#0B7F72] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        {info.tag}
      </span>
      <h1 className="mt-3 text-[24px] font-bold uppercase leading-tight tracking-tight text-[#14243B] min-[880px]:text-[34px]">
        {info.title}
      </h1>
      <p className="mt-2 text-base font-normal text-[#3B4757] min-[880px]:text-[18px]">
        {info.subtitle}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#3B4757]">
        {info.meta.map((m, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <MetaIcon name={m.icon} />
            <span>{m.text}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {info.tools.map((tool, i) => (
          <span key={tool} className="inline-flex items-center gap-2">
            <span className="rounded-[8px] bg-[#EEF2F6] px-2.5 py-1 text-xs font-semibold text-[#3B4757]">
              {tool}
            </span>
            {i < info.tools.length - 1 && (
              <span aria-hidden="true" className="text-xs text-[#9AA5B1]">
                &bull;
              </span>
            )}
          </span>
        ))}
      </div>
    </header>
  );
}

function KpiRow({ items }) {
  return (
    <section data-reveal className="grid grid-cols-2 gap-4 min-[880px]:grid-cols-4">
      {items.map((item, i) => (
        <div key={i} className="card-lift rounded-[14px] border border-[#DDE3EA] bg-white p-4 sm:p-5">
          <div
            className={`text-lg font-bold leading-snug sm:text-[22px] ${
              item.accent ? 'text-[#0B7F72]' : 'text-[#14243B]'
            }`}
          >
            {item.value}
          </div>
          <div className="mt-1 text-xs font-medium text-[#64748B] sm:text-sm">{item.label}</div>
        </div>
      ))}
    </section>
  );
}

function Pipeline({ data }) {
  return (
    <section data-reveal className="rounded-[14px] border border-[#DDE3EA] bg-white p-5 sm:p-6">
      <h2 className="text-base font-bold uppercase tracking-tight text-[#14243B] sm:text-[18px]">
        {data.title}
      </h2>

      <div className="mt-4 flex flex-col items-stretch gap-2.5 min-[560px]:flex-row min-[560px]:items-center">
        {data.steps.map((step, i) => (
          <div
            key={step.title}
            className="flex flex-1 flex-col items-center gap-2 min-[560px]:flex-row"
          >
            <div className="w-full flex-1 rounded-[10px] border border-[#CBD5E1] bg-white p-3">
              <h3 className="text-xs font-bold text-[#14243B] min-[880px]:text-[13px]">
                {step.title}
              </h3>
              <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[12px] text-[#3B4757] min-[880px]:text-[13px]">
                {step.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
            {i < data.steps.length - 1 && (
              <span aria-hidden="true" className="shrink-0 text-base font-bold text-[#5B8CC4]">
                <span className="min-[560px]:hidden">&darr;</span>
                <span className="hidden min-[560px]:inline">&rarr;</span>
              </span>
            )}
          </div>
        ))}

        <div className="rounded-[10px] border border-[#DDE3EA] bg-[#EEF2F6] p-3.5 min-[560px]:w-44 min-[880px]:w-48">
          <h3 className="text-[13px] font-bold text-[#14243B]">{data.achievement.title}</h3>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[#3B4757] min-[880px]:text-[13px]">
            {data.achievement.text}
          </p>
        </div>
      </div>
    </section>
  );
}

function MiniChart({ type, chartData }) {
  if (type === 'revenue') {
    const { bars, line } = chartData.revenue;
    const w = 180;
    const h = 86;
    const padX = 10;
    const base = 78;
    const maxH = 62;
    const step = (w - padX * 2) / bars.length;
    const pts = line.map((v, i) => [padX + i * step + (step - 4) / 2, base - (v / 100) * maxH]);
    const polyline = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const [lx, ly] = pts[pts.length - 1];

    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-24 w-full"
        role="img"
        aria-label="Monthly revenue bars rising across the year, with a rising trend line"
      >
        {bars.map((val, i) => {
          const bh = (val / 100) * maxH;
          const x = padX + i * step;
          const y = base - bh;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={step - 4}
              height={bh}
              rx="1.5"
              fill={i === bars.length - 1 ? '#1F3A5F' : '#9DBBE0'}
            />
          );
        })}
        <polyline fill="none" stroke="#14243B" strokeWidth="1.6" points={polyline} />
        <polygon points={`${lx + 3},${ly - 3} ${lx - 3},${ly - 2} ${lx + 1},${ly + 3}`} fill="#14243B" />
      </svg>
    );
  }

  if (type === 'treemap') {
    const w = 180;
    const h = 86;
    const colW = (w - 8) / 3;
    const rowH = (h - 8) / 3;
    const gap = 2;
    const rects = chartData.treemap.map((item) => {
      const [r1, c1, r2, c2] = item.area.split('/').map((n) => Number(n.trim()));
      return {
        x: 2 + (c1 - 1) * (colW + gap),
        y: 2 + (r1 - 1) * (rowH + gap),
        width: (c2 - c1) * colW + (c2 - c1 - 1) * gap,
        height: (r2 - r1) * rowH + (r2 - r1 - 1) * gap,
        color: item.color,
      };
    });

    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-24 w-full"
        role="img"
        aria-label="Category treemap showing six product categories sized from largest on the left to smallest on the right"
      >
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.width} height={r.height} rx="2" fill={r.color} />
        ))}
      </svg>
    );
  }

  if (type === 'cohort') {
    const { cols, rows } = chartData.cohort;
    const colorFor = (v) =>
      v >= 0.9 ? '#1F3A5F' : v >= 0.7 ? '#2F5E94' : v >= 0.5 ? '#5B8CC4' : v >= 0.3 ? '#9DBBE0' : '#C9DAF0';

    return (
      <svg
        viewBox="0 0 180 86"
        className="h-24 w-full"
        role="img"
        aria-label="Stepped cohort retention heatmap showing high initial activity at top left fading across months 1 to 5"
      >
        {cols.map((c, ci) => (
          <text key={c} x={32 + ci * 27 + 11} y={13} textAnchor="middle" fontSize="8" fill="#64748B">
            {c}
          </text>
        ))}
        {rows.map((row, ri) => (
          <g key={ri}>
            <text x={20} y={28 + ri * 15} textAnchor="middle" fontSize="8" fill="#64748B">
              {ri + 1}
            </text>
            {row.map((val, ci) => (
              <rect
                key={ci}
                x={32 + ci * 27}
                y={18 + ri * 15}
                width={24}
                height={12}
                rx="1.5"
                fill={colorFor(val)}
              />
            ))}
          </g>
        ))}
      </svg>
    );
  }

  const { bars } = chartData.delivery;
  const palette = ['#1F3A5F', '#2F5E94', '#5B8CC4', '#9DBBE0', '#C9DAF0'];
  return (
    <svg
      viewBox="0 0 180 86"
      className="h-24 w-full"
      role="img"
      aria-label="Late delivery route bars falling from tallest on the left to shortest on the right"
    >
      {bars.map((val, i) => {
        const bh = (val / 100) * 66;
        return (
          <rect
            key={i}
            x={16 + i * 31}
            y={78 - bh}
            width={22}
            height={bh}
            rx="2"
            fill={palette[i]}
          />
        );
      })}
    </svg>
  );
}

function Dashboards({ data, charts: chartData }) {
  return (
    <section data-reveal className="rounded-[14px] border border-[#DDE3EA] bg-white p-5 sm:p-6">
      <h2 className="text-base font-bold uppercase tracking-tight text-[#14243B] sm:text-[18px]">
        {data.title}
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 min-[880px]:grid-cols-4">
        {data.cards.map((card) => (
          <div
            key={card.name}
            className="card-lift flex flex-col rounded-[12px] border border-[#DDE3EA] bg-white p-4"
          >
            <h3 className="text-sm font-bold text-[#14243B]">{card.name}</h3>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-[#0B7F72]">{card.big}</span>
              <span className="text-xs font-bold text-[#14243B]">{card.unit}</span>
            </div>

            <div className="mt-3">
              <MiniChart type={card.chart} chartData={chartData} />
            </div>

            <p className="mt-1 text-center text-[11px] font-medium text-[#64748B]">
              {card.caption}
            </p>

            <div className="mt-3 border-t border-[#DDE3EA] pt-2.5 text-xs text-[#3B4757]">
              <strong className="font-bold text-[#14243B]">{card.footer.bold}</strong>{' '}
              <span>{card.footer.text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ScatterPlot({ xLabel, yLabel, note, clusters }) {
  const w = 340;
  const h = 250;
  const plotLeft = 36;
  const plotTop = 14;
  const plotW = 290;
  const plotH = 200;

  const rand = rng(42);
  const clusterDots = clusters.map((c) => {
    const cx = plotLeft + (c.x / 100) * plotW;
    const cy = plotTop + (c.y / 100) * plotH;
    const radiusPx = (c.r / 100) * plotW;
    const pts = [];
    for (let i = 0; i < c.dots; i++) {
      const angle = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * radiusPx * 0.88;
      pts.push({
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
      });
    }
    return { ...c, cx, cy, radiusPx, pts };
  });

  const labelPos = (c) => {
    if (c.labelSide === 'top-right') return { x: c.cx + c.radiusPx + 4, y: c.cy - 4, anchor: 'start' };
    if (c.labelSide === 'bottom') return { x: c.cx, y: c.cy + c.radiusPx + 12, anchor: 'middle' };
    return { x: c.cx, y: c.cy - c.radiusPx - 5, anchor: 'middle' };
  };

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full"
      role="img"
      aria-label="Customer segmentation scatter plot of Recency versus Monetary showing five K-Means clusters"
    >
      {/* Axes */}
      <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotTop + plotH} stroke="#CBD5E1" strokeWidth="1.2" />
      <line x1={plotLeft} y1={plotTop + plotH} x2={plotLeft + plotW} y2={plotTop + plotH} stroke="#CBD5E1" strokeWidth="1.2" />
      <line x1={plotLeft + plotW / 2} y1={plotTop} x2={plotLeft + plotW / 2} y2={plotTop + plotH} stroke="#E2E8F0" strokeDasharray="3 3" />
      <line x1={plotLeft} y1={plotTop + plotH / 2} x2={plotLeft + plotW} y2={plotTop + plotH / 2} stroke="#E2E8F0" strokeDasharray="3 3" />

      <text
        x={14}
        y={plotTop + plotH / 2}
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#3B4757"
        transform={`rotate(-90 14 ${plotTop + plotH / 2})`}
      >
        {yLabel}
      </text>
      <text x={plotLeft + plotW / 2} y={plotTop + plotH + 18} textAnchor="middle" fontSize="11" fontWeight="600" fill="#3B4757">
        {xLabel}
      </text>

      {clusterDots.map((c) => {
        const lp = labelPos(c);
        return (
          <g key={c.name}>
            <circle
              cx={c.cx}
              cy={c.cy}
              r={c.radiusPx}
              fill="none"
              stroke={c.color}
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
            />
            {c.pts.map((pt, idx) => (
              <circle key={idx} cx={pt.x} cy={pt.y} r="1.6" fill={c.color} opacity="0.55" />
            ))}
            <circle cx={c.cx} cy={c.cy} r="4.2" fill={c.color} stroke="#FFFFFF" strokeWidth="1" />
            <text x={lp.x} y={lp.y} textAnchor={lp.anchor} fontSize="8.8" fontWeight="700" fill="#14243B">
              {c.name}
            </text>
          </g>
        );
      })}

      <text x={plotLeft + plotW} y={h - 4} textAnchor="end" fontSize="8.5" fontStyle="italic" fill="#64748B">
        {note}
      </text>
    </svg>
  );
}

function Segmentation({ data, charts: chartData }) {
  return (
    <section data-reveal className="rounded-[14px] border border-[#DDE3EA] bg-white p-5 sm:p-6">
      <h2 className="text-base font-bold uppercase tracking-tight text-[#14243B] sm:text-[18px]">
        {data.title}
      </h2>

      <div className="mt-4 flex flex-col gap-6 min-[560px]:flex-row min-[560px]:items-center">
        <div className="min-[560px]:w-[45%]">
          <ScatterPlot
            xLabel={data.xLabel}
            yLabel={data.yLabel}
            note={data.note}
            clusters={chartData.clusters}
          />
        </div>

        <div className="min-w-0 flex-1 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="bg-[#EEF2F6] text-[#14243B]">
                {data.table.headers.map((h) => (
                  <th key={h} scope="col" className="px-3.5 py-2.5 text-xs font-bold sm:text-sm">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE3EA] text-[#3B4757]">
              {data.table.rows.map(([segment, strategy]) => (
                <tr key={segment}>
                  <td className="px-3.5 py-2.5 font-semibold text-[#14243B]">{segment}</td>
                  <td className="px-3.5 py-2.5">{strategy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Impact({ data }) {
  return (
    <section data-reveal className="rounded-[14px] border border-[#DDE3EA] bg-white p-5 sm:p-6">
      <h2 className="text-base font-bold uppercase tracking-tight text-[#14243B] sm:text-[18px]">
        {data.title}
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 min-[880px]:grid-cols-4">
        {data.cards.map((card) => (
          <div key={card.title} className="card-lift rounded-[12px] border border-[#DDE3EA] bg-white p-4">
            <h3 className="text-sm font-bold text-[#14243B]">{card.title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#3B4757]">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function EcommerceCaseStudy() {
  return (
    <>
      <Helmet>
        <title>E-Commerce Analytics &amp; Customer Segmentation | Dhrubajit Debnath</title>
        <meta name="description" content={d.subtitle} />
      </Helmet>

      <main className="bg-[#F4F7FA] px-4 py-10">
        <div className="mx-auto max-w-[880px] space-y-5">
          <Header d={d} />
          <GallerySection slug="ecommerce-analytics-customer-segmentation" title={d.title} />
          <KpiRow items={d.kpis} />
          <Pipeline data={d.pipeline} />
          <Dashboards data={d.dashboards} charts={charts} />
          <Segmentation data={d.segmentation} charts={charts} />
          <Impact data={d.impact} />
          <p className="text-center text-sm text-slate-500">{d.footer}</p>
        </div>
      </main>
    </>
  );
}
