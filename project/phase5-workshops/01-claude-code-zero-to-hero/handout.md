# Claude Code: Zero to Hero -- Participant Handout

**Code & Coffee Philadelphia** | codephilly.com | @philly_codes
**Workshop:** Claude Code Zero to Hero
**Venue:** The Turkish Brew, 1444 N 7th St, Philadelphia

---

## Quick Start

```bash
# Install (one time)
npm install -g @anthropic-ai/claude-code

# Start a session
cd your-project-folder
claude

# One-shot command (no interactive session)
claude "create a .gitignore for Node.js"
```

---

## Essential Commands

| Command | What It Does |
|---------|-------------|
| `claude` | Start interactive mode in current directory |
| `claude "prompt"` | Run a single command and exit |
| `/init` | Auto-generate a CLAUDE.md for your project |
| `/cost` | Show token usage and estimated cost |
| `/clear` | Clear conversation history |
| `/compact` | Compress conversation to save context |
| `Shift+Tab` | Toggle single-line / multi-line input |
| `#` | Add a note without Claude responding |
| `Escape` | Cancel current generation |

---

## Power User Prompt Patterns

### Pattern 1: The Specific Scaffold
Instead of "make a website", try:
```
Build a Next.js 14 app with App Router, Tailwind CSS, and Prisma ORM.
Include: auth with NextAuth, a dashboard page, and a settings page.
Use PostgreSQL for the database.
```

### Pattern 2: The Bug Report
Instead of "fix the bug", try:
```
The /api/users endpoint returns a 500 error when the email
contains a + character. Add input sanitization for special
characters and write a test that covers this edge case.
```

### Pattern 3: The Iterative Refinement
```
# Start broad
"Build an expense tracker with React and Express"

# Then refine
"Add a pie chart for spending by category using Recharts"

# Then polish
"Make the dashboard responsive. Cards should stack on mobile."

# Then harden
"Add input validation, error handling, and loading states"
```

### Pattern 4: The Code Review
```
Review all files in this project. Check for:
- Security vulnerabilities
- Performance issues
- Missing error handling
- Code duplication
Provide specific fixes for each issue.
```

### Pattern 5: The Learning Prompt
```
Explain what this codebase does file by file.
Then suggest 3 improvements with explanations of WHY
each improvement matters.
```

---

## CLAUDE.md Template

Create this file in your project root. Claude reads it automatically every session.

```markdown
# CLAUDE.md

## Project Overview
[One-sentence description of what this project does]

## Tech Stack
- Framework: [e.g., Next.js 14 with App Router]
- Language: [e.g., TypeScript]
- Styling: [e.g., Tailwind CSS]
- Database: [e.g., PostgreSQL with Prisma]
- Testing: [e.g., Vitest + React Testing Library]

## Conventions
- Use functional components with hooks (no class components)
- Follow Airbnb ESLint configuration
- All exported functions must have JSDoc comments
- Variable names must be descriptive (no single letters)
- Prefer named exports over default exports

## File Structure
- /src/app -- Next.js App Router pages
- /src/components -- Reusable React components
- /src/lib -- Utility functions and helpers
- /src/types -- TypeScript type definitions
- /prisma -- Database schema and migrations

## Testing Requirements
- Every new function needs a unit test
- API routes need integration tests
- Minimum 80% code coverage

## Git Conventions
- Use conventional commits (feat:, fix:, docs:, refactor:)
- Branch naming: feature/description, fix/description
- Never commit directly to main
```

---

## Common Workflows

### Start a New Project
```bash
mkdir my-app && cd my-app
claude
> "Initialize a new [framework] project with [requirements]"
> "/init"  # Generate CLAUDE.md
```

### Fix a Bug
```bash
cd my-project
claude
> "I'm getting [error message] when I [action]. The relevant file is [filename]. Fix it and explain what went wrong."
```

### Add a Feature
```bash
cd my-project
claude
> "Add [feature description]. It should [behavior]. Put the component in [directory]. Follow the patterns in the existing code."
```

### Deploy to Vercel
```bash
cd my-project
claude
> "Set up this project for Vercel deployment"
npx vercel --yes
```

### Deploy to Netlify
```bash
cd my-project
claude
> "Set up this project for Netlify deployment with a netlify.toml"
npx netlify deploy --prod
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `npm: command not found` | Install Node.js from nodejs.org |
| `claude: command not found` | Run `npm install -g @anthropic-ai/claude-code` |
| Permission denied on Mac | Use `sudo npm install -g @anthropic-ai/claude-code` |
| Authentication error | Run `claude` and follow the login prompts. Check your subscription at claude.ai. |
| Slow responses | Use `/compact` to reduce context size |
| Claude makes a mistake | Say "undo that" or "revert the last change" |
| Out of context window | Use `/clear` and start a new conversation |
| Build fails after Claude edits | Say "the build is failing with [error]. Fix it." |

---

## Pricing (as of February 2026)

| Plan | Price | Claude Code Access |
|------|-------|--------------------|
| Claude Pro | $20/mo | No |
| Claude Max (5x) | $100/mo | Yes (recommended) |
| Claude Max (20x) | $200/mo | Yes (heavy usage) |
| Claude Code Standalone | Varies | Yes |

The Max plan at $100/month is what most developers use. If you're just starting, the $20/month plan gives you access to Claude's web interface for learning prompting patterns.

---

## This Week's Homework

Pick at least one. Share your results in Discord.

### Monday Morning Challenge
Use Claude Code for the first real task you face at work. Compare time spent vs your normal workflow. Post the results (anonymized if needed) in #show-and-tell.

### Portfolio Polish
You deployed a portfolio site at the workshop. This week, replace all placeholder content with your real information: actual projects, real bio, working links. Make it something you'd put on a resume.

### Side Project Sprint
Open a terminal. Think of that project you've been putting off. Type `claude` and describe it. Give yourself 30 minutes. See how far you get. The goal isn't perfection -- it's proving to yourself that the barrier to starting is now zero.

---

## Resources

### Official Documentation
- Claude Code docs: docs.anthropic.com/claude-code
- Anthropic cookbook: github.com/anthropics/anthropic-cookbook
- Claude API reference: docs.anthropic.com/en/docs

### Community
- Discord: discord.gg/5Vev8Ur3HX
- Meetup: meetup.com/code-coffee-philly
- Instagram: @philly_codes
- Website: codephilly.com
- Substack newsletter: @codecoffeephilly

### Upcoming Events
- **Saturday Meetups** -- Every Saturday, 1 PM at Turkish Brew
- **Claude Code Saturdays** -- Hands-on AI coding sessions
- **AI Pair Programming Night** -- Next workshop (check Meetup for date)
- **Founder Fridays** -- Coworking at Pennovation Center, 10am-6pm

### Merch
- T-shirts ($22) and Hoodies ($35): nol-kky-shop.fourthwall.com

### Support the Community
- Donations: hcb.hackclub.com/donations/start/code-and-coffee-philadelphia

---

*"Philadelphia does more with less." -- Tony Siu, Founder*

*Code & Coffee Philadelphia | 3,500+ members | 204+ events | Your Space to Build & Brew*
