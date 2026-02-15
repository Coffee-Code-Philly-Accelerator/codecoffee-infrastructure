import React, { useState, useEffect, useCallback } from 'react';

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
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const slides = [
  // Slide 0 — Title
  {
    type: 'title',
    label: 'CORPORATE WORKSHOP',
    heading: 'AI-Powered Team Productivity',
    subtitle: 'Your competitor\'s team is 10x faster because they use AI.\nHere\'s how to catch up.',
    footer: 'Code & Coffee Philadelphia  |  The Turkish Brew  |  2-3 Hours Hands-On',
  },
  // Slide 1 — The Problem
  {
    type: 'stats',
    label: 'THE PRODUCTIVITY GAP',
    heading: 'Your Team Is Falling Behind',
    stats: [
      { value: '10x', label: 'Productivity gap between AI-enabled and traditional teams' },
      { value: '72%', label: 'Of Fortune 500 companies have adopted AI tools in 2025' },
      { value: '4.2hrs', label: 'Average time wasted daily on tasks AI can automate' },
    ],
    note: 'Source: McKinsey Global Institute 2025, Gartner AI Adoption Survey',
  },
  // Slide 2 — What AI Can Actually Do
  {
    type: 'grid',
    label: 'AI CAPABILITIES TODAY',
    heading: 'What AI Actually Does for Teams',
    items: [
      { icon: '\u2699', title: 'Automate Repetitive Work', desc: 'Reports, data entry, formatting, scheduling, email drafts, status updates' },
      { icon: '\uD83D\uDD0D', title: 'Research & Analysis', desc: 'Market research, competitor analysis, summarizing documents, extracting insights' },
      { icon: '\u270D', title: 'Content Creation', desc: 'Emails, proposals, presentations, documentation, meeting summaries' },
      { icon: '\uD83D\uDCCA', title: 'Data Processing', desc: 'Clean spreadsheets, build dashboards, generate charts, identify trends' },
    ],
  },
  // Slide 3 — The Tools
  {
    type: 'tools',
    label: 'YOUR AI TOOLKIT',
    heading: 'Three Tools, Infinite Leverage',
    tools: [
      { name: 'Claude Code', desc: 'Anthropic\'s CLI coding agent. Build apps, automate scripts, process data directly from your terminal.', price: '$20/mo (Max plan)' },
      { name: 'Claude Cowork', desc: 'Desktop automation for non-developers. Controls your apps -- spreadsheets, email, file management.', price: 'Included with Pro/Max' },
      { name: 'Manus AI', desc: 'Autonomous agent for research, analysis, document creation, and multi-step workflows.', price: 'Free tier available' },
    ],
  },
  // Slide 4 — The Exercise Framework
  {
    type: 'numbered',
    label: 'WORKSHOP FRAMEWORK',
    heading: 'The 4-Step Automation Method',
    items: [
      { num: '01', title: 'IDENTIFY', desc: 'What is your #1 time-wasting task? The thing you dread every week.' },
      { num: '02', title: 'DECOMPOSE', desc: 'Break it into steps. Which steps are mechanical? Which require judgment?' },
      { num: '03', title: 'AUTOMATE', desc: 'Use Claude Code, Cowork, or Manus to build a working automation.' },
      { num: '04', title: 'VALIDATE', desc: 'Run it on real data. Measure time saved. Document the workflow.' },
    ],
  },
  // Slide 5 — Live Demo
  {
    type: 'demo',
    label: 'LIVE DEMONSTRATION',
    heading: 'Watch: 30-Minute Report Built in 90 Seconds',
    steps: [
      'Feed raw data into Claude Code',
      'Generate analysis with charts and insights',
      'Format into presentation-ready report',
      'Send via email with Claude Cowork',
    ],
    callout: 'This report used to take a team member every Friday afternoon.',
  },
  // Slide 6 — Exercise 1
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'Identify Your #1 Time Waster',
    duration: '15 minutes',
    instructions: [
      'Open the worksheet on your table',
      'List your top 5 repetitive weekly tasks',
      'Estimate hours per week on each',
      'Circle the one that wastes the most time',
      'Describe it step-by-step (we will automate this next)',
    ],
  },
  // Slide 7 — Exercise 2
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Build Your First Automation',
    duration: '45 minutes',
    instructions: [
      'Open Claude Code or Claude Cowork on your laptop',
      'Describe your task to the AI in plain English',
      'Walk through the automation step by step',
      'Test with your actual data (bring it or use our sample data)',
      'Facilitators will circulate to help troubleshoot',
    ],
  },
  // Slide 8 — ROI Calculator
  {
    type: 'stats',
    label: 'RETURN ON INVESTMENT',
    heading: 'Calculate Your Team\'s ROI',
    stats: [
      { value: '5hrs', label: 'Average weekly time saved per person after this workshop' },
      { value: '$15K', label: 'Annual savings per employee at $60/hr loaded cost' },
      { value: '30x', label: 'ROI on workshop investment within the first year' },
    ],
    note: 'Based on outcomes from previous Code & Coffee corporate workshops',
  },
  // Slide 9 — Team Showcase
  {
    type: 'showcase',
    label: 'TEAM SHOWCASE',
    heading: 'Share What You Built',
    body: 'Each team member presents their automation in 2 minutes.',
    prompts: [
      'What task did you automate?',
      'How long did it take before vs. now?',
      'What surprised you?',
      'What will you automate next?',
    ],
  },
  // Slide 10 — Implementation Roadmap
  {
    type: 'numbered',
    label: '30-DAY PLAN',
    heading: 'Your Post-Workshop Roadmap',
    items: [
      { num: 'W1', title: 'DEPLOY', desc: 'Polish today\'s automation. Use it in real work this week. Track time saved.' },
      { num: 'W2', title: 'EXPAND', desc: 'Automate task #2 from your list. Share learnings with your team.' },
      { num: 'W3', title: 'TEAM', desc: 'Run a 30-min "automation show & tell" with your team. Identify team-wide wins.' },
      { num: 'W4', title: 'MEASURE', desc: 'Calculate total time saved. Present ROI to leadership. Plan next quarter.' },
    ],
  },
  // Slide 11 — About Code & Coffee
  {
    type: 'about',
    label: 'WHO WE ARE',
    heading: 'Code & Coffee Philadelphia',
    stats: [
      { value: '3,500+', label: 'Members' },
      { value: '204+', label: 'Events Held' },
      { value: '12', label: 'Sponsors incl. Google & Anthropic' },
      { value: '4.7\u2605', label: 'Meetup Rating' },
    ],
    quote: {
      text: 'Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less.',
      author: 'Tony Siu, Founder',
    },
    press: ['Technical.ly', 'Tech Times', 'Int\'l Business Times', 'Rolling Out'],
  },
  // Slide 12 — Next Steps / CTA
  {
    type: 'cta',
    label: 'WHAT\'S NEXT',
    heading: 'Continue the Momentum',
    options: [
      { title: 'Workshop 7: AI for Sales & Marketing', desc: 'Generate a month of content in 2 hours', price: '$3K-$7K' },
      { title: 'Workshop 9: Executive AI Strategy', desc: 'Personalized 90-day AI implementation roadmap', price: '$5K-$15K' },
      { title: 'Custom AI Workflow Sprint', desc: 'Redesign your top 3 workflows to be AI-native', price: '$5K-$10K' },
    ],
    contact: 'tony@codephiladelphia.com  |  codephiladelphia.com',
  },
  // Slide 13 — Thank You
  {
    type: 'closing',
    label: 'THANK YOU',
    heading: 'Go Build Something',
    subtitle: 'Your team just leveled up.\nNow make it permanent.',
    links: [
      'codephiladelphia.com',
      'discord.gg/5Vev8Ur3HX',
      '@philly_codes',
    ],
  },
];

// ── Slide Components ──

function TitleSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>{data.label}</div>
      <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 72, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 24px', lineHeight: 1.1 }}>{data.heading}</h1>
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

function DemoSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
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

const RENDERERS = { title: TitleSlide, stats: StatsSlide, grid: GridSlide, tools: ToolsSlide, numbered: NumberedSlide, demo: DemoSlide, exercise: ExerciseSlide, showcase: ShowcaseSlide, about: AboutSlide, cta: CTASlide, closing: ClosingSlide };

export default function AITeamProductivitySlides() {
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
        {/* Slide Counter */}
        <div style={{ position: 'absolute', bottom: 20, right: 32, fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.textFaint }}>
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </div>
        {/* Progress Bar */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: `${((current + 1) / slides.length) * 100}%`, height: 3, background: BRAND.accent, transition: 'width 0.3s ease' }} />
      </div>
    </>
  );
}
