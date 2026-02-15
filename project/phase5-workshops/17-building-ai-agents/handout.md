# Building with AI Agents -- Participant Handout

**Code & Coffee Philadelphia | Workshop WS-017**
**The Turkish Brew | 1444 N 7th St, Philadelphia, PA 19122**

---

## Agent Architecture: The Core Loop

Every AI agent operates on the same fundamental cycle:

```
PERCEIVE --> REASON --> ACT --> REMEMBER --> REPEAT
    |           |        |         |
  Inputs     Planning   Tools    Context
  Context    Strategy   Code     History
  State      Decisions  APIs     Outcomes
```

**What separates an agent from a chatbot:** The agent completes the entire loop autonomously, making decisions at each step based on previous outcomes.

---

## Multi-Agent Orchestration Patterns

### Pattern 1: Orchestrator-Worker

```
         [Orchestrator]
        /      |       \
  [Worker A] [Worker B] [Worker C]
```

- **Best for:** Complex projects with clear task boundaries
- **Example:** Full-stack app: backend agent + frontend agent + testing agent
- **Key design:** Orchestrator decomposes task, assigns to specialists, aggregates results
- **Risk:** Orchestrator bottleneck if task decomposition is poor

### Pattern 2: Pipeline / Chain

```
[Agent A] --> [Agent B] --> [Agent C] --> [Agent D]
```

- **Best for:** Sequential workflows, content creation, data processing
- **Example:** Research > Outline > Draft > Edit > Format
- **Key design:** Quality gates between each stage; structured I/O contracts
- **Risk:** Pipeline stalls if one agent produces poor output

### Pattern 3: Debate / Consensus

```
[Agent A] <--> [Agent B]
      \         /
      [Judge Agent]
```

- **Best for:** Decision-making, code review, strategy selection
- **Example:** 3 agents propose API designs; judge evaluates tradeoffs
- **Key design:** Diverse agent perspectives; clear judging criteria
- **Risk:** Higher cost (multiple proposals generated)

---

## 7 Principles of Effective Agent Design

| # | Principle | Rule |
|---|-----------|------|
| 1 | **Single Responsibility** | Each agent does ONE thing well. No multi-purpose agents. |
| 2 | **Structured I/O** | Agents communicate via JSON schemas, never free text between stages. |
| 3 | **Quality Gates** | Never pass output to the next agent without validation. |
| 4 | **Graceful Degradation** | If an agent fails, the system degrades gracefully -- not catastrophically. |
| 5 | **Human Checkpoints** | Insert human review at high-stakes decision points. |
| 6 | **Observability First** | Log every agent input and output. You cannot debug what you cannot see. |
| 7 | **Cost Awareness** | Every agent call costs tokens. Design for efficiency. Cache and batch. |

---

## Agent Configuration Template

Use this template when defining any new agent:

```json
{
  "name": "AgentName",
  "role": "One-sentence description of what this agent does",
  "system_prompt": "Detailed instructions for the agent's behavior",
  "tools": ["list", "of", "available", "tools"],
  "input_schema": {
    "required_field": "type and description",
    "optional_field": "type and description"
  },
  "output_schema": {
    "result": "type and description",
    "metadata": "type and description"
  },
  "quality_gate": {
    "criteria": "What must be true for output to pass",
    "min_score": 7,
    "max_retries": 3
  },
  "error_handling": {
    "on_failure": "retry | skip | escalate",
    "fallback": "What to do if all retries fail"
  }
}
```

---

## The Content Pipeline We Built Today

### Agent 1: Research Agent

```
Input:  { topic: string, audience: string }
Output: { sources: Source[], key_facts: string[], summary: string }
Gate:   min 5 sources, all with URLs
Tool:   Manus AI (web search + synthesis)
```

### Agent 2: Outline Agent

```
Input:  { research_brief: ResearchBrief }
Output: { sections: Section[], estimated_word_count: number }
Gate:   3-7 sections, logical flow
Tool:   Claude Code
```

### Agent 3: Draft Agent

```
Input:  { research_brief: ResearchBrief, outline: Outline }
Output: { draft: string, word_count: number, citations: string[] }
Gate:   all sources cited, matches outline structure
Tool:   Claude Code
```

### Agent 4: Edit Agent

```
Input:  { draft: string }
Output: { score: 1-10, issues: Issue[], rewrite_needed: boolean, edits: Edit[] }
Gate:   score >= 7 to pass; if < 7, sends back to Draft with edits
Tool:   Claude Code
Loop:   Draft <-> Edit, max 3 iterations
```

### Agent 5: Format Agent

```
Input:  { final_draft: string, platform: string }
Output: { formatted: string, meta: MetaData, social_snippets: string[] }
Gate:   valid HTML/markdown, meta description present
Tool:   Claude Cowork
```

### Orchestrator

```javascript
async function runContentPipeline(topic, audience) {
  // Phase 1: Research
  const research = await researchAgent.run({ topic, audience });
  validateQualityGate(research, 'research');

  // Phase 2: Outline
  const outline = await outlineAgent.run({ research_brief: research });
  validateQualityGate(outline, 'outline');

  // Phase 3: Draft + Edit Loop
  let draft = await draftAgent.run({ research_brief: research, outline });
  for (let i = 0; i < 3; i++) {
    const review = await editAgent.run({ draft: draft.content });
    logAgentOutput('edit', review);
    if (review.score >= 7) break;
    draft = await draftAgent.rewrite({ draft: draft.content, edits: review.edits });
  }

  // Phase 4: Format
  const final = await formatAgent.run({ final_draft: draft.content, platform: 'web' });
  return final;
}
```

---

## Common Agent Failure Modes (and How to Fix Them)

| Failure Mode | Symptom | Fix |
|-------------|---------|-----|
| Cascading hallucination | Each agent amplifies errors from the previous one | Add quality gates with fact-checking between stages |
| Infinite loop | Edit agent never gives score >= 7 | Set max_retries and a fallback (accept best attempt) |
| Context overflow | Agent receives too much input, loses track | Summarize intermediate outputs before passing to next agent |
| Schema drift | Agent outputs valid JSON but wrong structure | Validate output against schema before passing forward |
| Cost explosion | Pipeline costs $5 per run | Cache research results; reduce max retries; use smaller models for simple agents |
| Stale context | Agent uses outdated information from earlier in pipeline | Pass timestamps; re-fetch if data is older than threshold |

---

## Cost Estimation Reference

| Operation | Approximate Cost |
|-----------|-----------------|
| Claude Code (Sonnet) per 1K input tokens | $0.003 |
| Claude Code (Sonnet) per 1K output tokens | $0.015 |
| Claude Code (Opus) per 1K input tokens | $0.015 |
| Claude Code (Opus) per 1K output tokens | $0.075 |
| Typical Research Agent call | $0.05 - $0.20 |
| Typical Draft Agent call | $0.10 - $0.50 |
| Typical Edit Agent call | $0.05 - $0.15 |
| Full pipeline run (5 agents + retries) | $0.50 - $2.00 |

**Cost optimization tips:**
- Use Sonnet for routine agents, Opus for complex reasoning
- Cache research results for repeated topics
- Limit context window: pass summaries, not full documents
- Set aggressive quality gates early to fail fast

---

## Extension Ideas

After the workshop, try building these agent systems:

1. **Code Review Pipeline:** PR analysis agent > Security audit agent > Style check agent > Summary agent
2. **Customer Support Triage:** Classification agent > Research agent > Draft response agent > Escalation agent
3. **Data Analysis Pipeline:** Data fetcher agent > Cleaner agent > Analysis agent > Visualization agent > Report agent
4. **Hiring Pipeline:** Resume parser agent > Skills matcher agent > Interview question agent > Evaluation agent

---

## Resources

- **Workshop Repo:** {{REPO_URL}}
- **Discord:** discord.gg/5Vev8Ur3HX (#agent-builders channel)
- **Claude Code Docs:** docs.anthropic.com
- **SuperClaude Framework:** github.com/TonySiu (Tony Siu's agent framework)
- **Office Hours:** Biweekly, schedule at {{OFFICE_HOURS_LINK}}

---

*Prepared by Code & Coffee Philadelphia | codephilly.com | phillycodes.rsvp*
*3,500+ members | 204+ events | Powered by Anthropic*
