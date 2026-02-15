# Post-Event Email: Building with AI Agents

**Subject:** Your Agent System Code + Advanced Resources

**From:** Code & Coffee Philadelphia <workshops@codephilly.com>

---

Dear {{FIRST_NAME}},

You just built a multi-agent system from scratch. That puts you in a very small group of developers who have actually shipped agent orchestration code. Here is everything you need to keep building.

## Your Workshop Deliverables

### Code & Templates
1. **Complete workshop repository** -- Your finished multi-agent pipeline code, plus the reference implementation: {{REPO_URL}}
2. **Agent configuration templates** -- Reusable configs for Research, Writer, Editor, and Orchestrator agents
3. **Quality gate library** -- Pre-built validation functions for common agent output types
4. **Orchestrator boilerplate** -- Drop-in orchestrator pattern code for Pipeline, Debate, and Worker patterns

### Reference Materials
5. **Slide deck** (PDF) -- All presentation slides
6. **7 Principles of Agent Design** -- Printable reference card
7. **Multi-Agent Pattern Catalog** -- Detailed guide to Orchestrator-Worker, Pipeline, and Debate patterns with code examples
8. **Cost estimation spreadsheet** -- Model your agent system costs based on token usage and API calls

## What You Built Today (Recap)

```
Topic Input
    |
[Research Agent] -- Gathers 5+ sources, produces research brief
    |
[Outline Agent] -- Structures findings into content plan
    |
[Draft Agent] -- Writes complete first draft
    |        ^
    v        |
[Edit Agent] -- Reviews draft, quality gate (score >= 7)
    |           If score < 7: sends back with specific edits
    |           Max 3 iterations
    v
[Format Agent] -- Prepares for publishing
    |
Published Output
```

## Next Steps: Keep Building

### Extend Your System
- Add a **SEO Agent** that optimizes titles, meta descriptions, and keyword density
- Build a **Social Media Agent** that generates platform-specific snippets from the final article
- Implement **parallel execution** for the Research Agent (multiple search queries simultaneously)
- Add **persistent memory** so your agents learn from previous runs

### Apply the Patterns to Your Work
Think about what you told us you wanted to build:

> "{{AGENT_INTEREST}}"

The patterns you learned today (Orchestrator-Worker, Pipeline, Debate) can be applied to virtually any workflow. The key questions:
1. What are the distinct stages?
2. What quality gates belong between each stage?
3. Where does a human need to review?

### Join the Agent Builders Community
We have created a dedicated Discord channel for workshop alumni: **#agent-builders** on discord.gg/5Vev8Ur3HX. Share what you are building, get feedback, and collaborate.

### Office Hours
Biweekly agent architecture office hours for workshop alumni. Bring your agent system design for feedback. Schedule: {{OFFICE_HOURS_LINK}}

## Advanced Resources

- **Anthropic's Agent Design Patterns** -- Official documentation on building with Claude Code sub-agents
- **SuperClaude** -- Tony Siu's open-source Claude Code framework on GitHub (the foundation for today's workshop patterns)
- **"Building Effective Agents"** -- Anthropic's research paper on agent reliability and evaluation

## Other Code & Coffee Events You Might Like

- **Claude Code Saturdays** -- Hands-on AI coding every Saturday at Turkish Brew
- **HackerHouse Coding Night** -- Build alongside other developers at the Foundry startup hub
- **AI Hackathon Sprint** (Workshop 20) -- Put your new agent skills to the test in a competitive build sprint

## Feedback

Your feedback shapes future workshops. 3-minute survey: {{SURVEY_LINK}}

---

You have the patterns. You have the code. Now go build agents that build features for you.

**Code & Coffee Philadelphia**
codephilly.com | phillycodes.rsvp | @philly_codes

---

*Code & Coffee Philadelphia operates under fiscal sponsorship of The Hack Foundation (EIN 81-2908499).*
