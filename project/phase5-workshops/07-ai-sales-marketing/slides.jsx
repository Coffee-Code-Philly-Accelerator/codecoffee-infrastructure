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
    heading: 'AI for Sales & Marketing Teams',
    subtitle: 'Generate a month of content, prospect emails,\nand sales decks in 2 hours.',
    footer: 'Code & Coffee Philadelphia  |  The Turkish Brew  |  2-3 Hours Hands-On',
  },
  {
    type: 'stats',
    label: 'THE CONTENT CRISIS',
    heading: 'Your Team Is Creating Content the Hard Way',
    stats: [
      { value: '31hrs', label: 'Average weekly hours B2B marketers spend on content creation' },
      { value: '60%', label: 'Of sales reps say creating outreach content is their biggest bottleneck' },
      { value: '3x', label: 'More content needed in 2026 vs. 2023 to maintain market visibility' },
    ],
    note: 'Source: Content Marketing Institute 2025, Salesforce State of Sales',
  },
  {
    type: 'grid',
    label: 'AI-POWERED SALES & MARKETING',
    heading: 'What AI Generates in Minutes',
    items: [
      { icon: '\uD83D\uDCC5', title: 'Content Calendars', desc: '30 days of planned content across all channels, aligned to your strategy and buyer personas' },
      { icon: '\u2709', title: 'Prospect Emails', desc: 'Personalized outreach sequences that reference specific pain points, industries, and trigger events' },
      { icon: '\uD83D\uDCCA', title: 'Sales Decks', desc: 'Customized pitch presentations tailored to each prospect\'s industry, size, and challenges' },
      { icon: '\uD83D\uDCF1', title: 'Social Content', desc: 'LinkedIn posts, tweets, captions, and carousel scripts optimized for engagement' },
    ],
  },
  {
    type: 'tools',
    label: 'YOUR AI TOOLKIT',
    heading: 'Three Tools for Revenue Teams',
    tools: [
      { name: 'Claude Code', desc: 'Build automated pipelines: scrape prospect data, generate personalized emails at scale, create reporting dashboards.', price: '$20/mo' },
      { name: 'Claude Cowork', desc: 'Automate desktop workflows: update CRM, build decks in PowerPoint, format email campaigns directly.', price: 'Included w/ Pro' },
      { name: 'Manus AI', desc: 'Autonomous research: competitor analysis, market sizing, prospect research, trend reports.', price: 'Free tier' },
    ],
  },
  {
    type: 'numbered',
    label: 'THE CONTENT ENGINE',
    heading: 'Build a 30-Day Content Machine',
    items: [
      { num: '01', title: 'STRATEGY INPUT', desc: 'Define your ICP, value props, content pillars, and brand voice in a single prompt.' },
      { num: '02', title: 'CALENDAR GENERATION', desc: 'AI generates 30 days of content: topics, formats, channels, hooks, CTAs.' },
      { num: '03', title: 'CONTENT CREATION', desc: 'Generate Week 1 content right now: posts, emails, scripts, ad copy.' },
      { num: '04', title: 'PERSONALIZATION', desc: 'Customize every piece for your specific audience segments and verticals.' },
    ],
  },
  {
    type: 'demo',
    label: 'LIVE DEMONSTRATION',
    heading: 'Watch: 30 LinkedIn Posts Generated in 4 Minutes',
    steps: [
      'Input: company description, ICP, 3 content pillars, brand voice',
      'Claude generates 30 post concepts with hooks and CTAs',
      'Select top 7 for Week 1 and generate full drafts',
      'Manus AI researches trending topics to refine each post',
      'Claude Cowork schedules them in your social media tool',
    ],
    callout: 'Your marketing team typically spends 15+ hours per week on this.',
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 1',
    heading: 'Build Your Content Calendar',
    duration: '20 minutes',
    instructions: [
      'Open the strategy worksheet and define: ICP, 3 content pillars, brand voice',
      'Feed your strategy into Claude: "Generate a 30-day content calendar..."',
      'Review the calendar -- adjust topics, swap formats, refine for your audience',
      'Select Week 1 content to generate in full during Exercise 2',
      'Bonus: Ask Claude to suggest content tied to upcoming industry events',
    ],
  },
  {
    type: 'exercise',
    label: 'HANDS-ON EXERCISE 2',
    heading: 'Generate Week 1 Content + Prospect Emails',
    duration: '45 minutes',
    instructions: [
      'Pick 3-5 content pieces from your calendar and generate full drafts',
      'Create a 3-email outreach sequence for your top prospect persona',
      'Build a 1-page sales one-pager for your highest-priority product/service',
      'Use Manus AI to research 5 real prospects and personalize your outreach',
      'Review, edit, and polish -- these should be ready to send Monday',
    ],
  },
  {
    type: 'split',
    label: 'BEFORE & AFTER',
    heading: 'The Sales & Marketing AI Stack',
    left: {
      title: 'WITHOUT AI',
      items: ['8-12 hours to plan monthly content', '45 min per prospect email', '4 hours per sales deck', '2 hours per blog post', 'Generic outreach, low response rates'],
    },
    right: {
      title: 'WITH AI',
      items: ['30-day calendar in 10 minutes', '5 minutes per personalized email', '15 minutes per custom deck', '20 minutes per blog post', 'Hyper-personalized, 3-5x response rates'],
    },
  },
  {
    type: 'showcase',
    label: 'TEAM SHOWCASE',
    heading: 'Present Your Content Machine',
    body: 'Each person presents their best output (2 minutes each).',
    prompts: [
      'Show your content calendar',
      'Read your best prospect email',
      'Share your one-pager or deck',
      'What will you ship first on Monday?',
    ],
  },
  {
    type: 'numbered',
    label: '30-DAY REVENUE PLAN',
    heading: 'Your Post-Workshop Playbook',
    items: [
      { num: 'W1', title: 'PUBLISH', desc: 'Post your Week 1 content. Send your first AI-crafted prospect emails. Track open/response rates.' },
      { num: 'W2', title: 'ITERATE', desc: 'Analyze what performed. Use AI to generate Week 2-3 content based on engagement data.' },
      { num: 'W3', title: 'SCALE', desc: 'Train 2 more team members. Build a shared prompt library for your team\'s recurring content needs.' },
      { num: 'W4', title: 'MEASURE', desc: 'Compare this month\'s output volume, quality, and results to last month. Present ROI to leadership.' },
    ],
  },
  {
    type: 'about',
    label: 'WHO WE ARE',
    heading: 'Code & Coffee Philadelphia',
    stats: [
      { value: '3,500+', label: 'Members' },
      { value: '204+', label: 'Events Held' },
      { value: '12', label: 'Sponsors' },
      { value: '4.7\u2605', label: 'Rating' },
    ],
    quote: {
      text: 'Code & Coffee Philly has been instrumental in connecting me with the local startup ecosystem. Events like their pitch competitions have given me real opportunities to test my ideas and build relationships that directly impact my business development.',
      author: 'Oleh Savchuk, Founder of Prepin.ai',
    },
    press: ['Technical.ly', 'Tech Times', 'Int\'l Business Times', 'Rolling Out'],
  },
  {
    type: 'cta',
    label: 'LEVEL UP YOUR TEAM',
    heading: 'Next Steps',
    options: [
      { title: 'Workshop 9: Executive AI Strategy', desc: 'AI roadmap for your leadership team', price: '$5K-$15K' },
      { title: 'Workshop 10: Custom Workflow Sprint', desc: 'Redesign your top 3 workflows as AI-native', price: '$5K-$10K' },
      { title: 'Workshop 8: AI for Finance & Ops', desc: 'Automate 80% of your spreadsheet work', price: '$3K-$7K' },
    ],
    contact: 'tony@codephiladelphia.com  |  codephiladelphia.com',
  },
  {
    type: 'closing',
    label: 'THANK YOU',
    heading: 'Go Ship Something',
    subtitle: 'You have a month of content ready.\nNow hit publish.',
    links: ['codephiladelphia.com', 'discord.gg/5Vev8Ur3HX', '@philly_codes'],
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

const RENDERERS = { title: TitleSlide, stats: StatsSlide, grid: GridSlide, tools: ToolsSlide, numbered: NumberedSlide, demo: DemoSlide, exercise: ExerciseSlide, split: SplitSlide, showcase: ShowcaseSlide, about: AboutSlide, cta: CTASlide, closing: ClosingSlide };

export default function AISalesMarketingSlides() {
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
