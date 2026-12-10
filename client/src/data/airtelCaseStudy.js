export const caseStudy = {
  tag: 'PORTFOLIO CASE STUDY',
  title: 'AIRTEL TELECOM: AIRTEL OPERATIONS & PLAN PERFORMANCE DASHBOARD',
  subtitle: 'End-to-End Operational Analytics: Assessing Backlog, Plan Ageing & Regional Delivery Bottlenecks',

  metaLines: [
    [
      { icon: 'user', text: 'Operations Data Analyst / BI Developer' },
      { icon: 'bag', text: '6.87 Lakh+ Telecom Plan Records | 59,919 Open Backlog | 23 Telecom Circles' },
    ],
    [
      { icon: 'atom', text: 'Power BI • DAX (KPIs & Time Intelligence) • Power Query ETL • SQL • Python (Pandas, NumPy) • Star Schema Modeling' },
    ],
  ],

  kpis: [
    { value: '6.87L+ Plans', label: 'Total Records Analysed' },
    { value: '59,919 Open', label: 'Total Active Backlog' },
    { value: '38,548 Plans', label: 'Aged 180+ Days (Critical)' },
    { value: '3,961 Plans', label: 'Top Bottleneck: Implementation' },
  ],

  pipeline: {
    title: '1. DATA ARCHITECTURE & END-TO-END PIPELINE',
    steps: [
      { icon: 'database', title: 'Raw Telecom Data', items: ['6.87L+ plan records', 'Circle codes', 'Lifecycle stages', 'Timestamps'] },
      { icon: 'refresh', title: 'ETL & Power Query', items: ['Data cleaning', 'Handling missing dates', 'Status normalization', 'Type casting'] },
      { icon: 'schema', title: 'Star Schema Modeling', items: ['Plan Fact Table', 'Circle Dim', 'Calendar Dim', 'Stage Dim', 'Ageing Slices'] },
      { icon: 'chart', title: 'DAX Analytics & KPIs', items: ['Completion rate', 'Backlog Ageing index', 'Reopen Rate %', 'Cancellation ratio'] },
      { icon: 'dashboard', title: 'Airtel Operations Dashboard', items: ['7 core operational views', 'Interactive circle-level drill-downs'] },
    ],
    flow: 'Process Flow: Raw Data → Power Query ETL → Star Schema → DAX Measure Layer → Decision Dashboard',
  },

  analysis: {
    title: '2. MULTI-DIMENSIONAL OPERATIONS ANALYSIS',
    cards: [
      { chart: 'ageing', title: 'Backlog & Plan Ageing', text: '38,548 plans >180 days; 14,210 plans >365 days' },
      { chart: 'stage', title: 'Stage Bottleneck Analysis', text: 'Implementation stage leads with 3,961 open plans.', caption: 'Average Ageing by Stage' },
      { chart: 'map', title: 'Regional & Circle Performance', text: '' },
      { chart: 'trend', title: 'Rework & Cancellation Risk', text: 'Reopen Rate: 4.8% | Cancelled Rate: 3.2%' },
    ],
  },

  diagnostics: {
    title: '3. ROOT-CAUSE DIAGNOSTICS & OPERATIONS MATRIX',
    chartTitle: 'Open Plans by Stage & Risk Level',
    table: {
      headers: ['Operational Dimension', 'Key Data Finding', 'Recommended Strategic Action'],
      rows: [
        ['Critical Ageing (180+ Days)', '38,548 plans lingering past 6 months', 'Form taskforce to triage, resolve, or officially retire stagnant plans.'],
        ['Implementation Stage', '3,961 open plans; highest cycle time', 'Allocate field technician resources; streamline vendor SLA approvals.'],
        ['Regional Hotspots', 'Top 4 circles hold 42% of total backlog', 'Review circle-level leadership & vendor capacity in high-backlog regions.'],
        ['Reopened Plans', 'Recurrent rework indicates execution gaps', 'Implement quality gate checks before plan closure to prevent rework.'],
        ['Cancelled Plans', '3.2% cancellation rate from planning flaws', 'Audit pre-feasibility criteria to avoid wasted operational expenditure.'],
      ],
    },
  },

  impact: {
    title: '4. BUSINESS IMPACT & RECRUITER TAKEAWAYS',
    cards: [
      { icon: 'dashboard-red', title: 'Single Source of Operations Truth', text: 'Consolidated 6.87L+ unlinked plan records into a unified Power BI platform monitoring backlog and SLA compliance.' },
      { icon: 'clock-red', title: 'Targeted Ageing Reduction', text: 'Isolated 38,548 long-term stagnant plans (>180 days), creating a prioritized clearance backlog workflow.' },
      { icon: 'nodes', title: 'Identified Structural Bottlenecks', text: 'Isolated Implementation as the primary operational blocker, allowing immediate field resource reallocation.' },
      { icon: 'trophy', title: 'Improved Delivery Quality', text: 'Provided data-driven root causes for reopens and cancellations, cutting operational waste and rework.' },
    ],
  },

  footer: 'Built with Power BI, DAX, Power Query, and Python | Airtel Operations & Plan Performance Dashboard',
};

export const charts = {
  ageing: [
    { label: '0-30 days', w: 30, color: '#F6C9C4' },
    { label: '31-90 days', w: 55, color: '#F0A59C' },
    { label: '91-180 days', w: 100, color: '#E4756A' },
    { label: '180+ days', w: 66, color: '#C0392B' },
    { label: '365+ days', w: 26, color: '#8E1F1F' },
  ],

  stageSmall: [
    { label: 'Implementation', h: 100, color: '#D32027' },
    { label: 'Testing', h: 66, color: '#F0A59C' },
    { label: 'Feasibility', h: 38, color: '#C9D0DA' },
    { label: 'Site Acquisition', h: 28, color: '#C9D0DA' },
  ],

  stageLarge: [
    { label: 'Implementation', count: 3961, h: 100, risk: 'CRITICAL', color: '#D32027' },
    { label: 'Testing & Validation', count: 2410, h: 61, risk: 'HIGH', color: '#F58220' },
    { label: 'Site Acquisition', count: 1850, h: 47, risk: 'MEDIUM', color: '#F2B53B' },
    { label: 'Engineering Survey', count: 1210, h: 31, risk: 'MEDIUM', color: '#F2B53B' },
    { label: 'Feasibility', count: 940, h: 24, risk: 'LOW', color: '#5FB878' },
  ],

  trend: {
    weeklyOpen: [52, 46, 56, 42, 54, 40, 47, 52, 44, 56],
    closedPlans: [44, 54, 40, 58, 48, 62, 50, 64, 72, 84],
  },

  map: { highlight: ['Maharashtra', 'Karnataka', 'Andhra Pradesh'], labels: ['DL', 'MH', 'KA', 'AP'] },
};

export const HARDCODED_AIRTEL_CARD = {
  _id: 'hardcoded-airtel',
  slug: 'airtel-operations-plan-performance',
  title: 'Airtel Operations & Plan Performance Dashboard',
  category: 'Dashboard',
  summary: caseStudy.subtitle,
  tags: ['Power BI', 'DAX', 'Power Query'],
};
