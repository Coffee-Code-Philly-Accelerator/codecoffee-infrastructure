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
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>CODE & COFFEE PHILADELPHIA PRESENTS</div>
        <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 64, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0', lineHeight: 1.1 }}>
          AI for Research &<br />Academic Writing
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, color: BRAND.textMuted, maxWidth: 650, lineHeight: 1.6, margin: '24px 0' }}>
          Your literature review should not take 3 months when AI can help in 3 days.
        </p>
        <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
          {[['50+', 'Papers Processed'], ['2.5 Hours', 'Hands-On Session'], ['Complete', 'Lit Review Outline']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: BRAND.accent }}>{val}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: BRAND.textMuted, marginTop: 4, letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 1 — The Research Bottleneck
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>THE PROBLEM</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Academic Research Has a Scaling Problem
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16 }}>
          {[
            { stat: '2.5M', desc: 'New peer-reviewed papers published annually' },
            { stat: '6-12 mo', desc: 'Average time for a thorough literature review' },
            { stat: '72%', desc: 'Of researchers report feeling overwhelmed by volume' },
            { stat: '30%', desc: 'Of a PhD is spent on lit review alone' },
          ].map((item) => (
            <div key={item.desc} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700, color: BRAND.accent }}>{item.stat}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.5, marginTop: 8 }}>{item.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.error, fontWeight: 700, marginBottom: 12 }}>THE MANUAL PROCESS</div>
            {['Search databases for hours', 'Download hundreds of PDFs', 'Read abstracts one by one', 'Take scattered notes', 'Manually categorize themes', 'Write synthesis from memory'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8 }}>{item}</div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 12 }}>THE AI-ASSISTED PROCESS</div>
            {['AI searches across multiple databases simultaneously', 'AI extracts key findings from 50+ papers in minutes', 'AI identifies themes, gaps, and contradictions', 'AI generates structured summaries with citations', 'AI produces a lit review outline with source mapping', 'You refine, verify, and add your scholarly voice'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8 }}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 2 — What You Will Build
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>DELIVERABLES</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Leave With a Research Foundation
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { num: '01', title: 'Paper Database', desc: '50+ papers from your research area, extracted and organized with key findings, methods, and citations', tool: 'Manus AI' },
            { num: '02', title: 'Thematic Analysis', desc: 'AI-identified themes, clusters, and research trends across your paper collection', tool: 'Claude Code' },
            { num: '03', title: 'Gap Analysis', desc: 'Systematic identification of under-researched areas and contradictions in the literature', tool: 'Claude Code' },
            { num: '04', title: 'Annotated Bibliography', desc: 'Structured summaries of each paper with relevance ratings and cross-references', tool: 'Claude Code' },
            { num: '05', title: 'Literature Review Outline', desc: 'Publication-ready outline with sections, arguments, and source assignments', tool: 'Claude Code' },
            { num: '06', title: 'AI Research Workflow', desc: 'Reusable prompt templates and workflows for ongoing research acceleration', tool: 'All Tools' },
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
  // SLIDE 3 — The AI Research Pipeline
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>WORKFLOW</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          The 5-Stage AI Research Pipeline
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {[
            { stage: '01', name: 'Discovery', desc: 'Search across databases, find relevant papers, filter by quality', time: '25 min', color: '#4FC3F7' },
            { stage: '02', name: 'Extraction', desc: 'Pull key findings, methods, samples, and results from each paper', time: '20 min', color: '#81C784' },
            { stage: '03', name: 'Analysis', desc: 'Identify themes, clusters, contradictions, and research gaps', time: '25 min', color: BRAND.accent },
            { stage: '04', name: 'Synthesis', desc: 'Generate annotated bibliography and cross-reference matrix', time: '20 min', color: '#CE93D8' },
            { stage: '05', name: 'Outline', desc: 'Build publication-ready literature review outline with source mapping', time: '20 min', color: '#FFB74D' },
          ].map((item) => (
            <div key={item.stage} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, textAlign: 'center', borderTop: `3px solid ${item.color}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: item.color, marginBottom: 8 }}>{item.stage}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.text, marginBottom: 8 }}>{item.name}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, lineHeight: 1.5, margin: '0 0 12px 0' }}>{item.desc}</p>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.textFaint }}>{item.time}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, padding: '14px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}`, textAlign: 'center' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
            <span style={{ color: BRAND.accent, fontWeight: 700 }}>Important: </span>
            AI accelerates the process. It does not replace your scholarly judgment. You verify, contextualize, and synthesize.
          </span>
        </div>
      </div>
    ),
  },
  // SLIDE 4 — Stage 1: AI-Powered Paper Discovery
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>STAGE 1: DISCOVERY</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Finding 50+ Relevant Papers in Minutes
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>MULTI-DATABASE SEARCH</div>
            {[
              { db: 'Semantic Scholar', strength: 'AI-powered relevance ranking' },
              { db: 'Google Scholar', strength: 'Broadest coverage, citation tracking' },
              { db: 'arXiv', strength: 'Pre-prints, cutting-edge CS/ML/Physics' },
              { db: 'PubMed', strength: 'Biomedical and life sciences' },
              { db: 'SSRN', strength: 'Social sciences, economics, law' },
              { db: 'IEEE Xplore', strength: 'Engineering and computing' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: BRAND.text }}>{item.db}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted }}>{item.strength}</span>
              </div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 16 }}>AI SEARCH STRATEGIES</div>
            {[
              'Semantic search: find papers by concept, not just keywords',
              'Citation chaining: follow references forward and backward',
              'Author tracking: find all work by key researchers',
              'Recency weighting: prioritize recent publications',
              'Quality filtering: venue ranking, citation count, h-index',
              'Cross-disciplinary: find relevant work in adjacent fields',
            ].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.success}30` }}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 5 — Stage 2-3: Extraction & Analysis
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>STAGES 2-3: EXTRACTION & ANALYSIS</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          From Papers to Patterns
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>STRUCTURED EXTRACTION</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 16 }}>For each paper, AI extracts:</p>
            <pre style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.textFaint, background: 'rgba(245,240,235,0.03)', padding: 16, borderRadius: 8, whiteSpace: 'pre-wrap', margin: 0 }}>{`{
  "title": "...",
  "authors": [...],
  "year": 2025,
  "venue": "NeurIPS",
  "research_question": "...",
  "methodology": "...",
  "sample_size": "...",
  "key_findings": [...],
  "limitations": [...],
  "relevance_score": 8,
  "themes": ["theme1", "theme2"]
}`}</pre>
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>THEMATIC ANALYSIS</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 16 }}>AI identifies across your paper collection:</p>
            {[
              { label: 'Theme Clusters', desc: 'Groups of papers addressing similar questions' },
              { label: 'Methodological Trends', desc: 'Common and emerging research methods' },
              { label: 'Contradictions', desc: 'Papers with conflicting findings' },
              { label: 'Research Gaps', desc: 'Questions no one has answered yet' },
              { label: 'Consensus Points', desc: 'Findings replicated across multiple studies' },
              { label: 'Citation Networks', desc: 'Which papers are foundational vs. peripheral' },
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: BRAND.text }}>{item.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 6 — Stage 4-5: Synthesis & Outline
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>STAGES 4-5: SYNTHESIS & OUTLINE</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          From Patterns to Publication-Ready Outline
        </h2>
        <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 32 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 20 }}>SAMPLE LITERATURE REVIEW OUTLINE</div>
          {[
            { section: '1. Introduction', content: 'Research context, scope, objectives, significance', sources: '3-5 foundational papers' },
            { section: '2. Background', content: 'Theoretical framework, key definitions, historical development', sources: '8-12 seminal works' },
            { section: '3. Theme A: [AI-Identified]', content: 'First major theme from thematic analysis, current state of knowledge', sources: '10-15 papers' },
            { section: '4. Theme B: [AI-Identified]', content: 'Second major theme, methodological approaches, key findings', sources: '10-15 papers' },
            { section: '5. Theme C: [AI-Identified]', content: 'Third theme or emerging trend, recent developments', sources: '8-12 papers' },
            { section: '6. Contradictions & Debates', content: 'Conflicting findings, methodological disagreements, ongoing debates', sources: '5-8 papers' },
            { section: '7. Research Gaps', content: 'Identified gaps, unanswered questions, future directions', sources: 'Cross-referenced' },
            { section: '8. Conclusion', content: 'Summary of landscape, implications for your research, positioning', sources: 'Synthesis' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 1fr 140px', gap: 16, padding: '12px 0', borderBottom: i < 7 ? `1px solid ${BRAND.border}` : 'none', alignItems: 'center' }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.text }}>{item.section}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted }}>{item.content}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.accent, textAlign: 'right' }}>{item.sources}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 7 — Academic Integrity
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>ETHICS</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          AI and Academic Integrity
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 16 }}>APPROPRIATE USE</div>
            {[
              'Literature search and discovery acceleration',
              'Structured extraction of paper metadata',
              'Identifying themes and patterns across papers',
              'Generating summaries for personal comprehension',
              'Outlining and organizing your review structure',
              'Grammar and clarity editing of YOUR writing',
              'Citation formatting and consistency checking',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                <span style={{ color: BRAND.success, flexShrink: 0, marginTop: 2 }}>+</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.error, fontWeight: 700, marginBottom: 16 }}>INAPPROPRIATE USE</div>
            {[
              'Submitting AI-generated text as your own writing',
              'Fabricating citations or paper summaries',
              'Replacing your critical analysis with AI output',
              'Ignoring your institution\'s AI use policy',
              'Not disclosing AI assistance per journal guidelines',
              'Using AI to bypass the intellectual work of synthesis',
              'Trusting AI summaries without verifying against source',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                <span style={{ color: BRAND.error, flexShrink: 0, marginTop: 2 }}>-</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 20, padding: '14px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}`, textAlign: 'center' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
            <span style={{ color: BRAND.accent, fontWeight: 700 }}>Golden Rule: </span>
            AI is your research assistant, not your co-author. Always verify, always cite, always add YOUR scholarly insight.
          </span>
        </div>
      </div>
    ),
  },
  // SLIDE 8 — AI Writing Enhancement
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>WRITING</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          AI-Enhanced Academic Writing
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { title: 'Structural Editing', tasks: ['Evaluate argument flow and coherence', 'Identify logical gaps in reasoning', 'Suggest paragraph reordering', 'Check section transitions', 'Verify claim-evidence alignment'], when: 'After first draft' },
            { title: 'Clarity & Precision', tasks: ['Simplify complex sentences', 'Eliminate jargon where unnecessary', 'Strengthen topic sentences', 'Improve passive-to-active voice ratio', 'Ensure consistent terminology'], when: 'During revision' },
            { title: 'Citation & Formatting', tasks: ['Verify citation format (APA, MLA, Chicago)', 'Check for missing citations', 'Ensure bibliography consistency', 'Format tables and figures', 'Check journal submission requirements'], when: 'Final polish' },
          ].map((item) => (
            <div key={item.title} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: BRAND.accent, letterSpacing: 1, marginBottom: 16 }}>{item.when}</div>
              {item.tasks.map((task, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.accent}20` }}>{task}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 9 — C&C Research Community
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>COMMUNITY</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          A Research Community That Meets Weekly
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            {[
              { name: 'Diffusion Paper Reading Group', schedule: 'Wednesdays, 8-9pm EST, Discord', desc: 'Weekly deep-dives into ML/AI research papers' },
              { name: 'AI Paper Discussion Sessions', schedule: 'Biweekly, Discord + In-Person', desc: 'Extended discussions on foundational and emerging AI research' },
              { name: 'Statistical/Data Science Talks', schedule: 'Various, Online', desc: 'Presentations on statistical methods and data science' },
            ].map((event) => (
              <div key={event.name} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{event.name}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.accent, marginBottom: 8 }}>{event.schedule}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>{event.desc}</div>
              </div>
            ))}
          </div>
          <div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>BY THE NUMBERS</div>
              {[['3,500+', 'Community members'], ['204+', 'Events hosted'], ['12+', 'Weekly events'], ['4.7 stars', '331 reviews on Meetup']].map(([stat, label]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: BRAND.accent }}>{stat}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted }}>{label}</span>
                </div>
              ))}
            </div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.7, fontStyle: 'italic' }}>
                "As I am ramping up, relearning, and this whole AI thing exploded while I was AFK, it has been extremely rewarding to be a participant here."
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: BRAND.text, marginTop: 8 }}>-- Jason Cox, Career Comeback</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 10 — Closing
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(ellipse at 50% 30%, rgba(232,145,58,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>YOUR LITERATURE REVIEW STARTS NOW</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 52, fontStyle: 'italic', color: BRAND.text, margin: '0 0 20px 0', lineHeight: 1.15 }}>
          Research Smarter.<br />Publish Faster.
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: BRAND.textMuted, maxWidth: 550, lineHeight: 1.7, marginBottom: 32 }}>
          Your paper database, thematic analysis, gap analysis, annotated bibliography, and literature review outline are in your workshop folder. The hard part -- your scholarly contribution -- is up to you.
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

export default function AIResearchWritingSlides() {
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
        <div style={{ position: 'absolute', bottom: 24, left: 32, fontFamily: "'Space Mono', monospace", fontSize: 10, color: BRAND.textFaint, letterSpacing: 2, textTransform: 'uppercase' }}>Code & Coffee Philadelphia</div>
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
