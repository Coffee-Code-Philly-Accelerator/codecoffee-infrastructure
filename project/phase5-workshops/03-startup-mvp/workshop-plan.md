# Workshop Plan: Build Your Startup MVP in One Night

## Facilitator Guide -- Minute-by-Minute

**Workshop Title:** Build Your Startup MVP in One Night
**Duration:** 2.5 hours (150 minutes)
**Venue:** The Turkish Brew, 1444 North 7th Street, Philadelphia, PA 19122
**Capacity:** 60 seated
**Target Audience:** Founders (technical and non-technical), builders, aspiring entrepreneurs
**Required Equipment:** Projector, facilitator laptop, backup hotspot, timer visible on screen
**Facilitator Prep:** Arrive 45 minutes early. Review startup ideas from registration forms. Identify potential co-founder matches.

---

## Pre-Workshop Checklist (45 minutes before)

- [ ] Arrive at Turkish Brew, test projector and WiFi
- [ ] Review registration data: startup ideas, co-founder interest, technical levels
- [ ] Create co-founder matching list for networking segment
- [ ] Prepare facilitator's demo MVP project (pre-tested, can be built in 15 min)
- [ ] Set up timer display visible on projector (countdown during build sprint)
- [ ] Place handouts on seats
- [ ] Set up "Non-Technical Founder Help Desk" at one table (volunteer who can pair with non-coders)
- [ ] Pre-open all three tools: Manus AI, Claude Cowork, Claude Code
- [ ] Have backup demo ready in case internet issues prevent Manus AI access
- [ ] Write WiFi password on whiteboard

---

## Minute-by-Minute Breakdown

### BLOCK 1: Welcome + Idea Validation (0:00 - 0:20)

#### 0:00 - 0:08 | Opening
**Talking Points:**
- "Welcome to MVP Night. Tonight's promise is simple: you walk out with a working product. Not a deck. Not a wireframe. A product with a URL."
- "Quick stats: the average MVP costs $15K and takes 3 months to build. Tonight it costs $0 and takes 2 hours. The tools have changed. Let's use them."
- "Show of hands: who has a specific startup idea? Who's here to explore? Who's non-technical?"
- Brief Code & Coffee context: 3,500 members, pitch competition had 277 RSVPs, backed by Google and Anthropic, integrated into Philly's $92B tech ecosystem

#### 0:08 - 0:12 | Idea Clarification Exercise (4 minutes)
**Action:** Everyone writes their idea in one sentence on paper.

**Template on screen:**
```
"A [type of product] for [target customer] that helps them [solve problem]."
```

**For people without ideas, suggest:**
- "An invoice tracker for freelance designers"
- "A meal planning app for busy parents"
- "A job application tracker for developers"
- "A client CRM for personal trainers"

**Talking Points:**
- "If your sentence has more than 20 words, it's too complicated. Simplify."
- "If you can't name the target customer, you don't have an idea yet. Pick a person."

#### 0:12 - 0:20 | Manus AI: Market Validation (8 minutes)
**Action:** Live demo of Manus AI for market research, then everyone does their own.

**Demo Script:**
Open Manus AI and enter:
```
Research the market for a SaaS tool that helps freelancers track invoices and expenses. Find:
1. Total addressable market size
2. Top 5 competitors with pricing
3. Target customer demographics and pain points
4. 3 underserved niches or features competitors miss
5. Pricing benchmark recommendation
Format as a concise market brief.
```

**Talking Points (while Manus works):**
- "Manus is an autonomous agent. It's browsing the web, analyzing competitor sites, pulling market data -- all without you clicking anything."
- "This replaces $3K-$5K of market research. It takes 3 minutes."
- "Now everyone: open Manus AI and run the same type of query for YOUR idea."

**Troubleshooting:**
| Issue | Fix |
|-------|-----|
| Manus AI is slow | It can take 2-5 minutes. Move to next step while it processes. |
| No Manus account | Pair with neighbor. Or use Claude: "Research the market for [idea]" (less thorough but works) |
| Idea too vague | Help them narrow: "Who specifically would pay for this?" |

---

### BLOCK 2: Business Plan with Claude Cowork (0:20 - 0:40)

#### 0:20 - 0:30 | One-Page Business Plan Demo
**Action:** Show Claude Cowork creating a business plan.

**Demo Script:**
```
Create a one-page business plan for "InvoiceFlow" - a SaaS invoicing tool for freelancers. Include:
- Problem: Freelancers lose 5+ hours/month on invoicing and expense tracking
- Solution: AI-powered invoice generation and expense categorization
- Target Market: 59 million freelancers in the US (Bureau of Labor Statistics)
- Revenue Model: Freemium -- free for 5 invoices/month, $12/month for unlimited
- Key Metrics: MRR, churn rate, CAC, LTV
- 90-Day Roadmap: Month 1 (MVP + 100 beta users), Month 2 (iterate + 500 users), Month 3 (paid tier + revenue)
Format as a professional one-page document.
```

**Talking Points:**
- "A one-page business plan is all you need at this stage. Investors don't read 40-page plans. They skim one page and decide if they want to talk."
- "The 90-day roadmap is the most important section. It shows you know what to do NEXT, not just what to dream about."

#### 0:30 - 0:40 | Financial Model + Attendee Build Time
**Action:** Quick demo of financial model, then everyone creates their own docs.

**Demo Script:**
```
Create a simple financial projection for InvoiceFlow:
- Monthly costs: hosting ($20), domain ($1), Anthropic API ($20), total $41
- Revenue assumptions: 100 free users converting at 5% = 5 paid users at $12 = $60/mo
- Growth: 2x users monthly for first 6 months
- Calculate: break-even point, 12-month projection, runway at $0 investment
```

**Instructions to attendees:**
- "Take 10 minutes. Create YOUR business plan and financial model."
- "Non-technical founders: this is YOUR time to shine. You know your market better than any AI."
- "If Claude Cowork isn't available, use Claude Code: same prompts, different interface."

---

### BLOCK 3: Build Sprint with Claude Code (0:40 - 1:30)

#### 0:40 - 0:55 | Live MVP Build Demo (15 minutes)
**Action:** Build the demo MVP from scratch on the projector.

**Demo Script:**
```bash
mkdir invoiceflow && cd invoiceflow
claude
```

Prompt:
```
Build a SaaS MVP for freelancer invoicing called "InvoiceFlow" with Next.js and Tailwind CSS:

1. Landing page: headline, 3 key benefits, email waitlist signup, testimonials section
2. Dashboard: overview of invoices (sent, paid, overdue), total revenue
3. Invoice creator: client name, items/descriptions, amounts, tax, due date, generate PDF preview
4. Expense tracker: add expenses with category, amount, date, receipt upload placeholder

Use SQLite for data storage. Include responsive mobile design.
This is an MVP -- focus on core workflow, not polish.
```

**Talking Points (narrate as Claude builds):**
- "Watch the file count. Claude is creating: landing page, dashboard, invoice form, expense tracker, database schema, API routes, navigation -- all connected."
- "This is 15-20 files of production-quality code. A developer would take 1-2 weeks to write this manually."
- Point out each file's purpose as it's created
- Run the app: `npm run dev` -- show it working in the browser

#### 0:55 - 1:00 | Iterate the Demo (5 minutes)
```
Add a dark mode toggle. Make the landing page more compelling -- bigger headline, gradient background, animated stats counter. Add a "Powered by AI" badge.
```

**Talking Points:**
- "Iteration is instant. Describe the change, Claude makes it. This is how you'll spend the next 30 minutes on YOUR MVP."

#### 1:00 - 1:30 | Everyone Builds (30 minutes)
**Action:** The main build sprint. Everyone works on their own MVP.

**On screen:** Display a countdown timer (30:00 -> 0:00)

**Facilitation:**
- Start a visible timer on the projector
- Display the MVP prompt template on a second screen or whiteboard:
  ```
  Build a [type of app] for [target users] that solves [problem].
  Core features: [1], [2], [3].
  Use Next.js, Tailwind CSS, and SQLite.
  Include: landing page with email capture, core feature, responsive design.
  This is an MVP -- keep it simple.
  ```
- Roam the room with volunteers
- Help non-technical founders pair with technical neighbors
- Periodically call out time: "20 minutes left!" "10 minutes!" "5 minutes -- start wrapping up!"

**Non-Technical Founder Support:**
- Pair each non-technical founder with a technical volunteer
- The founder dictates, the AI codes, the volunteer troubleshoots
- "You don't need to understand the code. You need to describe what your product does."

**Troubleshooting:**
| Issue | Fix |
|-------|-----|
| Claude Code is slow | Use `/compact`. Or use one-shot mode: `claude "add feature X"` |
| Build errors | "Fix all build errors and make sure the app runs" |
| Scope creep | "Remember: MVP. One core feature that works perfectly." |
| No idea what to build | Suggest the demo app (invoicing) or a portfolio site |

---

### BLOCK 4: Deploy + Polish (1:30 - 1:50)

#### 1:30 - 1:40 | Deployment (10 minutes)
**Action:** Help everyone deploy their MVPs.

**On screen:**
```bash
# Deploy to Vercel (fastest)
npx vercel --yes

# Or deploy to Netlify
npx netlify deploy --prod
```

**Demo on projector:** Deploy the demo MVP, show the live URL.

**Talking Points:**
- "Your MVP is now live on the internet. Send this URL to anyone."
- "If deployment fails, don't panic. Say: 'Fix the build errors so this deploys to Vercel.'"

#### 1:40 - 1:50 | Quick Polish + Pitch Prep
**Action:** Everyone spends 10 minutes polishing their app and preparing their 60-second pitch.

**On screen -- pitch template:**
```
Line 1 (10 sec): "[Target users] waste [X] every [time] on [problem]."
Line 2 (10 sec): "[Product] is a [category] that [solves it] by [mechanism]."
Line 3 (25 sec): [Open laptop, walk through core feature live]
Line 4 (15 sec): "I launched tonight. I'm looking for [beta users/feedback/co-founder]."
```

---

### BLOCK 5: Mini Pitches + Networking (1:50 - 2:30)

#### 1:50 - 2:10 | 60-Second Pitch Demos (20 minutes)
**Action:** 8-10 founders pitch their MVPs in 60 seconds each.

**Facilitation:**
- Ask for volunteers. Aim for 8-10 pitches.
- Strict 60-second timer (visible on screen)
- After each pitch: 30 seconds of audience reaction (snap/clap, no Q&A during this segment)
- Take photos of each founder with their MVP on screen (for social media)

**If fewer than 8 volunteers:**
- "Everyone turn to your neighbor and do your 60-second pitch. Practice with each other."
- Then ask for volunteers from those conversations

**Talking Points after pitches:**
- "Every single one of these products was built TONIGHT. That's the power of AI-assisted development."
- "If you liked someone's idea, go talk to them during networking. This is how co-founder relationships start."

#### 2:10 - 2:30 | Networking + Co-Founder Speed Matching
**Action:** Open networking with structured co-founder matching.

**Co-Founder Speed Matching (optional, 10 minutes):**
- If enough people indicated interest on registration forms
- Pair technical founders with non-technical founders
- 3-minute conversations, rotate
- "Exchange info if there's a spark. No pressure."

**General Networking:**
- "Share your deployed URLs. Get feedback from developers in the room."
- "Join our Discord -- post your MVP in #show-and-tell."
- Promote Founder Fridays at Pennovation Center
- Mention upcoming pitch competition
- Thank Turkish Brew and volunteers

---

## Post-Workshop Checklist

- [ ] Send post-event email (Sunday morning)
- [ ] Post photos of founders with MVPs on Instagram
- [ ] Share deployed MVP URLs in Discord (with founders' permission)
- [ ] Send feedback survey
- [ ] Follow up with co-founder matches
- [ ] Connect interested founders with Pennovation Center / Ben Franklin contacts
- [ ] Log attendance, deployment success rate, pitch participation
- [ ] Thank Turkish Brew staff

---

## Emergency Fallbacks

| Scenario | Plan B |
|----------|--------|
| WiFi fails | Mobile hotspot. Pre-downloaded templates for offline scaffolding. |
| Manus AI is down | Use Claude Code for market research: "Research the market for [idea]" |
| Claude Cowork unavailable | Use Claude Code for business plan generation |
| Low deployment success | Pair struggling founders with experienced devs. Focus on local demo. |
| No one volunteers to pitch | Facilitator pitches the demo. Then "neighbor pitch" exercise. |

---

## Volunteer Briefing Notes

1. **Priority:** Help non-technical founders. They need the most guidance with Claude Code.
2. **Scope management:** If someone is trying to build too much, redirect: "What's the ONE thing your MVP needs to do?"
3. **Deployment:** Be ready to help with Vercel/Netlify deployment. Common issues: missing build scripts, environment variables, Node version mismatches.
4. **Encouragement:** This might be someone's first time building software. Celebrate every small win.
5. **Co-founder matching:** During networking, introduce founders you think would complement each other.

---

## Key Metrics to Track

- Total attendees (technical vs non-technical split)
- Number of MVPs successfully deployed
- Number of 60-second pitches given
- Co-founder matches made
- Discord joins within 48 hours
- Founder Friday attendance in following weeks
- Pitch competition registrations from attendees

---

*Workshop plan prepared by Code & Coffee Philadelphia*
*Facilitator guide version 1.0*
*Contact: codephilly.com | discord.gg/5Vev8Ur3HX*
