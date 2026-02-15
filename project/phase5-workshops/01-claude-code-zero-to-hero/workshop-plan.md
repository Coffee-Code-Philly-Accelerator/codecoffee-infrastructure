# Workshop Plan: Claude Code Zero to Hero

## Facilitator Guide -- Minute-by-Minute

**Workshop Title:** Claude Code: Zero to Hero
**Duration:** 2.5 hours (150 minutes)
**Venue:** The Turkish Brew, 1444 North 7th Street, Philadelphia, PA 19122
**Capacity:** 60 seated
**Target Audience:** Developers of all levels, founders, learners
**Required Equipment:** Projector, facilitator laptop, backup hotspot, extension cords
**Facilitator Prep:** Arrive 45 minutes early for A/V check and seat arrangement

---

## Pre-Workshop Checklist (45 minutes before)

- [ ] Arrive at Turkish Brew, greet Matthew Yilmaz (Event Manager)
- [ ] Test projector connection (HDMI + USB-C adapter as backup)
- [ ] Verify WiFi speed (speed test -- need minimum 10 Mbps for 60 people)
- [ ] Set up backup mobile hotspot in case WiFi struggles
- [ ] Arrange seating so everyone can see the projector and has outlet access
- [ ] Place handouts on each seat (printed cheat sheets)
- [ ] Write WiFi password on whiteboard / flipchart
- [ ] Set up "Installation Help" station near entrance (one volunteer with laptop)
- [ ] Open slides on facilitator laptop, test keyboard navigation
- [ ] Pre-open terminal with Claude Code ready to demo
- [ ] Have backup demo projects cloned locally (in case of internet issues)
- [ ] Confirm Turkish coffee / refreshment order with Turkish Brew staff

---

## Minute-by-Minute Breakdown

### BLOCK 1: Welcome + Installation (0:00 - 0:30)

#### 0:00 - 0:10 | Doors Open + Settling In
**Action:** Welcome people at the door. Point them to seats, WiFi password, and Turkish Brew counter for drinks.

**Talking Points:**
- "Welcome to Code & Coffee! Grab a seat, get connected to WiFi, and open your terminal."
- "If you don't have Node.js or Claude Code installed yet, head to the Installation Help station by the door -- we'll get you set up in 5 minutes."
- Play relaxed background music (optional, low volume)

**Troubleshooting:**
- Windows users without WSL: Have them use PowerShell; Claude Code works natively on Windows now
- No Anthropic account: Pair them with someone who has one, or use a shared workshop account
- Slow WiFi: Direct people to the backup hotspot

#### 0:10 - 0:18 | Opening Presentation (Slides 1-3)
**Action:** Move to front. Kill the music. Start slides.

**Talking Points (Slide 1 -- Title):**
- "My name is [Facilitator]. I'm with Code & Coffee Philadelphia, the largest developer community in Philly -- 3,500 members, 200+ events, sponsored by Google and Anthropic."
- "Tonight's promise: you WILL deploy a live website. Not a tutorial. Not a demo you watch. YOUR website, on YOUR domain, live on the internet."

**Talking Points (Slide 2 -- Agenda):**
- Walk through the agenda quickly
- "We move fast but nobody gets left behind. If you get stuck, raise your hand -- we have [X] volunteers roaming."

**Talking Points (Slide 3 -- Stats):**
- "10x faster prototyping isn't hype. I tested this myself: a project that took me 3 days to scaffold manually, Claude Code did in 40 minutes."
- "The $0 cost line is real -- everything we use tonight is either free or included in your Claude subscription."

#### 0:18 - 0:30 | Installation Walkthrough (Slide 4)
**Action:** Switch to live terminal. Do the installation live.

**Demo Script:**
```bash
# Show Node version
node --version

# Install Claude Code (if showing fresh install)
npm install -g @anthropic-ai/claude-code

# Verify
claude --version

# Launch
claude
```

**Talking Points:**
- "If your install is working, you should see Claude's welcome screen. Give me a thumbs up when you're there."
- Pause. Scan the room. Help stragglers. Have volunteers assist.
- "For those who are stuck: don't panic. Pair up with your neighbor. We'll sort you out while we continue."

**Common Issues:**
| Problem | Solution |
|---------|----------|
| `npm: command not found` | Need to install Node.js first. Direct to nodejs.org |
| Permission errors on macOS | Prefix with `sudo` or fix npm permissions |
| Windows PATH issues | Close and reopen terminal after Node install |
| Authentication fails | Check claude.ai account, verify subscription status |

---

### BLOCK 2: First Project (0:30 - 0:50)

#### 0:30 - 0:40 | Build a CLI App (Slide 5)
**Action:** Live demo on projector. Everyone follows along.

**Demo Script:**
```bash
mkdir my-todo-app
cd my-todo-app
claude
```

Then type into Claude Code:
```
Create a Node.js CLI todo app with these commands:
- add <task> -- adds a new task
- list -- shows all tasks with status
- complete <id> -- marks a task as done
- delete <id> -- removes a task
Use a JSON file for persistent storage. Add colored output.
```

**Talking Points:**
- "Watch what Claude does. It's not just writing code -- it's creating the file, choosing a structure, adding error handling, and making it actually work."
- "Notice I didn't specify which npm packages to use, how to structure the files, or how to handle edge cases. Claude makes those decisions -- good decisions."
- "This is what I mean by 'agentic coding.' You describe the WHAT. Claude handles the HOW."

**After Claude finishes:**
```bash
node index.js add "Learn Claude Code"
node index.js add "Deploy my first site"
node index.js list
node index.js complete 1
node index.js list
```

**Talking Points:**
- "You just built a working application in under 3 minutes by typing English sentences."
- "Now everyone try it. Same steps. You can use my exact prompt or change it -- make a recipe tracker, a budget calculator, whatever you want."

#### 0:40 - 0:50 | Guided Hands-On
**Action:** Everyone builds their own CLI app. Facilitator and volunteers roam.

**Roaming Guidance:**
- Check that everyone's Claude Code session is running
- Encourage people to modify the prompt ("make it a bookmark manager" or "add a priority field")
- Point out how Claude explains its decisions as it works
- Help anyone who got stuck during installation

**Time Check at 0:48:**
- "Two more minutes on this. If your app is working, try asking Claude to add a feature: search, categories, or export to CSV."

---

### BLOCK 3: Multi-File Full-Stack App (0:50 - 1:15)

#### 0:50 - 1:05 | Live Demo: Expense Tracker (Slide 7)
**Action:** New terminal. Fresh project. Live demo.

**Demo Script:**
```bash
mkdir expense-tracker
cd expense-tracker
claude
```

Prompt:
```
Build a full-stack expense tracker with:
- React frontend with a clean, modern UI
- Express.js API backend
- SQLite database
- Features: add expense (amount, category, date, description), view all expenses, filter by category, dashboard with total spending and a bar chart by category
- Include a package.json with scripts to run both frontend and backend
```

**Talking Points:**
- "This is where Claude Code separates from ChatGPT. It's creating 15-20 files right now: React components, API routes, database schema, configuration, CSS -- and they all work together."
- "Watch the file tree grow. Claude is thinking about architecture, not just syntax."
- Point out each file as Claude creates it: "There's the database schema... there's the API routes... there's the React dashboard component..."

**After it finishes, run it:**
```bash
npm install
npm run dev
```

Open in browser. Show the working app.

**Talking Points:**
- "Full-stack application. Database. API. Frontend. Charts. Running locally. Total time: about 5 minutes."
- "Now let me show you something powerful..."

#### 1:05 - 1:15 | Iterating on the App
**Action:** Make live changes using Claude Code.

**Demo Script:**
```
Add a pie chart showing expenses by category. Use Recharts library.
```

Then:
```
Make the mobile layout responsive. Cards should stack on small screens.
```

Then:
```
Add a dark mode toggle that persists in localStorage.
```

**Talking Points:**
- "Each iteration takes 30-60 seconds. Claude remembers the entire project context -- every file, every dependency, every design decision."
- "This is the workflow: describe what you want, Claude builds it, you review, you iterate. Rinse and repeat."
- "By the end of an hour, you have something that would have taken days to build manually."

---

### BLOCK 4: Git + Custom Instructions (1:15 - 1:35)

#### 1:15 - 1:25 | Git Integration (Slide 8)
**Action:** Demonstrate Git workflows within Claude Code.

**Demo Script:**
```
Initialize a git repository with a proper .gitignore for Node.js and React. Create an initial commit with a descriptive message.
```

Then:
```
Create a feature branch called add-export-csv, implement CSV export for expenses, and commit with a conventional commit message.
```

Then:
```
Show me the git log with a graph of all branches.
```

**Talking Points:**
- "Claude writes better commit messages than most developers. 'feat(export): add CSV export with date filtering and category headers' -- that's a real commit message from Claude."
- "If you're new to Git, this is actually the best way to learn. Claude explains what each command does while it runs the command for you."
- "If you're experienced with Git, Claude saves you the mental overhead of remembering flags and syntax."

#### 1:25 - 1:35 | Custom Instructions / CLAUDE.md (Slide 9)
**Action:** Create and demonstrate CLAUDE.md.

**Demo Script:**
```
Create a CLAUDE.md file for this project with these conventions:
- Use TypeScript for all new files
- Follow the Airbnb style guide
- Write unit tests for every new function using Vitest
- Use descriptive variable names (no single-letter variables)
- Add JSDoc comments to all exported functions
- Use Tailwind CSS for styling
- Prefer functional components with hooks
```

Then start a NEW Claude Code session to show it reads CLAUDE.md:
```bash
claude
# Claude will say: "I've read your CLAUDE.md..."
```

**Talking Points:**
- "CLAUDE.md is your project's DNA. It persists across sessions. Every time Claude starts in this directory, it reads your conventions first."
- "On a team, everyone commits CLAUDE.md to the repo. Now Claude follows your team's standards automatically."
- "This is the difference between a toy and a professional tool. CLAUDE.md makes Claude Code production-ready."

---

### BLOCK 5: Live Demo -- Portfolio Site (1:35 - 1:55)

#### 1:35 - 1:55 | The Killer Demo (Slide 10)
**Action:** Build and deploy a portfolio site in 15 minutes. Clock is visible.

**Demo Script (show a timer on screen):**

**Minute 1-3: Scaffold**
```bash
mkdir portfolio && cd portfolio
claude
```
```
Build a personal portfolio website with Next.js and Tailwind CSS. Include:
- Hero section with name, title, and animated gradient background
- About section with bio
- Projects section with filterable project cards
- Blog section with 3 placeholder posts
- Contact form
- Dark theme with a professional, modern design
- Responsive for mobile
```

**Minute 4-7: Iterate**
```
Make the hero section more dramatic -- add a typing animation for the job titles. Increase the font sizes. Add a subtle particle effect in the background.
```

**Minute 8-10: Personalize**
```
Add 4 real project cards with placeholder images: "AI Chat App", "Expense Tracker", "Weather Dashboard", "Task Manager". Each should have tech stack badges and a live demo link.
```

**Minute 11-13: Deploy Prep**
```
Set up this project for Vercel deployment. Create a vercel.json if needed and make sure the build script works.
```

**Minute 14-15: Deploy**
```bash
npx vercel --yes
```

Show the live URL on the projector.

**Talking Points:**
- "15 minutes. A live, deployed, professional-looking portfolio. This is what Claude Code does."
- "Now it's your turn. Everyone is going to do this same thing with YOUR information."
- "Modify the prompts: use your name, your projects, your style. Make it yours."

---

### BLOCK 6: Guided Build + Q&A + Networking (1:55 - 2:30)

#### 1:55 - 2:15 | Everyone Builds Their Portfolio
**Action:** Guided build session. Everyone follows the same flow but with their own content.

**Facilitation:**
- Project the prompt templates on screen for people to reference
- Walk the room with volunteers
- Help people personalize their sites
- Assist with Vercel deployment
- Celebrate each deployment ("Who just went live? Share your URL!")

**Troubleshooting:**
| Issue | Fix |
|-------|-----|
| Vercel auth fails | Use `npx vercel login` first |
| Build errors | Ask Claude: "Fix the build errors" |
| Styling looks off | Ask Claude: "Make this look more professional" |
| Slow generation | Check /cost, use /compact if context is large |

#### 2:15 - 2:30 | Q&A + Networking (Slides 13-15)
**Action:** Open Q&A. Then transition to networking.

**Common Questions to Prepare For:**
1. "How much does Claude Code cost?" -- Max plan $20/mo, standalone $100-200/mo. The Max plan is plenty for most developers.
2. "Can I use this at work?" -- Yes, but check your company's AI policy. Claude Code never sends your code to third parties.
3. "What about privacy?" -- Your code stays between you and Anthropic. Review their data policy at anthropic.com/privacy.
4. "Does it work with [language]?" -- Yes. Claude Code supports any language: Python, Java, Go, Rust, you name it.
5. "How is this different from GitHub Copilot?" -- Copilot suggests lines. Claude Code builds entire features, runs commands, manages files, and does Git operations.

**Networking Transition:**
- "Thank you all for an incredible workshop. Before you leave:"
- Show Slide 14 (Next Steps / CTA)
- "Join our Discord. Come to Saturday meetups. And register for next month's workshop: AI Pair Programming Night."
- "Grab another Turkish coffee, share your portfolio URL with your neighbor, and enjoy the rest of your evening."
- Hand out physical cards with QR codes to Discord/Meetup if available

---

## Post-Workshop Checklist

- [ ] Send post-event email within 24 hours (Sunday morning)
- [ ] Post event photos to Instagram (@philly_codes) and Discord
- [ ] Share attendee portfolio URLs in Discord #show-and-tell channel
- [ ] Send feedback survey link (embed in post-event email)
- [ ] Update Meetup event page with photo recap
- [ ] Log attendance count and any issues for future planning
- [ ] Thank Turkish Brew staff and Matthew Yilmaz
- [ ] Debrief with volunteers: what worked, what to improve

---

## Emergency Fallbacks

| Scenario | Plan B |
|----------|--------|
| WiFi goes down | Switch to mobile hotspot. Pre-downloaded backup demos on local machine. |
| Projector fails | Move to screen-share via Discord call that everyone joins on their laptops. |
| Claude Code is down | Switch to claude.ai web interface. Demonstrate prompting patterns in browser. |
| Low attendance (<15) | Intimate roundtable format. More 1-on-1 help. Deeper Q&A. |
| Overflow attendance (>60) | Standing room. Pair people up. Stream to overflow area if venue allows. |
| Power outage | Short event. Focus on Q&A and networking. Reschedule hands-on portion. |

---

## Volunteer Briefing Notes

Share these with volunteers 1 day before:

1. **Your job:** Roam the room during hands-on sections. Help people who are stuck. You don't need to be a Claude Code expert -- just help with basic troubleshooting (Node install, terminal basics, WiFi).
2. **Look for:** Raised hands, confused faces, people not typing. Approach proactively.
3. **Escalation:** If you can't solve it in 2 minutes, bring the facilitator over during the next break.
4. **Vibe:** Encouraging, patient, no judgment. Many attendees are beginners. Celebrate small wins ("You just built your first app!").
5. **After:** Help with cleanup, collect handout feedback, note recurring issues.

---

## Key Metrics to Track

- Total attendees (registered vs showed up)
- Percentage who successfully deployed a site
- Net Promoter Score from survey
- Discord joins within 48 hours
- Registrations for next workshop
- Social media mentions / tags

---

*Workshop plan prepared by Code & Coffee Philadelphia*
*Facilitator guide version 1.0*
*Contact: codephilly.com | discord.gg/5Vev8Ur3HX*
