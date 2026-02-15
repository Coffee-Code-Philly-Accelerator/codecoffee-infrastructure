# Pre-Event Email: Building with AI Agents

**Subject:** Workshop Setup Required: Building with AI Agents -- Environment Prep Inside

**From:** Code & Coffee Philadelphia <workshops@codephilly.com>

---

Dear {{FIRST_NAME}},

Your seat for **Building with AI Agents** is confirmed. This workshop is hands-on from minute one -- you will be writing and running agent code live. Please complete the setup steps below before arriving.

## Workshop Details

- **Date:** {{EVENT_DATE}}
- **Time:** {{EVENT_TIME}} (doors open 15 minutes early)
- **Location:** The Turkish Brew, 1444 North 7th Street, Philadelphia, PA 19122
- **Parking:** 50 spaces available on-site
- **Transit:** Near Cecil B. Moore station (Broad Street Line)
- **Duration:** 3 hours

## REQUIRED: Pre-Workshop Setup (45 minutes)

You must complete these steps before arriving. We will not have time to troubleshoot setup issues during the workshop.

### 1. Install Claude Code CLI

```bash
# If you have a Claude Max plan ($20/mo):
npm install -g @anthropic-ai/claude-code

# Verify installation:
claude --version
```

If you do not yet have access, sign up at claude.ai/max. The $20/month Max plan is sufficient.

### 2. Clone the Workshop Starter Repository

```bash
git clone {{REPO_URL}}
cd building-ai-agents-workshop
npm install
```

### 3. Configure API Keys

```bash
# Copy the environment template
cp .env.example .env

# Add your Anthropic API key
# (Get yours at console.anthropic.com)
```

### 4. Verify Your Setup

```bash
npm run verify-setup
```

You should see: "All checks passed. You are ready for the workshop."

### 5. Optional but Recommended

- **Manus AI account** -- We will demonstrate Manus for research agent tasks. Sign up at manus.ai if you want to follow along.
- **VS Code** with the Anthropic extension installed for better agent development experience.

## What We Are Building

During the workshop, you will build a complete **multi-agent content pipeline system** with:

- A Research Agent (gathers and synthesizes information from the web)
- An Outline Agent (structures findings into a content plan)
- A Draft Agent (writes the content)
- An Edit Agent (reviews and improves with a quality gate)
- A Format Agent (prepares for publishing)
- An Orchestrator (manages the full pipeline)

By the end, you will have a working system that takes a topic and produces a researched, written, edited, and formatted article -- with each stage handled by a specialized agent.

## What to Bring

1. **Laptop** with the above setup completed
2. **Code editor** of your choice (VS Code recommended)
3. **Headphones** (optional, for focused coding time)
4. **A project idea** -- Think about what agent system you would build for your own work

## Agenda at a Glance

| Time | Phase |
|------|-------|
| 0:00 - 0:15 | Welcome + architecture overview |
| 0:15 - 0:45 | Agent anatomy + multi-agent patterns |
| 0:45 - 1:15 | Build Phase 1: Research Agent |
| 1:15 - 1:30 | Break + troubleshooting |
| 1:30 - 2:00 | Build Phase 2: Writer + Editor (Debate Pattern) |
| 2:00 - 2:30 | Build Phase 3: Orchestrator + Pipeline |
| 2:30 - 2:50 | Extend: Apply to your own use case |
| 2:50 - 3:00 | Demos + closing |

## Technical Prerequisites

This is an advanced workshop. You should be comfortable with:

- Writing JavaScript/TypeScript (or Python -- we support both)
- Working in a terminal / command line
- Basic understanding of APIs and async programming
- Familiarity with AI/LLM concepts (prompts, tokens, context windows)

If you are unsure whether this workshop is right for your skill level, reply to this email and we will help you assess.

## Questions?

Reply to this email or join our Discord (discord.gg/5Vev8Ur3HX) and post in the #workshops channel.

---

See you at the build.

**Code & Coffee Philadelphia**
codephilly.com | phillycodes.rsvp | @philly_codes
