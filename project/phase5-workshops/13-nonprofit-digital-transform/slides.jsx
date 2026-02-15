import React, { useState, useEffect } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB',
  textMuted: 'rgba(245,240,235,0.55)', textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A', accentDark: '#C4722C', accentGlow: 'rgba(232,145,58,0.08)',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
  success: '#4CAF50', error: '#F44336',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const slides = [
  {
    type: 'title',
    label: 'CODE & COFFEE PHILADELPHIA',
    heading: 'Digital Transformation for Nonprofits',
    subtitle: 'Spend less time on paperwork and more time on your mission.',
    details: ['The Turkish Brew, 1444 N 7th St, Philadelphia', '3-Hour Hands-On Workshop', 'Presented by Code & Coffee Philadelphia'],
  },
  {
    type: 'content',
    label: 'THE PROBLEM WE ALL KNOW',
    heading: 'Your Mission Is Not Paperwork. But Paperwork Is Eating Your Mission.',
    bullets: [
      'Nonprofit staff spend an average of 30% of their work week on administrative tasks (NTEN Benchmark Report)',
      'Organizations with fewer than 10 employees are least likely to have any automated workflows',
      'Manual donor tracking, volunteer coordination, and reporting consume hours that should go to programs',
      'The cost of not automating: burnout, turnover, and slower impact at the mission level',
    ],
  },
  {
    type: 'stats',
    label: 'THE MATH',
    heading: '10 Hours Per Week. 520 Hours Per Year. Reclaimed.',
    stats: [
      { number: '10hrs', label: 'per week saved by automating 3 core workflows (conservative)' },
      { number: '520hrs', label: 'annually — equivalent to 13 additional work weeks for your team' },
      { number: '$18,200', label: 'annual value at $35/hr average nonprofit salary' },
      { number: '$0', label: 'required investment — every tool today has a free or nonprofit tier' },
    ],
  },
  {
    type: 'content',
    label: 'THE APPROACH',
    heading: 'Start With the Three Workflows That Hurt Most',
    bullets: [
      'We are not overhauling your entire operation today. We are fixing three specific time sinks.',
      'Workflow 1: Donor/stakeholder communication — automated thank-yous, updates, and follow-ups',
      'Workflow 2: Data entry and reporting — auto-populate reports from your existing spreadsheets',
      'Workflow 3: Volunteer/client intake — digital forms that feed directly into your tracking system',
      'Each workflow takes 30-45 minutes to set up. Each saves 3-4 hours per week once running.',
    ],
  },
  {
    type: 'tools',
    label: 'YOUR TOOLKIT TODAY',
    heading: 'AI Tools That Work for Lean Teams',
    tools: [
      {
        name: 'Claude (Anthropic)',
        desc: 'AI assistant for writing, analysis, and process design. Draft communications, summarize data, design workflow logic.',
        use: 'Email templates, report narratives, intake form design, process documentation',
      },
      {
        name: 'Claude Cowork',
        desc: 'Desktop automation agent. Operates your spreadsheets, documents, and files without coding.',
        use: 'Auto-populate reports, organize donor data, format recurring documents',
      },
      {
        name: 'Manus AI',
        desc: 'Autonomous agent for multi-step tasks. Research, compile, and organize information independently.',
        use: 'Funder research, benchmarking peer organizations, compiling board reports',
      },
    ],
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'Automate Your Donor/Stakeholder Communications',
    duration: '35 minutes',
    steps: [
      'Map your current communication workflow: who receives what, when, and how (email, letter, phone)',
      'Identify the 5 most common communication types (thank-you, update, appeal, event invite, year-end)',
      'Use Claude to draft template versions of each, with merge fields for personalization',
      'Design the trigger logic: when does each communication go out, and what data triggers it?',
      'Document the workflow so any staff member or volunteer can operate it',
    ],
    outcome: 'Five ready-to-use communication templates with a documented trigger system.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Automate Report Generation from Your Data',
    duration: '30 minutes',
    steps: [
      'Identify your most time-consuming recurring report (board report, funder report, program metrics)',
      'Map the data sources: which spreadsheets, databases, or files feed into this report?',
      'Use Claude Cowork to design an auto-population workflow: data source to template to formatted output',
      'Add a quality check: Claude reviews the populated report for anomalies or missing data',
    ],
    outcome: 'A documented report automation workflow that reduces a multi-hour task to minutes.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 3',
    heading: 'Build a Digital Intake Workflow',
    duration: '30 minutes',
    steps: [
      'Identify your intake process: volunteer sign-up, client registration, event RSVP, or donation processing',
      'Use Claude to design a digital form that captures all required fields',
      'Map where the data should flow: CRM, spreadsheet, email notification to staff',
      'Design confirmation messages and follow-up sequences for each intake type',
    ],
    outcome: 'A digital intake form with an automated data routing plan.',
  },
  {
    type: 'twoColumn',
    label: 'REALISTIC EXPECTATIONS',
    heading: 'What Changes and What Does Not',
    left: {
      title: 'Changes Immediately',
      items: [
        'Time spent on repetitive writing and formatting',
        'Manual data entry between systems',
        'Inconsistency in communications and reporting',
        'Staff frustration with administrative burden',
        'Onboarding time for new staff on routine processes',
      ],
    },
    right: {
      title: 'Still Requires Humans',
      items: [
        'Relationship building with donors and community',
        'Strategic decisions about program direction',
        'Sensitive client interactions and case management',
        'Board governance and organizational leadership',
        'Quality review of all automated outputs',
      ],
    },
  },
  {
    type: 'content',
    label: 'IMPLEMENTATION REALITIES',
    heading: 'Making This Stick With a Small Team',
    bullets: [
      'Start with one workflow. Get it running reliably before adding the second.',
      'Designate one person as the "automation owner" who maintains and troubleshoots workflows',
      'Document everything: if the automation owner leaves, the knowledge should not leave with them',
      'Review automated outputs weekly for the first month, then monthly once reliability is proven',
      'Budget 2-3 hours per week for the first month to set up and refine. After that, the time pays for itself.',
    ],
  },
  {
    type: 'roadmap',
    label: 'YOUR 60-DAY PLAN',
    heading: 'From Workshop to Operational Change',
    phases: [
      {
        phase: 'WEEK 1-2',
        title: 'First Workflow Live',
        items: ['Implement the workflow you are most confident about from today', 'Test with real data for 5 business days', 'Adjust prompts and triggers based on actual results'],
      },
      {
        phase: 'WEEK 3-4',
        title: 'Second Workflow',
        items: ['Launch your second automated workflow', 'Train one additional team member on the system', 'Begin tracking time savings quantitatively'],
      },
      {
        phase: 'WEEK 5-8',
        title: 'Third Workflow + Measurement',
        items: ['Deploy the third workflow', 'Compile time savings and quality improvement data', 'Present results to leadership or board'],
      },
    ],
  },
  {
    type: 'stats',
    label: 'THE IMPACT OVER TIME',
    heading: 'Cumulative Value of Three Automated Workflows',
    stats: [
      { number: '30 days', label: 'to see measurable time savings from your first workflow' },
      { number: '90 days', label: 'to have all three workflows operational and staff-adopted' },
      { number: '10hrs/wk', label: 'steady-state time savings once all workflows are running' },
      { number: '1 FTE', label: 'equivalent capacity freed annually (at 520 hours/year)' },
    ],
  },
  {
    type: 'about',
    label: 'ABOUT THE FACILITATOR',
    heading: 'Code & Coffee Philadelphia',
    stats: [
      { number: '3,500+', label: 'Community Members' },
      { number: '204+', label: 'Events Hosted' },
      { number: '12', label: 'Sponsors incl. Google & Anthropic' },
      { number: '4.7', label: 'Star Rating (331 Reviews)' },
    ],
    description: 'Philadelphia\'s largest community-driven tech nonprofit. We help organizations that serve the public interest work more effectively through practical AI training.',
    quote: '"Philadelphia does more with less." -- Tony Siu, Founder',
  },
  {
    type: 'closing',
    label: 'TAKE ACTION THIS WEEK',
    heading: 'Your Mission Deserves More of Your Time',
    actions: [
      'Implement your first automated workflow within 5 business days',
      'Share the workflow documentation with at least one colleague',
      'Schedule a 30-minute weekly review for the first month to refine and improve',
      'Connect with us for follow-up support as you implement workflows 2 and 3',
    ],
    contact: {
      web: 'codephiladelphia.com',
      rsvp: 'phillycodes.rsvp',
      discord: 'discord.gg/5Vev8Ur3HX',
    },
  },
];

const SlideTitle = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center', padding: '60px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '32px' }}>{data.label}</div>
    <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '48px', fontWeight: 400, color: BRAND.text, lineHeight: 1.15, marginBottom: '24px', maxWidth: '900px' }}>{data.heading}</h1>
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '20px', color: BRAND.textMuted, maxWidth: '700px', lineHeight: 1.6, marginBottom: '40px' }}>{data.subtitle}</p>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {data.details.map((d, i) => <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textFaint }}>{d}</span>)}
    </div>
  </div>
);

const SlideContent = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '60px 80px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '20px' }}>{data.label}</div>
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '36px', lineHeight: 1.2 }}>{data.heading}</h2>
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
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '48px', lineHeight: 1.2 }}>{data.heading}</h2>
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
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '40px', lineHeight: 1.2 }}>{data.heading}</h2>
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
        <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '24px' }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: BRAND.accent, letterSpacing: '2px', marginBottom: '8px' }}>{p.phase}</div>
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: BRAND.text, marginBottom: '16px' }}>{p.title}</h3>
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

const RENDERERS = { title: SlideTitle, content: SlideContent, stats: SlideStats, twoColumn: SlideTwoColumn, tools: SlideTools, exercise: SlideExercise, roadmap: SlideRoadmap, about: SlideAbout, closing: SlideClosing };

export default function NonprofitDigitalTransformSlides() {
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
      <div style={{ width: '100vw', height: '100vh', background: BRAND.bg, overflow: 'hidden', position: 'relative', backgroundImage: `radial-gradient(ellipse at 50% 0%, ${BRAND.accentGlow} 0%, transparent 70%)` }}>
        <Renderer data={slide} />
        <div style={{ position: 'absolute', bottom: '24px', right: '32px', fontFamily: "'Space Mono', monospace", fontSize: '12px', color: BRAND.textFaint }}>{current + 1} / {slides.length}</div>
        <div style={{ position: 'absolute', bottom: '24px', left: '32px', display: 'flex', gap: '8px' }}>
          <button onClick={() => setCurrent(c => Math.max(c - 1, 0))} disabled={current === 0} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '8px', width: '36px', height: '36px', color: current === 0 ? BRAND.textFaint : BRAND.text, cursor: current === 0 ? 'default' : 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>&lt;</button>
          <button onClick={() => setCurrent(c => Math.min(c + 1, slides.length - 1))} disabled={current === slides.length - 1} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '8px', width: '36px', height: '36px', color: current === slides.length - 1 ? BRAND.textFaint : BRAND.text, cursor: current === slides.length - 1 ? 'default' : 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>&gt;</button>
        </div>
      </div>
    </>
  );
}
