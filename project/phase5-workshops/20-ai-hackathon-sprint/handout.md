# AI Hackathon Sprint - Participant Handout

**Code & Coffee Philadelphia**
**Workshop 20: AI Hackathon Sprint**

---

## Today's Schedule

| Time | Activity |
|------|----------|
| 0:00-0:30 | Tool introduction, API setup, team formation |
| 0:30-2:30 | **BUILD SPRINT** - Ship your MVP |
| 2:30-3:00 | Demo presentations & prize announcements |

**WiFi Network:** [NETWORK_NAME]
**Password:** [PASSWORD]

**Submission Form:** [GOOGLE_FORM_LINK]
**Slack Channel:** #hackathon-sprint

---

## Quick-Start Guides

### Claude Code

**What it does:** AI pair programmer for rapid development

**Setup:**
```bash
# Install Claude Code
# Download from: anthropic.com/code

# Set API key
export ANTHROPIC_API_KEY="your-key-here"

# Or use the UI to configure
```

**Best for:**
- Full-stack web applications
- Debugging complex errors
- Refactoring messy code
- Generating boilerplate
- Writing tests

**Quick Tips:**
- Be specific about what you want
- Ask it to explain code before modifying
- Use it to generate entire components
- Great for debugging: paste error and context
- Can commit directly to git

**Example Prompts:**
```
"Create a React component for a todo list with add/delete functionality"

"Debug this error: [paste error message and relevant code]"

"Refactor this function to be more readable and efficient"

"Add error handling and loading states to this API call"

"Write unit tests for this component"
```

**Documentation:** https://docs.anthropic.com/claude-code

---

### Claude Cowork

**What it does:** Multi-agent workspace for complex projects

**Setup:**
```bash
# Access via web interface
# Visit: cowork.anthropic.com

# Or API integration
pip install anthropic-cowork
```

**Best for:**
- Complex project planning
- Multiple concurrent tasks
- Backend + frontend coordination
- Architecture decisions
- Team collaboration simulation

**Quick Tips:**
- Use different agents for different concerns
- Agent 1: Backend logic
- Agent 2: Frontend UI
- Agent 3: Database design
- Coordinate between agents
- Great for larger projects

**Example Workflow:**
1. Planning Agent: "Design the architecture for a todo app with user auth"
2. Backend Agent: "Build the API endpoints for the todo app"
3. Frontend Agent: "Create the React UI consuming those endpoints"
4. Review Agent: "Review the code and suggest improvements"

**Documentation:** https://docs.anthropic.com/claude-cowork

---

### Manus AI

**What it does:** Visual-first AI for UI/UX and design

**Setup:**
```bash
# Access via web interface
# Visit: manus.ai

# API access
npm install @manus/ai
```

**Best for:**
- Landing pages
- UI components
- Design systems
- Visual prototypes
- Rapid iteration on design

**Quick Tips:**
- Start with visual description
- Upload screenshots for reference
- Iterate quickly on design
- Export to React/Vue/HTML
- Great for non-designers

**Example Prompts:**
```
"Create a modern landing page for a todo app with hero section, features, and CTA"

"Design a card component for displaying user profiles"

"Build a dashboard layout with sidebar navigation and content area"

"Create a dark mode design system with these brand colors: #E8913A, #0A0A0A, #F5F0EB"
```

**Documentation:** https://docs.manus.ai

---

### OpenClaw

**What it does:** Browser automation and web scraping

**Setup:**
```bash
# Install browser extension
# Visit: openclaw.ai/extension

# Or use the SDK
npm install openclaw
```

**Best for:**
- Data collection from websites
- Automated testing
- Browser task automation
- Repetitive workflows
- Integration testing

**Quick Tips:**
- Record actions first, then modify
- Handle dynamic content carefully
- Add error handling for missing elements
- Rate limit your requests
- Respect robots.txt

**Example Use Cases:**
```javascript
// Scrape data
await claw.scrape('https://example.com', {
  selector: '.product',
  fields: ['title', 'price', 'rating']
});

// Automate form filling
await claw.fillForm('#signup-form', {
  email: 'test@example.com',
  password: 'secure123'
});

// Take screenshots
await claw.screenshot('dashboard', {
  fullPage: true
});
```

**Documentation:** https://docs.openclaw.ai

---

## Project Idea Starters

### Automation Projects

**Newsletter Curator**
- Scrape RSS feeds (OpenClaw)
- Summarize articles (Claude Code)
- Generate newsletter (Manus AI)
- Schedule distribution

**Social Media Scheduler**
- Upload content and schedule
- AI caption generation (Claude Code)
- Preview different formats (Manus AI)
- Auto-post via APIs

**Receipt Processor**
- Upload receipt image
- Extract data with OCR
- Categorize expenses (Claude Code)
- Generate reports

**Meeting Notes Generator**
- Upload audio/transcript
- Summarize key points (Claude Code)
- Extract action items
- Send to attendees

### Productivity Tools

**Personal CRM**
- Track connections and conversations
- AI-suggested follow-ups (Claude Code)
- Contact enrichment
- Relationship scoring

**Job Application Tracker**
- Track applications
- Auto-fill from job postings (OpenClaw)
- Interview prep suggestions (Claude Code)
- Status dashboard (Manus AI)

**Code Snippet Manager**
- Save and tag snippets
- AI search and categorization (Claude Code)
- Share with team
- Usage analytics

**Reading List Organizer**
- Save articles to read
- AI summarization (Claude Code)
- Topic clustering
- Progress tracking

### Creative Projects

**AI Meme Generator**
- Template library
- AI caption generation (Claude Code)
- Trending topic integration
- Share to social media

**Recipe Creator**
- Input available ingredients
- Generate recipe ideas (Claude Code)
- Nutritional analysis
- Shopping list for missing items

**Workout Plan Builder**
- User goals and constraints
- AI-generated workout plan (Claude Code)
- Progress tracking
- Exercise demonstrations

**Study Flashcard Maker**
- Upload notes or PDF
- Auto-generate flashcards (Claude Code)
- Spaced repetition algorithm
- Progress analytics

### Developer Tools

**API Testing Dashboard**
- Test endpoints quickly
- Save request collections
- Response visualization (Manus AI)
- Share with team

**GitHub Repo Analyzer**
- Analyze repo health (OpenClaw to scrape)
- Code quality metrics (Claude Code)
- Contributor insights
- Documentation coverage

**Local Event Aggregator**
- Scrape multiple event sites (OpenClaw)
- Deduplicate and categorize (Claude Code)
- Filter by interests
- Calendar integration

**Web Scraper for Deals**
- Monitor product prices (OpenClaw)
- Alert on price drops
- Price history charts (Manus AI)
- Share deals with community

---

## Judging Rubric

Your project will be scored on:

### Functionality (30 points)
- **Does it work?** Can you demonstrate core functionality?
- **Core features implemented?** Are the main features working?
- **Technical execution?** Quality of implementation?

**Tips to score well:**
- Focus on ONE working feature over many broken ones
- Test your demo multiple times before presenting
- Have a backup (screen recording) in case of issues

### AI Integration (25 points)
- **Effective use of AI tools?** Did you leverage AI capabilities?
- **Appropriate tool selection?** Right tool for the job?
- **Creative application?** Unique use of AI features?

**Tips to score well:**
- Use AI for what it's good at (boilerplate, styling, logic)
- Combine multiple tools if it makes sense
- Explain HOW AI helped in your demo

### Impact (25 points)
- **Real problem solved?** Does this address a genuine need?
- **Potential user value?** Would people actually use this?
- **Practicality?** Is this feasible to maintain/scale?

**Tips to score well:**
- Build something YOU would use
- Clearly articulate the problem in your demo
- Show potential for real-world application

### Presentation (20 points)
- **Clear explanation?** Can you articulate what you built?
- **Demo quality?** Is the demo smooth and understandable?
- **Storytelling?** Do you make it engaging?

**Tips to score well:**
- Practice your 2-minute demo
- Focus on the "why" not just the "what"
- Show confidence and enthusiasm

---

## Demo Format (2 Minutes)

You have **exactly 2 minutes** to present. Structure it like this:

### 30 seconds: The Problem
- What problem are you solving?
- Why does it matter?
- Who would use this?

**Example:**
> "Developers waste 30 minutes daily searching for code snippets they've written before. We built a smart snippet manager that uses AI to categorize and search your code instantly."

### 60 seconds: The Demo
- Show it working
- Focus on core functionality
- No slides - just show the product

**Tips:**
- Start with the app already loaded
- Use real data, not placeholders
- Show the happy path (what works)
- Have backup screen recording ready

### 30 seconds: The Tech
- What AI tools did you use?
- How did they help?
- Any interesting challenges?

**Example:**
> "We used Claude Code for the search algorithm and categorization logic, and Manus AI for the UI. The biggest challenge was rate limiting, which we solved by caching results."

**Time Management:**
- 1:45 - You'll get a warning
- 2:00 - Hard stop
- Practice at home to nail the timing

---

## Submission Requirements

**Submit by 2:30pm via Google Form:**

**Required:**
- GitHub repository link (public repo)
- Project name
- Team member names
- 2-3 sentence description
- AI tools used

**Optional but recommended:**
- Live demo URL
- Demo video (backup)
- Screenshots
- Challenges faced
- Future plans

**Before submitting:**
- [ ] Make sure GitHub repo is public
- [ ] Test that demo URL works in incognito browser
- [ ] Verify all team members are listed
- [ ] Double-check description is clear

---

## Quick Reference: Tech Stack

### Frontend Frameworks
- **React:** Component-based UI (popular, great with Claude Code)
- **Next.js:** React framework with routing (easy deployment)
- **Vue:** Progressive framework (simpler learning curve)
- **Svelte:** Lightweight and fast

### Backend
- **Node.js + Express:** JavaScript backend
- **Python + Flask:** Simple API creation
- **Firebase:** Backend-as-a-service (no server setup)
- **Supabase:** Open-source Firebase alternative

### Deployment (Free Tiers)
- **Vercel:** Next.js and React apps (instant deployment)
- **Netlify:** Static sites and serverless functions
- **Fly.io:** Full-stack apps with databases
- **Railway:** Databases and backend hosting
- **Replit:** Code and host in browser

### Database
- **Supabase:** PostgreSQL (free tier)
- **Firebase:** NoSQL (free tier)
- **MongoDB Atlas:** Document database (free tier)
- **LocalStorage:** Quick client-side storage (no backend needed)

### Styling
- **Tailwind CSS:** Utility-first CSS (fast styling)
- **Shadcn/UI:** Beautiful components (works with Manus AI)
- **Material-UI:** React components
- **CSS Modules:** Scoped CSS

---

## Common Pitfalls (and How to Avoid Them)

### Scope Too Large
**Problem:** Trying to build too many features
**Solution:** Pick ONE feature and make it work perfectly

### No Error Handling
**Problem:** App crashes on edge cases
**Solution:** Add try-catch, loading states, error messages

### Deploy Too Late
**Problem:** Scrambling to deploy in last 5 minutes
**Solution:** Deploy early (even broken), iterate on live site

### No Backup Plan
**Problem:** Demo fails during presentation
**Solution:** Record working demo video beforehand

### Over-Engineering
**Problem:** Spending time on architecture instead of features
**Solution:** Hardcode values, skip database, use localStorage

### Ignoring AI Tools
**Problem:** Writing everything manually
**Solution:** Let AI generate boilerplate and styling

### Poor Time Management
**Problem:** 30 minutes left and no working code
**Solution:** Check time every 30 minutes, adjust scope

---

## Time Management Strategy

### 0:00-0:30 (First 30 minutes)
- [ ] Finalize idea (max 10 minutes deciding)
- [ ] Set up GitHub repo
- [ ] Initialize project (create-react-app, etc.)
- [ ] Write down MVP feature list (1-3 features max)

### 0:30-1:00 (Second 30 minutes)
- [ ] Build core functionality (one feature working)
- [ ] No styling yet, just make it work
- [ ] Test basic flow
- [ ] Commit to GitHub

### 1:00-1:30 (Third 30 minutes)
- [ ] Add second feature OR polish first feature
- [ ] Basic styling (Tailwind/Manus AI)
- [ ] Deploy to Vercel/Netlify
- [ ] Test deployed version

### 1:30-2:00 (Fourth 30 minutes)
- [ ] Polish UI/UX
- [ ] Add error handling
- [ ] Test edge cases
- [ ] Record backup demo video

### 2:00-2:30 (Final 30 minutes)
- [ ] Final bug fixes
- [ ] Update README with setup instructions
- [ ] Final deploy
- [ ] Prepare 2-minute demo script
- [ ] Submit to Google Form

---

## Resource Links

### AI Tools
- Claude Code: https://anthropic.com/code
- Claude Cowork: https://cowork.anthropic.com
- Manus AI: https://manus.ai
- OpenClaw: https://openclaw.ai

### Deployment
- Vercel: https://vercel.com
- Netlify: https://netlify.com
- Fly.io: https://fly.io
- Railway: https://railway.app

### UI/Design
- Tailwind CSS: https://tailwindcss.com
- Shadcn/UI: https://ui.shadcn.com
- Heroicons: https://heroicons.com
- Coolors (color palettes): https://coolors.co

### Backend Services
- Supabase: https://supabase.com
- Firebase: https://firebase.google.com
- MongoDB Atlas: https://mongodb.com/atlas

### Learning Resources
- MDN Web Docs: https://developer.mozilla.org
- React Docs: https://react.dev
- Next.js Docs: https://nextjs.org/docs

### Code & Coffee
- Website: https://codecoffeephilly.com
- Slack: [WORKSPACE_LINK]
- Email: hello@codecoffeephilly.com

---

## Need Help During Sprint?

### Technical Issues
1. Check Slack #hackathon-sprint channel
2. Raise your hand - mentors are circulating
3. Ask teammates or nearby participants
4. Check documentation links above

### Stuck on Your Project
1. Simplify scope - what's the SIMPLEST version?
2. Ask Claude Code to help debug
3. Flag a mentor for architecture help
4. Consider pivoting if less than 60 min left

### API/Tool Not Working
1. Check API key is correctly set
2. Verify you have credits remaining
3. Try regenerating the key
4. Switch to different tool if critical

### Can't Think of Idea
1. What annoys you daily?
2. What tool do you wish existed?
3. Pick from project starters above
4. Build something YOU would use

---

## Pro Tips from Previous Hackathons

**"Start with the demo in mind"** - Know what you're going to show, then build backward.

**"Deploy first, features second"** - Get a 'Hello World' deployed immediately. Then add features.

**"Use AI for everything except the core logic"** - Let AI handle setup, styling, boilerplate. You focus on the unique part.

**"Hardcode when possible"** - Mock data is faster than building a database.

**"Steal liberally"** - Use templates, copy-paste from docs, find similar projects.

**"Test your demo 3 times"** - What works on localhost might break in production.

**"Record everything"** - Screen recording is your safety net.

**"Solo advantages: speed. Team advantages: skills."** - Solo = faster decisions. Team = more capabilities. Both can win.

**"Energy management matters"** - Take a 5-min walk if stuck. Fresh eyes help.

**"The best time to ask for help is NOW"** - Don't wait until 30 minutes left.

---

## After the Hackathon

### Want to Continue Your Project?
- Join #hackathon-showcase on Slack
- Book office hours with mentors
- Apply to Code & Coffee's mentorship program
- Pitch at our next founder dinner

### Turn It Into a Startup?
- Talk to Tony Siu (ex-Google, a16z-backed founder)
- Connect with sponsor network (Google, Anthropic, Pinecone)
- Access Pennovation Center resources
- Showcase at our next pitch competition

### Just Want to Learn More?
- Join weekly workshops (every [DAY])
- Attend founder dinners (monthly)
- Participate in project showcases (quarterly)
- Join 3,500+ members in our community

---

## Code of Conduct

**Be Respectful**
- Treat everyone with kindness
- Value diverse perspectives
- Be inclusive and welcoming

**Focus on Learning**
- Ask questions
- Share knowledge
- Help others when you can

**Build Together**
- Collaborate, don't compete destructively
- Celebrate everyone's progress
- Support each other's demos

**Report Concerns**
- Talk to any organizer
- Use Slack DM to leadership
- We take all concerns seriously

---

## Sponsors & Partners

**This event is made possible by:**

**Google** - API credits and technical support
**Anthropic** - Claude credits and tooling
**Pinecone** - Vector database access
**Ben Franklin Technology Partners** - Funding and resources
**Pennovation Center** - Venue and ecosystem support
**The Turkish Brew** - Hosting and hospitality

**Fiscally sponsored by:** Hack Club (EIN 81-2908499)

---

## Final Reminders

⏰ **Time:** 2 hours to build
📍 **Submit by:** 2:30pm
🎤 **Demo:** 2 minutes per team
🏆 **Prizes:** 4 categories

**Most important:** Have fun. Learn. Ship.

Good luck!

**- The Code & Coffee Team**

---

**Code & Coffee Philadelphia**
3,500+ members | 204+ events | Philadelphia's largest community-driven tech nonprofit

Founded by Tony Siu (self-taught engineer, ex-Google research, a16z-backed startup founder)

codecoffeephilly.com | hello@codecoffeephilly.com
