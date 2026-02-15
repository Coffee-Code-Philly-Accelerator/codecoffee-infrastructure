import React, { useState, useEffect } from 'react';

const BRAND = {
  bg: '#0A0A0A',
  bgCard: '#111111',
  text: '#F5F0EB',
  textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A',
  accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)',
  border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)',
  success: '#4CAF50',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const slides = [
  // Slide 1 — Title
  {
    type: 'title',
    label: 'CODE & COFFEE PHILADELPHIA',
    heading: 'AI for Government Efficiency',
    subtitle: 'Do the work of a 10-person team with 3 people — without replacing anyone.',
    details: ['The Turkish Brew, 1444 N 7th St, Philadelphia', '2.5-Hour Hands-On Workshop', 'Presented by Code & Coffee Philadelphia'],
  },
  // Slide 2 — The Problem
  {
    type: 'content',
    label: 'THE CHALLENGE',
    heading: 'Government Runs on Process. Process Runs on People.',
    bullets: [
      'The average government employee spends 40% of their time on repetitive administrative tasks (Deloitte, 2024)',
      'Monthly reporting cycles consume 2-5 full workdays across multiple staff members',
      'Hiring freezes and budget constraints mean teams must accomplish more with fewer resources',
      'Manual data entry introduces a 4.5% error rate per government audit standards (GAO)',
    ],
  },
  // Slide 3 — The Opportunity
  {
    type: 'stats',
    label: 'THE OPPORTUNITY',
    heading: 'What AI Means for Public Sector Operations',
    stats: [
      { number: '30%', label: 'of government tasks are automatable with current AI (McKinsey)' },
      { number: '2 days', label: 'to 30 minutes: report generation time reduction' },
      { number: '$41.1B', label: 'potential annual federal savings from AI adoption (Deloitte)' },
      { number: '96%', label: 'accuracy improvement in document processing with AI review' },
    ],
  },
  // Slide 4 — What AI Is (and Is Not)
  {
    type: 'twoColumn',
    label: 'SETTING EXPECTATIONS',
    heading: 'What AI Is and What It Is Not',
    left: {
      title: 'AI Is',
      items: [
        'A tool that augments human judgment',
        'Pattern recognition at scale',
        'Consistent, tireless processing of routine tasks',
        'Available 24/7 for draft generation and review',
      ],
    },
    right: {
      title: 'AI Is Not',
      items: [
        'A replacement for professional expertise',
        'Autonomous decision-making for policy',
        'Infallible or bias-free by default',
        'A shortcut to skip compliance requirements',
      ],
    },
  },
  // Slide 5 — The Tools
  {
    type: 'tools',
    label: 'YOUR TOOLKIT TODAY',
    heading: 'Three AI Tools for Government Operations',
    tools: [
      {
        name: 'Claude (Anthropic)',
        desc: 'Constitutional AI assistant for drafting, summarizing, and analyzing documents. Built with safety-first principles relevant to government use.',
        use: 'Report drafting, memo summarization, data analysis',
      },
      {
        name: 'Claude Cowork',
        desc: 'Desktop automation agent that operates spreadsheets, documents, and file systems. No coding required.',
        use: 'Automating monthly data pulls, formatting reports, email workflows',
      },
      {
        name: 'Manus AI',
        desc: 'Autonomous research and workflow agent. Executes multi-step tasks including web research and document assembly.',
        use: 'Compliance research, stakeholder briefing prep, cross-referencing data',
      },
    ],
  },
  // Slide 6 — Case Study: Monthly Report
  {
    type: 'caseStudy',
    label: 'CASE STUDY',
    heading: 'Automating a Monthly Report: Before and After',
    before: {
      title: 'Current Process (2 Days)',
      steps: ['Collect data from 4 departments manually', 'Copy-paste into spreadsheet template', 'Cross-reference for accuracy', 'Write narrative summary', 'Format for leadership review', 'Route for approvals via email'],
    },
    after: {
      title: 'AI-Assisted Process (30 Minutes)',
      steps: ['Claude Cowork pulls data from shared drives automatically', 'Template auto-populates with validation checks', 'Claude drafts narrative summary from data', 'Human reviews, edits, and approves', 'Formatted report generated and routed', 'Staff time redirected to analysis and constituent service'],
    },
  },
  // Slide 7 — Exercise 1
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'Map Your Most Time-Consuming Report',
    duration: '20 minutes',
    steps: [
      'Identify your team\'s most labor-intensive monthly deliverable',
      'Document each step: data source, manual action, time spent, people involved',
      'Mark which steps involve repetitive formatting, data entry, or standardized writing',
      'Estimate total monthly staff-hours consumed by this process',
    ],
    outcome: 'You will have a clear process map showing exactly where AI can reduce effort.',
  },
  // Slide 8 — Exercise 2
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Build Your First AI-Assisted Report Draft',
    duration: '30 minutes',
    steps: [
      'Using Claude, input your report template and sample data points',
      'Prompt Claude to generate a narrative summary following your agency\'s tone and format',
      'Review the output: identify what is usable, what needs editing, and what is incorrect',
      'Iterate with refined prompts until the draft meets 80% of your quality standard',
    ],
    outcome: 'A working draft that demonstrates AI-assisted report generation with your actual format.',
  },
  // Slide 9 — Exercise 3
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 3',
    heading: 'Design Your Automation Workflow',
    duration: '25 minutes',
    steps: [
      'Using Claude Cowork, configure a workflow that pulls data from a sample spreadsheet',
      'Set up automatic formatting rules that match your agency\'s template requirements',
      'Add a quality-check step: have Claude flag data anomalies before human review',
      'Document the workflow so any team member can operate it independently',
    ],
    outcome: 'A documented, repeatable automation workflow your team can implement next week.',
  },
  // Slide 10 — Governance Considerations
  {
    type: 'content',
    label: 'GOVERNANCE & COMPLIANCE',
    heading: 'Using AI Responsibly in Government',
    bullets: [
      'Never input PII, classified, or sensitive constituent data into external AI tools',
      'All AI-generated content must be reviewed and approved by a human before distribution',
      'Document AI usage in your workflow for audit trail purposes',
      'Consult your agency\'s IT and legal teams before deploying AI in production workflows',
      'Start with low-risk, internal-facing tasks before expanding to constituent-facing outputs',
    ],
  },
  // Slide 11 — ROI Framework
  {
    type: 'stats',
    label: 'RETURN ON INVESTMENT',
    heading: 'Measuring AI Impact in Your Agency',
    stats: [
      { number: '40hrs', label: 'saved per month per automated report (conservative estimate)' },
      { number: '$2,800', label: 'monthly value per automated process (at GS-12 labor rate)' },
      { number: '3-5x', label: 'typical ROI within first 90 days of implementation' },
      { number: '12%', label: 'increase in constituent response time when staff is freed from admin' },
    ],
  },
  // Slide 12 — Implementation Roadmap
  {
    type: 'roadmap',
    label: 'YOUR 90-DAY PLAN',
    heading: 'From Workshop to Working Implementation',
    phases: [
      {
        phase: 'Week 1-2',
        title: 'Quick Wins',
        items: ['Implement Claude for meeting notes and memo drafts', 'Set up one automated report template', 'Brief your team on responsible AI use guidelines'],
      },
      {
        phase: 'Week 3-6',
        title: 'Build Capacity',
        items: ['Train 2-3 team members on AI-assisted workflows', 'Automate your highest-volume monthly report', 'Establish review and approval checkpoints'],
      },
      {
        phase: 'Week 7-12',
        title: 'Scale & Measure',
        items: ['Expand to additional reports and processes', 'Track time savings and error reduction metrics', 'Present results to leadership for broader adoption'],
      },
    ],
  },
  // Slide 13 — About Code & Coffee
  {
    type: 'about',
    label: 'ABOUT THE FACILITATOR',
    heading: 'Code & Coffee Philadelphia',
    stats: [
      { number: '3,500+', label: 'Community Members' },
      { number: '204+', label: 'Events Hosted' },
      { number: '12', label: 'Sponsors Including Google & Anthropic' },
      { number: '4.7', label: 'Star Rating (331 Reviews)' },
    ],
    description: 'Philadelphia\'s largest community-driven tech nonprofit. We bring practical AI training to organizations that serve the public interest.',
    quote: '"Philadelphia does more with less." -- Tony Siu, Founder',
  },
  // Slide 14 — Next Steps & Close
  {
    type: 'closing',
    label: 'NEXT STEPS',
    heading: 'Take This Back to Your Agency',
    actions: [
      'Complete the process map you started today for your priority report',
      'Schedule a 30-minute demo for your team using the workflow you built',
      'Identify 3 additional repetitive processes that could benefit from AI assistance',
      'Connect with our team for follow-up support and advanced training options',
    ],
    contact: {
      web: 'codephiladelphia.com',
      rsvp: 'phillycodes.rsvp',
      email: 'Connect via Discord: discord.gg/5Vev8Ur3HX',
    },
  },
];

const SlideTitle = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center', padding: '60px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '32px' }}>{data.label}</div>
    <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '52px', fontWeight: 400, color: BRAND.text, lineHeight: 1.15, marginBottom: '24px', maxWidth: '900px' }}>{data.heading}</h1>
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '20px', color: BRAND.textMuted, maxWidth: '700px', lineHeight: 1.6, marginBottom: '40px' }}>{data.subtitle}</p>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {data.details.map((d, i) => (
        <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textFaint }}>{d}</span>
      ))}
    </div>
  </div>
);

const SlideContent = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '38px', fontWeight: 400, color: BRAND.text, marginBottom: '36px', lineHeight: 1.2 }}>{data.heading}</h2>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {data.bullets.map((b, i) => (
        <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '17px', color: BRAND.textMuted, lineHeight: 1.7, marginBottom: '16px', paddingLeft: '24px', position: 'relative' }}>
          <span style={{ position: 'absolute', left: 0, color: BRAND.accent }}>--</span>{b}
        </li>
      ))}
    </ul>
  </div>
);

const SlideStats = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '38px', fontWeight: 400, color: BRAND.text, marginBottom: '48px', lineHeight: 1.2 }}>{data.heading}</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
      {data.stats.map((s, i) => (
        <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '28px' }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '32px', fontWeight: 700, color: BRAND.accent, marginBottom: '8px' }}>{s.number}</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textMuted, lineHeight: 1.5 }}>{s.label}</div>
        </div>
      ))}
    </div>
  </div>
);

const SlideTwoColumn = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '38px', fontWeight: 400, color: BRAND.text, marginBottom: '40px', lineHeight: 1.2 }}>{data.heading}</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
      {[data.left, data.right].map((col, ci) => (
        <div key={ci} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '28px' }}>
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: ci === 0 ? BRAND.success : BRAND.accent, marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>{col.title}</h3>
          {col.items.map((item, ii) => (
            <p key={ii} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '12px', paddingLeft: '16px', borderLeft: `2px solid ${ci === 0 ? BRAND.success : BRAND.accent}30` }}>{item}</p>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const SlideTools = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '36px', lineHeight: 1.2 }}>{data.heading}</h2>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {data.tools.map((t, i) => (
        <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '24px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
          <div style={{ minWidth: '48px', height: '48px', borderRadius: '12px', background: `${BRAND.accent}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Space Mono', monospace", fontSize: '18px', fontWeight: 700, color: BRAND.accent }}>{i + 1}</div>
          <div>
            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '17px', fontWeight: 700, color: BRAND.text, marginBottom: '6px' }}>{t.name}</h3>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textMuted, lineHeight: 1.5, marginBottom: '8px' }}>{t.desc}</p>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: BRAND.accent, letterSpacing: '1px' }}>USE CASE: {t.use}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SlideCaseStudy = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '36px', lineHeight: 1.2 }}>{data.heading}</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
      {[data.before, data.after].map((col, ci) => (
        <div key={ci} style={{ background: BRAND.bgCard, border: `1px solid ${ci === 1 ? BRAND.borderHover : BRAND.border}`, borderRadius: '14px', padding: '24px' }}>
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: 700, color: ci === 0 ? '#F44336' : BRAND.success, marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>{col.title}</h3>
          {col.steps.map((s, si) => (
            <div key={si} style={{ display: 'flex', gap: '12px', marginBottom: '12px', alignItems: 'flex-start' }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: ci === 0 ? '#F44336' : BRAND.success, minWidth: '20px' }}>{si + 1}.</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textMuted, lineHeight: 1.5 }}>{s}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const SlideExercise = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent }}>{data.label}</div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '13px', color: BRAND.text, background: `${BRAND.accent}20`, padding: '6px 16px', borderRadius: '100px' }}>{data.duration}</div>
    </div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '36px', lineHeight: 1.2 }}>{data.heading}</h2>
    <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: '14px', padding: '32px', marginBottom: '24px' }}>
      {data.steps.map((s, i) => (
        <div key={i} style={{ display: 'flex', gap: '16px', marginBottom: '18px', alignItems: 'flex-start' }}>
          <div style={{ minWidth: '32px', height: '32px', borderRadius: '8px', background: `${BRAND.accent}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Space Mono', monospace", fontSize: '14px', fontWeight: 700, color: BRAND.accent }}>{i + 1}</div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: BRAND.textMuted, lineHeight: 1.6, paddingTop: '4px' }}>{s}</p>
        </div>
      ))}
    </div>
    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.success, fontWeight: 600, paddingLeft: '8px' }}>Outcome: {data.outcome}</div>
  </div>
);

const SlideRoadmap = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '40px', lineHeight: 1.2 }}>{data.heading}</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
      {data.phases.map((p, i) => (
        <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '24px', position: 'relative' }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: BRAND.accent, letterSpacing: '2px', marginBottom: '8px' }}>{p.phase}</div>
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '17px', fontWeight: 700, color: BRAND.text, marginBottom: '16px' }}>{p.title}</h3>
          {p.items.map((item, ii) => (
            <p key={ii} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '10px', paddingLeft: '12px', borderLeft: `2px solid ${BRAND.accent}30` }}>{item}</p>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const SlideAbout = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '38px', fontWeight: 400, color: BRAND.text, marginBottom: '36px' }}>{data.heading}</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '20px', marginBottom: '32px' }}>
      {data.stats.map((s, i) => (
        <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '20px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '28px', fontWeight: 700, color: BRAND.accent }}>{s.number}</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', color: BRAND.textMuted, marginTop: '4px' }}>{s.label}</div>
        </div>
      ))}
    </div>
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '20px' }}>{data.description}</p>
    <p style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '18px', color: BRAND.textFaint }}>{data.quote}</p>
  </div>
);

const SlideClosing = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', padding: '60px 80px', textAlign: 'center' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '42px', fontWeight: 400, color: BRAND.text, marginBottom: '40px' }}>{data.heading}</h2>
    <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '32px', maxWidth: '600px', width: '100%', marginBottom: '36px' }}>
      {data.actions.map((a, i) => (
        <div key={i} style={{ display: 'flex', gap: '16px', marginBottom: '16px', alignItems: 'flex-start', textAlign: 'left' }}>
          <div style={{ minWidth: '28px', height: '28px', borderRadius: '50%', background: `${BRAND.accent}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Space Mono', monospace", fontSize: '12px', fontWeight: 700, color: BRAND.accent }}>{i + 1}</div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.textMuted, lineHeight: 1.5 }}>{a}</span>
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', gap: '32px' }}>
      {Object.entries(data.contact).map(([k, v]) => (
        <span key={k} style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: BRAND.accent }}>{v}</span>
      ))}
    </div>
  </div>
);

const RENDERERS = {
  title: SlideTitle,
  content: SlideContent,
  stats: SlideStats,
  twoColumn: SlideTwoColumn,
  tools: SlideTools,
  caseStudy: SlideCaseStudy,
  exercise: SlideExercise,
  roadmap: SlideRoadmap,
  about: SlideAbout,
  closing: SlideClosing,
};

export default function AIGovEfficiencySlides() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); setCurrent(c => Math.min(c + 1, slides.length - 1)); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setCurrent(c => Math.max(c - 1, 0)); }
      if (e.key === 'Home') { e.preventDefault(); setCurrent(0); }
      if (e.key === 'End') { e.preventDefault(); setCurrent(slides.length - 1); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const slide = slides[current];
  const Renderer = RENDERERS[slide.type];

  return (
    <>
      <link href={fontLink} rel="stylesheet" />
      <div style={{
        width: '100vw', height: '100vh', background: BRAND.bg, overflow: 'hidden', position: 'relative',
        backgroundImage: `radial-gradient(ellipse at 50% 0%, ${BRAND.accentGlow} 0%, transparent 70%)`,
      }}>
        <Renderer data={slide} />
        {/* Slide Counter */}
        <div style={{
          position: 'absolute', bottom: '24px', right: '32px',
          fontFamily: "'Space Mono', monospace", fontSize: '12px', color: BRAND.textFaint,
        }}>
          {current + 1} / {slides.length}
        </div>
        {/* Navigation Arrows */}
        <div style={{ position: 'absolute', bottom: '24px', left: '32px', display: 'flex', gap: '8px' }}>
          <button onClick={() => setCurrent(c => Math.max(c - 1, 0))} disabled={current === 0}
            style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '8px', width: '36px', height: '36px', color: current === 0 ? BRAND.textFaint : BRAND.text, cursor: current === 0 ? 'default' : 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            &lt;
          </button>
          <button onClick={() => setCurrent(c => Math.min(c + 1, slides.length - 1))} disabled={current === slides.length - 1}
            style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '8px', width: '36px', height: '36px', color: current === slides.length - 1 ? BRAND.textFaint : BRAND.text, cursor: current === slides.length - 1 ? 'default' : 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            &gt;
          </button>
        </div>
      </div>
    </>
  );
}
