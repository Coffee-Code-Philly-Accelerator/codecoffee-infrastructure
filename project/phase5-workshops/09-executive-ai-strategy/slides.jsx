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
    label: 'EXECUTIVE BRIEFING',
    heading: 'AI Strategy for the C-Suite',
    subtitle: 'The AI decisions you make in the next 6 months\ndetermine your company\'s survival.',
    footer: 'Code & Coffee Philadelphia  |  Confidential Executive Session  |  2.5 Hours',
  },
  {
    type: 'stats',
    label: 'THE STRATEGIC IMPERATIVE',
    heading: 'The Window Is Closing',
    stats: [
      { value: '72%', label: 'Of Fortune 500 CEOs say AI is their #1 strategic priority for 2025-2026' },
      { value: '40%', label: 'Of current business processes will be AI-augmented by 2027' },
      { value: '2.6x', label: 'Revenue growth advantage for companies with mature AI adoption' },
    ],
    note: 'Source: PwC CEO Survey 2025, McKinsey Global AI Survey, BCG AI Adoption Index',
  },
  {
    type: 'grid',
    label: 'THE AI LANDSCAPE FOR LEADERS',
    heading: 'What You Need to Decide',
    items: [
      { icon: '\uD83C\uDFAF', title: 'Where to Deploy AI First', desc: 'Not everything should be automated. Prioritize by ROI, risk, and organizational readiness.' },
      { icon: '\uD83D\uDCB0', title: 'How to Budget for AI', desc: 'Tool costs, training investment, productivity offsets. Build the business case that passes board scrutiny.' },
      { icon: '\uD83D\uDC65', title: 'How to Bring Your Team Along', desc: 'Change management is 80% of AI adoption. Technology is the easy part.' },
      { icon: '\u26A0', title: 'How to Manage Risk', desc: 'Data security, compliance, accuracy, liability. The guardrails that let you move fast without breaking things.' },
    ],
  },
  {
    type: 'numbered',
    label: 'THE AI MATURITY MODEL',
    heading: 'Where Is Your Organization Today?',
    items: [
      { num: 'L1', title: 'EXPLORING', desc: 'Individual employees experimenting with ChatGPT. No strategy. No governance. Shadow AI is everywhere.' },
      { num: 'L2', title: 'EXPERIMENTING', desc: 'A few departments piloting AI tools. Some wins, some failures. No standard approach.' },
      { num: 'L3', title: 'SCALING', desc: 'AI strategy in place. Standard tools selected. Training underway. Governance framework exists.' },
      { num: 'L4', title: 'TRANSFORMING', desc: 'AI embedded in core workflows. New business models enabled. Competitive advantage achieved.' },
    ],
  },
  {
    type: 'demo',
    label: 'LIVE DEMONSTRATION',
    heading: 'What AI Actually Looks Like in an Organization',
    steps: [
      'Finance: Monthly close report generated in 3 minutes (vs. 8 hours)',
      'Sales: 50 personalized prospect emails drafted in 10 minutes',
      'Operations: Process bottleneck identified from 100K data points in 60 seconds',
      'HR: Policy compliance review across 200 pages in 2 minutes',
      'Marketing: Full month content calendar with drafts in 15 minutes',
    ],
    callout: 'These are not hypotheticals. These are live demonstrations using real tools your teams can use Monday.',
  },
  {
    type: 'exercise',
    label: 'STRATEGIC EXERCISE 1',
    heading: 'AI Opportunity Assessment',
    duration: '20 minutes',
    instructions: [
      'List your organization\'s top 10 highest-cost repetitive processes',
      'Score each on: time consumed (1-5), error frequency (1-5), strategic value if automated (1-5)',
      'Calculate total score -- your top 3 are your AI deployment priorities',
      'For each priority, estimate: annual cost, potential savings, implementation complexity',
      'Discuss with your leadership peers at the table',
    ],
  },
  {
    type: 'exercise',
    label: 'STRATEGIC EXERCISE 2',
    heading: 'Build Your 90-Day AI Roadmap',
    duration: '30 minutes',
    instructions: [
      'Days 1-30: Select 1 pilot project from your top 3. Define success metrics.',
      'Days 31-60: Scale the pilot. Train the team. Measure results.',
      'Days 61-90: Deploy to second use case. Establish AI governance. Report ROI.',
      'Define: Who owns this? What is the budget? What does success look like?',
      'Facilitator will review each roadmap and provide strategic input',
    ],
  },
  {
    type: 'grid',
    label: 'THE RISK FRAMEWORK',
    heading: 'AI Governance for Executives',
    items: [
      { icon: '\uD83D\uDD12', title: 'Data Security', desc: 'What data can touch AI tools? Classification tiers, vendor security reviews, local vs. cloud processing.' },
      { icon: '\u2696', title: 'Compliance', desc: 'Industry regulations, data privacy laws, audit trails. Build compliance into the workflow from day one.' },
      { icon: '\u2705', title: 'Accuracy & Quality', desc: 'Human-in-the-loop validation. Error rates and thresholds. When to trust AI and when to verify.' },
      { icon: '\uD83D\uDCC4', title: 'Policy & Governance', desc: 'Acceptable use policies, approved tools list, training requirements, incident response.' },
    ],
  },
  {
    type: 'split',
    label: 'THE COMPETITIVE LANDSCAPE',
    heading: 'Companies That Act vs. Companies That Wait',
    left: {
      title: 'COMPANIES THAT WAIT',
      items: ['Employees using random AI tools with no oversight', 'Competitors shipping faster, hiring smarter', 'Talent leaving for AI-forward organizations', 'Costs rising while competitors\' costs drop', 'Playing catch-up in 18 months'],
    },
    right: {
      title: 'COMPANIES THAT ACT NOW',
      items: ['Structured AI adoption with clear governance', '30-50% productivity gains in first year', 'Top talent attracted by innovation culture', 'Cost advantages compound quarterly', 'Setting the standard competitors chase'],
    },
  },
  {
    type: 'tools',
    label: 'THE ENTERPRISE AI STACK',
    heading: 'Recommended Tools for Your Organization',
    tools: [
      { name: 'Claude (Anthropic)', desc: 'Enterprise-grade AI assistant. SOC 2 compliant. Team plans available. Best for knowledge work, analysis, writing.', price: 'Team plans from $30/user/mo' },
      { name: 'Claude Code', desc: 'AI coding agent for technical teams. Builds tools, processes data, automates workflows from the terminal.', price: '$20/mo per developer' },
      { name: 'Manus AI', desc: 'Autonomous agent for research, analysis, and multi-step projects. Ideal for strategy and competitive intelligence.', price: 'Enterprise pricing' },
    ],
  },
  {
    type: 'numbered',
    label: 'YOUR 90-DAY ROADMAP TEMPLATE',
    heading: 'The Executive Implementation Plan',
    items: [
      { num: '30', title: 'DAYS 1-30: PILOT', desc: 'Select 1 high-impact use case. Assign a champion. Deploy tools. Set baseline metrics. Target: 1 team, 1 workflow, measurable results.' },
      { num: '60', title: 'DAYS 31-60: SCALE', desc: 'Expand to 3 teams. Establish governance policy. Begin training program. Target: documented ROI from pilot, 3 active use cases.' },
      { num: '90', title: 'DAYS 61-90: OPERATIONALIZE', desc: 'AI governance board in place. Standard tools deployed org-wide. Training complete for priority teams. Target: present board-ready ROI report.' },
    ],
  },
  {
    type: 'about',
    label: 'YOUR STRATEGIC PARTNER',
    heading: 'Code & Coffee Philadelphia',
    stats: [
      { value: '3,500+', label: 'Members' },
      { value: '204+', label: 'Events' },
      { value: '12', label: 'Sponsors incl. Google & Anthropic' },
      { value: '$92B', label: 'Philadelphia Tech Ecosystem' },
    ],
    quote: {
      text: 'Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less.',
      author: 'Tony Siu, Founder -- Featured in Technical.ly, Tech Times, IBTimes',
    },
    press: ['Technical.ly', 'Tech Times', 'Int\'l Business Times', 'Rolling Out'],
  },
  {
    type: 'cta',
    label: 'IMPLEMENTATION SUPPORT',
    heading: 'Continue with Code & Coffee',
    options: [
      { title: 'Custom AI Workflow Sprint', desc: 'Redesign your top 3 workflows to be AI-native', price: '$5K-$10K' },
      { title: 'Team Productivity Workshop', desc: 'Your teams build automations hands-on', price: '$2K-$5K' },
      { title: 'Ongoing Advisory Retainer', desc: 'Monthly strategy sessions + implementation support', price: 'Custom' },
    ],
    contact: 'tony@codephiladelphia.com  |  codephiladelphia.com',
  },
  {
    type: 'closing',
    label: 'THE DECISION IS YOURS',
    heading: 'Act in 90 Days or Catch Up in 18 Months',
    subtitle: 'Your roadmap is ready.\nYour team is waiting for the signal.',
    links: ['codephiladelphia.com', 'tony@codephiladelphia.com'],
  },
];

// ── Renderers ──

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

function NumberedSlide({ data }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>{data.label}</div>
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {data.items.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 24, background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700, color: BRAND.accent, minWidth: 60 }}>{item.num}</div>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 6, letterSpacing: 1.5, textTransform: 'uppercase' }}>{item.title}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, lineHeight: 1.6 }}>{item.desc}</div>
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
      <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px' }}>{data.heading}</h2>
      <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 32 }}>
        {data.steps.map((step, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: i < data.steps.length - 1 ? 18 : 0 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, minWidth: 24 }}>{i + 1}.</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: BRAND.text }}>{step}</div>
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
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: '#F44336', letterSpacing: 2, marginBottom: 20 }}>{data.left.title}</div>
          {data.left.items.map((item, i) => (
            <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, marginBottom: 14, paddingLeft: 16, borderLeft: `2px solid rgba(244,67,54,0.4)` }}>{item}</div>
          ))}
        </div>
        <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 28 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: '#4CAF50', letterSpacing: 2, marginBottom: 20 }}>{data.right.title}</div>
          {data.right.items.map((item, i) => (
            <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.text, marginBottom: 14, paddingLeft: 16, borderLeft: `2px solid rgba(76,175,80,0.6)` }}>{item}</div>
          ))}
        </div>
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
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.textFaint, marginLeft: 24, whiteSpace: 'nowrap', textAlign: 'right' }}>{tool.price}</div>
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
      <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 56, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 20px', lineHeight: 1.2 }}>{data.heading}</h1>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 20, color: BRAND.textMuted, whiteSpace: 'pre-line', lineHeight: 1.6, marginBottom: 48 }}>{data.subtitle}</p>
      <div style={{ display: 'flex', gap: 32 }}>
        {data.links.map((link, i) => (
          <div key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.accent, letterSpacing: 1 }}>{link}</div>
        ))}
      </div>
    </div>
  );
}

const RENDERERS = { title: TitleSlide, stats: StatsSlide, grid: GridSlide, numbered: NumberedSlide, demo: DemoSlide, exercise: ExerciseSlide, split: SplitSlide, tools: ToolsSlide, about: AboutSlide, cta: CTASlide, closing: ClosingSlide };

export default function ExecutiveAIStrategySlides() {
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
