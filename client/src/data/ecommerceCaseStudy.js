export const caseStudy = {
  tag: 'PROJECT CASE STUDY',
  title: 'E-COMMERCE ANALYTICS & CUSTOMER SEGMENTATION',
  subtitle: 'End-to-End Analytics, ELT Pipeline, RFM K-Means Clustering & Power BI Dashboards',
  meta: [
    { icon: 'user', text: 'Data Analyst & Analytics Engineer' },
    { icon: 'calendar', text: 'End-to-End Project' },
    { icon: 'briefcase', text: '99.4K+ Orders | 102.7K+ Customers | 3,095 Sellers' },
  ],
  tools: [
    'SQL (PostgreSQL)',
    'Python (Pandas, Scikit-Learn)',
    'Power BI (DAX)',
    'RFM Clustering',
    'K-Means',
    'ELT Pipelines',
    'Seaborn',
  ],

  kpis: [
    { value: '99K+ Orders', label: '2022–2024 Dataset', accent: false },
    { value: '102K+ Customers', label: 'RFM Segmentation', accent: false },
    { value: '+143% YTD Revenue', label: 'YoY Scale Surge', accent: true },
    { value: '0.97 Mean ARI', label: 'Cluster Stability Score', accent: false },
  ],

  pipeline: {
    title: '1. DATA ENGINEERING & AUTOMATED ELT PIPELINE',
    steps: [
      { title: '8 Raw CSV Tables', items: ['Orders, Customers', 'Order Items, Payments', 'Products, Sellers,', 'Geolocation, Reviews'] },
      { title: 'Python ELT Pipeline', items: ['Data Cleaning', 'Deduplication', 'Surrogate Keys'] },
      { title: 'PostgreSQL Database', items: ['Normalized 3NF Schema', 'Primary/Foreign Keys', 'Indexing'] },
      { title: 'Power BI Semantic Model', items: ['Star Schema', 'Fact & Dimension Tables', 'DAX Measures'] },
    ],
    achievement: {
      title: 'Key Achievements:',
      text: 'Automated pipeline, eliminated data silos, reduced redundant storage via 3NF, unified reporting foundation.',
    },
  },

  dashboards: {
    title: '2. POWER BI INTERACTIVE DASHBOARD SUITE',
    cards: [
      { name: 'Revenue Overview', big: '+143%', unit: 'YTD', accent: true, chart: 'revenue', caption: 'YoY Monthly Trend', footer: { bold: 'Germany:', text: '€2.4M Lead' } },
      { name: 'Products & Sellers', big: '+142%', unit: 'Units', accent: true, chart: 'treemap', caption: 'Category Treemap', footer: { bold: 'Top Category:', text: 'Housewares' } },
      { name: 'Cohort Retention', big: '98.9%', unit: 'Churn', accent: true, chart: 'cohort', caption: 'Cohort Drop-off', footer: { bold: 'Month 1 Drop:', text: '<1% Retention' } },
      { name: 'Delivery Impact', big: '7.73%', unit: 'LDR', accent: true, chart: 'delivery', caption: 'Late Routes', footer: { bold: 'DE-FR Bottleneck:', text: '15.2% LDR' } },
    ],
  },

  segmentation: {
    title: '3. CUSTOMER SEGMENTATION & RETENTION PLAYBOOK (RFM + K-MEANS)',
    note: 'Validated via Silhouette & Elbow Method',
    xLabel: 'Monetary',
    yLabel: 'Recency',
    table: {
      headers: ['Customer Segment', 'Data-Driven Actionable Retention Strategy'],
      rows: [
        ['VIP Spenders (0.5%)', 'Dedicated rewards, early access, 1-on-1 retention nurture'],
        ['Loyal Spenders', 'Subscription models, cross-sell high-value accessories'],
        ['Recent High Spenders', 'Immediate second-purchase discount, post-purchase nurturing'],
        ['Recent Low Spenders', 'Gamified rewards, category-expansion recommendations'],
        ['Inactive Spenders', 'Win-back targeted email discounts, reactivation offers'],
      ],
    },
  },

  impact: {
    title: '4. QUANTIFIED BUSINESS IMPACT & RECRUITER TAKEAWAYS',
    cards: [
      { title: 'Unified Source of Truth', text: 'Resolved inconsistent KPIs across 8 fragmented tables into a single reliable Power BI executive dashboard.' },
      { title: 'Identified Growth Engines', text: 'Uncovered €2.4M Germany revenue lead and 143% YTD growth, highlighting reliance on high-volume acquisition.' },
      { title: 'Diagnosed Retention Churn', text: 'Exposed 98.9% customer churn; delivered life-cycle retention playbook targeting 97% one-time buyers.' },
      { title: 'Optimized Logistics', text: 'Isolated DE-FR route bottleneck (15.2% Late Delivery vs 5% domestic) dragging customer CSAT from 4.3 to 2.2 stars.' },
    ],
  },

  footer: 'Built with PostgreSQL, Python, and Power BI | View full code on GitHub & interactive dashboard on Power BI Service.',
};

export const charts = {
  revenue: {
    bars: [22, 28, 34, 40, 48, 58, 72, 92],
    lastBarDark: true,
    line: [26, 32, 38, 46, 56, 68, 82, 98],
  },

  delivery: { bars: [100, 68, 44, 26, 16] },

  cohort: {
    cols: [1, 2, 3, 4, 5],
    rows: [
      [1.0, 0.8, 0.6, 0.4, 0.25],
      [0.8, 0.6, 0.4, 0.25],
      [0.6, 0.4, 0.25],
      [0.4, 0.25],
    ],
  },

  treemap: [
    { area: '1 / 1 / 4 / 2', color: '#1F3A5F' },
    { area: '1 / 2 / 3 / 3', color: '#2F5E94' },
    { area: '1 / 3 / 2 / 4', color: '#5B8CC4' },
    { area: '2 / 3 / 3 / 4', color: '#9DBBE0' },
    { area: '3 / 2 / 4 / 3', color: '#5B8CC4' },
    { area: '3 / 3 / 4 / 4', color: '#C9DAF0' },
  ],

  clusters: [
    { name: 'VIP Spenders (Top 0.5%)', x: 20, y: 18, r: 9, color: '#1F3A5F', dots: 40, labelSide: 'top' },
    { name: 'Loyal Spenders', x: 34, y: 44, r: 16, color: '#2F5E94', dots: 140, labelSide: 'top-right' },
    { name: 'Recent High Spenders', x: 74, y: 22, r: 13, color: '#0E9F8E', dots: 80, labelSide: 'top' },
    { name: 'Recent Low Spenders', x: 78, y: 62, r: 12, color: '#F08A3C', dots: 70, labelSide: 'bottom' },
    { name: 'Inactive Spenders', x: 20, y: 74, r: 10, color: '#9AA5B1', dots: 50, labelSide: 'bottom' },
  ],
};

export const HARDCODED_ECOMMERCE_CARD = {
  _id: 'hardcoded-ecommerce',
  slug: 'ecommerce-analytics-customer-segmentation',
  title: 'E-Commerce Analytics & Customer Segmentation',
  category: 'Dashboard',
  summary: caseStudy.subtitle,
  tags: ['PostgreSQL', 'Python', 'Power BI'],
};
