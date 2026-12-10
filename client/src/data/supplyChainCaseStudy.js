export const caseStudy = {
  tag: 'PORTFOLIO CASE STUDY',
  title: 'PROJECT CASE STUDY: SUPPLY CHAIN RISK & PERFORMANCE DECISION DASHBOARD',
  subtitle: 'Prescriptive Analytics & Decision Support: From Raw Logistics Data to Ranked Action Priorities',

  meta: [
    { icon: 'id-card', label: 'Role:', text: 'Supply Chain / Lead Data Analyst' },
    { icon: 'database', label: 'Dataset:', text: 'DataCo SMART Supply Chain (180,519 Orders | $36.78M Revenue | 2015–2018)' },
    { icon: 'layers', label: 'Stack:', text: 'SQL (MySQL) • Python (Pandas, NumPy) • Power BI (DAX) • Risk Scoring • Feature Engineering' },
  ],

  kpis: [
    { value: '180.5K', title: 'Orders', label: '$36.78M Revenue Analysed', tone: 'navy' },
    { value: '54.83%', title: 'Late Rate', label: 'Systemic Global Delivery Delays', tone: 'red' },
    { value: '$20.13M', title: 'Revenue at Risk', label: '$22.87M Weighted Risk Severity', tone: 'red' },
    { value: '7-Page', title: 'Dashboard', label: 'Prescriptive Action Layer Built', tone: 'teal' },
  ],

  pipeline: {
    title: '1. DATA PIPELINE & RISK SCORING ARCHITECTURE',
    steps: [
      { icon: 'database', title: 'MySQL / Raw Data', text: '180.5K rows, 53 cols, loading & integrity checks' },
      { icon: 'python', title: 'Python Feature Engineering', text: 'Delay severity, delay weight multiplier 0-3, loss flags' },
      {
        icon: 'warning',
        title: '4-Factor Weighted Risk Scoring',
        intro: 'Normalized 0–100 risk algorithm:',
        bullets: ['Late Rate 35%', 'Revenue at Risk 25%', 'Avg Delay Days 20%', 'Negative Profit Impact 20% × Volume Weight'],
      },
      { icon: 'powerbi', title: 'Power BI Decision Dashboard', text: '7-Page Star Schema semantic model, 5 clean CSV exports, DAX Measures' },
    ],
    callout: { bold: 'Prescriptive Focus:', text: 'Converts descriptive KPIs into a prioritized action roadmap.' },
  },

  insights: {
    title: '2. CORE OPERATIONAL RISK INSIGHTS',
    cards: [
      { graphic: 'truck-gauge', title: 'Systemic Delivery Crisis', text: '54.83% of all orders arrive late; consistent across all 2015–2018 bi-monthly periods. Global operational breakdown.' },
      { graphic: 'europe-bars', title: 'Western Europe Critical Risk', text: 'Risk Score: 77.12 (Highest in dataset). $3.29M revenue at risk with 55.85% late delivery rate.' },
      { graphic: 'clipboard-bars', title: 'First Class SLA Failure', text: '95.32% late rate on premium First Class tier! Standard Class: 38.07% late, but $8.4M exposed due to high volume.' },
      { graphic: 'severity-line', title: '$22.87M Severity Exposure', text: 'Weighted revenue at risk exceeds base by +$2.74M, factoring delay severity (1-day vs 5-day impact).' },
    ],
  },

  matrix: {
    title: '3. RISK MATRIX & ACTION-PRIORITY DECISION TABLE',
    chartTitle: 'Top Regions Ranked by Risk Score (0-100)',
    bars: [
      { label: 'Western Europe', value: '77.12', tag: 'HIGH RISK', tone: 'red' },
      { label: 'Central America', value: '69.76', tag: 'HIGH RISK', tone: 'amber' },
      { label: 'First Class Shipping', value: '95.32% late', tag: 'Risk: HIGH', tone: 'red' },
      { label: 'Standard Class', value: '$8.4M exposed', tag: 'Risk: HIGH', tone: 'red' },
    ],
    table: {
      headers: ['Rank / Target Entity', 'Risk Level', 'Key Driver', 'Recommended Prescriptive Action'],
      rows: [
        {
          entity: 'Western Europe Logistics',
          level: 'CRITICAL',
          levelNote: '(77.1)',
          tone: 'red',
          driver: '$3.29M exposed, 55.9% late',
          action: 'Immediate carrier audit; renegotiate SLAs or transition lanes to alternate 3PL carriers.',
        },
        {
          entity: 'First Class Shipping Mode',
          level: 'HIGH',
          levelNote: '(95.3% Late)',
          tone: 'red',
          driver: '95.32% SLA failure on premium tier',
          action: 'Audit carrier service levels; investigate pricing/delivery promises vs operational reality.',
        },
        {
          entity: 'Standard Class (Volume Risk)',
          level: 'HIGH',
          levelNote: '($8.4M Risk)',
          tone: 'red',
          driver: '$8.4M exposed, 38.1% late',
          action: 'Route optimization on highest-volume corridors; small improvements unlock ~$1.5M exposure.',
        },
        {
          entity: 'Negative Profit Products',
          level: 'MEDIUM',
          levelNote: '(33.8K loss recs)',
          tone: 'amber',
          driver: 'Uncapped promotional discounts',
          action: 'Cap/remove discount structures on loss-making items (SOLE Elliptical, Bushnell Rangefinder).',
        },
      ],
    },
  },

  impact: {
    title: '4. QUANTIFIED BUSINESS IMPACT & RECRUITER TAKEAWAYS',
    cards: [
      { icon: 'target', title: 'From KPIs to Actionable Priorities', text: 'Built decision support system ranking 23 regions & 4 modes by financial urgency, not just raw delay percentages.' },
      { icon: 'dollar', title: 'Uncovered $22.87M Severity Exposure', text: 'Pioneered a weighted risk scoring framework (0-100) capturing severity rather than binary late tags.' },
      { icon: 'route', title: 'Targeted $2.4M Risk Reduction', text: 'Proved operational intervention in Western Europe (-15% late rate) reduces revenue exposure by ~$934K.' },
      { icon: 'person', title: '7-Page Decision Suite', text: 'Delivered executive dashboard with dedicated Risk, Delay, Shipping, Product, and Ranked Action Layers.' },
    ],
  },

  footer: 'Built with SQL, Python, and Power BI | DataCo SMART Supply Chain Case Study',
};

export const charts = {
  gauge: {
    value: 54.83,
    segments: [
      { to: 25, color: '#1F3A5F' },
      { to: 50, color: '#D32F2F' },
      { to: 75, color: '#F0A030' },
      { to: 100, color: '#D9DEE4' },
    ],
  },

  europeBars: [
    { h: 38, color: '#F0C040' },
    { h: 62, color: '#F0A030' },
    { h: 50, color: '#D9792B' },
    { h: 100, color: '#F0C040' },
    { h: 70, color: '#F0A030' },
  ],

  classBars: [
    { h: 20, color: '#1F3A5F' },
    { h: 100, color: '#D32F2F' },
    { h: 34, color: '#1F3A5F' },
  ],

  severity: [8, 14, 12, 28, 26, 44, 58, 80, 92],

  riskBars: [74, 62, 100, 78],
};

export const HARDCODED_SUPPLY_CHAIN_CARD = {
  _id: 'hardcoded-supply-chain',
  slug: 'supply-chain-risk-decision-dashboard',
  title: 'Supply Chain Risk & Performance Decision Dashboard',
  category: 'Dashboard',
  summary: caseStudy.subtitle,
  tags: ['SQL', 'Python', 'Power BI'],
};
