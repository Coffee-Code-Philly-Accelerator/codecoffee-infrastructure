import React, { useState, useEffect, useCallback } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB',
  textMuted: 'rgba(245,240,235,0.55)', textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A', accentDark: '#C4722C', accentGlow: 'rgba(232,145,58,0.08)',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const slides = [
  {
    type: 'title',
    label: 'CORPORATE WORKSHOP',
    heading: 'AI for Finance & Operations',
    subtitle: 'Automate 80% of your Excel work and never\nmanually build a report again.',
    footer: 'Code & Coffee Philadelphia  |  The Turkish Brew  |  2-3 Hours Hands-On',
  },
  {
    type: 'stats',
    label: 'THE SPREADSHEET PROBLEM',
    heading: 'Your Team Is Drowning in Manual Work',
    stats: [
      { value: '80%', label: 'Of finance professionals\' time is spent on data gathering and formatting' },
      { value: '$19B', label: 'Annual cost of spreadsheet errors across US businesses' },
      { value: '88%', label: 'Of spreadsheets contain at least one significant error' },
    ],
    note: 'Source: Accenture Finance 2025, European Spreadsheet Risks Interest Group, Ray Panko Research',
  },
  {
    type: 'grid',
    label: 'AI FOR FINANCE & OPS',
    heading: 'What AI Eliminates Today',
    items: [
      { icon: '\uD83D\uDCCA', title: 'Report Generation', desc: 'Monthly, quarterly, and ad-hoc reports built automatically from raw data in seconds' },
      { icon: '\uD83E\uDDEE', title: 'Data Cleaning', desc: 'Fix formatting, remove duplicates, standardize categories, handle missing values' },
      { icon: '\uD83D\uDD0D', title: 'Analysis & Insights', desc: 'Trend identification, anomaly detection, variance analysis, forecasting' },
      { icon: '\u2699', title: 'Process Automation', desc: 'Invoice processing, expense categorization, reconciliation, compliance checks' },
    ],
  },
  {
    type: 'tools',
    label: 'YOUR AI TOOLKIT',
    heading: 'Three Tools for Finance Teams',
    tools: [
      { name: 'Claude Code', desc: 'Process CSV/Excel files, build analysis scripts, create automated reporting pipelines. Handles millions of rows.', price: '$20/mo' },
      { name: 'Claude Cowork', desc: 'Control Excel, Google Sheets, and desktop apps directly. Format reports, update dashboards, build charts.', price: 'Included w/ Pro' },
      { name: 'Manus AI', desc: 'Autonomous research: benchmark data, regulatory updates, market analysis, vendor comparisons.', price: 'Free tier' },
    ],
  },
  {
    type: 'demo',
    label: 'LIVE DEMONSTRATION',
    heading: 'Watch: Ugly Spreadsheet to Executive Dashboard in 3 Minutes',
    steps: [
      'Import a messy, real-world spreadsheet with 10,000+ rows',
      'Claude Code cleans the data: fixes dates, removes duplicates, standardizes categories',
      'Generates a complete analysis: trends, outliers, key metrics',
      'Outputs a formatted report with charts, ready for leadership',
      'Bonus: sets up automated refresh so this runs every Monday',
    ],
    callout: 'This process currently takes your team 4-8 hours. Every. Single. Month.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'Bring Your Ugliest Spreadsheet',
    duration: '20 minutes',
    instructions: [
      'Open the spreadsheet you brought (or use our sample financial dataset)',
      'Describe its problems to Claude: "This spreadsheet has..."',
      'Let Claude Code clean it: fix formatting, remove duplicates, standardize',
      'Verify the cleaned data -- check row counts, spot-check values',
      'Document what Claude fixed (you will need this for your team)',
    ],
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Build an Automated Report',
    duration: '45 minutes',
    instructions: [
      'Define your report requirements: audience, metrics, time period, format',
      'Feed your clean data into Claude Code with reporting instructions',
      'Generate: executive summary, key metrics, trend charts, variance analysis',
      'Iterate on format and insights until it matches your standards',
      'Set up the automation: a script that runs on new data with one command',
    ],
  },
  {
    type: 'split',
    label: 'THE TRANSFORMATION',
    heading: 'Before & After: Finance Team Output',
    left: {
      title: 'MANUAL PROCESS',
      items: ['4-8 hours to build monthly close report', '2 hours to clean vendor data', 'Manual copy-paste between systems', 'Excel formulas break silently', 'Errors found after distribution'],
    },
    right: {
      title: 'AI-POWERED PROCESS',
      items: ['15-minute automated report generation', '2-minute data cleaning and validation', 'Automated data pipeline between sources', 'AI validates and flags anomalies', 'Errors caught before anyone sees the report'],
    },
  },
  {
    type: 'numbered',
    label: 'ADVANCED PATTERNS',
    heading: 'Finance-Specific AI Workflows',
    items: [
      { num: '01', title: 'VARIANCE ANALYSIS', desc: 'AI compares actual vs. budget, identifies the top 5 variances, and drafts explanations based on context.' },
      { num: '02', title: 'EXPENSE CATEGORIZATION', desc: 'Feed raw transaction data. AI categorizes, flags anomalies, and prepares audit-ready reports.' },
      { num: '03', title: 'FORECAST GENERATION', desc: 'Historical data in, forecast out. AI identifies seasonal patterns and provides confidence intervals.' },
      { num: '04', title: 'COMPLIANCE SCANNING', desc: 'AI reviews documents against regulatory requirements and flags potential issues before auditors do.' },
    ],
  },
  {
    type: 'showcase',
    label: 'TEAM SHOWCASE',
    heading: 'Present Your Automated Reports',
    body: 'Each person presents their before/after transformation (2 minutes each).',
    prompts: [
      'Show your original ugly spreadsheet',
      'Show the cleaned and analyzed version',
      'What did the AI find that you missed?',
      'How will this change your monthly close?',
    ],
  },
  {
    type: 'numbered',
    label: 'IMPLEMENTATION PLAN',
    heading: 'Your 30-Day Finance Automation Roadmap',
    items: [
      { num: 'W1', title: 'DEPLOY', desc: 'Run your automated report on live data. Compare output to manual report. Fix any discrepancies.' },
      { num: 'W2', title: 'AUTOMATE', desc: 'Identify your second most painful report. Build the automation. Start building a prompt library.' },
      { num: 'W3', title: 'INTEGRATE', desc: 'Connect data sources. Set up scheduled runs. Train a second team member on the tools.' },
      { num: 'W4', title: 'MEASURE', desc: 'Calculate hours saved, error reduction, and faster turnaround. Present ROI to CFO.' },
    ],
  },
  {
    type: 'about',
    label: 'WHO WE ARE',
    heading: 'Code & Coffee Philadelphia',
    stats: [
      { value: '3,500+', label: 'Members' },
      { value: '204+', label: 'Events' },
      { value: '12', label: 'Sponsors' },
      { value: '4.7\u2605', label: 'Rating' },
    ],
    quote: {
      text: 'Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less.',
      author: 'Tony Siu, Founder',
    },
    press: ['Technical.ly', 'Tech Times', 'Int\'l Business Times', 'Rolling Out'],
  },
  {
    type: 'cta',
    label: 'CONTINUE YOUR TRANSFORMATION',
    heading: 'Next Steps',
    options: [
      { title: 'Executive AI Strategy Briefing', desc: 'Get your leadership aligned on AI adoption', price: '$5K-$15K' },
      { title: 'Custom AI Workflow Sprint', desc: 'Redesign your top 3 finance workflows', price: '$5K-$10K' },
      { title: 'AI for Sales & Marketing', desc: 'Extend AI to your revenue teams', price: '$3K-$7K' },
    ],
    contact: 'tony@codephiladelphia.com  |  codephiladelphia.com',
  },
  {
    type: 'closing',
    label: 'THANK YOU',
    heading: 'Close the Books Faster',
    subtitle: 'Your reports now build themselves.\nGo reclaim your Fridays.',
    links: ['codephiladelphia.com', 'discord.gg/5Vev8Ur3HX', '@philly_codes'],
  },
];

function TitleSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>{data.label}</div>
      <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 68, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 24px', lineHeight: 1.1 }}>{data.heading}</h1>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, color: BRAND.textMuted, whiteSpace: 'pre-line', lineHeight: 1.6, maxWidth: 700 }}>{data.subtitle}</p>
      <div style={{ position: 'absolute', bottom: 48, fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.textFaint, letterSpacing: 2 }}>{data.footer}</div>
    </div>
  );
}

function StatsSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 48px' }}>{data.heading}</h2>
      <div style={{ display: 'flex', gap: 32 }}>
        {data.stats.map((s, i) => (
          <div key={i} style={{ flex: 1, background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 32 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 48, fontWeight: 700, color: BRAND.accent }}>{s.value}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, marginTop: 12, lineHeight: 1.5 }}>{s.label}</div>
          </div>
        ))}
      </div>
      {data.note && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textFaint, marginTop: 24 }}>{data.note}</div>}
    </div>
  );
}

function GridSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {data.items.map((item, i) => (
          <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 8 }}>{item.title}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ToolsSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {data.tools.map((tool, i) => (
          <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 700, color: BRAND.accent }}>{tool.name}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, marginTop: 8, lineHeight: 1.5 }}>{tool.desc}</div>
            </div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.textFaint, marginLeft: 24, whiteSpace: 'nowrap' }}>{tool.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DemoSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 32 }}>
        {data.steps.map((step, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: i < data.steps.length - 1 ? 20 : 0 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, minWidth: 24 }}>{i + 1}.</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: BRAND.text }}>{step}</div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontStyle: 'italic', color: BRAND.accent, marginTop: 24, textAlign: 'center' }}>{data.callout}</div>
    </div>
  );
}

function ExerciseSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent }}>{data.label}</div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.text, background: BRAND.accent, padding: '6px 16px', borderRadius: 100 }}>{data.duration}</div>
      </div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 32 }}>
        {data.instructions.map((inst, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: i < data.instructions.length - 1 ? 16 : 0 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: BRAND.accent, minWidth: 24 }}>{i + 1}.</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: BRAND.text, lineHeight: 1.5 }}>{inst}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SplitSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.textFaint, letterSpacing: 2, marginBottom: 20 }}>{data.left.title}</div>
          {data.left.items.map((item, i) => (
            <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, marginBottom: 12, paddingLeft: 16, borderLeft: `2px solid ${BRAND.border}` }}>{item}</div>
          ))}
        </div>
        <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 28 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.accent, letterSpacing: 2, marginBottom: 20 }}>{data.right.title}</div>
          {data.right.items.map((item, i) => (
            <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.text, marginBottom: 12, paddingLeft: 16, borderLeft: `2px solid ${BRAND.accent}` }}>{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NumberedSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {data.items.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700, color: BRAND.accent, minWidth: 60 }}>{item.num}</div>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 4, letterSpacing: 1.5, textTransform: 'uppercase' }}>{item.title}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShowcaseSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', padding: '0 80px', textAlign: 'center' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 52, fontStyle: 'italic', color: BRAND.text, margin: '0 0 24px' }}>{data.heading}</h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 20, color: BRAND.textMuted, marginBottom: 40 }}>{data.body}</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, width: '100%', maxWidth: 700 }}>
        {data.prompts.map((p, i) => (
          <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.text, fontStyle: 'italic' }}>{p}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px' }}>{data.heading}</h2>
      <div style={{ display: 'flex', gap: 20, marginBottom: 32 }}>
        {data.stats.map((s, i) => (
          <div key={i} style={{ flex: 1, background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, textAlign: 'center' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: BRAND.accent }}>{s.value}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, marginTop: 8, textTransform: 'uppercase', letterSpacing: 1 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 28, marginBottom: 24 }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: BRAND.text, fontStyle: 'italic', lineHeight: 1.6 }}>"{data.quote.text}"</div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, marginTop: 12 }}>-- {data.quote.author}</div>
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.textFaint, letterSpacing: 2 }}>FEATURED IN: {data.press.join('  |  ')}</div>
    </div>
  );
}

function CTASlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {data.options.map((opt, i) => (
          <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text }}>{opt.title}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, marginTop: 4 }}>{opt.desc}</div>
            </div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, whiteSpace: 'nowrap', marginLeft: 24 }}>{opt.price}</div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.textMuted, marginTop: 32, textAlign: 'center', letterSpacing: 1 }}>{data.contact}</div>
    </div>
  );
}

function ClosingSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>{data.label}</div>
      <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 64, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 20px' }}>{data.heading}</h1>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 20, color: BRAND.textMuted, whiteSpace: 'pre-line', lineHeight: 1.6, marginBottom: 48 }}>{data.subtitle}</p>
      <div style={{ display: 'flex', gap: 32 }}>
        {data.links.map((link, i) => (
          <div key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.accent, letterSpacing: 1 }}>{link}</div>
        ))}
      </div>
    </div>
  );
}

const RENDERERS = { title: TitleSlide, stats: StatsSlide, grid: GridSlide, tools: ToolsSlide, demo: DemoSlide, exercise: ExerciseSlide, split: SplitSlide, numbered: NumberedSlide, showcase: ShowcaseSlide, about: AboutSlide, cta: CTASlide, closing: ClosingSlide };

export default function AIFinanceOpsSlides() {
  const [current, setCurrent] = useState(0);

  const navigate = useCallback((e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); setCurrent(c => Math.min(c + 1, slides.length - 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setCurrent(c => Math.max(c - 1, 0)); }
    if (e.key === 'Home') { e.preventDefault(); setCurrent(0); }
    if (e.key === 'End') { e.preventDefault(); setCurrent(slides.length - 1); }
  }, []);

  useEffect(() => { window.addEventListener('keydown', navigate); return () => window.removeEventListener('keydown', navigate); }, [navigate]);

  const slide = slides[current];
  const Renderer = RENDERERS[slide.type];

  return (
    <>
      <link href={fontLink} rel="stylesheet" />
      <div style={{ width: '100vw', height: '100vh', background: BRAND.bg, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${BRAND.accentGlow} 0%, transparent 70%)`, position: 'relative', overflow: 'hidden', cursor: 'default' }} onClick={(e) => { if (e.clientX > window.innerWidth / 2) setCurrent(c => Math.min(c + 1, slides.length - 1)); else setCurrent(c => Math.max(c - 1, 0)); }}>
        <Renderer data={slide} />
        <div style={{ position: 'absolute', bottom: 20, right: 32, fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.textFaint }}>
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: `${((current + 1) / slides.length) * 100}%`, height: 3, background: BRAND.accent, transition: 'width 0.3s ease' }} />
      </div>
    </>
  );
}
