# Build Your Startup MVP in One Night -- Participant Handout

**Code & Coffee Philadelphia** | codephilly.com | @philly_codes
**Workshop:** Startup MVP Night
**Venue:** The Turkish Brew, 1444 N 7th St, Philadelphia

---

## The Three-Tool Stack

| Tool | Purpose | When to Use |
|------|---------|-------------|
| **Manus AI** | Market research, competitor analysis, customer validation | Before building anything |
| **Claude Cowork** | Business plans, financial models, presentations, documents | Business strategy phase |
| **Claude Code** | Build the actual product -- frontend, backend, database, deployment | Development phase |

---

## Phase 1: Validate Your Idea (Manus AI)

### Market Research Prompt
```
Research the market for [your product idea]. Find:
1. Total addressable market (TAM) with source
2. Top 5 competitors with pricing and key features
3. Target customer demographics and pain points
4. 3 underserved niches competitors are missing
5. Recommended pricing strategy based on market data
Format as a one-page market brief.
```

### Competitor Deep Dive
```
Analyze [competitor name] in detail:
- Their pricing tiers and feature breakdown
- Customer reviews (positive and negative themes)
- Technical stack (if detectable)
- Their biggest weakness based on user complaints
- How a new product could differentiate
```

### Customer Validation
```
Find 10 online communities (Reddit, forums, social media)
where [target customer] discusses [problem].
Summarize the top 5 pain points they express.
Include direct quotes and links.
```

---

## Phase 2: Business Plan (Claude Cowork / Claude Code)

### One-Page Business Plan Prompt
```
Create a one-page business plan for [product name]:
- Problem: [1-2 sentences]
- Solution: [1-2 sentences]
- Target Market: [size + demographics]
- Revenue Model: [how you make money]
- Key Metrics: [3-5 KPIs to track]
- Competition: [top 3 competitors + your differentiator]
- 90-Day Roadmap:
  - Month 1: [MVP + initial users]
  - Month 2: [iterate + grow]
  - Month 3: [monetize + scale]
```

### Financial Model Prompt
```
Create a 12-month financial projection for [product]:
Monthly Costs:
- Hosting: $[X]
- Domain: $[X]
- API costs: $[X]
- Marketing: $[X]

Revenue Assumptions:
- Free tier: [X] users/month growing [X]%
- Conversion to paid: [X]%
- Price per paid user: $[X]/month

Calculate: monthly burn rate, break-even point,
12-month revenue projection, runway at $0 investment
```

---

## Phase 3: Build Your MVP (Claude Code)

### The MVP Prompt Template
```
Build a [type of app] called "[name]" for [target users]
that solves [problem].

Core features (MVP only):
1. [Most important feature]
2. [Second most important]
3. [Landing page with email capture]

Tech stack: Next.js, Tailwind CSS, SQLite
Include: responsive design, clean UI, sample/demo data

This is an MVP. Focus on ONE workflow that works perfectly.
Do not over-engineer. Ship fast.
```

### MVP Prompt Examples

**SaaS Tool:**
```
Build a SaaS MVP called "TrackFlow" for project managers
that solves the problem of scattered task tracking.
Core features: 1) Kanban board with drag-and-drop
2) Task creation with assignee, due date, priority
3) Landing page with waitlist signup
Use Next.js, Tailwind, SQLite. Responsive mobile design.
```

**Marketplace:**
```
Build a marketplace MVP called "ChefDirect" for local chefs
to sell meal kits directly to customers.
Core features: 1) Chef profile with menu items
2) Customer browse and order flow
3) Landing page with location-based search
Use Next.js, Tailwind, SQLite. Mobile-first design.
```

**Productivity Tool:**
```
Build a productivity MVP called "FocusBlock" for remote
workers who lose time to distracting websites.
Core features: 1) Dashboard showing focus time stats
2) Block list manager with scheduling
3) Landing page with Chrome extension download CTA
Use Next.js, Tailwind, SQLite. Dark mode default.
```

### Iteration Prompts
```
# Add social proof
"Add a testimonials section to the landing page with 3
placeholder testimonials. Add an animated stats counter
showing '500+ users' and '10,000 tasks completed'."

# Improve UX
"The signup flow has too many steps. Reduce to email-only
signup. Show the dashboard immediately after signup with
sample data so users see value in 10 seconds."

# Add monetization
"Add a pricing page with three tiers: Free, Pro ($12/mo),
and Team ($29/mo per user). Include a feature comparison
table. Add Stripe checkout placeholder buttons."
```

---

## Phase 4: Deploy

### Vercel (Recommended -- Fastest)
```bash
npx vercel --yes
```

### Netlify
```bash
npx netlify deploy --prod
```

### Production Optimization Prompt
```
Prepare this project for production deployment:
- Optimize bundle size
- Add meta tags for SEO (title, description, OG image)
- Add a favicon
- Set up proper error pages (404, 500)
- Add Google Analytics placeholder
- Ensure all links work and images load
```

---

## Phase 5: The 60-Second Pitch

### Template
```
[10 sec] PROBLEM: "[Target users] waste [X hours/dollars]
every [time period] on [problem]."

[10 sec] SOLUTION: "[Product name] is a [category] that
[solves the problem] by [key mechanism]."

[25 sec] DEMO: [Open laptop. Show the app. Walk through
the core user workflow. Show it's real, not a mockup.]

[15 sec] ASK: "We launched tonight. We're looking for
[beta users / co-founder / first 10 customers / feedback].
Find me after this."
```

### Pitch Tips
- Practice 3 times before presenting
- Make eye contact, not laptop contact
- The demo is the star -- let the product speak
- End with a specific ask, not a vague "let me know"

---

## After Tonight: Week 1 Playbook

| Day | Action | Goal |
|-----|--------|------|
| 1-2 | Send MVP URL to 5 target customers | Get real user feedback |
| 3 | Fix top 3 issues users found | Improve based on data |
| 4 | Add waitlist / email capture | Build user pipeline |
| 5 | Write compelling landing page copy | Convert visitors |
| 6-7 | Share publicly (LinkedIn, Reddit, Discord) | Get 50 visitors, 10 signups |

---

## Philly Startup Resources

### Through Code & Coffee
- **Founder Fridays** -- Every Friday, 10am-6pm at Pennovation Center (UPenn)
- **Pitch Competition** -- 277 RSVPs at last event. Judges from Wharton, Ben Franklin, VC firms.
- **Saturday Meetups** -- Get developer feedback every Saturday 1pm at Turkish Brew
- **Discord** -- discord.gg/5Vev8Ur3HX -- #startup-founders channel

### Philadelphia Ecosystem
- **Ben Franklin Technology Partners** -- 2,000+ companies supported, $5B+ impact
- **Pennovation Center** -- UPenn's 58,000 sq ft innovation hub, 70+ companies
- **One Six One Ventures** -- VC partner in the C&C network
- **Foundry (foundryphl.org)** -- Startup hub and community
- **Philadelphia tech ecosystem:** $92B value, $576M in AI funding (2024)

### Funding Readiness
- At MVP stage: apply to accelerators (Y Combinator, Techstars)
- At traction stage (100+ users): approach angel investors, Ben Franklin
- At revenue stage: approach VCs like One Six One Ventures

---

## Community Links

| Platform | Link |
|----------|------|
| Discord | discord.gg/5Vev8Ur3HX |
| Meetup | meetup.com/code-coffee-philly |
| Instagram | @philly_codes |
| Website | codephilly.com |
| Substack | @codecoffeephilly |
| Merch | nol-kky-shop.fourthwall.com |
| Donations | hcb.hackclub.com/donations/start/code-and-coffee-philadelphia |

---

## Next Workshop
**OpenClaw: Your Personal AI Agent** -- Set up a free, self-hosted AI agent for personal and startup productivity. Check Meetup for date.

---

*"Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less." -- Tony Siu, Founder*

*Code & Coffee Philadelphia | 3,500+ members | 204+ events | Your Space to Build & Brew*
