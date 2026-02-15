# AI Hackathon Sprint - Facilitator Guide

**Workshop 20: AI Hackathon Sprint**
**Duration:** 3 hours
**Venue:** The Turkish Brew, 1444 North 7th Street, Philadelphia, PA 19122
**Capacity:** 60 seated / 100 standing
**Target Audience:** Mixed (developers, founders, learners - all experience levels)

---

## Overview

A high-energy, production-focused hackathon where participants build functional projects using AI tools (Claude Code, Claude Cowork, Manus AI, OpenClaw) in just 2 hours. Emphasizes shipping over perfection, with prizes awarded in 4 categories.

**Hackathon Structure:**
- 30 min: Tool introduction and setup
- 2 hr: Build sprint
- 30 min: Demo presentations and judging

**Prize Categories:**
1. Best MVP (most complete product)
2. Most Creative (most innovative approach)
3. Best Automation (best workflow solution)
4. People's Choice (participant vote)

---

## Pre-Event Setup Checklist

### 1 Week Before

**Communications:**
- [ ] Send pre-event email to all registered participants
- [ ] Share event in Slack #announcements and #events
- [ ] Post on social media with registration link
- [ ] Confirm sponsor attendance (Google, Anthropic, Pinecone)

**Logistics:**
- [ ] Confirm venue booking with The Turkish Brew
- [ ] Order food and beverages (estimate 1.5x registered headcount)
- [ ] Order prizes (4 categories + participation swag)
- [ ] Print t-shirts with sizes from registration
- [ ] Prepare name tags and check-in materials

**Materials:**
- [ ] Create submission Google Form (GitHub, demo URL, description, team names, tools used)
- [ ] Set up project showcase spreadsheet
- [ ] Prepare judging scorecards (functionality, AI integration, impact, presentation)
- [ ] Create #hackathon-sprint Slack channel
- [ ] Test presentation equipment and WiFi

### 3 Days Before

**Participant Preparation:**
- [ ] Send detailed pre-event email with API key setup instructions
- [ ] Share project idea starters in Slack
- [ ] Post team formation thread
- [ ] Reminder to install Node.js, Claude Code, Git

**Technical Setup:**
- [ ] Verify dedicated WiFi network for hackathon (separate from venue public)
- [ ] Test all power outlet access points
- [ ] Set up projection/screen for presentations
- [ ] Prepare backup internet (mobile hotspot)
- [ ] Create shared drive for demo videos (backup plan)

### Day Before

**Final Prep:**
- [ ] Confirm final headcount
- [ ] Review all registered participants and teams
- [ ] Print materials (schedules, handouts, judging sheets)
- [ ] Pack supplies (extension cords, adapters, markers, sticky notes)
- [ ] Prepare timer/clock display for build sprint
- [ ] Rehearse introduction and tool demos
- [ ] Brief judges on scoring criteria

**Venue:**
- [ ] Confirm table/seating arrangement (team clusters, solo stations)
- [ ] Test A/V equipment
- [ ] Verify food delivery timing
- [ ] Set up check-in table
- [ ] Charge all presentation equipment

### Day Of (2 Hours Early)

**Setup:**
- [ ] Arrive 2 hours before start time
- [ ] Set up check-in table with name tags, t-shirts
- [ ] Test WiFi network and password
- [ ] Set up presentation screen/projector
- [ ] Arrange seating for teams and solo participants
- [ ] Verify power outlets accessible at all workstations
- [ ] Set up food/beverage station
- [ ] Test microphone and speakers
- [ ] Display welcome slides
- [ ] Set up judging area
- [ ] Post schedule timeline on wall

---

## Event Timeline

### 0:00-0:30 — Welcome & Tool Introduction (30 min)

**0:00-0:05 | Welcome & Overview (5 min)**

**Script:**
> "Welcome to Code & Coffee's AI Hackathon Sprint! I'm [NAME], and today we're going to build real, working projects in just 2 hours using AI tools.
>
> Quick show of hands:
> - Who's built something with AI tools before? [pause]
> - Who's never been to a hackathon? [pause]
> - Who came solo vs. with a team? [pause]
>
> Perfect. Here's what's happening today:
> - Next 25 minutes: Quick intro to the 4 AI tools we're using
> - Then 2 hours: You build. We provide mentorship, coffee, and troubleshooting
> - Final 30 minutes: You demo what you made, we announce winners
>
> The goal isn't perfection - it's shipping. A working single feature beats a broken complex app every time.
>
> About Code & Coffee: 3,500+ members, 204+ events, Philadelphia's largest community-driven tech nonprofit. Founded by Tony Siu, ex-Google researcher and a16z-backed founder. We're fiscally sponsored by Hack Club and supported by Google, Anthropic, Pinecone, Ben Franklin Technology Partners, and Pennovation Center.
>
> You're not just here for a hackathon - you're joining a community that's building the future of tech in Philly."

**0:05-0:15 | Tool Demonstrations (10 min)**

**Claude Code (2.5 min):**
> "Claude Code is your AI pair programmer. It reads your entire codebase, writes code, debugs, refactors, and even commits to git.
>
> [DEMO: Show quick example]
> - Ask it to create a React component
> - Have it debug an error
> - Show it refactoring messy code
>
> Use it for: Full-stack development, debugging, boilerplate generation"

**Claude Cowork (2.5 min):**
> "Claude Cowork is a multi-agent workspace. You can have multiple AI agents working on different parts of your project simultaneously.
>
> [DEMO: Show quick example]
> - One agent for backend, one for frontend
> - Planning and architecture discussions
> - Complex project coordination
>
> Use it for: Large projects, architecture planning, team coordination"

**Manus AI (2.5 min):**
> "Manus AI is visual-first. It excels at UI/UX, design, and rapid prototyping.
>
> [DEMO: Show quick example]
> - Generate a landing page from description
> - Create component library
> - Rapid visual iteration
>
> Use it for: Frontend, design systems, visual prototypes"

**OpenClaw (2.5 min):**
> "OpenClaw handles browser automation and web scraping.
>
> [DEMO: Show quick example]
> - Scrape data from a website
> - Automate a repetitive browser task
> - Testing automation
>
> Use it for: Data collection, automation scripts, browser testing"

**0:15-0:20 | Rules & Categories (5 min)**

**Script:**
> "Quick rules:
> 1. Solo or teams up to 4 people
> 2. All code written during the 2-hour sprint - no pre-built projects
> 3. Must use at least one of the four AI tools
> 4. Submit by 2:30pm - GitHub link + demo URL
> 5. 2-minute demo presentations
>
> Four prize categories:
> - **Best MVP**: Most complete, production-ready product
> - **Most Creative**: Most innovative use case or approach
> - **Best Automation**: Best workflow or process automation
> - **People's Choice**: Voted by you, the participants
>
> Judging criteria:
> - Functionality (30%): Does it work?
> - AI Integration (25%): How well did you use the tools?
> - Impact (25%): Does it solve a real problem?
> - Presentation (20%): Can you demo it clearly?
>
> You can win in multiple categories!"

**0:20-0:25 | Team Formation & API Keys (5 min)**

**Script:**
> "If you're looking for teammates, stand up now and say:
> - Your name
> - Your skill level
> - What you want to build or learn
>
> Solo folks, you're good to go.
>
> API keys: If you don't have them yet, we have setup stations in the back. Mentors will help you get Claude, Manus, and OpenClaw access.
>
> WiFi network: [NETWORK NAME]
> Password: [PASSWORD]
>
> Questions before we start building?"

**0:25-0:30 | Final Setup & Questions (5 min)**

- Answer technical questions
- Ensure everyone has WiFi access
- Direct people to API key setup stations if needed
- Confirm teams are formed
- Share submission form link in Slack

---

### 0:30-2:30 — Build Sprint (2 hours)

**Facilitator Responsibilities:**

**Continuous:**
- Circulate among teams/individuals
- Answer questions and troubleshoot
- Monitor Slack #hackathon-sprint for questions
- Ensure mentors are distributed across room
- Keep energy high with periodic encouragements

**Time Check-ins:**
- **0:45 (15 min in):** "15 minutes down! If you don't have a GitHub repo yet, create one now."
- **1:00 (30 min in):** "Halfway through hour one. Focus on getting ONE thing working."
- **1:30 (60 min in):** "Hour one complete! If you haven't written code yet, start now. Perfection is the enemy of done."
- **1:45 (75 min in):** "45 minutes left. Start thinking about deployment. Vercel and Netlify are your friends."
- **2:00 (90 min in):** "30 minutes left! If your app works, record a backup demo video NOW."
- **2:15 (105 min in):** "15 minutes left! Time to polish your demo. What's the ONE thing you want to show?"
- **2:25 (115 min in):** "5 minutes! Submit your project in the Google Form. Final commits, final deploys."
- **2:30:** "Time's up! Hands off keyboards. Submit if you haven't already."

**Common Support Scenarios:**

**"My API key isn't working"**
- Check if it's properly formatted (no extra spaces)
- Verify account has credits
- Try regenerating the key
- Switch to a different tool if time-critical

**"I can't think of what to build"**
- What's annoying in your daily workflow?
- What do you wish existed?
- Start with the project ideas handout
- Build a tool you'd actually use

**"I'm stuck on a bug"**
- Ask to see the error message
- Have them explain what they're trying to do
- Suggest using Claude Code to debug
- Worst case: pivot to a simpler feature

**"Nothing is working"**
- How much time is left?
- If >60 min: Keep debugging
- If <60 min: Pivot to something simpler
- If <30 min: Focus on the demo narrative

**Food & Break Management:**
- Food arrives at ~1:00 (1 hour in)
- Announce: "Food is here! Grab and go, keep coding"
- No formal break - eating at workstations
- Keep coffee and snacks flowing

---

### 2:30-3:00 — Demos & Judging (30 min)

**2:30-2:35 | Transition & Setup (5 min)**

**Script:**
> "Alright! Time's up. Amazing work everyone.
>
> Here's how demos work:
> - 2 minutes per team, strictly timed
> - 30 seconds: What problem are you solving?
> - 60 seconds: Show it working
> - 30 seconds: What AI tools you used
>
> No slides needed. Just show the thing.
>
> Demo order is random. I'll call team names. Come to the front, plug in if needed, and go.
>
> While others present, judges will score on functionality, AI integration, impact, and presentation.
>
> Everyone else: Be supportive. Cheer for every demo. These folks just built this in 2 hours!
>
> Let's get started."

**2:35-2:55 | Presentations (20 min)**

**Facilitator Role:**
- Call teams in order
- Enforce 2-minute limit (gentle warning at 1:45, hard stop at 2:00)
- Manage technical difficulties (have backup video option)
- Keep energy high between presentations
- Lead applause after each demo

**Judging:**
- 3-4 judges score simultaneously on scorecards
- Functionality (30%): /30 points
- AI Integration (25%): /25 points
- Impact (25%): /25 points
- Presentation (20%): /20 points
- Total: /100 points

**People's Choice:**
- Participants vote via Google Form during presentations
- One vote per person
- Tallied while judges deliberate

**2:55-3:00 | Winners & Closing (5 min)**

**Script (while judges tally):**
> "While judges finalize scores, I want to say: every single project here is impressive.
>
> You came in this morning with an idea - or no idea - and you shipped working code in 2 hours. That's what great engineers do.
>
> [Wait for judge signal]
>
> Okay! We have our winners.
>
> **Best MVP:** [TEAM NAME] for [PROJECT NAME]
> [Brief feedback: why they won]
> [Hand prize, applause]
>
> **Most Creative:** [TEAM NAME] for [PROJECT NAME]
> [Brief feedback: why they won]
> [Hand prize, applause]
>
> **Best Automation:** [TEAM NAME] for [PROJECT NAME]
> [Brief feedback: why they won]
> [Hand prize, applause]
>
> **People's Choice:** [TEAM NAME] for [PROJECT NAME]
> [Vote count]
> [Hand prize, applause]
>
> Congratulations to all winners! Everyone else: you're getting featured in our post-event email and project showcase.
>
> What's next?
> - Projects gallery will be emailed Monday
> - Join #hackathon-showcase on Slack to share updates
> - Office hours available if you want to continue your project
> - Next workshop is [EVENT NAME] on [DATE]
>
> Thank you to our sponsors: Google, Anthropic, Pinecone, Ben Franklin Technology Partners, and Pennovation Center.
>
> Thank you to The Turkish Brew for hosting us.
>
> Most importantly: thank you for being part of this community.
>
> Stick around, network, show each other your projects. This is where the real magic happens.
>
> See you at the next event!"

---

## Post-Event Tasks

### Immediately After

- [ ] Collect judging scorecards
- [ ] Take group photo with winners
- [ ] Ensure all projects submitted in form
- [ ] Thank sponsors and judges
- [ ] Clean up venue
- [ ] Pack remaining swag and materials

### Within 24 Hours

- [ ] Send winner announcement on Slack
- [ ] Update website with winner information
- [ ] Post photos/videos on social media
- [ ] Begin compiling project gallery
- [ ] Thank you message to all participants

### Within 3 Days

- [ ] Send post-event email with full project gallery
- [ ] Ship prizes to winners (if not distributed at event)
- [ ] Publish event recap blog post
- [ ] Share metrics (attendance, projects, engagement)
- [ ] Send feedback survey

### Within 1 Week

- [ ] Host office hours for project continuation
- [ ] Feature winning projects on website
- [ ] Collect testimonials from participants
- [ ] Analyze survey results for improvements
- [ ] Plan next hackathon based on feedback

---

## Troubleshooting Guide

### Technical Issues

**WiFi Outage:**
- Switch to backup mobile hotspot
- Participants can use personal hotspots
- Extend build time by outage duration

**Projection Failure:**
- Use large external monitor
- Participants demo from their own laptops
- Smaller viewing groups

**Power Outage:**
- Coordinate with venue immediately
- Laptops run on battery (announce time limit)
- Consider rescheduling if extended

**API Rate Limits:**
- Have backup API keys ready
- Suggest switching to different tool
- Extend sprint time if affecting multiple teams

### Participant Issues

**No-Shows:**
- Expected ~20-30% no-show rate
- Over-register by 1.3x capacity
- Reassign team members if needed

**Team Conflicts:**
- Separate quietly if possible
- Allow solo continuation
- Have mentor mediate if productive

**Skill Mismatch:**
- Pair beginners with mentors
- Suggest simpler project scope
- Emphasize learning over winning

**Inappropriate Behavior:**
- Enforce Code of Conduct immediately
- Remove if necessary
- Document incident

### Logistical Issues

**Food Delay:**
- Continue sprint, delay break
- Have snacks available as backup
- Communicate new timing

**Venue Issues:**
- Have backup venue contact
- Noise complaints: move to quieter area
- Temperature: coordinate with venue staff

**Over Capacity:**
- Standing room available (100 capacity)
- Some can work remotely via Zoom
- First-come-first-served for seating

---

## Mentor Guidelines

**Role:** Provide technical assistance without solving problems for participants.

**Do:**
- Ask clarifying questions about their approach
- Point them to relevant documentation
- Help debug error messages
- Suggest alternative approaches if stuck
- Encourage them when frustrated
- Help with tool setup issues

**Don't:**
- Write code for them
- Tell them exactly what to build
- Make technical decisions for them
- Take over their keyboard
- Spend more than 10 minutes with one team

**Red Flags to Escalate:**
- Participant distress or frustration (mental health)
- Inappropriate behavior
- Technical issues affecting multiple teams
- Safety concerns

---

## Judge Guidelines

**Your Role:** Evaluate projects fairly and provide constructive feedback.

**Scoring Criteria:**

**Functionality (30 points):**
- Does the project work as demonstrated?
- Are core features implemented?
- Quality of technical execution

**AI Integration (25 points):**
- Effective use of AI tools
- Leveraging AI capabilities appropriately
- Creative application of tools

**Impact (25 points):**
- Does it solve a real problem?
- Potential user value
- Practicality and usefulness

**Presentation (20 points):**
- Clear explanation of project
- Quality of demo
- Ability to answer questions

**Judging Tips:**
- Be generous - they built this in 2 hours
- Focus on what works, not what's missing
- Consider effort level vs. experience level
- Provide specific feedback for winner announcements
- If tied, bias toward unique/creative solutions

**Conflict of Interest:**
- Recuse yourself if you mentored a specific team extensively
- Don't judge if you're participating

---

## Supplies Checklist

### Printed Materials
- [ ] Name tags (blank + pre-printed)
- [ ] Event schedule posters
- [ ] Handouts (tool quick-starts, project ideas)
- [ ] Judging scorecards
- [ ] Feedback survey QR codes

### Technical Equipment
- [ ] Laptop for check-in
- [ ] Projector + cables
- [ ] Extension cords (4-6)
- [ ] Power strips (6-8)
- [ ] Adapters (USB-C, HDMI, etc.)
- [ ] Backup mobile hotspot
- [ ] Timer/clock display

### Office Supplies
- [ ] Markers
- [ ] Sticky notes
- [ ] Pens
- [ ] Tape
- [ ] Scissors
- [ ] Name tag holders

### Swag & Prizes
- [ ] T-shirts (all registered sizes)
- [ ] Stickers
- [ ] Prizes for 4 categories
- [ ] Participation swag bags
- [ ] Sponsor materials

### Food & Beverage
- [ ] Coffee (estimate 2 cups per person)
- [ ] Water bottles
- [ ] Snacks (chips, fruit, granola bars)
- [ ] Lunch (sandwiches, pizza, dietary accommodations)
- [ ] Napkins, plates, utensils

---

## Communication Templates

### Slack Announcement (During Sprint)

```
🚀 AI HACKATHON SPRINT - LIVE NOW

Build something real in 2 hours with Claude Code, Claude Cowork, Manus AI, or OpenClaw!

⏰ Time check: [X] minutes remaining
💻 Submit your project: [Google Form link]
❓ Questions? Post here or flag a mentor
🎯 Remember: Ship > Perfect

#hackathon #AI #build
```

### Social Media Post (Winners)

```
🏆 Congratulations to our AI Hackathon Sprint winners!

Best MVP: [Team] - [Project]
Most Creative: [Team] - [Project]
Best Automation: [Team] - [Project]
People's Choice: [Team] - [Project]

[NUMBER] participants built working projects in just 2 hours using AI tools. The future of development is here 🚀

See all projects: [link]

#CodeCoffeePhilly #AIHackathon #PhillyTech
```

---

## Success Metrics

**Quantitative:**
- Number of registered participants
- Actual attendance rate
- Number of projects submitted
- Completion rate (submitted vs. started)
- Post-event survey response rate
- Social media engagement
- Slack channel activity

**Qualitative:**
- Participant satisfaction (survey)
- Quality of projects built
- Community energy and engagement
- Sponsor satisfaction
- Mentor feedback
- Venue partnership feedback

**Follow-up:**
- Projects continued post-event
- Participants attending future events
- New Slack members
- Referrals and word-of-mouth

---

## Safety & Code of Conduct

**Code & Coffee Code of Conduct:**
- Be respectful and inclusive
- No harassment, discrimination, or inappropriate behavior
- Respect others' space and boundaries
- Focus on learning and building together
- Ask for help if uncomfortable

**Safety Measures:**
- Emergency exits clearly marked
- First aid kit available
- Venue staff contact info
- Organizer always available
- Safe space protocol

**Incident Response:**
1. Listen to the concern
2. Take it seriously
3. Remove from situation if needed
4. Document what happened
5. Follow up appropriately
6. Report to leadership

**Emergency Contacts:**
- Venue manager: [PHONE]
- Event organizer: [PHONE]
- Code & Coffee leadership: [PHONE]
- Local emergency: 911

---

## Budget Estimate

**Per 60-person event:**

**Venue:** $0-500 (partnership with The Turkish Brew)
**Food & Beverage:** $600-900 (estimate $10-15 per person)
**Prizes:** $400-800 (4 categories × $100-200)
**T-shirts:** $600-900 (60 shirts × $10-15)
**Swag:** $200-400 (stickers, bags, etc.)
**Printing:** $50-100
**Supplies:** $100-200

**Total:** $1,950-3,800
**Revenue (non-members @ $25):** $0-1,500 (assumes 30-60% members)
**Sponsor offset:** $2,000-4,000

**Net:** Break-even to +$500

---

## Version History

**v1.0** - Initial workshop plan created
**Last updated:** [DATE]
**Next review:** After first event

**Feedback welcome:** hello@codecoffeephilly.com
