# MISSION: BUILD THE FULL INFRASTRUCTURE FOR CODE & COFFEE PHILADELPHIA
# You are the orchestrator. You have sub-agents. Use them. Do not try to hold everything in one context.

## YOUR MISSION
Build 85+ deliverables that make Code & Coffee Philadelphia the undisputed #1 community-driven tech nonprofit in the United States. Every artifact must be production-ready, strategically interconnected, and capable of closing real deals with sponsors, government funders, universities, and employers.

## HOW TO READ THIS PROMPT
- This file (EXECUTE.md) = your orders. Follow them in sequence.
- CONTEXT.md (same directory) = reference data about the organization. Feed relevant sections to each sub-agent.
- Do NOT skip phases. Do NOT build everything at once. Follow the phase sequence.
- After every batch: analyze → improve → analyze → improve → analyze → improve → final review (4 cycles).

---

# ═══════════════════════════════════════════════════════════════
# PHASE 0: RESEARCH & STRATEGY (DO THIS FIRST — BEFORE BUILDING ANYTHING)
# ═══════════════════════════════════════════════════════════════

## STEP 0.1 — RESEARCH
Pull live data to supplement CONTEXT.md. Run these searches and save findings to `project/research/`:

```bash
mkdir -p project/research
```

Search and scrape (save key findings to project/research/ecosystem.md):
1. codephiladelphia.com — pull full site content, sponsors, programs, team
2. codephilly.com — same (likely mirror, confirm)
3. meetup.com/code-coffee-philly — pull member count, event list, ratings, reviews
4. LinkedIn "Code & Coffee Philadelphia" company page — pull follower count, posts, about section
5. Instagram @philly_codes — pull follower count, recent post engagement
6. GitHub CodeandCoffeeCommunity — pull repos, stars, contributors
7. Technical.ly Philadelphia — search "Code and Coffee" for press articles
8. Philadelphia workforce development landscape — search: Philadelphia Works, PA ETPL, WIOA providers Philadelphia
9. Philadelphia tech ecosystem 2025-2026 — search: tech sector size, startup rankings, VC funding, major employers
10. CRA requirements for banks in Philadelphia — search: Community Reinvestment Act tech workforce development qualifying
11. Government grants for tech nonprofits Philadelphia — search: DCED grants PA, NSF STEM community grants, DOL workforce grants
12. Comparable nonprofits nationally — search: Resilient Coders, Per Scholas, Year Up, LaunchCode — what makes them successful, what grants do they get, what's their revenue model

Save a summary of all findings to `project/research/ecosystem.md`.

## STEP 0.2 — STRATEGIC ANALYSIS
Using CONTEXT.md + your research, create `project/STRATEGY.md` containing:

1. **SWOT Analysis** — Strengths, Weaknesses, Opportunities, Threats
2. **Competitive Positioning** — How C&C compares to Resilient Coders, Per Scholas, Year Up, LaunchCode, Code for Philly
3. **Revenue Model Assessment** — Current revenue streams vs untapped potential
4. **Grant Readiness Score** — Rate 1-10 across: legal status, financial history, program documentation, outcome tracking, compliance infrastructure, organizational capacity
5. **Top 10 Achievable Grants** — Name, source, amount, deadline, eligibility match (1-10), probability of success, what's missing to apply
6. **Priority Actions** — The 5 highest-ROI moves for the next 90 days
7. **Build Roadmap** — Sequence all 85+ deliverables by strategic impact (what closes revenue first)

Do NOT proceed to Phase 1 until STRATEGY.md is complete and reviewed.

## STEP 0.3 — SETUP
Create the project structure and shared resources:

```bash
mkdir -p project/{phase1-react,phase2-ops,phase3-docs,phase4-grants,phase5-workshops,phase6-strategies,research,shared}
```

Create `project/shared/brand.js`:
```javascript
// Code & Coffee Philadelphia — Design Tokens
export const BRAND = {
  colors: {
    bg: '#0A0A0A',
    bgCard: '#111111',
    text: '#F5F0EB',
    textMuted: 'rgba(245,240,235,0.55)',
    textFaint: 'rgba(245,240,235,0.25)',
    accent: '#E8913A',
    accentDark: '#C4722C',
    accentGlow: 'rgba(232,145,58,0.08)',
    border: 'rgba(245,240,235,0.06)',
    borderHover: 'rgba(232,145,58,0.25)',
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
  },
  fonts: {
    heading: "'Instrument Serif', Georgia, serif",
    body: "'DM Sans', sans-serif",
    mono: "'Space Mono', monospace",
    link: '<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />',
  },
  metrics: {
    members: '3,500+',
    events: '204+',
    jobsLanded: 4,
    companiesStarted: 4,
    sponsors: 12,
    pressFeatures: 5,
    rating: '4.7★',
    organizers: 12,
  },
};
```

Create `project/shared/data.js` with the full testimonials array, sponsor list, event types, and venue data (pull from CONTEXT.md sections 1.3, 1.5, 1.6, 1.13).

Create `project/README.md` as a status tracker:
```markdown
# Code & Coffee Philadelphia — Infrastructure Build
## Status Tracker
| Phase | Batch | Status | Cycle | Notes |
|-------|-------|--------|-------|-------|
| 1 | 1A: Sponsors (#1-5) | NOT STARTED | 0/4 | |
| 1 | 1B: Revenue (#6-10) | NOT STARTED | 0/4 | |
| 1 | 1C: Community (#11-15) | NOT STARTED | 0/4 | |
| 1 | 1D: Media (#16-20) | NOT STARTED | 0/4 | |
| 2 | 2A: Ops (#21-25) | NOT STARTED | 0/4 | |
| 2 | 2B: Templates (#26-30) | NOT STARTED | 0/4 | |
| 3 | 3A: Sponsor docs (#31-35) | NOT STARTED | 0/4 | |
| 3 | 3B: Gov docs (#36-40) | NOT STARTED | 0/4 | |
| 3 | 3C: Impact docs (#41-45) | NOT STARTED | 0/4 | |
| 3 | 3D: Ops docs (#46-50) | NOT STARTED | 0/4 | |
| 4 | 4A: Grant analysis + 5 (#51-55) | NOT STARTED | 0/4 | |
| 4 | 4B: Grant docs (#56-60) | NOT STARTED | 0/4 | |
| 5 | 5A: Member workshops (#1-5) | NOT STARTED | 0/4 | |
| 5 | 5B: Corporate workshops (#6-10) | NOT STARTED | 0/4 | |
| 5 | 5C: Gov/nonprofit workshops (#11-15) | NOT STARTED | 0/4 | |
| 5 | 5D: VC/advanced workshops (#16-20) | NOT STARTED | 0/4 | |
| 6 | Strategies (#81-85) | NOT STARTED | 0/4 | |
```

---

# ═══════════════════════════════════════════════════════════════
# PHASE 1: BUILD 20 INTERACTIVE REACT ARTIFACTS
# Split into 4 batches. Delegate each batch to a sub-agent.
# ═══════════════════════════════════════════════════════════════

## SUB-AGENT DELEGATION PATTERN
For every batch below, create a sub-agent with this instruction template:

```
You are building [BATCH_NAME] for Code & Coffee Philadelphia.

READ these files first:
- project/CONTEXT.md (sections [RELEVANT_SECTIONS])
- project/shared/brand.js (design tokens)
- project/shared/data.js (org data)
- project/STRATEGY.md (strategic context)

BUILD these [N] artifacts, saving each to project/phase1-react/[FILENAME].jsx:
[ARTIFACT SPECS — paste from below]

RULES FOR EVERY .jsx FILE:
- Single file, default export, no external CSS
- Import only: { useState, useEffect, useRef } from "react", lucide-react icons, recharts for charts
- Include the Google Fonts <link> tag inside the component
- Dark theme: bg #0A0A0A, text #F5F0EB, accent #E8913A
- Responsive: works at 320px through 1440px
- Smooth animations: CSS transitions, scroll-triggered reveals, hover states
- Professional enough to show to a Fortune 500 CSR director or government program officer
- Use real data from data.js — no "Lorem ipsum" or "[placeholder]" text anywhere
- Include CTAs that reference other artifacts in the system where relevant

AFTER BUILDING ALL [N] FILES, RUN 4 IMPROVEMENT CYCLES:
Cycle 1: Review every file. List issues with data accuracy, missing content, broken layouts.
         Fix all issues.
Cycle 2: Review every file. Push visual quality from "good" to "exceptional" — add micro-interactions,
         refine copy to be more compelling, ensure animations are smooth and purposeful.
         Fix all issues.
Cycle 3: Review every file. Verify strategic messaging — would this actually close a deal?
         Would a program officer see WIOA alignment? Would a sponsor reply to this?
         Refine all messaging.
Cycle 4: Final review. Check cross-references between artifacts. Verify brand consistency.
         Confirm no console errors. Mark batch COMPLETE.

Log what you changed each cycle in project/README.md.
```

## BATCH 1A — SPONSOR-FACING (Artifacts #1-5)
Delegate to sub-agent with these 5 specs:

**#1 — Sponsorship Prospectus** → `01-sponsorship-prospectus.jsx`
Animated scrolling pitch deck. Sections: Hero with 3,500+ animated counter → Philly $92B ecosystem opportunity → Community demographics → 12+ event formats showcase → Success stories carousel → 4 sponsorship tiers ($1K/$2.5K/$5K/$10K per quarter) with animated reveal → Current 12 sponsor logos → CTA "Request Partnership Details" → Press mentions footer. Scroll-triggered reveals, animated counters, tier comparison toggle.

**#2 — Sponsor ROI Calculator** → `02-roi-calculator.jsx`
Interactive calculator. Left panel inputs: sponsorship level dropdown, duration, primary goal. Right panel live-updating dashboard: estimated impressions, events sponsored, attendee interactions, logo placements, social impressions, talent pipeline access, comparable ad cost, ROI ratio. Animated number transitions. Pie chart showing impression breakdown by channel.

**#3 — Sponsor Fulfillment Dashboard** → `03-fulfillment-dashboard.jsx`
Template showing sponsors exactly what reporting they'll receive. Sponsor header with tier badge → quarter selector → metrics grid (events, attendees, impressions, placements) → event timeline → social media highlights → photo gallery placeholders → upcoming commitments → download report button. This closes deals by eliminating uncertainty.

**#4 — CRA Bank Partnership Pitch** → `04-cra-bank-pitch.jsx`
For Fulton Bank / JP Morgan / CRA-obligated banks. Regulatory-aligned language. Hero "CRA-Qualifying Workforce Development Investment" → CRA requirements explained simply → C&C qualification (Turkish Brew in LMI census tract, free programming removes financial barriers, documented outcomes) → impact metrics visualization → partnership structure ($20K-$50K/year, quarterly CRA reports, named partner) → ROI vs traditional CRA investments → CTA "Schedule CRA Discussion."

**#5 — Venue Partnership Pitch** → `05-venue-pitch.jsx`
For new venues beyond Turkish Brew/Pennovation. Value prop: guaranteed foot traffic, press coverage, social media exposure → Turkish Brew case study with metrics → Pennovation case study (277-person pitch competition) → What we need (space, WiFi, power, projector) → What venues get (bookings, social features, press mentions, logo placement) → CTA "Become a Venue Partner."

## BATCH 1B — REVENUE & IMPACT (Artifacts #6-10)
Delegate to sub-agent with these 5 specs:

**#6 — Event Execution Portfolio** → `06-event-portfolio.jsx`
Filterable grid of every event type. Each card: event name, format, venue, date, attendance, key outcomes, attendee quote, expandable details. Filters: All / Pitch Competitions / Hackathons / Workshops / Weekly Meetups / Networking. Metrics bar: 204+ events, total unique attendees, avg satisfaction, events per month.

**#7 — Live Community Metrics Dashboard** → `07-community-dashboard.jsx`
Full-page animated dashboard. Grid of counters: 3,500+ members, 204+ events, 4 jobs landed, 4 companies started, 6+ weekly events, 12 sponsors, 5+ press features, 4.7★ rating, 12 organizers, 50+ technologies (tag cloud). Click any metric for breakdown. Include estimated economic impact calculation.

**#8 — Career Outcomes Tracker** → `08-career-outcomes.jsx`
Animated flow diagram. Left column (starting points): Career Changer, Junior Dev, Student, Unemployed, Senior Engineer. Middle (C&C activities): meetups, hackathons, workshops, pitch competitions, connections. Right (outcomes): Startup job, Fortune 500 job, Company started, Skills leveled up, Became organizer. Map real success stories onto nodes. Each node clickable for full story.

**#9 — Economic Impact Calculator** → `09-economic-impact.jsx`
Interactive tool. Inputs: jobs facilitated, avg tech salary ($121,187), companies started, estimated company revenue, tax revenue, secondary effects. Output: "Code & Coffee has generated an estimated $X in economic impact for Philadelphia" with animated breakdown and transparent methodology.

**#10 — Annual Impact Report** → `10-annual-impact-report.jsx`
Scrollytelling microsite. Year at a Glance (animated stats) → Community Growth (member graph) → Events & Programs (type breakdown) → Featured Success Stories → Sponsors & Partners → Financial Summary → 2026 Goals → Get Involved CTA.

## BATCH 1C — COMMUNITY & SERVICES (Artifacts #11-15)
Delegate to sub-agent with these 5 specs:

**#11 — Workshop & Training Services Page** → `11-workshop-services.jsx`
Professional services page. 4 tiers: Intro Workshop ($500/2hr), Deep Dive ($2K/full day), Enterprise Program ($5K-$15K/multi-week), Government/WIOA Track ($3K-$8K/trainee). Each: description, duration, group size, deliverables, testimonial, CTA. Emphasize revenue potential for the org.

**#12 — Government Training Provider Profile** → `12-gov-training-profile.jsx`
Interactive capability statement for Philadelphia Works / PA CareerLink. WIOA-aligned: org overview, programs offered, outcome data (employment rate, median earnings, credentials), target populations, facility/tech infrastructure, organizational capacity, certifications, NAICS codes (611420, 611430, 611710).

**#13 — Member Journey Map** → `13-member-journey.jsx`
5 animated paths: Career Changer (meetup → LeetCode → hackathon → job), Junior Dev (meetup → Claude Code Saturdays → Debug & Decaf → skill growth), Startup Founder (Founder Fridays → Pitch Competition → Demo Day → funding), Senior Engineer (AI Paper Discussion → mentoring → thought leadership), Career Returner (meetup → workshops → portfolio → re-employment). Each path clickable with timeline and matching success stories.

**#14 — Event Calendar Hub** → `14-event-calendar.jsx`
Month/week/list view toggle. Filter by event type, venue, day, difficulty. Event cards with name, venue, time, description, RSVP count, Meetup link. Past events with attendance stats. Populate with real event data from research.

**#15 — Employer Talent Pipeline** → `15-employer-pipeline.jsx`
"Access Philadelphia's Most Active Developer Network." Skill distribution (bar chart: JS, Python, AI/ML, React, etc.), experience level distribution (pie), placement success stories, how-it-works flow (post opportunity → we distribute → curated matches → interview), employer partnership tiers, CTA.

## BATCH 1D — MEDIA & SCALE (Artifacts #16-20)
Delegate to sub-agent with these 5 specs:

**#16 — Startup Ecosystem Tracker** → `16-startup-tracker.jsx`
Interactive directory of startups touched by C&C. Card grid/table toggle. Filter: sector, stage, year, funding. Each card: name, founder(s), sector, description, stage, website, C&C connection. Aggregate stats: total startups, estimated funding raised, jobs created. Include Prepin.ai and pitch competition startups.

**#17 — Press & Media Kit** → `17-media-kit.jsx`
For journalists/podcasters. Org overview → key stats grid → leadership bios (Tony Siu + key organizers) → photo gallery placeholders → press mentions with links → brand assets (logo, colors, usage) → media inquiry form → downloadable kit link.

**#18 — Philadelphia Tech Pulse Report** → `18-tech-pulse.jsx`
Data viz showing community insights. Sections: salary trends by role, AI adoption rates, most in-demand technologies, hiring sentiment, remote/hybrid/office trends, top employers, startup activity. Use realistic data distributions. Positions C&C as thought leader and data source.

**#19 — Event Report Generator** → `19-event-report-generator.jsx`
Form-based template. Inputs: event name, date, venue, attendance, type, sponsors, outcomes, speakers, quotes. Preview section generates a branded event report in real-time from inputs. "Export" button mock.

**#20 — Newsletter Archive** → `20-newsletter-archive.jsx`
Interactive archive of "Community Pulse" digests. Timeline view of monthly issues. Each: month, headline metrics, featured story, sponsor spotlight. Click to expand. Generate 3 sample issues (Jan-March 2026). Subscribe CTA.

---

# ═══════════════════════════════════════════════════════════════
# PHASE 2: BUILD 10 OPERATIONAL REACT ARTIFACTS
# Split into 2 batches. Same sub-agent pattern.
# ═══════════════════════════════════════════════════════════════

## BATCH 2A — MEMBER & EVENT OPS (#21-25)

**#21 — Member Onboarding Flow** → `21-member-onboarding.jsx`
Step-by-step wizard. Steps: Welcome → Tell us about yourself (role, experience, interests) → Choose path (Career Changer / Builder / Founder / Learner / Mentor) → Recommended first events → Join platforms (Discord, Meetup, Instagram, Newsletter with links) → Meet organizers (photo + bio cards) → First week checklist → FAQ.

**#22 — Event Planning Checklist** → `22-event-checklist.jsx`
Interactive checklist. Template selector: Weekly Meetup / Pitch Competition / Hackathon / Workshop / Networking / Online. Each template: Pre-event timeline (4 weeks → 2 weeks → 1 week → day-of), day-of logistics, post-event follow-up. Checkboxes. Responsible person assignment.

**#23 — Sponsor Outreach Tracker** → `23-sponsor-tracker.jsx`
Kanban board. Columns: Identified → Researched → Initial Contact → Meeting Scheduled → Proposal Sent → Negotiating → Closed Won / Lost. Cards: company name, contact, tier target, last action, next step, notes. Pre-populate with: Fulton Bank, JP Morgan, Comcast, Verizon, Deloitte, Citizens Bank, PNC, TD Bank.

**#24 — Volunteer Organizer Dashboard** → `24-volunteer-dashboard.jsx`
Dashboard for 12 organizers. Sections: events led this month, upcoming assignments, hours contributed, tasks/action items, communication hub (Discord channel links), recognition badges earned.

**#25 — Community Health Metrics** → `25-community-health.jsx`
Internal dashboard. Metrics: Meetup RSVP trends (line chart), event attendance rate (RSVP vs actual), new member growth rate, retention rate, Discord activity, social media engagement, NPS placeholder, churn risk indicators.

## BATCH 2B — TEMPLATES & SYSTEMS (#26-30)

**#26 — Workshop Launch Template** → `26-workshop-launcher.jsx`
Reusable launcher. Config form: topic, instructor, duration, capacity, price, venue. Auto-generates: Meetup event description, social media posts (Instagram, LinkedIn), pre-event email, post-event email, feedback survey, revenue/expense projection.

**#27 — Partnership Proposal Generator** → `27-proposal-generator.jsx`
Form → branded proposal. Inputs: partner name, type (corporate/venue/university/government), tier, interests, custom terms. Preview: professional proposal letter with org data auto-populated.

**#28 — Budget & Revenue Tracker** → `28-budget-tracker.jsx`
Financial dashboard. Revenue by source (sponsorships, workshops, donations, merch), expenses by category, monthly burn rate, runway projection, budget vs actual, quarterly summary.

**#29 — Content Calendar** → `29-content-calendar.jsx`
Social media planning. Monthly calendar view. Content types: Blog, Social, Newsletter, Event promo, Partner spotlight. Platform assignment (Instagram, LinkedIn, Meetup, Discord, Substack). Status: Draft → Review → Scheduled → Published.

**#30 — Impact Data Collection Form** → `30-impact-form.jsx`
Member outcome survey. Fields: name (optional), referral source, events attended (types + frequency), skills gained, career outcome (job/company/skills/other), NPS, testimonial (optional), permission to share story.

---

# ═══════════════════════════════════════════════════════════════
# PHASE 3: BUILD 20 PROFESSIONAL DOCUMENTS (.docx)
# Split into 4 batches. Use docx-js (npm install -g docx).
# ═══════════════════════════════════════════════════════════════

## DOCUMENT STANDARDS (apply to all 20 .docx files)
- Use docx-js library: `npm install -g docx`
- US Letter (12240 x 15840 DXA), 1-inch margins
- Font: Arial. Headings bold, black. Accent: #E8913A for highlights/callouts.
- Every doc: branded cover page, table of contents (where 8+ pages), headers ("Code & Coffee Philadelphia"), footers (page numbers + "Confidential" where appropriate)
- Validate every file: `python scripts/office/validate.py [file].docx`
- These go to bank executives, university administrators, government program officers, Fortune 500 CSR teams. Quality must match McKinsey deliverables.

## BATCH 3A — SPONSORSHIP & PARTNERSHIP DOCS (#31-35)

**#31 — Corporate Sponsorship Prospectus** (12-15 pages)
Cover → Founder letter → Org overview with metrics → Community demographics → Event programming portfolio → 4-tier sponsorship structure (match artifact #1) → Current sponsor case studies → ROI projections → Contact + next steps → Appendix: press, success stories.

**#32 — CRA-Qualifying Partnership Proposal** (8-10 pages)
Executive summary in CRA language → Org qualification as community development entity → LMI census tract documentation (Turkish Brew 1444 N 7th St) → Workforce dev program descriptions → Outcome metrics + methodology → Partnership structure ($20K-$50K) → CRA compliance reporting commitment → References.

**#33 — Venue Partnership Agreement Template** (6-8 pages)
Parties + effective date → Venue usage terms (frequency, hours, capacity) → Mutual obligations → Insurance + liability → Branding + attribution → Term + termination → Signatures.

**#34 — Sponsor Fulfillment Report Template** (6-8 pages)
Sponsor header + tier badge + period → Executive summary → Metrics dashboard → Event-by-event breakdown → Social/press highlights → Community feedback → Next quarter preview → Appendix: photos, screenshots.

**#35 — Speaker & Workshop Partnership Brief** (4-6 pages)
Invitation letter → Audience profile → Event format + logistics → Speaker benefits → Technical requirements → Compensation/value exchange → Acceptance form.

## BATCH 3B — GOVERNMENT & INSTITUTIONAL DOCS (#36-40)

**#36 — Government Capability Statement** (2 pages, front/back per federal standard)
Org name, EIN (81-2908499 via Hack Club), DUNS/UEI placeholder → Core competencies → Past performance → Differentiators → NAICS codes (611420, 611430, 611710) → Certifications → Contact.

**#37 — WIOA-Aligned Training Program Description** (10-12 pages)
Program overview aligned to WIOA Title I → Target population → Curriculum outline (AI tools, web dev, data science) → Learning outcomes mapped to employer demands → Assessment/credentialing methodology → Job placement support → Performance metrics (employment rate, earnings, retention) → Instructor qualifications → Facility/tech descriptions.

**#38 — University Partnership Impact Brief** (8-10 pages)
Carnegie Community Engagement alignment → Student engagement metrics → Workforce outcomes for student/alumni → Innovation ecosystem contribution → Research collaboration opportunities → Expanded partnership proposal (co-branded certificates, dedicated programming).

**#39 — Nonprofit Formation Package** (15-20 pages)
Articles of Incorporation draft (PA) → Bylaws template → Conflict of Interest Policy → Board resolution template → IRS Form 1023 narrative responses draft → Mission + programs description → 3-year financial projections → Org chart.

**#40 — Philadelphia Works Partnership Proposal** (8-10 pages)
Executive summary → Alignment with Philadelphia workforce priorities → Program description (AI/tech training) → Outcome commitments → Budget + cost-per-participant → Organizational capacity → Evaluation plan → Letters of support template.

## BATCH 3C — IMPACT & CREDIBILITY DOCS (#41-45)

**#41 — Social Return on Investment (SROI) Report** (12-15 pages)
Methodology → Stakeholder mapping → Input/output/outcome framework → Financial proxy assignments → SROI ratio calculation → Sensitivity analysis → Comparison to Resilient Coders, Year Up, Per Scholas.

**#42 — Annual Report 2025-2026** (20-24 pages)
Founder letter → Year in Numbers infographic → Programs retrospective → Success Stories (expanded) → Demographics → Financial summary → Sponsors acknowledgment → Team page → Looking Ahead → How to Get Involved.

**#43 — Community Impact Assessment** (10-12 pages)
Methodology → Community demographics + geographic distribution → Economic impact (wages, companies, tax revenue) → Social impact (connections, isolation reduced) → Educational impact (workshops, skills, credentials) → Comparative analysis → Recommendations.

**#44 — Financial Transparency Report** (8-10 pages)
Revenue breakdown → Expense breakdown → Program-to-overhead ratio → Fund allocation → GuideStar Platinum checklist → Form 990 summary (via Hack Club) → Audit plans.

**#45 — Diversity & Inclusion Impact Report** (6-8 pages)
Community demographic data → Geographic distribution → Accessibility features → Partnerships with underrepresented orgs → Scholarship/free access → Goals + commitments.

## BATCH 3D — OPERATIONS & THOUGHT LEADERSHIP (#46-50)

**#46 — Member Onboarding Program Guide** (10-12 pages)
4-phase model: Discovery (first event) → Integration (join platforms, 3+ events) → Contribution (volunteering, mentoring) → Leadership (organizer, external representation). Each phase: activities, milestones, support, timeline. Organizer playbook for facilitation.

**#47 — Organizer Handbook** (15-20 pages)
Values/culture guide → Event hosting procedures (by event type) → Sponsor interaction protocols → Social media guidelines → Conflict resolution → Safety/incident reporting → Tech tools + access → Branding guidelines → Expense reimbursement.

**#48 — Philadelphia Tech Ecosystem Report** (20-25 pages)
Executive summary → Philly tech by numbers ($92B ecosystem, 235K+ jobs, #13 globally) → Key sectors (AI/ML, biotech, fintech, enterprise) → Workforce dev landscape → Startup ecosystem → Community org mapping → University pipeline → Funding landscape → Opportunities/challenges → C&C's role → Data appendix.

**#49 — AI Workshop Curriculum Framework** (15-20 pages)
Pedagogy philosophy → Learning outcomes framework → Module descriptions (Intro to AI, Claude Code, Prompt Engineering, AI for Business, AI Ethics) → Assessment rubrics → Instructor guide → Resource requirements → Credential descriptions → Industry alignment.

**#50 — Strategic Plan 2026-2028** (15-20 pages)
Mission/Vision/Values → Environmental scan (SWOT) → 5 strategic priorities → Goals, objectives, KPIs per pillar → Financial projections + sustainability → Org structure growth plan → Risk assessment → Implementation timeline → Board governance recommendations.

---

# ═══════════════════════════════════════════════════════════════
# PHASE 4: GOVERNMENT GRANT READINESS
# This phase has TWO parts: research THEN build.
# ═══════════════════════════════════════════════════════════════

## STEP 4.1 — GRANT RESEARCH & POSITIONING (sub-agent)
Assign a sub-agent to do deep research. Instructions:

```
You are the Grant Research Analyst for Code & Coffee Philadelphia.

READ: project/CONTEXT.md and project/STRATEGY.md

YOUR JOB:
1. Evaluate C&C's CURRENT grant eligibility honestly:
   - 501(c)(3) via Hack Club fiscal sponsorship (EIN 81-2908499) — what does this enable/limit?
   - No independent Form 990, no SAM.gov registration, no ETPL registration
   - Track record: 204+ events, 3,500 members, 11 documented outcomes
   - Rate readiness 1-10 on: legal status, financial history, program docs, outcome tracking, compliance, capacity

2. Search for and identify the TOP 10 MOST ACHIEVABLE grants right now:
   - Philadelphia city grants (Commerce Dept, workforce programs)
   - Pennsylvania state grants (DCED, workforce dev, STEM education, Ben Franklin partnership programs)
   - Federal grants accessible through fiscal sponsorship
   - Foundation grants (Knight, Mozilla, Google.org, Lumina, Kauffman, Lemelson, Irvine James)
   - Corporate giving programs beyond current sponsors
   
   For each grant: name, source, amount range, deadline cycle, eligibility match (1-10), competition level, application complexity, probability of success, what's missing to apply.

3. Identify the TOP 10 DOCUMENTS we need to be grant-ready:
   - What are the most common required attachments across these grants?
   - What organizational documents do program officers expect?
   - What compliance docs are we missing?

4. Save everything to project/phase4-grants/GRANT_ANALYSIS.md
```

## STEP 4.2 — BUILD 10 GRANT READINESS ARTIFACTS (sub-agent)
After the analysis is complete, delegate building these 10 artifacts:

**#51 — Grant Readiness Scorecard** → `51-grant-scorecard.jsx`
Traffic light system (red/yellow/green) for each requirement area. Interactive — click any area to see what's needed to move from red → green.

**#52 — Interactive Capability Statement** → `52-capability-statement.jsx`
Web version of doc #36, optimized for screen-sharing in government meetings.

**#53 — WIOA Outcomes Dashboard** → `53-wioa-dashboard.jsx`
Tracks the 6 WIOA primary indicators: Q2 employment rate, Q4 employment rate, Q2 median earnings, credential attainment, measurable skill gains, employer effectiveness. Current data + targets.

**#54 — Logic Model Visualizer** → `54-logic-model.jsx`
Interactive: Inputs → Activities → Outputs → Outcomes → Impact. Clickable nodes reveal details and evidence. Essential for grant applications.

**#55 — Budget Justification Calculator** → `55-budget-calculator.jsx`
Input: grant amount, program type, duration. Output: auto-generated line-item budget with justification narratives (personnel, facilities, equipment, supplies, travel, indirect).

**#56 — LMI Census Tract Map** → `56-lmi-map.jsx`
Visual map/infographic showing service area, highlighting LMI tracts around Turkish Brew and Pennovation. Essential for CRA and federal workforce grants.

**#57 — Program Evaluation Framework** → `57-evaluation-framework.jsx`
How C&C measures and reports outcomes. Pre/post assessment methodology, data collection timeline, reporting schedule. Shows funders we have rigorous evaluation.

**#58 — Letters of Support Builder** → `58-support-letters.jsx`
Template generator. Input: partner name, relationship type, specific program. Output: customized letter of support for partner signature. Templates: employer, university, government agency, community org.

**#59 — Compliance Registration Tracker** → `59-compliance-tracker.jsx`
Progress tracker for: SAM.gov, DUNS/UEI, PA ETPL, Philadelphia Business Privilege License, insurance, independent 501(c)(3). Status + next steps for each.

**#60 — Grant Application Timeline** → `60-grant-timeline.jsx`
Interactive Gantt chart of all 10 identified grants. Deadlines, preparation timelines, decision dates. Color-coded: researching / preparing / submitted / awarded / rejected.

---

# ═══════════════════════════════════════════════════════════════
# PHASE 5: BUILD 20 WORKSHOP PACKAGES FOR TURKISH BREW
# Each workshop = 6 files. Total: 120 files.
# Split into 4 batches of 5 workshops each.
# ═══════════════════════════════════════════════════════════════

## WORKSHOP STANDARDS (apply to all 20)
- Venue: Turkish Brew, 1444 N 7th St, 60 seated / 100 standing
- Duration: 2-3 hours (30 min intro → 60 min hands-on → 30 min Q&A/networking)
- AI Tools: Claude Code, Claude Cowork, Manus AI, OpenClaw
- Each workshop directory contains 6 files:
  1. `slides.jsx` — 10-15 slide React presentation
  2. `signup-form.jsx` — Registration form with intake questions relevant to the audience
  3. `pre-event-email.md` — 3 days before: what to bring, install instructions, agenda, excitement builder
  4. `post-event-email.md` — Day after: recap, resources, CTA for next event, feedback survey link, community join links
  5. `workshop-plan.md` — Minute-by-minute facilitator guide with talking points, demo scripts, troubleshooting
  6. `handout.md` — Participant takeaway: key commands, resources, "try this next" homework, community links

## BATCH 5A — MEMBER WORKSHOPS (workshops 1-5)
Target: C&C community members (developers, founders, learners)

**Workshop 1: "Claude Code Zero to Hero"**
Hook: "Build a complete full-stack app in 2 hours without writing a single line of code manually"
Content: Install → first project → multi-file → Git integration → custom instructions
Killer demo: Live-code a deployed portfolio website in under 15 minutes
100x value: Attendees leave with a deployed site + Claude Code muscle memory

**Workshop 2: "AI Pair Programming Night"**
Hook: "Bring your toughest bug — we'll fix it with AI in real-time"
Content: Claude Code advanced patterns → AI debugging → code review → refactoring legacy code
Killer demo: Each attendee brings their hardest bug; we solve them live together
100x value: Immediate productivity boost usable at work Monday morning

**Workshop 3: "Build Your Startup MVP in One Night"**
Hook: "Walk out with a working prototype, not just a pitch deck"
Content: Claude Code for prototyping → Manus AI for market research → Claude Cowork for business docs
Killer demo: Each founder leaves with a clickable MVP + 1-page business plan
100x value: Saves $5K-$20K in dev costs; accelerates timeline 2-3 months

**Workshop 4: "OpenClaw: Your Personal AI Agent"**
Hook: "Set up a free, self-hosted AI agent that manages your calendar, messages, and tasks"
Content: What is OpenClaw → installation → connecting messaging platforms → custom skills → security
Killer demo: Each attendee leaves with a running OpenClaw instance
100x value: Free perpetual AI assistant vs $20-200/month commercial tools

**Workshop 5: "Claude Cowork: Automate Non-Coding Work"**
Hook: "Let AI handle your spreadsheets, presentations, and file management while you code"
Content: Setup → file org → spreadsheet automation → presentation generation → multi-step workflows
Killer demo: Automate a weekly reporting workflow from 3 hours to 5 minutes
100x value: Reclaim 10+ hours/week from tedious admin tasks

## BATCH 5B — CORPORATE WORKSHOPS (workshops 6-10)
Target: Corporate teams, priced $2K-$15K

**Workshop 6: "AI-Powered Team Productivity"** ($2K-$5K, for non-technical business teams)
Hook: "Your competitor's team is 10x faster because they use AI. Here's how to catch up."
Each person automates their #1 time-wasting task during the workshop.

**Workshop 7: "AI for Sales & Marketing Teams"** ($3K-$7K)
Hook: "Generate a month of content, prospect emails, and sales decks in 2 hours"
Each person generates their actual next month's content calendar and first week of posts.

**Workshop 8: "AI for Finance & Operations"** ($3K-$7K)
Hook: "Automate 80% of your Excel work and never manually build a report again"
Bring your ugliest spreadsheet — we clean, analyze, and generate insights live.

**Workshop 9: "Executive AI Strategy Briefing"** ($5K-$15K, for C-suite)
Hook: "The AI decisions you make in the next 6 months determine your company's survival"
Each executive leaves with a personalized 90-day AI implementation roadmap.

**Workshop 10: "Custom AI Workflow Design Sprint"** ($5K-$10K)
Hook: "We'll redesign your team's top 3 workflows to be AI-native in one session"
Walk out with 3 redesigned workflows with working AI prototypes.

## BATCH 5C — GOVERNMENT & NONPROFIT WORKSHOPS (workshops 11-15)
Target: Government agencies, nonprofits. Priced $500-$5K.

**Workshop 11: "AI for Government Efficiency"** ($1.5K-$3K)
Hook: "Do the work of a 10-person team with 3 people — without replacing anyone"
Automate a monthly report from 2 days to 30 minutes.

**Workshop 12: "AI-Powered Grant Writing"** ($500-$1.5K, nonprofit rate)
Hook: "Write a complete grant proposal in 2 hours instead of 2 weeks"
Each attendee starts their next actual grant proposal during the workshop.

**Workshop 13: "Digital Transformation for Nonprofits"** ($500-$1.5K)
Hook: "Spend less time on paperwork and more time on your mission"
Set up 3 automated workflows that save 10 hours/week for the organization.

**Workshop 14: "AI for Workforce Development Professionals"** ($2K-$4K)
Hook: "Serve 5x more clients with the same staff"
Build an AI-powered career coaching chatbot prototype during the workshop.

**Workshop 15: "AI Policy & Ethics for Government Leaders"** ($3K-$5K)
Hook: "Every city that ignores AI policy now will spend 10x fixing problems later"
Draft an AI usage policy framework for their agency during the workshop.

## BATCH 5D — VC & ADVANCED WORKSHOPS (workshops 16-20)
Target: Investors, advanced developers, academics. Priced $1K-$10K.

**Workshop 16: "AI Due Diligence for Investors"** ($5K-$10K)
Hook: "Every pitch deck claims 'AI-powered' — here's how to separate real from fake"
Evaluate a real anonymized pitch deck together.

**Workshop 17: "Building with AI Agents"** ($3K-$7K, for senior engineers)
Hook: "Stop building features — start building agents that build features for you"
Build a working multi-agent system during the workshop.

**Workshop 18: "AI for Startup Fundraising"** ($1K-$3K)
Hook: "Generate your pitch deck, financial model, and investor outreach in one session"
Each founder leaves with a complete fundraising package.

**Workshop 19: "AI for Research & Academic Writing"** ($1K-$2K, Temple/UPenn proximity)
Hook: "Your literature review shouldn't take 3 months when AI can help in 3 days"
Each researcher processes 50+ papers and generates a structured lit review outline.

**Workshop 20: "AI Hackathon Sprint"** (Free members / $25 non-members)
Hook: "Win prizes, learn AI tools, build something real in 3 hours"
30 min tool intro → 2 hr build sprint → 30 min demos + judging. Categories: Best MVP, Most Creative, Best Automation, People's Choice.

---

# ═══════════════════════════════════════════════════════════════
# PHASE 6: 5 GOVERNMENT GRANT ACCESS STRATEGIES
# Single batch. Each strategy = detailed actionable playbook.
# ═══════════════════════════════════════════════════════════════

Build 5 strategy documents in `project/phase6-strategies/`. Each 2,000-3,000 words. These are real playbooks with specific names, contacts, timelines, and dollar amounts.

**#81 — ETPL Registration Fast-Track** → `81-etpl-strategy.md`
What ETPL is → step-by-step PA registration process → curriculum requirements → performance benchmarks → realistic 3-6 month timeline → key contacts at PA Dept of Labor & Industry → how to leverage Hack Club fiscal sponsorship → revenue projections once approved.

**#82 — Philadelphia Works WIOA Partnership** → `82-wioa-strategy.md`
How WIOA works in Philly → Philadelphia Works as local workforce board → Adult + Dislocated Worker eligibility → Individual Training Account process → becoming approved provider → revenue model ($3K-$8K/trainee × volume) → co-design approach → key contacts + relationship sequence.

**#83 — CRA Bank Partnership Pipeline** → `83-cra-strategy.md`
CRA explained for nonprofits → why tech workforce dev qualifies → target banks (Fulton, JP Morgan, Citizens, PNC, TD) → CRA exam cycle timing per bank → proposal structure + regulatory language → expected $20K-$50K per bank per year → multi-bank simultaneous approach → documentation/reporting requirements.

**#84 — Foundation & Corporate Giving Pipeline** → `84-foundation-strategy.md`
Top 20 foundations funding tech workforce dev → corporate giving at current sponsors (Google.org, Anthropic programs) → application timelines → narrative framing for program officers → budget templates → relationship building → LOI templates → stewardship best practices.

**#85 — Federal Grant Navigation via Fiscal Sponsor** → `85-federal-strategy.md`
What federal grants are accessible through Hack Club 501(c)(3) → NSF STEM grants → DOL Employment & Training grants → SBA Community Navigator grants → Dept of Education grants → grants.gov navigation → Hack Club as pass-through vs direct applicant → timeline for independent 501(c)(3) → SAM.gov registration (can start now).

---

# ═══════════════════════════════════════════════════════════════
# THE 4-CYCLE QUALITY ENGINE (APPLY TO EVERY BATCH)
# ═══════════════════════════════════════════════════════════════

After building every batch, run exactly 4 improvement cycles before marking complete:

## CYCLE 1 — COMPLETENESS CHECK
Review every file in the batch. For each file, answer:
- Does it contain real data from CONTEXT.md (not placeholders)?
- Is every section populated?
- Does it compile/render without errors?
- Fix ALL issues. Log changes.

## CYCLE 2 — QUALITY ELEVATION
Review every file again. For each file:
- Push visual quality from "good" to "exceptional"
- Add micro-interactions and polish (animations, hover states, transitions)
- Refine all copy to be more compelling and stakeholder-specific
- Ensure the content tells a complete, self-contained story
- Fix ALL issues. Log changes.

## CYCLE 3 — STRATEGIC STRESS TEST
Review every file again. For each file, ask:
- "Would a JP Morgan CSR director reply to this?" (for sponsor artifacts)
- "Would a Philadelphia Works program officer see WIOA alignment?" (for gov artifacts)
- "Would a first-time member feel excited and know exactly what to do?" (for member artifacts)
- "Would Tony Siu be proud to show this to Technical.ly?" (for all artifacts)
- "Does this make C&C look like the #1 tech nonprofit in its lane nationally?" (for all)
- Refine ALL messaging based on answers. Log changes.

## CYCLE 4 — INTERCONNECTION & FINAL REVIEW
Review the entire batch one final time:
- Verify all cross-references to other artifacts are correct
- Ensure consistent branding (colors, fonts, tone)
- Confirm CTAs drive toward specific revenue/partnership actions
- Final typography, spacing, and color polish
- Mark batch COMPLETE in README.md. Log final state.

---

# ═══════════════════════════════════════════════════════════════
# STRATEGIC INTERCONNECTION MAP
# Every artifact supports the others. Here's how.
# ═══════════════════════════════════════════════════════════════

## SPONSOR JOURNEY
Prospectus (#1) → ROI Calculator (#2) → Fulfillment Dashboard (#3) → Report Template (#34 .docx)
CRA Pitch (#4) → CRA Proposal (#32 .docx) → LMI Map (#56) → CRA Strategy (#83)

## GOVERNMENT JOURNEY
Grant Scorecard (#51) → Compliance Tracker (#59) → Capability Statement (#36 .docx + #52 interactive)
WIOA Dashboard (#53) → Training Program (#37 .docx) → Philadelphia Works Proposal (#40 .docx)
Logic Model (#54) → Budget Calculator (#55) → Grant Timeline (#60) → WIOA Strategy (#82)

## MEMBER JOURNEY
Onboarding (#21) → Journey Map (#13) → Event Calendar (#14) → Career Outcomes (#8)
Impact Form (#30) → Community Health (#25) → Annual Impact Report (#10) → SROI (#41 .docx)

## WORKSHOP REVENUE JOURNEY
Services Page (#11) → Workshop Launcher (#26) → 20 Workshop Packages (Phase 5)
Gov Training Profile (#12) → WIOA Strategy (#82) → WIOA Training Program (#37 .docx)

## EMPLOYER JOURNEY
Talent Pipeline (#15) → Startup Tracker (#16) → Tech Pulse (#18) → Ecosystem Report (#48 .docx)

## MEDIA JOURNEY
Media Kit (#17) → Event Portfolio (#6) → Annual Report (#42 .docx) → Newsletter Archive (#20)

When building any artifact, include CTAs and navigation hints pointing to connected artifacts.

---

# ═══════════════════════════════════════════════════════════════
# EXECUTION SEQUENCE — FOLLOW THIS ORDER EXACTLY
# ═══════════════════════════════════════════════════════════════

1. Phase 0: Research + Strategy + Setup (you, the orchestrator)
2. Phase 1 Batch 1A → 4 QA cycles → update README
3. Phase 1 Batch 1B → 4 QA cycles → update README
4. Phase 1 Batch 1C → 4 QA cycles → update README
5. Phase 1 Batch 1D → 4 QA cycles → update README
6. Phase 2 Batch 2A → 4 QA cycles → update README
7. Phase 2 Batch 2B → 4 QA cycles → update README
8. Phase 3 Batch 3A → 4 QA cycles → update README
9. Phase 3 Batch 3B → 4 QA cycles → update README
10. Phase 3 Batch 3C → 4 QA cycles → update README
11. Phase 3 Batch 3D → 4 QA cycles → update README
12. Phase 4 Step 4.1: Grant Research → save analysis
13. Phase 4 Step 4.2 Batch 4A (#51-55) → 4 QA cycles → update README
14. Phase 4 Step 4.2 Batch 4B (#56-60) → 4 QA cycles → update README
15. Phase 5 Batch 5A → 4 QA cycles → update README
16. Phase 5 Batch 5B → 4 QA cycles → update README
17. Phase 5 Batch 5C → 4 QA cycles → update README
18. Phase 5 Batch 5D → 4 QA cycles → update README
19. Phase 6 → 4 QA cycles → update README
20. FINAL: Cross-batch interconnection review → generate final project report

## TOTAL OUTPUT: 85+ artifacts, 120+ workshop files, 200+ files total
## GOAL: #1 community-driven tech nonprofit in its lane in the United States

START NOW. Begin with Phase 0, Step 0.1.
