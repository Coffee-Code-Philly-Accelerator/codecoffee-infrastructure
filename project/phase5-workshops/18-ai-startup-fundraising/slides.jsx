import React, { useState, useEffect, useCallback } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', error: '#F44336',
};

const slides = [
  // SLIDE 0 — Title
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(ellipse at 50% 30%, rgba(232,145,58,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>
          CODE & COFFEE PHILADELPHIA PRESENTS
        </div>
        <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 64, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0', lineHeight: 1.1 }}>
          AI for Startup<br />Fundraising
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, color: BRAND.textMuted, maxWidth: 650, lineHeight: 1.6, margin: '24px 0' }}>
          Generate your pitch deck, financial model, and investor outreach in one session.
        </p>
        <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
          {[['3 Hours', 'Hands-On Session'], ['Complete', 'Fundraising Package'], ['$576M', 'Philly AI Funding 2024']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: BRAND.accent }}>{val}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: BRAND.textMuted, marginTop: 4, letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 1 — The Founder's Time Problem
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>THE PROBLEM</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Fundraising Should Not Take 6 Months
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.error, fontWeight: 700, marginBottom: 16 }}>WITHOUT AI</div>
            {[
              { task: 'Pitch deck creation', time: '2-4 weeks' },
              { task: 'Financial model', time: '1-3 weeks' },
              { task: 'Investor research', time: '2-4 weeks' },
              { task: 'Personalized outreach', time: '3-6 weeks' },
              { task: 'Follow-up management', time: 'Ongoing' },
            ].map((item) => (
              <div key={item.task} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
                <span>{item.task}</span>
                <span style={{ color: BRAND.error, fontFamily: "'Space Mono', monospace", fontSize: 13 }}>{item.time}</span>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${BRAND.border}`, paddingTop: 12, marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.text }}>Total</span>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: BRAND.error }}>3-6 months</span>
            </div>
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 16 }}>WITH AI (TODAY)</div>
            {[
              { task: 'Pitch deck draft', time: '45 minutes' },
              { task: 'Financial model', time: '30 minutes' },
              { task: 'Investor list (50+)', time: '30 minutes' },
              { task: 'Personalized emails', time: '30 minutes' },
              { task: 'Follow-up sequences', time: '15 minutes' },
            ].map((item) => (
              <div key={item.task} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
                <span>{item.task}</span>
                <span style={{ color: BRAND.success, fontFamily: "'Space Mono', monospace", fontSize: 13 }}>{item.time}</span>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${BRAND.border}`, paddingTop: 12, marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.text }}>Total</span>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: BRAND.success }}>3 hours</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 2 — What You Leave With
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>YOUR DELIVERABLES</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px 0' }}>
          A Complete Fundraising Package
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { num: '01', title: 'Pitch Deck', desc: '10-15 slide investor-ready presentation with narrative arc, market sizing, and competitive positioning', tool: 'Claude Cowork' },
            { num: '02', title: 'Financial Model', desc: '3-year projection with revenue scenarios, unit economics, and burn rate calculations', tool: 'Claude Cowork' },
            { num: '03', title: 'One-Page Executive Summary', desc: 'Concise overview document for email attachments and cold outreach', tool: 'Claude Code' },
            { num: '04', title: 'Investor Target List', desc: '50+ researched investors matched to your stage, sector, and geography', tool: 'Manus AI' },
            { num: '05', title: 'Personalized Outreach Emails', desc: '10 customized cold emails referencing each investor\'s portfolio and thesis', tool: 'Claude Code' },
            { num: '06', title: 'Follow-Up Sequence', desc: '3-email follow-up cadence with timing, subject lines, and value-add content', tool: 'Claude Code' },
          ].map((item) => (
            <div key={item.num} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>{item.num}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, fontWeight: 700, color: BRAND.text, marginBottom: 8 }}>{item.title}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.6, margin: '0 0 12px 0' }}>{item.desc}</p>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: BRAND.accent, letterSpacing: 1 }}>{item.tool}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 3 — The Perfect Pitch Structure
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>FRAMEWORK</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          The 12-Slide Investor Deck Structure
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12 }}>
          {[
            { num: '01', title: 'Hook', time: '30s', note: 'One sentence that makes them lean in' },
            { num: '02', title: 'Problem', time: '60s', note: 'Pain point with data. Who feels this?' },
            { num: '03', title: 'Solution', time: '60s', note: 'Your product. Demo screenshot.' },
            { num: '04', title: 'Market Size', time: '45s', note: 'TAM/SAM/SOM with credible sources' },
            { num: '05', title: 'Traction', time: '60s', note: 'Users, revenue, growth rate' },
            { num: '06', title: 'Business Model', time: '45s', note: 'How you make money. Unit economics.' },
            { num: '07', title: 'Competition', time: '45s', note: 'Honest positioning. Why you win.' },
            { num: '08', title: 'Go-to-Market', time: '45s', note: 'Customer acquisition strategy' },
            { num: '09', title: 'Team', time: '45s', note: 'Why this team for this problem' },
            { num: '10', title: 'Financials', time: '45s', note: '3-year projection summary' },
            { num: '11', title: 'The Ask', time: '30s', note: 'Amount, use of funds, milestones' },
            { num: '12', title: 'Close', time: '15s', note: 'Contact info, memorable closing line' },
          ].map((item) => (
            <div key={item.num} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 10, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.accent, fontWeight: 700 }}>{item.num}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: BRAND.textFaint }}>{item.time}</span>
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.note}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 4 — Build Phase 1: AI Pitch Deck
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>BUILD PHASE 1</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0' }}>
          Generating Your Pitch Deck with AI
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, marginBottom: 24 }}>
          You will provide your startup context. AI will generate the first draft. You will refine with expert feedback.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>YOUR INPUTS (5 min)</div>
            {['Company name and one-line description', 'The problem you solve (who, what, why)', 'Your solution (how it works)', 'Current traction (users, revenue, growth)', 'Founding team backgrounds', 'How much you are raising and why'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.accent}30` }}>{item}</div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 16 }}>AI GENERATES (40 min)</div>
            {['Compelling narrative arc across 12 slides', 'Market sizing with credible data points', 'Competitive positioning matrix', 'Revenue model and unit economics', 'Use-of-funds breakdown', 'Polished slide-by-slide content'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.success}30` }}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 5 — Build Phase 2: Financial Model
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>BUILD PHASE 2</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          AI-Generated Financial Model
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { title: 'Revenue Model', items: ['Pricing tiers and ACV', 'Customer growth assumptions', 'Churn and expansion rates', 'Monthly and annual projections', '3 scenarios: base, bull, bear'] },
            { title: 'Cost Structure', items: ['Headcount plan by function', 'Infrastructure and hosting', 'Sales and marketing spend', 'Burn rate and runway', 'Path to profitability'] },
            { title: 'Key Metrics', items: ['CAC and LTV by channel', 'Gross margin trajectory', 'MRR/ARR growth curves', 'Cash flow projections', 'Break-even analysis'] },
          ].map((col) => (
            <div key={col.title} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 16 }}>{col.title}</div>
              {col.items.map((item, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.accent}20` }}>{item}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, padding: '14px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}`, textAlign: 'center' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
            <span style={{ color: BRAND.accent, fontWeight: 700 }}>Tool: </span>
            Claude Cowork generates an interactive spreadsheet. You adjust assumptions in real-time.
          </span>
        </div>
      </div>
    ),
  },
  // SLIDE 6 — Build Phase 3: Investor Research
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>BUILD PHASE 3</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          AI-Powered Investor Research
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>MANUS AI GENERATES</div>
            {[
              '50+ matched investors based on your stage and sector',
              'Each investor\'s recent investments and check size',
              'Portfolio overlap analysis (who funded your competitors?)',
              'Partner-level contacts with LinkedIn profiles',
              'Investment thesis alignment score (1-10)',
              'Warm introduction paths via mutual connections',
            ].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.accent}30` }}>{item}</div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>LOCAL PHILLY INVESTORS TO KNOW</div>
            {[
              { name: 'Ben Franklin Tech Partners', focus: '$5B+ impact, GO PA Fund ($100M)' },
              { name: 'One Six One Ventures', focus: 'Code & Coffee VC partner' },
              { name: 'Osage Venture Partners', focus: 'Penn-connected, early stage' },
              { name: 'Robin Hood Ventures', focus: 'Angel network, 200+ members' },
              { name: 'Safeguard Scientifics', focus: 'Growth equity, healthcare + tech' },
              { name: 'First Round Capital', focus: 'Seed, strong Philly presence' },
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: 8 }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: BRAND.text }}>{item.name}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted }}>{item.focus}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 7 — Build Phase 4: Outreach Emails
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>BUILD PHASE 4</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Personalized Investor Outreach
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>SAMPLE AI-GENERATED OUTREACH</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8 }}>
              <p style={{ margin: '0 0 12px 0' }}><strong style={{ color: BRAND.text }}>Subject:</strong> [Portfolio fit] -- Solving [problem] for [market] like your investment in [portfolio company]</p>
              <p style={{ margin: '0 0 12px 0' }}>Hi [Name],</p>
              <p style={{ margin: '0 0 12px 0' }}>I noticed your investment in [portfolio company] -- we are tackling the same [market] from the [angle] side. [One-sentence traction proof].</p>
              <p style={{ margin: '0 0 12px 0' }}>[Company] helps [customer] solve [problem] by [solution]. We are at [traction metric] and growing [growth rate].</p>
              <p style={{ margin: '0 0 12px 0' }}>Would 15 minutes work this week? I would love your perspective on [specific question related to their expertise].</p>
              <p style={{ margin: 0 }}>Best,<br />[Name]</p>
            </div>
          </div>
          <div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 12 }}>WHAT MAKES IT WORK</div>
              {['Portfolio-specific reference', 'Concise traction proof', 'Clear value proposition', 'Specific ask (15 min)', 'Ends with a question'].map((item, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.8 }}>{item}</div>
              ))}
            </div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.error, fontWeight: 700, marginBottom: 12 }}>COMMON MISTAKES</div>
              {['Generic "Dear Investor"', 'Wall of text (>150 words)', 'No traction proof', 'Asking for money in email 1', 'No portfolio connection'].map((item, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.8 }}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 8 — C&C Community Success Stories
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>PROOF IT WORKS</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Founders Who Built Here First
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { name: 'Oleh Savchuk', story: 'Used C&C as go-to-market strategy for Prepin.ai. Pitch competitions gave real opportunities to test ideas and build relationships.', tag: 'Startup Founder' },
            { name: 'Chris Crimi', story: 'From solo apartment builder to finding potential co-founders and hosting the first Philly Founder Pitch Competition at Pennovation.', tag: 'Entrepreneur' },
            { name: 'Christian Iosif', story: 'After 3 years of networking, found the only community that actually moves the needle -- discovering blockers and receiving critical feedback.', tag: 'Venture Builder' },
          ].map((item) => (
            <div key={item.name} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{item.name}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: BRAND.accent, letterSpacing: 2, marginBottom: 12 }}>{item.tag}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>"{item.story}"</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, color: BRAND.accent, fontWeight: 700 }}>277 RSVPs at our inaugural Pitch Competition (Jan 2026)</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, marginTop: 4 }}>28 applications, 14 startups pitched, judges from Ben Franklin Tech Partners and Wharton</div>
        </div>
      </div>
    ),
  },
  // SLIDE 9 — Philly Fundraising Landscape
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>LOCAL ECOSYSTEM</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Why Raise in Philadelphia
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16 }}>
          {[
            { stat: '$576M', label: 'AI startup equity funding (2024)', desc: 'Philly is a top AI funding market' },
            { stat: '#13', label: 'Global startup ranking', desc: 'Up 12 spots (Startup Genome)' },
            { stat: 'Top 10', label: 'VC market nationally', desc: 'PitchBook 2025 ranking' },
            { stat: '$10M', label: 'UPenn StartUP Fund', desc: 'For university spinouts' },
          ].map((item) => (
            <div key={item.label} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: BRAND.accent }}>{item.stat}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.text, fontWeight: 600, marginTop: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.label}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, marginTop: 4 }}>{item.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, padding: '16px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}` }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
            <span style={{ color: BRAND.accent, fontWeight: 700 }}>Tony Siu: </span>
            "Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less."
          </span>
        </div>
      </div>
    ),
  },
  // SLIDE 10 — Closing
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(ellipse at 50% 30%, rgba(232,145,58,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>YOUR FUNDRAISING PACKAGE IS READY</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 52, fontStyle: 'italic', color: BRAND.text, margin: '0 0 20px 0', lineHeight: 1.15 }}>
          Now Go Raise<br />Your Round.
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: BRAND.textMuted, maxWidth: 550, lineHeight: 1.7, marginBottom: 32 }}>
          You have a pitch deck, financial model, investor list, and personalized outreach ready to send. The next step is yours.
        </p>
        <div style={{ display: 'flex', gap: 20, marginBottom: 40 }}>
          {[['Founder Fridays', 'Pennovation, 10am-6pm'], ['Pitch Competition', 'Apply at phillycodes.rsvp'], ['Demo Day', 'Showcase your product']].map(([title, desc]) => (
            <div key={title} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: '16px 24px', textAlign: 'center' }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.accent }}>{title}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, marginTop: 4 }}>{desc}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 32 }}>
          {[['codephilly.com', 'Website'], ['phillycodes.rsvp', 'Events'], ['@philly_codes', 'Instagram']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: BRAND.accent }}>{val}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, textTransform: 'uppercase', color: BRAND.textMuted, marginTop: 4, letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function AIStartupFundraisingSlides() {
  const [current, setCurrent] = useState(0);
  const navigate = useCallback((e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); setCurrent((c) => Math.min(c + 1, slides.length - 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setCurrent((c) => Math.max(c - 1, 0)); }
    if (e.key === 'Home') { e.preventDefault(); setCurrent(0); }
    if (e.key === 'End') { e.preventDefault(); setCurrent(slides.length - 1); }
  }, []);
  useEffect(() => { window.addEventListener('keydown', navigate); return () => window.removeEventListener('keydown', navigate); }, [navigate]);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      <div style={{ width: '100vw', height: '100vh', background: BRAND.bg, color: BRAND.text, overflow: 'hidden', position: 'relative', cursor: 'default' }}
        onClick={(e) => { if (e.clientX > window.innerWidth / 2) setCurrent((c) => Math.min(c + 1, slides.length - 1)); else setCurrent((c) => Math.max(c - 1, 0)); }}>
        {slides[current].render()}
        <div style={{ position: 'absolute', bottom: 24, right: 32, fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.textFaint }}>
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </div>
        <div style={{ position: 'absolute', bottom: 24, left: 32, fontFamily: "'Space Mono', monospace", fontSize: 10, color: BRAND.textFaint, letterSpacing: 2, textTransform: 'uppercase' }}>
          Code & Coffee Philadelphia
        </div>
        <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 4 }}>
          {slides.map((_, i) => (
            <div key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
              style={{ width: i === current ? 24 : 6, height: 3, borderRadius: 2, background: i === current ? BRAND.accent : BRAND.textFaint, transition: 'all 0.3s ease', cursor: 'pointer' }} />
          ))}
        </div>
      </div>
    </>
  );
}
