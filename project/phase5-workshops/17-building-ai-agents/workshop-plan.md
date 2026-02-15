# Workshop Plan: Building with AI Agents

## Overview

| Field | Detail |
|-------|--------|
| **Workshop** | Building with AI Agents |
| **Code** | WS-017 |
| **Duration** | 3 hours (180 minutes) |
| **Price** | $3,000 (individual) / $7,000 (team, up to 3 seats) |
| **Capacity** | 15 participants maximum |
| **Audience** | Senior developers, tech leads, CTOs, technical founders |
| **Venue** | The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122 |
| **Setup** | Individual workstations (tables with power, monitors optional), projector |
| **Catering** | Turkish coffee, pastries, energy drinks, water |
| **AI Tools** | Claude Code (primary), Manus AI, Claude Cowork (demos) |

## Pre-Workshop Logistics

### 7 Days Before
- [ ] Send pre-event email with setup instructions
- [ ] Publish workshop starter repo to GitHub
- [ ] Write and test the `npm run verify-setup` script
- [ ] Prepare reference implementation (complete solution for facilitator use)
- [ ] Test WiFi with 15 concurrent laptops running Claude Code

### 48 Hours Before
- [ ] Send reminder email: "Have you run npm run verify-setup?"
- [ ] Prepare troubleshooting guide for common setup issues
- [ ] Confirm catering (Turkish coffee, pastries, energy drinks)
- [ ] Charge backup laptop

### Day Of (45 minutes before)
- [ ] Arrive, set up projector, test screen sharing
- [ ] Verify WiFi bandwidth
- [ ] Set up power strips at every workstation
- [ ] Prepare whiteboard with agent architecture diagram
- [ ] Have printed troubleshooting cheat sheets at each seat

---

## Minute-by-Minute Facilitator Guide

### PHASE 0: Arrival + Setup Verification (0:00 - 0:15)

| Time | Activity | Notes |
|------|----------|-------|
| 0:00 | Doors open | Greet each participant. Verify they have setup complete. |
| 0:00-0:10 | Setup triage | Walk around. Anyone who has not completed setup gets 1-on-1 help. Have a co-facilitator handle this. |
| 0:10 | Verify everyone | "Quick check: everyone run `npm run verify-setup` now. Green checkmarks?" |
| 0:13 | Opening | "Welcome to Building with AI Agents. In 3 hours, you will have a working multi-agent system." |

**Facilitator note:** Do NOT start the main content until every participant has a working environment. This is why setup instructions are sent 7 days early.

---

### PHASE 1: Agent Foundations (0:15 - 0:45)

#### Segment 1A: The Agent Revolution (0:15 - 0:25)

| Time | Activity | Notes |
|------|----------|-------|
| 0:15 | "Old Way vs Agent Way" slide | Quick comparison. Key insight: "Agents complete workflows, not tasks." |
| 0:18 | Audience question | "Who here has used Claude Code's sub-agent feature? What happened?" |
| 0:20 | Agent anatomy | Walk through Perception > Reasoning > Action > Memory loop. Emphasize: this loop is the defining characteristic. |
| 0:23 | Quick demo | Show Claude Code executing a multi-step task. Point out: "See how it planned, then executed, then checked?" |

#### Segment 1B: Multi-Agent Patterns (0:25 - 0:40)

| Time | Activity | Notes |
|------|----------|-------|
| 0:25 | Three patterns | Introduce Orchestrator-Worker, Pipeline, and Debate. |
| 0:28 | Pattern 1: Orchestrator-Worker | Diagram on whiteboard. Use analogy: "Like a tech lead delegating to specialists." |
| 0:32 | Pattern 2: Pipeline | Sequential processing. Emphasize quality gates between stages. |
| 0:35 | Pattern 3: Debate | Multiple proposals, judge selects. Best for high-stakes decisions. |
| 0:38 | "When to use which" | Quick decision matrix. Pipeline = content; Orchestrator = complex projects; Debate = important decisions. |

#### Segment 1C: Tool Stack Overview (0:40 - 0:45)

| Time | Activity | Notes |
|------|----------|-------|
| 0:40 | Today's tools | Claude Code = builder, Manus = researcher, Cowork = desktop automation |
| 0:43 | "What we are building" | Reveal the content pipeline architecture. Walk through 5 agents. |
| 0:45 | Transition | "Open your terminals. We are building this now." |

---

### PHASE 2: Build Phase 1 -- Research Agent (0:45 - 1:15)

| Time | Activity | Notes |
|------|----------|-------|
| 0:45 | Explain Research Agent spec | Show agent definition: name, role, tools, input schema, output schema, quality gate |
| 0:48 | Live code: Agent config | Type the agent configuration together. Everyone follows. |
| 0:52 | Explain structured output | Why JSON schemas matter: "Free text between agents = cascading errors." |
| 0:55 | Hands-on: Build search tool | Participants implement the web search tool wrapper (15 min). Facilitator circulates. |
| 1:00 | Check-in | "How many have the search tool returning results?" Address blockers. |
| 1:03 | Hands-on: Quality gate | Implement the validation: min 5 sources, all cited. |
| 1:08 | Test run | Everyone runs their Research Agent with topic "AI agents in 2026" |
| 1:10 | Group review | Ask 2-3 participants to share their research brief output. Discuss quality. |
| 1:13 | Wrapup | "Your Research Agent works. Now we need something to do with that research." |

**Facilitator note:** This is the most critical build phase. If participants get stuck here, the rest falls apart. Have a co-facilitator roaming and helping.

---

### PHASE 3: Break + Troubleshooting (1:15 - 1:30)

| Time | Activity | Notes |
|------|----------|-------|
| 1:15 | Break announced | "15 minutes. Turkish coffee refills at the back. If you are stuck, flag me during the break." |
| 1:15-1:30 | Facilitator circulates | Help anyone who is behind. Goal: everyone has a working Research Agent before Phase 4. |

---

### PHASE 4: Build Phase 2 -- Writer + Editor (1:30 - 2:00)

| Time | Activity | Notes |
|------|----------|-------|
| 1:30 | Introduce Debate Pattern | "Now we build two agents that work together: a writer and an editor. The editor scores the draft and can send it back." |
| 1:33 | Live code: Draft Agent | Build the system prompt and output schema together. |
| 1:37 | Hands-on: Draft Agent | Participants implement. Feed it the research brief from Phase 1. (8 min) |
| 1:45 | Live code: Edit Agent | Key concept: the edit agent outputs structured feedback with a numeric score. |
| 1:48 | Hands-on: Edit Agent | Implement the review function and quality gate (score >= 7). (7 min) |
| 1:55 | The rewrite loop | Connect Draft and Edit with a for-loop. Max 3 iterations. |
| 1:58 | Test run | Run the Draft-Edit loop. Watch it iterate. |

**Key teaching moment at 1:55:** "This is where agents become truly powerful. The edit agent is not just flagging issues -- it is sending structured feedback that the draft agent can act on. This is the debate pattern in action."

---

### PHASE 5: Build Phase 3 -- Orchestrator (2:00 - 2:30)

| Time | Activity | Notes |
|------|----------|-------|
| 2:00 | The Orchestrator concept | "Now we connect everything. The orchestrator is the boss agent." |
| 2:03 | Live code: Orchestrator | Build the main pipeline function step by step. |
| 2:08 | Error handling | "What happens if the Research Agent fails? What if the Edit loop never reaches score 7?" |
| 2:12 | Hands-on: Complete orchestrator | Participants wire up all 5 agents. (10 min) |
| 2:22 | Full pipeline test | Run the complete pipeline end-to-end with a fresh topic. |
| 2:25 | Group celebration | "You just built a multi-agent system. Let us see the output." Ask 2 volunteers to share results. |
| 2:28 | Design principles recap | Quick review of the 7 principles. |

---

### PHASE 6: Extend + Apply (2:30 - 2:50)

| Time | Activity | Notes |
|------|----------|-------|
| 2:30 | "Your turn" | "You have 15 minutes. Modify the system for YOUR use case. Add an agent, change the pipeline, or start a new one." |
| 2:30-2:45 | Free build time | Facilitator circulates, advises, helps with architecture decisions. |
| 2:45 | Demo time | 3-4 volunteers show what they modified/built. 2 minutes each. |

**Facilitator note:** This is where the workshop becomes personal. Let participants go wild. Some will add agents, some will redesign the pipeline, some will start building their own system from scratch. All of this is good.

---

### PHASE 7: Closing (2:50 - 3:00)

| Time | Activity | Notes |
|------|----------|-------|
| 2:50 | Real-world applications | Quick tour of where multi-agent systems win. |
| 2:53 | Resources | GitHub repo, Discord channel, office hours. |
| 2:55 | Community plug | "Code & Coffee runs 12+ events per week. If you liked building today, come build with us." |
| 2:57 | Q&A | Take final questions. |
| 3:00 | Close | "You have the patterns, you have the code, now go build agents that build features for you." |

---

## Contingency Plans

| Issue | Response |
|-------|----------|
| Setup failures (>3 people) | Pair programming: pair those without setup with those who have it. Provide cloud dev environment as backup. |
| WiFi failure | All code is in the local repo. Claude Code can work with local models as fallback. |
| API rate limits | Have pre-generated outputs for each phase so participants can continue even without API access. |
| Participant falls behind | Co-facilitator provides 1-on-1 assistance. Pre-built checkpoint branches in the repo. |
| Finishes early | Advanced challenges: add parallel execution, persistent memory, or cost optimization. |
| AV failure | Code is on the projector as reference. If projector fails, facilitator screen-shares via Zoom on a secondary display. |

## Success Metrics

- [ ] All participants have a working multi-agent pipeline by end of Phase 5
- [ ] At least 50% of participants modify/extend the system in Phase 6
- [ ] Post-workshop survey: 90%+ rate as "excellent" or "would recommend"
- [ ] At least 5 participants join the #agent-builders Discord channel within 1 week
- [ ] At least 2 participants share their extended agent systems on Discord within 2 weeks

## Materials Checklist

- [ ] Workshop starter repo published and tested
- [ ] Reference implementation completed and tested
- [ ] Verify-setup script working across Mac, Windows, Linux
- [ ] Troubleshooting guide printed (15 copies)
- [ ] Agent design principles card printed (15 copies)
- [ ] Power strips (5, one per 3 workstations)
- [ ] Backup laptop with complete environment
- [ ] Whiteboard markers (4 colors)
- [ ] Catering: Turkish coffee, pastries, energy drinks, water
