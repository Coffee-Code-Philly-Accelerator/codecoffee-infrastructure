import React, { useState, useEffect } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB',
  textMuted: 'rgba(245,240,235,0.55)', textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A', accentDark: '#C4722C', accentGlow: 'rgba(232,145,58,0.08)',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
  success: '#4CAF50', error: '#F44336', warning: '#FF9800',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const slides = [
  {
    type: 'title',
    label: 'CODE & COFFEE PHILADELPHIA',
    heading: 'AI Policy & Ethics for Government Leaders',
    subtitle: 'Every city that ignores AI policy now will spend 10x fixing problems later.',
    details: ['The Turkish Brew, 1444 N 7th St, Philadelphia', '2.5-Hour Policy Workshop', 'Presented by Code & Coffee Philadelphia'],
  },
  {
    type: 'content',
    label: 'THE URGENCY',
    heading: 'AI Is Already in Your Agency. The Question Is Whether You Are Governing It.',
    bullets: [
      'A 2024 Government AI Readiness survey found that 73% of government employees have used AI tools at work — most without formal authorization',
      'Only 17% of state and local governments have enacted formal AI usage policies (NASCIO, 2024)',
      'Without policy, employees default to personal judgment on data privacy, accuracy standards, and appropriate use',
      'The cost of retroactive policy after an AI incident is 10x the cost of proactive governance (Deloitte Government Practice)',
    ],
  },
  {
    type: 'stats',
    label: 'THE LANDSCAPE',
    heading: 'Where Government AI Policy Stands Today',
    stats: [
      { number: '17%', label: 'of state/local governments have formal AI policies (NASCIO 2024)' },
      { number: '73%', label: 'of government employees have used AI tools at work' },
      { number: '28', label: 'states have enacted AI-related legislation as of January 2026' },
      { number: '$2.1B', label: 'federal investment in AI research and governance (FY2025)' },
    ],
  },
  {
    type: 'content',
    label: 'THE RISK LANDSCAPE',
    heading: 'What Goes Wrong Without AI Policy',
    bullets: [
      'Data breach: Employee enters constituent PII into an external AI tool — data exposed to third-party servers',
      'Biased outcomes: AI-assisted eligibility screening produces disparate impact across demographic groups',
      'Misinformation: AI-generated public communications contain fabricated statistics that erode public trust',
      'Legal liability: AI-informed decisions face legal challenge with no documented governance framework',
      'Shadow AI: Staff adopt personal AI tools with no oversight, creating ungovernable attack surface',
    ],
  },
  {
    type: 'roadmap',
    label: 'THE FRAMEWORK',
    heading: 'Five Pillars of Government AI Policy',
    phases: [
      {
        phase: 'PILLAR 1',
        title: 'Authorized Use',
        items: ['Which AI tools are approved for government use?', 'What categories of work are appropriate for AI assistance?', 'Who can authorize new AI tools and use cases?'],
      },
      {
        phase: 'PILLAR 2',
        title: 'Data Governance',
        items: ['What data can and cannot be entered into AI tools?', 'How is PII and sensitive data protected?', 'What data processing agreements are required?'],
      },
      {
        phase: 'PILLAR 3',
        title: 'Accountability',
        items: ['Who reviews AI-generated outputs before they become official?', 'How are AI-informed decisions documented for audit?', 'What is the escalation path when AI produces errors?'],
      },
    ],
  },
  {
    type: 'roadmap',
    label: 'THE FRAMEWORK (CONTINUED)',
    heading: 'Five Pillars of Government AI Policy',
    phases: [
      {
        phase: 'PILLAR 4',
        title: 'Equity and Fairness',
        items: ['How is AI tested for bias before deployment?', 'What monitoring ensures equitable outcomes over time?', 'How do constituents report concerns about AI-influenced decisions?'],
      },
      {
        phase: 'PILLAR 5',
        title: 'Transparency',
        items: ['When must the public be informed that AI was used?', 'How are AI systems documented for public accountability?', 'What disclosure requirements apply to AI-assisted decisions?'],
      },
      {
        phase: 'FOUNDATION',
        title: 'Governance Structure',
        items: ['Who is the AI governance lead for your agency?', 'How often is the policy reviewed and updated?', 'How are staff trained on the policy?'],
      },
    ],
  },
  {
    type: 'tools',
    label: 'REFERENCE FRAMEWORKS',
    heading: 'Building on Established Standards',
    tools: [
      {
        name: 'NIST AI Risk Management Framework (AI RMF)',
        desc: 'Federal standard for identifying, assessing, and managing AI risks. Four core functions: Govern, Map, Measure, Manage.',
        use: 'Foundation for your agency\'s risk assessment approach',
      },
      {
        name: 'OMB M-24-10 (Federal AI Governance)',
        desc: 'Office of Management and Budget memo establishing federal AI governance requirements. Requires Chief AI Officers and AI impact assessments.',
        use: 'Template for state/local governance structure and reporting',
      },
      {
        name: 'Executive Order 14110 on AI Safety',
        desc: 'Presidential executive order establishing AI safety and security standards across federal government.',
        use: 'Context for aligning state/local policy with federal direction',
      },
    ],
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'AI Risk Assessment for Your Agency',
    duration: '30 minutes',
    steps: [
      'Inventory: List 5-10 areas where AI is currently being used (or likely being used without authorization) in your agency',
      'For each use case, assess: data sensitivity (low/medium/high), decision impact (internal/constituent-facing), and current oversight (none/informal/formal)',
      'Classify each use case into risk tiers: Tier 1 (low risk, minimal oversight needed), Tier 2 (moderate risk, requires review process), Tier 3 (high risk, requires governance board approval)',
      'Identify your top 3 highest-risk AI use cases that need policy attention immediately',
    ],
    outcome: 'A prioritized AI risk inventory for your agency with risk tier classifications.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Draft Your AI Usage Policy Framework',
    duration: '40 minutes',
    steps: [
      'Using the Five Pillars template, draft policy language for each pillar tailored to your agency',
      'For Pillar 1 (Authorized Use): Define 3 categories — approved, requires approval, and prohibited use cases',
      'For Pillar 2 (Data Governance): Specify data classification levels and which AI tools are approved for each level',
      'For Pillars 3-5: Draft accountability, equity, and transparency provisions using the handout templates',
    ],
    outcome: 'A first draft of your agency\'s AI usage policy framework covering all five pillars.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 3',
    heading: 'Build Your Implementation and Training Plan',
    duration: '25 minutes',
    steps: [
      'Define the governance structure: Who is the AI policy owner? Who reviews and approves AI use cases?',
      'Design the staff training plan: What must every employee know? What do managers need additionally?',
      'Establish the review cycle: How often is the policy updated? What triggers an emergency review?',
      'Create the incident response protocol: What happens when an AI-related issue is identified?',
    ],
    outcome: 'An implementation plan with governance structure, training requirements, and incident response.',
  },
  {
    type: 'twoColumn',
    label: 'CASE STUDIES',
    heading: 'What Leading Agencies Are Doing',
    left: {
      title: 'Strong Approaches',
      items: [
        'San Jose, CA: First city-wide AI policy. Risk tiering system. Public AI registry.',
        'Boston, MA: AI Review Board with community representation. Mandatory bias testing.',
        'State of New Jersey: Executive order establishing AI governance framework with agency-level implementation plans.',
        'NIST AI RMF adoption by multiple federal agencies as standard practice.',
      ],
    },
    right: {
      title: 'Cautionary Examples',
      items: [
        'Michigan unemployment system: AI fraud detection falsely accused 40,000+ residents. No human review process.',
        'UK visa algorithm: AI screening found to produce racially biased outcomes. Withdrawn after investigation.',
        'Multiple cities: AI-generated communications with fabricated citations distributed publicly.',
        'Shadow AI: Agencies discovering staff used consumer AI tools on sensitive data with no policy framework.',
      ],
    },
  },
  {
    type: 'content',
    label: 'THE EQUITY IMPERATIVE',
    heading: 'AI Policy Without Equity Analysis Is Incomplete',
    bullets: [
      'AI systems can encode and amplify existing biases in government data and decision-making processes',
      'Populations most affected by government decisions (public benefits, criminal justice, housing) are most vulnerable to AI bias',
      'Equity testing must occur before deployment, not after constituent complaints',
      'Community input should inform AI governance — the people most affected should have a voice in the rules',
      'Philadelphia\'s LMI communities deserve government technology that works for them, not against them',
    ],
  },
  {
    type: 'stats',
    label: 'THE LEADERSHIP OPPORTUNITY',
    heading: 'Why Acting Now Matters',
    stats: [
      { number: '10x', label: 'cost of retroactive AI policy after an incident vs. proactive governance' },
      { number: '83%', label: 'of constituents support government AI use when transparency is provided (Pew Research)' },
      { number: '1st', label: 'mover advantage: agencies with AI policy attract better talent and federal partnerships' },
      { number: '12mo', label: 'typical timeline from policy draft to full implementation — start now' },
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
    description: 'Philadelphia\'s largest community-driven tech nonprofit. We bridge the gap between AI capability and responsible governance for public sector organizations.',
    quote: '"Philadelphia does more with less." -- Tony Siu, Founder',
  },
  {
    type: 'closing',
    label: 'YOUR MANDATE',
    heading: 'The Policy Draft You Started Today Needs to Become Policy This Quarter',
    actions: [
      'Finalize the AI usage policy framework draft within 2 weeks',
      'Schedule a briefing with your agency\'s leadership and legal counsel',
      'Launch a 30-day staff comment period before formal adoption',
      'Implement staff training within 60 days of policy adoption',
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
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '20px', color: BRAND.textMuted, maxWidth: '750px', lineHeight: 1.6, marginBottom: '40px' }}>{data.subtitle}</p>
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
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: ci === 0 ? BRAND.success : BRAND.warning, marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>{col.title}</h3>
          {col.items.map((item, ii) => (
            <p key={ii} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '14px', paddingLeft: '16px', borderLeft: `2px solid ${ci === 0 ? BRAND.success : BRAND.warning}30` }}>{item}</p>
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
            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: BRAND.text, marginBottom: '6px' }}>{t.name}</h3>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: BRAND.textMuted, lineHeight: 1.5, marginBottom: '8px' }}>{t.desc}</p>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', color: BRAND.accent, letterSpacing: '1px' }}>APPLICATION: {t.use}</div>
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
    <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '38px', fontWeight: 400, color: BRAND.text, marginBottom: '40px', maxWidth: '800px' }}>{data.heading}</h2>
    <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '32px', maxWidth: '600px', width: '100%', marginBottom: '36px' }}>
      {data.actions.map((a, i) => (
        <div key={i} style={{ display: 'flex', gap: '16px', marginBottom: '16px', alignItems: 'flex-start', textAlign: 'left' }}>
          <div style={{ minWidth: '28px', height: '28px', borderRadius: '50%', background: `${BRAND.accent}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Space Mono', monospace", fontSize: '12px', fontWeight: 700, color: BRAND.accent }}>{i + 1}</div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.textMuted, lineHeight: 1.5 }}>{a}</span>
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', gap: '32px' }}>
      {Object.entries(data.contact).map(([k, v]) => (<span key={k} style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: BRAND.accent }}>{v}</span>))}
    </div>
  </div>
);

const RENDERERS = { title: SlideTitle, content: SlideContent, stats: SlideStats, twoColumn: SlideTwoColumn, tools: SlideTools, roadmap: SlideRoadmap, exercise: SlideExercise, about: SlideAbout, closing: SlideClosing };

export default function AIPolicyEthicsSlides() {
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
