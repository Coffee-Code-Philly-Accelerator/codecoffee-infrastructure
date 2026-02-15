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
  success: '#4CAF50',
  error: '#F44336',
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
        <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 72, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0', lineHeight: 1.1 }}>
          AI Due Diligence<br />for Investors
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, color: BRAND.textMuted, maxWidth: 650, lineHeight: 1.6, margin: '24px 0' }}>
          Every pitch deck claims "AI-powered" -- here is how to separate real innovation from marketing veneer.
        </p>
        <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
          {[['$576M', 'Philly AI Funding 2024'], ['Top 10', 'VC Market (PitchBook)'], ['3,500+', 'Community Members']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: BRAND.accent }}>{val}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: BRAND.textMuted, marginTop: 4, letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 1 — The Problem
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>THE PROBLEM</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 52, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0', lineHeight: 1.15 }}>
          "AI-Powered" Has Become<br />the New "Blockchain-Enabled"
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 16 }}>
          {[
            { stat: '78%', desc: 'of startups claiming "AI" use basic API wrappers with no proprietary models or data moats' },
            { stat: '$4.6B', desc: 'lost in 2024 on AI investments that failed to deliver on technical claims (CB Insights)' },
            { stat: '3x', desc: 'higher failure rate for AI startups vs. traditional SaaS due to technical debt and data dependency' },
            { stat: '12 min', desc: 'average time a VC partner spends on technical evaluation before committing $2M+ checks' },
          ].map((item, i) => (
            <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700, color: BRAND.accent }}>{item.stat}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, lineHeight: 1.6, marginTop: 8 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 2 — What You Will Learn
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>WORKSHOP OUTCOMES</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px 0' }}>
          Leave With a Repeatable Diligence Framework
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { num: '01', title: 'AI Taxonomy', desc: 'Classify any startup into one of 7 AI business model archetypes and assess defensibility' },
            { num: '02', title: 'Technical Red Flags', desc: '23-point checklist to identify fake AI, overfitted demos, and unsustainable architectures' },
            { num: '03', title: 'Data Moat Analysis', desc: 'Evaluate proprietary data assets, feedback loops, and compounding advantages' },
            { num: '04', title: 'Team Assessment', desc: 'Differentiate real ML talent from "prompt engineers" on a founding team' },
            { num: '05', title: 'Unit Economics', desc: 'Model true AI costs: inference, training, data labeling, and compute scaling curves' },
            { num: '06', title: 'Live Deck Tear-Down', desc: 'Apply the full framework to a real anonymized pitch deck as a group exercise' },
          ].map((item) => (
            <div key={item.num} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>{item.num}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 8 }}>{item.title}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 3 — The 7 AI Business Model Archetypes
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 60px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>FRAMEWORK I</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          The 7 AI Business Model Archetypes
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {[
            { tier: 'HIGH DEFENSIBILITY', items: [
              { name: 'Foundation Model', example: 'OpenAI, Anthropic', moat: 'Compute + data + talent', color: BRAND.success },
              { name: 'Vertical AI Platform', example: 'Harvey (legal), Abridge (health)', moat: 'Domain data + workflow lock-in', color: BRAND.success },
            ]},
            { tier: 'MODERATE DEFENSIBILITY', items: [
              { name: 'AI Infrastructure', example: 'Pinecone, Weights & Biases', moat: 'Developer ecosystem + switching cost', color: BRAND.accent },
              { name: 'Data Flywheel', example: 'Scale AI, Snorkel', moat: 'Proprietary labeled data compounds', color: BRAND.accent },
            ]},
            { tier: 'LOW DEFENSIBILITY', items: [
              { name: 'AI-Enhanced SaaS', example: 'Notion AI, Canva Magic', moat: 'Existing user base, not AI itself', color: '#FF9800' },
              { name: 'API Wrapper', example: 'Many YC S23 cos', moat: 'Minimal -- race to bottom', color: BRAND.error },
            ]},
          ].map((group) => (
            <React.Fragment key={group.tier}>
              {group.items.map((item) => (
                <div key={item.name} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, borderLeft: `3px solid ${item.color}` }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.text, marginBottom: 6 }}>{item.name}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.accent, marginBottom: 8 }}>{item.example}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.moat}</div>
                </div>
              ))}
            </React.Fragment>
          ))}
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, borderLeft: `3px solid ${BRAND.error}`, gridColumn: '2 / 4' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.text, marginBottom: 6 }}>AI Services / Consulting</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.accent, marginBottom: 8 }}>Accenture AI, Palantir clones</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.5 }}>People-dependent, linear scaling -- rarely venture-backable</div>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 4 — The 23-Point Red Flag Checklist (Top 8)
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>FRAMEWORK II</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Technical Red Flags: The Critical Eight
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { flag: 'No model card or architecture disclosure', severity: 'CRITICAL', desc: 'If they cannot describe their model architecture, they likely do not have one.' },
            { flag: 'Demo-only AI with no API access', severity: 'CRITICAL', desc: 'Polished demos can mask manual processes behind the curtain.' },
            { flag: 'Single-source training data dependency', severity: 'HIGH', desc: 'One data agreement revoked = entire model invalidated.' },
            { flag: 'No ML engineers on founding team', severity: 'HIGH', desc: 'Outsourced AI development means outsourced competitive advantage.' },
            { flag: 'Claims "proprietary LLM" under $10M raised', severity: 'HIGH', desc: 'Training foundation models requires $50M+ in compute. They are fine-tuning at best.' },
            { flag: 'Accuracy metrics without error analysis', severity: 'MEDIUM', desc: '"99% accuracy" means nothing without false positive/negative breakdowns by segment.' },
            { flag: 'No data pipeline or feedback loop', severity: 'MEDIUM', desc: 'Without production data flowing back into training, the model stagnates on day one.' },
            { flag: 'GPU costs absent from financial model', severity: 'MEDIUM', desc: 'If compute is not in their cost structure, they have not thought about scaling.' },
          ].map((item, i) => (
            <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{
                fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 700, padding: '4px 8px', borderRadius: 4, flexShrink: 0, marginTop: 2,
                background: item.severity === 'CRITICAL' ? 'rgba(244,67,54,0.15)' : item.severity === 'HIGH' ? 'rgba(255,152,0,0.15)' : 'rgba(232,145,58,0.1)',
                color: item.severity === 'CRITICAL' ? BRAND.error : item.severity === 'HIGH' ? '#FF9800' : BRAND.accent,
              }}>
                {item.severity}
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{item.flag}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 5 — Data Moat Analysis Framework
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>FRAMEWORK III</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          The Data Moat Scoring Matrix
        </h2>
        <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 32 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'DM Sans', sans-serif" }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${BRAND.accent}` }}>
                {['Dimension', 'Score 1 (Weak)', 'Score 3 (Moderate)', 'Score 5 (Strong)'].map((h) => (
                  <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: BRAND.accent, fontWeight: 700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Data Exclusivity', 'Public datasets only', 'Licensed + some proprietary', 'Fully proprietary, hard to replicate'],
                ['Feedback Loop', 'No user data captured', 'Manual annotation pipeline', 'Auto-improving from usage'],
                ['Network Effect', 'Data does not improve with users', 'Moderate data compounding', 'Each user makes product better for all'],
                ['Regulatory Barrier', 'No compliance moat', 'Industry-specific handling', 'HIPAA/SOC2/ITAR creates switching cost'],
                ['Data Volume', '<10K samples', '10K-1M labeled samples', '1M+ with continuous growth'],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${BRAND.border}` }}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ padding: '14px 16px', fontSize: 13, color: j === 0 ? BRAND.text : BRAND.textMuted, fontWeight: j === 0 ? 600 : 400, lineHeight: 1.5 }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 20, padding: '16px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}` }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700 }}>SCORING: </span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted }}>
              20-25 = Strong moat (invest) | 13-19 = Moderate (proceed with caution) | 5-12 = Weak (pass or demand pivot)
            </span>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 6 — AI Team Assessment
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>FRAMEWORK IV</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Evaluating the AI Team
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 16 }}>GREEN FLAGS</div>
            {[
              'PhD or published papers in relevant ML subfield',
              'Prior experience shipping ML products to production',
              'GitHub repos showing model training, not just API calls',
              'Technical co-founder who can whiteboard architecture',
              'Experience with MLOps tooling (Kubeflow, MLflow, etc.)',
              'Clear articulation of model limitations and failure modes',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                <span style={{ color: BRAND.success, fontSize: 16, flexShrink: 0, marginTop: 1 }}>+</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.error, fontWeight: 700, marginBottom: 16 }}>RED FLAGS</div>
            {[
              '"AI team" is a single prompt engineer with no ML background',
              'Cannot explain model architecture beyond "we use GPT-4"',
              'No one on team has deployed a model at scale',
              'Outsourced all ML work to contractors or agencies',
              'Confuses fine-tuning with training from scratch',
              'No plan for model evaluation, monitoring, or drift detection',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
                <span style={{ color: BRAND.error, fontSize: 16, flexShrink: 0, marginTop: 1 }}>-</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 24, padding: '16px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}` }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
            <span style={{ color: BRAND.accent, fontWeight: 700 }}>Key Question: </span>
            "Walk me through how your model handles an input it has never seen before." -- The answer reveals everything.
          </span>
        </div>
      </div>
    ),
  },
  // SLIDE 7 — AI Unit Economics
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>FRAMEWORK V</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          The Hidden Costs of AI Startups
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { title: 'Inference Costs', items: ['GPU compute per API call', 'Scales linearly with users', 'Often 40-60% of COGS', 'Compare: SaaS is ~5-10% COGS'], color: BRAND.error },
            { title: 'Training Costs', items: ['Initial model training: $50K-$5M+', 'Fine-tuning cycles: $5K-$50K each', 'Data labeling: $10-$50/hour human', 'Re-training frequency requirements'], color: '#FF9800' },
            { title: 'Hidden Costs', items: ['Data pipeline engineering (2-3 FTEs)', 'Model monitoring & drift detection', 'Compliance & bias auditing', 'Edge case handling (long tail)'], color: BRAND.accent },
          ].map((col) => (
            <div key={col.title} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, borderTop: `3px solid ${col.color}` }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 16 }}>{col.title}</div>
              {col.items.map((item, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 6, paddingLeft: 12, borderLeft: `2px solid ${col.color}30` }}>{item}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700, color: BRAND.accent }}>60-70%</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, marginTop: 4 }}>Typical AI startup gross margin (vs. 80%+ for SaaS)</div>
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700, color: BRAND.accent }}>3-5x</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, marginTop: 4 }}>Higher CAC for AI products due to integration complexity</div>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 8 — Live Exercise: Anonymized Pitch Deck
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>LIVE EXERCISE</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0' }}>
          Tear-Down: "MedAssist AI"
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, marginBottom: 32 }}>
          Anonymized Series A pitch deck. Your job: would you invest $3M at a $30M pre-money valuation?
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>WHAT THEY CLAIM</div>
            {[
              '"Proprietary AI model" for medical diagnosis',
              '"95% accuracy" on pathology images',
              '$500K ARR, growing 30% MoM',
              '3 hospital pilot customers',
              'Team of 12, "4 ML engineers"',
              'Seeking $8M Series A',
            ].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.text, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.accent}30` }}>{item}</div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.error, fontWeight: 700, marginBottom: 16 }}>YOUR DUE DILIGENCE TASKS</div>
            {[
              'Classify: Which archetype is this?',
              'Red Flag Scan: Apply the 23-point checklist',
              'Data Moat: Score their data defensibility (1-25)',
              'Team Check: Evaluate their "4 ML engineers"',
              'Unit Economics: Model their true COGS',
              'Verdict: Invest / Pass / Conditional Term Sheet',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 8, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, fontWeight: 700, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 20, fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textFaint, textAlign: 'center', fontStyle: 'italic' }}>
          20 minutes in small groups, then we reconvene for verdicts
        </div>
      </div>
    ),
  },
  // SLIDE 9 — Using AI Tools for Due Diligence
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>AI-ASSISTED DILIGENCE</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Accelerating Diligence with AI Tools
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { tool: 'Claude Code', use: 'Technical Architecture Review', tasks: ['Parse GitHub repos for code quality signals', 'Analyze dependency graphs and technical debt', 'Evaluate test coverage and CI/CD maturity', 'Reverse-engineer API patterns to assess real AI usage'] },
            { tool: 'Manus AI', use: 'Market & Competitive Analysis', tasks: ['Research competitor landscape autonomously', 'Analyze patent filings for prior art', 'Generate market sizing from multiple data sources', 'Track founder backgrounds across platforms'] },
            { tool: 'Claude Cowork', use: 'Financial Model Validation', tasks: ['Stress-test revenue projections in spreadsheets', 'Compare unit economics to industry benchmarks', 'Flag inconsistencies in financial statements', 'Generate sensitivity analysis automatically'] },
          ].map((item) => (
            <div key={item.tool} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, fontWeight: 700, marginBottom: 4 }}>{item.tool}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.text, marginBottom: 16 }}>{item.use}</div>
              {item.tasks.map((task, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 6, paddingLeft: 12, borderLeft: `2px solid ${BRAND.border}` }}>{task}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 10 — The Diligence One-Pager Template
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>YOUR DELIVERABLE</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          The AI Technical Diligence One-Pager
        </h2>
        <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 36 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {[
              { section: 'AI Classification', content: 'Archetype (1 of 7) + defensibility tier + comparable exits' },
              { section: 'Technical Validity', content: 'Red flag score (X/23) + architecture assessment + demo vs. production gap' },
              { section: 'Data Moat Score', content: 'Matrix score (X/25) + key data asset evaluation + feedback loop status' },
              { section: 'Team Capability', content: 'ML talent depth + production experience + key person risk' },
              { section: 'Unit Economics', content: 'True COGS with compute + margin trajectory + scaling cost curve' },
              { section: 'Investment Thesis', content: 'Invest / Pass / Conditional + key terms + milestones to next round' },
            ].map((item, i) => (
              <div key={i} style={{ paddingBottom: 16, borderBottom: `1px solid ${BRAND.border}` }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 6 }}>{String(i + 1).padStart(2, '0')} {item.section}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6 }}>{item.content}</div>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textFaint, textAlign: 'center', marginTop: 20, fontStyle: 'italic' }}>
          Each participant will complete this one-pager for the exercise deck and receive the template for future use.
        </p>
      </div>
    ),
  },
  // SLIDE 11 — Philadelphia AI Investment Landscape
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>LOCAL CONTEXT</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Philadelphia: The Emerging AI Capital
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 24 }}>
          {[
            { stat: '$576M', label: 'AI startup equity funding in 2024' },
            { stat: '#13', label: 'Global startup ecosystem ranking' },
            { stat: '$92B', label: 'Total tech ecosystem value' },
          ].map((item) => (
            <div key={item.label} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700, color: BRAND.accent }}>{item.stat}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, marginTop: 8, textTransform: 'uppercase', letterSpacing: 1 }}>{item.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>KEY INSTITUTIONS</div>
            {['Ben Franklin Tech Partners -- $5B+ economic impact', 'UPenn -- $10M StartUP Fund for spinouts', 'Pennovation Center -- 70+ companies', 'One Six One Ventures -- local VC partner'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8 }}>{item}</div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>NOTABLE AI STARTUPS</div>
            {['dbt Labs -- 910% growth, data transformation', 'HealthVerity -- healthcare data platform', 'Ghost Robotics -- autonomous quadrupeds', 'Prepin.ai -- C&C community success story'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8 }}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 12 — Key Takeaways
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>KEY TAKEAWAYS</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 40px 0' }}>
          Five Rules for AI Investment
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 700, width: '100%' }}>
          {[
            'If you cannot understand the model architecture, do not write the check.',
            'Data moats compound. API wrappers do not.',
            'The best AI teams talk about failure modes, not just accuracy.',
            'AI unit economics are structurally different from SaaS -- model accordingly.',
            'Use AI tools to diligence AI companies -- it is the fastest way to find the gaps.',
          ].map((rule, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'center', background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: '20px 28px', textAlign: 'left' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: BRAND.accent, flexShrink: 0 }}>{i + 1}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.text, lineHeight: 1.5 }}>{rule}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 13 — Closing / CTA
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(ellipse at 50% 30%, rgba(232,145,58,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>THANK YOU</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 52, fontStyle: 'italic', color: BRAND.text, margin: '0 0 20px 0', lineHeight: 1.15 }}>
          Invest Smarter.<br />Diligence Deeper.
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: BRAND.textMuted, maxWidth: 550, lineHeight: 1.7, marginBottom: 40 }}>
          Your AI Technical Diligence One-Pager template, the 23-point checklist, and the Data Moat Scoring Matrix are included in your workshop materials.
        </p>
        <div style={{ display: 'flex', gap: 32 }}>
          {[['codephilly.com', 'Website'], ['phillycodes.rsvp', 'Events'], ['@philly_codes', 'Instagram']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: BRAND.accent }}>{val}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, textTransform: 'uppercase', color: BRAND.textMuted, marginTop: 4, letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textFaint }}>
          Code & Coffee Philadelphia | The Turkish Brew | 1444 N 7th St, Philadelphia
        </div>
      </div>
    ),
  },
];

export default function AIDueDiligenceSlides() {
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
