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
    heading: 'AI-Powered Grant Writing',
    subtitle: 'Write a complete grant proposal in 2 hours instead of 2 weeks.',
    details: ['The Turkish Brew, 1444 N 7th St, Philadelphia', '3-Hour Hands-On Workshop', 'Presented by Code & Coffee Philadelphia'],
  },
  {
    type: 'content',
    label: 'THE REALITY',
    heading: 'Grant Writing Is the Bottleneck',
    bullets: [
      'Nonprofits leave an estimated $20 billion in grants unclaimed annually due to capacity constraints (NTEN, 2024)',
      'The average grant proposal takes 80+ staff-hours to research, draft, review, and submit',
      'Small nonprofits (under $1M budget) report grant writing as their #1 resource challenge',
      'For every grant you write, there are 5 more you did not have time to apply for',
    ],
  },
  {
    type: 'stats',
    label: 'THE SHIFT',
    heading: 'What AI Changes About Grant Writing',
    stats: [
      { number: '80hrs', label: 'typical grant proposal timeline reduced to 8-12 hours with AI' },
      { number: '5x', label: 'more proposals submitted per quarter when AI assists research and drafting' },
      { number: '23%', label: 'higher win rates when proposals are iterated with AI feedback (early data, Foundation Center)' },
      { number: '$0', label: 'additional cost — tools used today have free tiers sufficient for grant work' },
    ],
  },
  {
    type: 'content',
    label: 'IMPORTANT DISTINCTION',
    heading: 'AI Assists Your Voice. It Does Not Replace It.',
    bullets: [
      'Funders evaluate authenticity, mission alignment, and evidence of community trust — AI cannot fabricate these',
      'AI excels at structure, compliance checking, and synthesizing research you provide',
      'Your program knowledge, community relationships, and organizational story remain the differentiators',
      'Think of AI as a skilled research assistant who drafts quickly but needs your editorial judgment',
      'Every output must be reviewed, fact-checked, and aligned with your organization\'s actual capacity',
    ],
  },
  {
    type: 'tools',
    label: 'YOUR TOOLKIT TODAY',
    heading: 'Three AI Tools for Grant Writing',
    tools: [
      {
        name: 'Claude (Anthropic)',
        desc: 'Drafts proposal sections, structures narratives, synthesizes data into compelling arguments. Handles long documents well.',
        use: 'Needs statement, program design, evaluation plan, budget narrative',
      },
      {
        name: 'Manus AI',
        desc: 'Autonomous research agent. Finds funder requirements, comparable programs, community data, and supporting statistics.',
        use: 'Funder research, demographic data collection, literature review for evidence base',
      },
      {
        name: 'Claude Cowork',
        desc: 'Desktop automation for document formatting, budget spreadsheet preparation, and file organization.',
        use: 'Budget templates, attachment formatting, compliance checklists',
      },
    ],
  },
  {
    type: 'roadmap',
    label: 'THE GRANT WRITING PIPELINE',
    heading: 'From Blank Page to Submission-Ready',
    phases: [
      {
        phase: 'PHASE 1',
        title: 'Research & Fit (30 min with AI)',
        items: ['Identify 3-5 aligned funders using Manus AI research', 'Pull funder priorities, past grantees, and award ranges', 'Assess fit: does your program align with their theory of change?'],
      },
      {
        phase: 'PHASE 2',
        title: 'Draft Core Sections (60 min with AI)',
        items: ['Needs statement with supporting data', 'Program design and logic model', 'Evaluation plan and success metrics', 'Organizational capacity statement'],
      },
      {
        phase: 'PHASE 3',
        title: 'Refine & Submit (30 min with AI)',
        items: ['Budget narrative and line-item justification', 'Compliance review against RFP requirements', 'Final editing pass: tone, clarity, word count'],
      },
    ],
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'Research Your Actual Funder',
    duration: '25 minutes',
    steps: [
      'Name the grant you are preparing to apply for (or your next target funder)',
      'Use Manus AI to research: funder priorities, past grantee profiles, award range, and deadline',
      'Use Claude to summarize findings into a 1-page funder brief',
      'Assess alignment: score your program against the funder\'s stated priorities (1-5 scale per criterion)',
    ],
    outcome: 'A funder alignment brief that tells you whether this application is worth your time.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Draft Your Needs Statement',
    duration: '30 minutes',
    steps: [
      'Describe your community\'s need in 3-4 sentences in your own words (not AI-generated)',
      'Use Manus AI to find 3-5 supporting data points: census data, research studies, local reports',
      'Feed your narrative and the data to Claude with this prompt structure: "Strengthen this needs statement with the supporting data. Maintain our authentic voice."',
      'Edit the output: remove anything that does not sound like your organization, add details only you know',
    ],
    outcome: 'A data-backed needs statement in your organization\'s voice, ready for proposal inclusion.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 3',
    heading: 'Build Your Program Design and Logic Model',
    duration: '30 minutes',
    steps: [
      'Describe your program: activities, target population, timeline, staffing',
      'Use Claude to generate a logic model: Inputs, Activities, Outputs, Short-term Outcomes, Long-term Impact',
      'Review and correct: Does the logic model accurately reflect what you actually do? Remove aspirational claims not supported by your capacity.',
      'Draft the program design section using the logic model as the structural backbone',
    ],
    outcome: 'A structured program design section with a defensible logic model.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 4',
    heading: 'Draft Budget Narrative and Compliance Check',
    duration: '20 minutes',
    steps: [
      'List your major budget categories and amounts',
      'Use Claude to generate justification narratives for each line item',
      'Run a compliance check: paste the funder\'s RFP requirements and ask Claude to verify your proposal addresses each one',
      'Flag gaps: identify any requirements you have not yet addressed',
    ],
    outcome: 'A budget narrative with line-item justifications and a compliance gap analysis.',
  },
  {
    type: 'twoColumn',
    label: 'QUALITY CONTROL',
    heading: 'The Human Review Checklist',
    left: {
      title: 'Always Verify',
      items: [
        'All statistics and citations are accurate and current',
        'Claims about your organization match reality',
        'Budget numbers are consistent throughout the proposal',
        'Word counts and page limits comply with RFP',
        'The voice sounds authentically like your organization',
      ],
    },
    right: {
      title: 'Common AI Pitfalls',
      items: [
        'Invented statistics or citations that look real but are fabricated',
        'Overly polished language that sounds generic rather than authentic',
        'Promises that exceed your actual organizational capacity',
        'Missing funder-specific requirements buried in the RFP',
        'Boilerplate evaluation plans that do not match your program',
      ],
    },
  },
  {
    type: 'content',
    label: 'ETHICS AND DISCLOSURE',
    heading: 'Transparency About AI Use in Proposals',
    bullets: [
      'Some funders now ask whether AI was used in proposal preparation — always answer honestly',
      'AI-assisted does not mean AI-written: you researched, directed, edited, and verified every word',
      'The ethical standard: would you be comfortable explaining your process to the funder?',
      'Disclosure is trending toward industry norm — early adopters who are transparent build trust',
      'Your competitive advantage is not the AI tool itself but how you apply it to your unique mission knowledge',
    ],
  },
  {
    type: 'stats',
    label: 'YOUR NEW CAPACITY',
    heading: 'What Changes After Today',
    stats: [
      { number: '4-6x', label: 'more grant applications per quarter with AI-assisted workflow' },
      { number: '60%', label: 'reduction in research time using Manus AI for funder identification' },
      { number: '2hrs', label: 'to produce a solid first draft that previously took 2 weeks' },
      { number: '1', label: 'complete proposal started today that you will finish this week' },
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
    description: 'Philadelphia\'s largest community-driven tech nonprofit. We deliver practical AI training to organizations whose work matters most.',
    quote: '"Philadelphia does more with less." -- Tony Siu, Founder',
  },
  {
    type: 'closing',
    label: 'YOUR NEXT STEPS',
    heading: 'Finish What You Started Today',
    actions: [
      'Complete the proposal sections you drafted during the workshop — you are 60-70% done',
      'Run the full compliance checklist against your funder\'s RFP before submission',
      'Have a colleague review the final draft for authenticity and accuracy',
      'Submit your proposal and start researching the next one using today\'s workflow',
    ],
    contact: {
      web: 'codephiladelphia.com',
      rsvp: 'phillycodes.rsvp',
      discord: 'discord.gg/5Vev8Ur3HX',
    },
  },
];

// Slide Renderers
const SlideTitle = ({ data }) => (
  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center', padding: '60px' }}>
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '32px' }}>{data.label}</div>
    <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '52px', fontWeight: 400, color: BRAND.text, lineHeight: 1.15, marginBottom: '24px', maxWidth: '900px' }}>{data.heading}</h1>
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '20px', color: BRAND.textMuted, maxWidth: '700px', lineHeight: 1.6, marginBottom: '40px' }}>{data.subtitle}</p>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {data.details.map((d, i) => <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textFaint }}>{d}</span>)}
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
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', fontWeight: 400, color: BRAND.text, marginBottom: '40px', lineHeight: 1.2 }}>{data.heading}</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
      {[data.left, data.right].map((col, ci) => (
        <div key={ci} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '28px' }}>
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: ci === 0 ? BRAND.success : BRAND.error, marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>{col.title}</h3>
          {col.items.map((item, ii) => (
            <p key={ii} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '12px', paddingLeft: '16px', borderLeft: `2px solid ${ci === 0 ? BRAND.success : BRAND.error}30` }}>{item}</p>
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

const RENDERERS = { title: SlideTitle, content: SlideContent, stats: SlideStats, twoColumn: SlideTwoColumn, tools: SlideTools, roadmap: SlideRoadmap, exercise: SlideExercise, about: SlideAbout, closing: SlideClosing };

export default function AIGrantWritingSlides() {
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
