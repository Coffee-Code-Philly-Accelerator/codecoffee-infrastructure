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
    heading: 'AI for Workforce Development Professionals',
    subtitle: 'Serve 5x more clients with the same staff.',
    details: ['The Turkish Brew, 1444 N 7th St, Philadelphia', '3-Hour Hands-On Workshop', 'Presented by Code & Coffee Philadelphia'],
  },
  {
    type: 'content',
    label: 'THE WORKFORCE CHALLENGE',
    heading: 'The Demand Exceeds Your Capacity. That Will Not Change.',
    bullets: [
      'U.S. workforce boards report an average 3:1 ratio of job seekers to available career coaching hours',
      'Case managers spend 60% of their time on documentation, not direct client interaction (NAWDP, 2024)',
      'WIOA-funded programs must serve more participants while maintaining rigorous outcome tracking',
      'The solution is not more staff. Budgets are fixed. The solution is force-multiplying the staff you have.',
    ],
  },
  {
    type: 'stats',
    label: 'THE FORCE MULTIPLIER',
    heading: 'What AI Means for Workforce Development',
    stats: [
      { number: '5x', label: 'increase in client touchpoints when AI handles initial assessment and follow-up' },
      { number: '60%', label: 'reduction in documentation time per client interaction' },
      { number: '24/7', label: 'availability for AI-powered career coaching — clients get support between appointments' },
      { number: '40%', label: 'improvement in job matching accuracy with AI-analyzed skill profiles' },
    ],
  },
  {
    type: 'twoColumn',
    label: 'THE VISION',
    heading: 'AI-Augmented Career Coaching: Before and After',
    left: {
      title: 'Current Model',
      items: [
        'Client waits 2-3 weeks for first appointment',
        'Case manager spends 30 min on intake paperwork',
        'Generic resume review with limited labor market data',
        'Follow-up depends on case manager availability',
        'Outcome tracking is manual and retrospective',
      ],
    },
    right: {
      title: 'AI-Augmented Model',
      items: [
        'Client interacts with AI coach immediately upon enrollment',
        'Intake data auto-populates from client conversation',
        'AI analyzes skills against real-time job market demand',
        'Automated follow-up between human appointments',
        'Outcomes tracked continuously with early warning flags',
      ],
    },
  },
  {
    type: 'tools',
    label: 'YOUR TOOLKIT TODAY',
    heading: 'Three AI Tools for Workforce Programs',
    tools: [
      {
        name: 'Claude (Anthropic)',
        desc: 'AI assistant for coaching conversations, resume analysis, career pathway mapping, and documentation generation.',
        use: 'Career coaching chatbot, skills gap analysis, individualized employment plans',
      },
      {
        name: 'Claude Code',
        desc: 'Anthropic\'s coding agent. Builds functional prototypes directly from natural language descriptions.',
        use: 'Building the career coaching chatbot prototype during this workshop',
      },
      {
        name: 'Manus AI',
        desc: 'Autonomous research and workflow agent. Compiles labor market data and employer research.',
        use: 'Real-time labor market analysis, employer outreach research, compliance documentation',
      },
    ],
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'Map Your Client Journey and Identify AI Touchpoints',
    duration: '25 minutes',
    steps: [
      'Map your current client journey from first contact through job placement and 90-day retention',
      'At each stage, identify: what the client needs, what the staff member does, and how long it takes',
      'Mark every stage where the client currently waits for a human response',
      'Identify which touchpoints could be supported by an AI coaching assistant between human appointments',
    ],
    outcome: 'A client journey map with specific AI integration points that extend your team\'s reach.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Build an AI Career Coaching Chatbot Prototype',
    duration: '40 minutes',
    steps: [
      'Define your chatbot\'s scope: what questions can it answer, what should it escalate to a human?',
      'Write the chatbot\'s system prompt: its role, tone, boundaries, and the information it needs to collect',
      'Using Claude Code, build a working prototype that can conduct an initial career assessment conversation',
      'Test the prototype: play the role of a client. Does it ask the right questions? Does it know when to stop and refer to a human?',
    ],
    outcome: 'A functional AI career coaching chatbot prototype that can conduct initial client assessments.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 3',
    heading: 'Automate Skills Gap Analysis and Job Matching',
    duration: '30 minutes',
    steps: [
      'Input a sample client profile: work history, education, certifications, career goals',
      'Use Claude to analyze the skills gap between the client\'s current profile and their target occupation',
      'Use Manus AI to pull real-time job listings matching the client\'s target, with specific skill requirements',
      'Generate a personalized action plan: training recommendations, certifications to pursue, and specific job leads',
    ],
    outcome: 'A demonstrated AI workflow that produces individualized career plans from client data.',
  },
  {
    type: 'content',
    label: 'COMPLIANCE AND ETHICS',
    heading: 'AI in Workforce Development: Guardrails That Matter',
    bullets: [
      'Client PII must never be entered into external AI tools unless your program has approved data processing agreements',
      'AI career guidance must be clearly labeled as AI-generated. Clients must know when they are interacting with AI.',
      'AI cannot make eligibility determinations for WIOA or other federally funded programs — humans make those decisions',
      'All AI-generated employment plans must be reviewed and co-signed by a certified career counselor',
      'Bias monitoring: regularly test your AI tools for disparate impact across demographic groups',
    ],
  },
  {
    type: 'stats',
    label: 'THE OPERATIONAL IMPACT',
    heading: 'What Your Program Looks Like With AI',
    stats: [
      { number: '3x', label: 'more client assessments completed per week with AI-assisted intake' },
      { number: '45min', label: 'saved per client on documentation — redirected to direct coaching' },
      { number: '24/7', label: 'client support via AI chatbot between scheduled appointments' },
      { number: '90%', label: 'of routine follow-ups automated — case managers focus on complex needs' },
    ],
  },
  {
    type: 'roadmap',
    label: 'YOUR 90-DAY IMPLEMENTATION PLAN',
    heading: 'From Prototype to Program Integration',
    phases: [
      {
        phase: 'MONTH 1',
        title: 'Pilot Phase',
        items: ['Refine chatbot prototype with 10-15 test clients', 'Collect feedback from both clients and staff', 'Establish data privacy protocols and obtain necessary approvals'],
      },
      {
        phase: 'MONTH 2',
        title: 'Integration',
        items: ['Connect AI workflows to your existing case management system', 'Train all case managers on AI-augmented client interactions', 'Implement skills gap analysis as standard intake process'],
      },
      {
        phase: 'MONTH 3',
        title: 'Scale and Measure',
        items: ['Expand AI chatbot to all new client intakes', 'Track outcomes: time savings, client satisfaction, placement rates', 'Report results to funders and leadership'],
      },
    ],
  },
  {
    type: 'content',
    label: 'FUNDING ALIGNMENT',
    heading: 'How AI Tools Align With Workforce Funding Requirements',
    bullets: [
      'WIOA Title I: AI-assisted assessments support comprehensive and specialized assessments (Sec. 134(c)(2)(A))',
      'WIOA performance metrics: AI tracking enables real-time monitoring of entered employment, median earnings, and credential attainment',
      'Department of Labor encourages technology innovation in workforce programs (Training and Employment Notice 13-23)',
      'State ETPL compliance: AI documentation reduces administrative burden for Eligible Training Provider List reporting',
      'TANF Employment Programs: AI can support the case management intensity required for hard-to-serve populations',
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
    description: 'Philadelphia\'s largest community-driven tech nonprofit. We are pursuing ETPL registration to deliver AI training through workforce development funding channels.',
    quote: '"Philadelphia does more with less." -- Tony Siu, Founder',
  },
  {
    type: 'closing',
    label: 'NEXT STEPS',
    heading: 'Bring AI Into Your Program This Quarter',
    actions: [
      'Refine the chatbot prototype you built today — test it with 3-5 real clients this week',
      'Brief your program director on the AI-augmented client journey model',
      'Identify one high-volume client touchpoint to automate first',
      'Contact us about custom implementation support for your specific program',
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
        <div key={ci} style={{ background: BRAND.bgCard, border: `1px solid ${ci === 1 ? BRAND.borderHover : BRAND.border}`, borderRadius: '14px', padding: '28px' }}>
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: ci === 0 ? BRAND.textMuted : BRAND.success, marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>{col.title}</h3>
          {col.items.map((item, ii) => (
            <p key={ii} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '12px', paddingLeft: '16px', borderLeft: `2px solid ${ci === 0 ? BRAND.textFaint : BRAND.success}30` }}>{item}</p>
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
      {Object.entries(data.contact).map(([k, v]) => (<span key={k} style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: BRAND.accent }}>{v}</span>))}
    </div>
  </div>
);

const RENDERERS = { title: SlideTitle, content: SlideContent, stats: SlideStats, twoColumn: SlideTwoColumn, tools: SlideTools, exercise: SlideExercise, roadmap: SlideRoadmap, about: SlideAbout, closing: SlideClosing };

export default function AIWorkforceDevSlides() {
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
