# Post-Event Email: OpenClaw -- Your Personal AI Agent

**Send:** Day after the workshop (Sunday morning, 10 AM)
**Subject Line:** Your AI agent is running. Here's how to make it smarter.
**Preview Text:** Setup guide, skill templates, security checklist, and 8 skills to build this week -- everything from last night.

---

Hey {{firstName}},

Your OpenClaw agent is live. It's sitting on your machine right now, waiting for instructions, costing you exactly $0 per month.

That puts you in a rare group: people who own their AI infrastructure instead of renting it. Here's how to make the most of it.

---

## What You Set Up Last Night

- **OpenClaw running locally** on your machine
- **Connected to Telegram** (or Discord/Slack) -- your agent responds to messages
- **Custom skills installed:** weather lookups, daily briefings, and reminders
- **Security configured:** API keys in .env, proper permissions, firewall basics

---

## All Resources

- **Slide deck:** [Link to slides]
- **Handout / Setup Guide:** [Link to handout PDF]
- **Skill templates repository:** [Link to GitHub]
- **Security checklist:** [Link to checklist]
- **OpenClaw official docs:** [Link to docs]

---

## 8 Skills to Build This Week

Each skill is a single Python file. Start with #1, build one per day:

| # | Skill | What It Does | Difficulty |
|---|-------|-------------|------------|
| 1 | Morning Briefing | Calendar + weather + tasks at 8 AM | Easy |
| 2 | Reminder System | "Remind me to call John at 3pm" | Easy |
| 3 | GitHub Watcher | New issues, PRs, and mentions | Medium |
| 4 | News Digest | Curated tech headlines delivered daily | Medium |
| 5 | Expense Logger | Text a receipt, agent logs the expense | Medium |
| 6 | Meeting Prep | Summarize attendees before calendar events | Medium |
| 7 | Standup Writer | Generate standup notes from git commits | Advanced |
| 8 | Code Reviewer | Pipe git diffs for quick AI review | Advanced |

Templates for all 8 skills are in the handout and the GitHub repo linked above.

---

## Keeping Your Agent Running

### Run on Startup (macOS)
Create a Launch Agent so OpenClaw starts when your computer boots:
```bash
# See handout for the full plist file
cp openclaw.plist ~/Library/LaunchAgents/
launchctl load ~/Library/LaunchAgents/openclaw.plist
```

### Run on a Server (24/7)
For always-on availability, deploy to a cheap VPS:
- **Option 1:** Oracle Cloud Free Tier (free forever, 1 GB RAM)
- **Option 2:** Hetzner Cloud (3.29 EUR/month, 2 GB RAM)
- **Option 3:** Raspberry Pi at home (one-time $35-75)

### Docker Deployment
```bash
cd openclaw
docker compose up -d
# Runs in background, restarts automatically
```

---

## Feedback Survey

Your input shapes future workshops: **[Take the Survey]({{survey_link}})** (2 minutes)

---

## Next Workshop: Claude Cowork Automation

**"Claude Cowork: Automate Non-Coding Work"** -- Let AI handle your spreadsheets, presentations, and file management while you focus on what matters.

**Date:** [Next workshop date]
**Where:** Turkish Brew
**Register:** [Registration link]

This pairs perfectly with OpenClaw: your agent handles messaging and tasks, Claude Cowork handles documents and files.

---

## Stay Connected

| Platform | Link |
|----------|------|
| **Discord** | [discord.gg/5Vev8Ur3HX](https://discord.gg/5Vev8Ur3HX) -- #ai-tools channel for OpenClaw help |
| **Saturday Meetup** | [meetup.com/code-coffee-philly](https://meetup.com/code-coffee-philly) -- every Saturday 1pm |
| **Instagram** | [@philly_codes](https://instagram.com/philly_codes) |
| **Substack** | [@codecoffeephilly](https://codecoffeephilly.substack.com) |

---

Jack Ciafardo, one of our members, said: *"It's a great space to collaborate, stay focused, and work alongside other like-minded people -- whether you're just learning to code, building a startup idea, or simply want a productive place to work."*

Your OpenClaw agent is a project worth iterating on. Bring your questions to Saturday meetups. Share your custom skills in Discord. Help others set theirs up.

Keep building. Keep automating.

-- The Code & Coffee Philadelphia Team

---

*Code & Coffee Philadelphia | codephilly.com | @philly_codes*
*Your Space to Build & Brew*
*Unsubscribe: {{unsubscribe_link}}*
