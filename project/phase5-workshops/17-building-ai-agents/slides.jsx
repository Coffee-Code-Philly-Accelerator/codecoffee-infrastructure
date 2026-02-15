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
        <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 68, fontWeight: 400, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0', lineHeight: 1.1 }}>
          Building with<br />AI Agents
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, color: BRAND.textMuted, maxWidth: 620, lineHeight: 1.6, margin: '24px 0' }}>
          Stop building features -- start building agents that build features for you.
        </p>
        <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
          {[['3 Hours', 'Hands-On Build'], ['Multi-Agent', 'Working System'], ['Claude Code', 'Manus AI + More']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: BRAND.accent }}>{val}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: BRAND.textMuted, marginTop: 4, letterSpacing: 1 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 1 — The Agent Revolution
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>THE SHIFT</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          From Prompts to Autonomous Systems
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', gap: 0, alignItems: 'center' }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.error, fontWeight: 700, marginBottom: 16 }}>THE OLD WAY</div>
            {['Human writes prompt', 'AI returns single response', 'Human evaluates and iterates', 'Linear, 1:1 interaction', 'Human is the bottleneck'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, lineHeight: 2, paddingLeft: 12, borderLeft: `2px solid ${BRAND.error}30` }}>{item}</div>
            ))}
          </div>
          <div style={{ textAlign: 'center', fontFamily: "'Space Mono', monospace", fontSize: 24, color: BRAND.accent }}>
            {'>'}
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 16 }}>THE AGENT WAY</div>
            {['Human defines objective', 'Agent decomposes into tasks', 'Sub-agents execute in parallel', 'Agents self-evaluate and retry', 'Human reviews final output'].map((item, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.textMuted, lineHeight: 2, paddingLeft: 12, borderLeft: `2px solid ${BRAND.success}30` }}>{item}</div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 24, textAlign: 'center', fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.accent, fontWeight: 600 }}>
          The difference: agents complete entire workflows, not just individual tasks.
        </div>
      </div>
    ),
  },
  // SLIDE 2 — Agent Architecture 101
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>ARCHITECTURE</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Anatomy of an AI Agent
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16 }}>
          {[
            { layer: 'PERCEPTION', desc: 'Inputs, context, environment sensing', components: ['File system access', 'API responses', 'User instructions', 'Previous outputs'], color: '#4FC3F7' },
            { layer: 'REASONING', desc: 'Planning, decomposition, decision-making', components: ['Task breakdown', 'Priority ordering', 'Strategy selection', 'Error analysis'], color: BRAND.accent },
            { layer: 'ACTION', desc: 'Tool use, code execution, file I/O', components: ['Code writing', 'Command execution', 'API calls', 'File operations'], color: BRAND.success },
            { layer: 'MEMORY', desc: 'Context persistence, learning from outcomes', components: ['Conversation history', 'Task results', 'Error patterns', 'User preferences'], color: '#CE93D8' },
          ].map((item) => (
            <div key={item.layer} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, borderTop: `3px solid ${item.color}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: item.color, fontWeight: 700, marginBottom: 4 }}>{item.layer}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, marginBottom: 16, lineHeight: 1.5 }}>{item.desc}</div>
              {item.components.map((comp, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textFaint, lineHeight: 1.8, paddingLeft: 10, borderLeft: `2px solid ${item.color}30` }}>{comp}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, padding: '12px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}`, textAlign: 'center' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
            <span style={{ color: BRAND.accent, fontWeight: 700 }}>Key insight: </span>
            The loop (Perceive {'>'} Reason {'>'} Act {'>'} Remember {'>'} Repeat) is what separates agents from chatbots.
          </span>
        </div>
      </div>
    ),
  },
  // SLIDE 3 — Multi-Agent Patterns
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>PATTERNS</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Multi-Agent Orchestration Patterns
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { name: 'Orchestrator-Worker', diagram: 'Boss Agent\n  |\n[A] [B] [C]', desc: 'A central agent delegates tasks to specialized sub-agents. Each worker has a narrow expertise. Best for: complex projects with clear task boundaries.', example: 'Build a full-stack app: one agent writes backend, one writes frontend, one writes tests.' },
            { name: 'Pipeline / Chain', diagram: 'A -> B -> C -> D', desc: 'Each agent processes output from the previous one. Sequential, with quality checks at each stage. Best for: content creation, data processing.', example: 'Research agent -> Draft agent -> Edit agent -> Format agent.' },
            { name: 'Debate / Consensus', diagram: 'A <-> B\n  \\|/\n Judge', desc: 'Multiple agents propose solutions, then a judge agent selects the best one. Best for: decision-making, code review, strategy.', example: 'Three agents propose API designs. A judge agent evaluates tradeoffs and selects the winner.' },
          ].map((item) => (
            <div key={item.name} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 15, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>{item.name}</div>
              <pre style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.textFaint, background: 'rgba(245,240,235,0.03)', padding: 12, borderRadius: 8, marginBottom: 16, whiteSpace: 'pre', textAlign: 'center' }}>{item.diagram}</pre>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, margin: '0 0 12px 0' }}>{item.desc}</p>
              <div style={{ padding: '10px 12px', background: 'rgba(232,145,58,0.06)', borderRadius: 6, border: `1px solid ${BRAND.borderHover}` }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted }}>
                  <span style={{ color: BRAND.accent, fontWeight: 600 }}>Example: </span>{item.example}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 4 — The AI Tool Stack
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>TOOL STACK</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Today's Agent Building Toolkit
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { tool: 'Claude Code', role: 'The Builder Agent', capabilities: ['Reads and writes code autonomously', 'Executes terminal commands', 'Uses sub-agents for complex tasks', 'Full git workflow integration', 'Understands entire codebases'], price: '$20/mo (Max) or $200/mo (standalone)', highlight: true },
            { tool: 'Manus AI', role: 'The Research Agent', capabilities: ['Autonomous multi-step workflows', 'Web browsing and data gathering', 'Document creation and analysis', 'Can execute without supervision', 'Connects to external services'], price: 'Usage-based pricing', highlight: false },
            { tool: 'Claude Cowork', role: 'The Desktop Agent', capabilities: ['Controls desktop applications', 'Automates file management', 'Works with spreadsheets and docs', 'Non-developer friendly', 'Visual workflow automation'], price: 'Included with Pro/Max plans', highlight: false },
          ].map((item) => (
            <div key={item.tool} style={{ background: BRAND.bgCard, border: `1px solid ${item.highlight ? BRAND.borderHover : BRAND.border}`, borderRadius: 14, padding: 28, position: 'relative' }}>
              {item.highlight && <div style={{ position: 'absolute', top: -1, left: 20, right: 20, height: 3, background: BRAND.accent, borderRadius: '0 0 3px 3px' }} />}
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, color: BRAND.accent, fontWeight: 700, marginBottom: 4 }}>{item.tool}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.text, fontWeight: 600, marginBottom: 16 }}>{item.role}</div>
              {item.capabilities.map((cap, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.8, paddingLeft: 12, borderLeft: `2px solid ${BRAND.border}` }}>{cap}</div>
              ))}
              <div style={{ marginTop: 16, fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.textFaint }}>{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 5 — What We Are Building Today
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>THE BUILD</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 48, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0' }}>
          Building a Content Pipeline Agent System
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 32, maxWidth: 700 }}>
          A multi-agent system that takes a topic and produces a researched, written, edited, and formatted blog post -- with each stage handled by a specialized agent.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {[
            { step: '01', agent: 'Research Agent', tool: 'Manus AI', task: 'Gathers sources, extracts key facts, produces research brief' },
            { step: '02', agent: 'Outline Agent', tool: 'Claude Code', task: 'Creates structured outline from research brief' },
            { step: '03', agent: 'Draft Agent', tool: 'Claude Code', task: 'Writes full draft following outline + research' },
            { step: '04', agent: 'Edit Agent', tool: 'Claude Code', task: 'Reviews for clarity, accuracy, tone. Suggests revisions.' },
            { step: '05', agent: 'Format Agent', tool: 'Claude Cowork', task: 'Formats for web, creates social snippets, schedules' },
          ].map((item) => (
            <div key={item.step} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, textAlign: 'center' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700, color: BRAND.accent, marginBottom: 8 }}>{item.step}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{item.agent}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: BRAND.accent, marginBottom: 12, letterSpacing: 1 }}>{item.tool}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.task}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20, gap: 8 }}>
          {[0,1,2,3].map((i) => (
            <div key={i} style={{ width: 40, height: 2, background: BRAND.accent, opacity: 0.5 }} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 12, fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textFaint }}>
          Each agent passes structured output to the next. The orchestrator monitors quality at every step.
        </div>
      </div>
    ),
  },
  // SLIDE 6 — Build Phase 1: Research Agent
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>BUILD PHASE 1</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Building the Research Agent
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>AGENT DEFINITION</div>
              <pre style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.textMuted, lineHeight: 1.8, margin: 0, whiteSpace: 'pre-wrap' }}>{`{
  name: "ResearchAgent",
  role: "Gather and synthesize information",
  tools: ["web_search", "url_fetch", "summarize"],
  input: "topic + target_audience",
  output: "research_brief.json",
  quality_gate: "min 5 sources, all cited"
}`}</pre>
            </div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 12 }}>KEY CONCEPTS</div>
              {['Structured output schemas', 'Quality gates between agents', 'Error handling and retry logic', 'Source attribution tracking'].map((item, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.8 }}>{item}</div>
              ))}
            </div>
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.success, fontWeight: 700, marginBottom: 12 }}>HANDS-ON: 20 MINUTES</div>
            {[
              { step: '1', task: 'Define the research agent configuration' },
              { step: '2', task: 'Set up the web search tool integration' },
              { step: '3', task: 'Create the output schema (research_brief.json)' },
              { step: '4', task: 'Implement the quality gate: verify 5+ sources' },
              { step: '5', task: 'Test with a sample topic: "AI agents in 2026"' },
              { step: '6', task: 'Review output, iterate on prompt engineering' },
            ].map((item) => (
              <div key={item.step} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start' }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, fontWeight: 700, flexShrink: 0 }}>{item.step}.</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6 }}>{item.task}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // SLIDE 7 — Build Phase 2: Writer + Editor Agents
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>BUILD PHASE 2</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Writer + Editor: The Debate Pattern
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>Draft Agent</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 16 }}>
              Takes the research brief + outline and writes a complete first draft. Optimized for comprehensive coverage.
            </p>
            <pre style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.textFaint, background: 'rgba(245,240,235,0.03)', padding: 12, borderRadius: 8, whiteSpace: 'pre-wrap', margin: 0 }}>{`System: You are a technical writer.
Given: research_brief + outline
Produce: first_draft.md
Rules:
- Cite all sources inline
- Match target audience level
- Include code examples where relevant
- Flag uncertain claims with [VERIFY]`}</pre>
          </div>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: BRAND.accent, fontWeight: 700, marginBottom: 16 }}>Edit Agent</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 16 }}>
              Reviews the draft with a critical eye. Returns structured feedback. Can trigger a rewrite loop.
            </p>
            <pre style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.textFaint, background: 'rgba(245,240,235,0.03)', padding: 12, borderRadius: 8, whiteSpace: 'pre-wrap', margin: 0 }}>{`System: You are a senior editor.
Given: first_draft.md
Produce: edit_review.json
{
  "score": 1-10,
  "issues": [...],
  "rewrite_needed": true/false,
  "specific_edits": [...]
}
If score < 7: trigger rewrite loop`}</pre>
          </div>
        </div>
        <div style={{ marginTop: 20, padding: '16px 20px', background: 'rgba(232,145,58,0.06)', borderRadius: 8, border: `1px solid ${BRAND.borderHover}`, textAlign: 'center' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted }}>
            <span style={{ color: BRAND.accent, fontWeight: 700 }}>The rewrite loop: </span>
            Draft {'>'} Edit {'>'} if score {'<'} 7, back to Draft with specific feedback {'>'} max 3 iterations
          </span>
        </div>
      </div>
    ),
  },
  // SLIDE 8 — Build Phase 3: The Orchestrator
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>BUILD PHASE 3</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          The Orchestrator: Bringing It All Together
        </h2>
        <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 32 }}>
          <pre style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: BRAND.textMuted, lineHeight: 2, margin: 0, whiteSpace: 'pre-wrap' }}>{`// Orchestrator pseudocode
async function runContentPipeline(topic, audience) {
  // Step 1: Research
  const research = await researchAgent.run(topic, audience);
  if (!research.qualityGate.passed) throw new Error("Research insufficient");

  // Step 2: Outline
  const outline = await outlineAgent.run(research.brief);

  // Step 3: Draft + Edit Loop (max 3 iterations)
  let draft = await draftAgent.run(research.brief, outline);
  for (let i = 0; i < 3; i++) {
    const review = await editAgent.run(draft);
    if (review.score >= 7) break;
    draft = await draftAgent.rewrite(draft, review.specific_edits);
  }

  // Step 4: Format + Publish
  const final = await formatAgent.run(draft, { platform: "web" });
  return final;
}`}</pre>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 20 }}>
          {[
            { concept: 'Quality Gates', desc: 'Each agent must pass a quality check before output moves to the next stage' },
            { concept: 'Error Recovery', desc: 'If an agent fails, the orchestrator retries with modified parameters or escalates' },
            { concept: 'Observability', desc: 'Log every agent input/output for debugging and improvement' },
          ].map((item) => (
            <div key={item.concept} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 16 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent, fontWeight: 700, marginBottom: 6 }}>{item.concept}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 9 — Agent Design Principles
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>PRINCIPLES</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          7 Principles of Effective Agent Design
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { num: '01', title: 'Single Responsibility', desc: 'Each agent does ONE thing well. A research agent does not write. A writer does not edit.' },
            { num: '02', title: 'Structured I/O', desc: 'Agents communicate via JSON schemas, not free text. This prevents cascading errors.' },
            { num: '03', title: 'Quality Gates', desc: 'Never pass output to the next agent without validation. Trust but verify.' },
            { num: '04', title: 'Graceful Degradation', desc: 'If an agent fails, the system should degrade gracefully, not crash entirely.' },
            { num: '05', title: 'Human Checkpoints', desc: 'Insert human review at high-stakes decision points. Full autonomy is not always the goal.' },
            { num: '06', title: 'Observability First', desc: 'Log everything. You cannot debug what you cannot see. Agent systems fail in surprising ways.' },
            { num: '07', title: 'Cost Awareness', desc: 'Every agent call costs money. Design for efficiency. Cache when possible. Batch when smart.' },
          ].map((item) => (
            <div key={item.num} style={{ display: 'flex', gap: 16, background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 20, alignItems: 'flex-start' }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: BRAND.accent, flexShrink: 0 }}>{item.num}</div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 10 — Real-World Applications
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20 }}>APPLICATIONS</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 44, fontStyle: 'italic', color: BRAND.text, margin: '0 0 32px 0' }}>
          Where Multi-Agent Systems Win
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            { domain: 'Software Development', agents: 'Architect + Coder + Tester + Reviewer', result: 'Claude Code already uses sub-agents for complex codebases. Tony Siu\'s SuperClaude project builds on this.', impact: '10x development speed' },
            { domain: 'Content & Marketing', agents: 'Researcher + Writer + Editor + Designer', result: 'Automated content pipelines that maintain brand voice across channels.', impact: '50+ pieces per week' },
            { domain: 'Sales & Outreach', agents: 'Prospector + Personalizer + Scheduler + Tracker', result: 'Hyper-personalized outreach at scale with human-quality research.', impact: '5x pipeline generation' },
            { domain: 'Data Analysis', agents: 'Collector + Cleaner + Analyzer + Visualizer', result: 'End-to-end data pipelines that adapt to new data sources.', impact: 'Hours to minutes' },
          ].map((item) => (
            <div key={item.domain} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 24 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{item.domain}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.accent, marginBottom: 12, letterSpacing: 1 }}>{item.agents}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, margin: '0 0 12px 0' }}>{item.result}</p>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: BRAND.success }}>{item.impact}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  // SLIDE 11 — Closing
  {
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(ellipse at 50% 30%, rgba(232,145,58,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 24 }}>YOU BUILT THIS</div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 52, fontStyle: 'italic', color: BRAND.text, margin: '0 0 20px 0', lineHeight: 1.15 }}>
          From Zero to<br />Multi-Agent System
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: BRAND.textMuted, maxWidth: 550, lineHeight: 1.7, marginBottom: 32 }}>
          You now have a working agent pipeline, the patterns to build more, and the principles to build them well. Ship it.
        </p>
        <div style={{ display: 'flex', gap: 24, marginBottom: 40 }}>
          {[['GitHub Repo', 'Template code + examples'], ['Discord', 'Agent builders channel'], ['Office Hours', 'Biweekly agent reviews']].map(([title, desc]) => (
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

export default function BuildingAIAgentsSlides() {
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
