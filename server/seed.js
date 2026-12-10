require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User, Site, Project } = require('./models');

const INITIAL_SITE = {
  hero: {
    role: 'Data Analyst · B.Tech (AI) 2027',
    headline: 'Dhrubajit Debnath — Turning raw data into decision-ready insights.',
    intro:
      'Data Analyst-focused B.Tech (AI) student (2027). Analysed 6.87 lakh+ telecom, 180K+ supply chain, and 99K+ e-commerce records end to end—from SQL and Python pipelines to DAX-driven Power BI dashboards.',
    primaryBtn: 'View Projects',
    secondaryBtn: 'About & Contact',
    resumeUrl: '',
    photo: '',
    photoAlt: 'Dhrubajit Debnath',
  },
  stats: [
    { value: '6.87L+', label: 'Telecom Records Analysed' },
    { value: '180K+', label: 'Supply Chain Records Mined' },
    { value: '$20.13M', label: 'Revenue at Risk Surfaced' },
  ],
  sections: { stats: true, featured: true, skills: true, cta: true },
  about: {
    photo: '',
    photoAlt: 'Dhrubajit Debnath',
    paragraphs: [
      'I am Dhrubajit Debnath, a Data Analyst-focused B.Tech (Computer Science & Engineering — Artificial Intelligence) student at Techno India University, Kolkata (2023 – 2027).',
      'I turn large, messy datasets into decision-ready insights end to end—from SQL and Python pipelines to DAX-driven Power BI dashboards. Across telecom, supply chain, and e-commerce projects, I have surfaced $20.13M in revenue at risk, a 54.83% late delivery rate, and key operational bottlenecks.',
      'My core strengths include KPI design, root-cause analysis, customer segmentation (RFM & K-Means), and weighted risk scoring.',
    ],
  },
  skills: [
    {
      group: 'Programming & Querying',
      items: [
        'SQL (joins, CTEs, window functions)',
        'MySQL',
        'PostgreSQL',
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Matplotlib',
        'Seaborn',
      ],
    },
    {
      group: 'Reporting & BI',
      items: [
        'Power BI',
        'DAX',
        'Power Query',
        'Data Modeling',
        'Tableau',
        'Excel',
        'PowerPoint',
        'KPI Dashboards',
        'Business Reporting',
      ],
    },
    {
      group: 'Analytics & Insights',
      items: [
        'Revenue Analysis',
        'Forecasting',
        'KPI Analysis',
        'Trend Analysis',
        'Customer Segmentation (RFM, K-Means)',
        'Risk Scoring',
        'Root-Cause Analysis',
      ],
    },
    {
      group: 'Data Accuracy & Verification',
      items: ['ETL / ELT', 'Data Cleaning', 'Data Validation', 'Exploratory Data Analysis (EDA)'],
    },
    {
      group: 'AI & Tools',
      items: ['Claude (AI-assisted analysis)', 'ChatGPT', 'Jupyter Notebook', 'Git', 'GitHub'],
    },
  ],
  experience: [],
  education: [
    {
      name: 'B.Tech in Computer Science & Engineering — AI · Techno India University, Kolkata (CGPA: 7.27)',
      year: '2023 – 2027',
    },
  ],
  certifications: [
    {
      name: 'Data Analytics Job Simulation — Deloitte Australia (Forage)',
      year: '2026',
      url: '',
    },
    {
      name: 'Microsoft Power BI Desktop for Business Intelligence — Udemy',
      year: '2026',
      url: '',
    },
    {
      name: 'SQL (Intermediate) Certification — HackerRank',
      year: '2026',
      url: '',
    },
  ],
  contact: {
    email: 'dhrubajitdebnathoff@gmail.com',
    linkedin: '',
    github: '',
    blurb: 'Based in Kolkata, India (+91 7301103835). Open to Data Analyst roles and internships.',
  },
  seo: {
    title: 'Dhrubajit Debnath | Data Analyst',
    description:
      'Portfolio of Dhrubajit Debnath — SQL, Python, and Power BI analytics across e-commerce, supply chain risk, and telecom operations.',
  },
};

const INITIAL_PROJECTS = [
  {
    title: 'E-Commerce Analytics & Customer Segmentation',
    slug: 'ecommerce-analytics-customer-segmentation',
    summary: 'End-to-End Analytics, ELT Pipeline, RFM K-Means Clustering & Power BI Dashboards',
    cover: '',
    coverAlt: '',
    category: 'Dashboard',
    tags: ['PostgreSQL', 'Python', 'Power BI'],
    status: 'published',
    featured: true,
    order: 0,
    blocks: [],
  },
  {
    title: 'Supply Chain Risk & Performance Decision Dashboard',
    slug: 'supply-chain-risk-decision-dashboard',
    summary: 'Prescriptive Analytics & Decision Support: From Raw Logistics Data to Ranked Action Priorities',
    cover: '',
    coverAlt: '',
    category: 'Dashboard',
    tags: ['SQL', 'Python', 'Power BI'],
    status: 'published',
    featured: true,
    order: 1,
    blocks: [],
  },
  {
    title: 'Airtel Operations & Plan Performance Dashboard',
    slug: 'airtel-operations-plan-performance',
    summary: 'End-to-End Operational Analytics: Assessing Backlog, Plan Ageing & Regional Delivery Bottlenecks',
    cover: '',
    coverAlt: '',
    category: 'Dashboard',
    tags: ['Power BI', 'DAX', 'Power Query'],
    status: 'published',
    featured: true,
    order: 2,
    blocks: [],
  },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  await User.findOneAndUpdate(
    { email },
    { email, hash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12) },
    { upsert: true }
  );

  const reset = process.argv.includes('--reset');
  if (reset || !(await Site.findOne())) {
    await Site.findOneAndUpdate({}, { $set: INITIAL_SITE }, { upsert: true });
  }
  if (reset || (await Project.countDocuments()) === 0) {
    for (const proj of INITIAL_PROJECTS) {
      await Project.findOneAndUpdate({ slug: proj.slug }, { $set: proj }, { upsert: true });
    }
  }
  console.log('Seed complete');
  process.exit();
})();
