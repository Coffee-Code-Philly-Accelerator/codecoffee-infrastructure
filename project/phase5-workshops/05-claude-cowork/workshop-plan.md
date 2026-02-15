# Workshop 05: Claude Cowork - Facilitator Guide

**Workshop:** Claude Cowork: Automate Non-Coding Work
**Duration:** 2-3 hours
**Capacity:** 40-60 attendees
**Venue:** The Turkish Brew, 1444 North 7th Street, Philadelphia, PA 19122

---

## Pre-Workshop Checklist (1 Week Before)

### Marketing & Communications
- [ ] Send registration reminder emails (3 days before)
- [ ] Post on Instagram (@philly_codes)
- [ ] Update Meetup event page
- [ ] Pin announcement in Discord
- [ ] Send pre-event email with setup instructions

### Materials Preparation
- [ ] Print 60 handouts (color, double-sided)
- [ ] Print 10 extra handouts (grayscale backup)
- [ ] Prepare USB drives with sample datasets (3 drives minimum)
- [ ] Test all demo workflows on presenter laptop
- [ ] Create backup Google Drive folder with all materials
- [ ] Prepare name tags and markers

### Sample Datasets to Prepare
- [ ] Event attendance CSV (fake Meetup data, 100+ rows)
- [ ] Sales report Excel (Q4 data with multiple sheets)
- [ ] Messy Downloads folder (50+ files, mixed types)
- [ ] Photo collection (20-30 event photos)
- [ ] Customer data CSV (for cleaning demo)
- [ ] Budget tracking spreadsheet

### Technical Setup
- [ ] Test projector/screen at venue
- [ ] Confirm Wi-Fi password from The Turkish Brew
- [ ] Prepare backup hotspot (in case Wi-Fi fails)
- [ ] Test screen sharing from presenter laptop
- [ ] Charge backup battery pack
- [ ] Download offline copies of all docs (in case internet issues)

### Venue Coordination
- [ ] Confirm space booking with The Turkish Brew
- [ ] Arrange furniture (60 chairs, tables for laptops)
- [ ] Plan refreshment table location
- [ ] Order light refreshments (check dietary restrictions from RSVPs)
- [ ] Test power outlets (extension cords if needed)
- [ ] Identify bathroom locations for announcements

### Team Coordination
- [ ] Recruit 3-4 volunteers for support
- [ ] Brief volunteers on common issues (see troubleshooting section)
- [ ] Assign roles: registration, tech support, photography, time keeping
- [ ] Share facilitator guide with all volunteers
- [ ] Schedule volunteer arrival time (30 min before doors)

---

## Day-of Checklist (Arrival: 5:30pm for 6:30pm Start)

### Setup (5:30-6:00pm)
- [ ] Test projector and screen sharing
- [ ] Write Wi-Fi password on whiteboard (large, visible)
- [ ] Set up registration table with name tags
- [ ] Arrange refreshments
- [ ] Test audio (if using microphone)
- [ ] Open sample datasets on USB drives
- [ ] Tape down any cables (trip hazards)
- [ ] Put up directional signage (if venue is hard to find)

### Materials Table
- [ ] Handouts (stacked, easy to grab)
- [ ] USB drives with datasets
- [ ] Extra pens/paper
- [ ] Feedback forms (collect at end)
- [ ] Code & Coffee stickers/swag (if available)

### Tech Check (6:00-6:15pm)
- [ ] Connect laptop to projector
- [ ] Open all tabs you'll need (claude.ai, slides, datasets)
- [ ] Test Wi-Fi on presenter laptop
- [ ] Have backup hotspot ready
- [ ] Volume check (if playing any videos)

### Volunteer Briefing (6:00-6:15pm)
- [ ] Review agenda and timing
- [ ] Assign specific roles
- [ ] Review common troubleshooting issues
- [ ] Show volunteers where extra materials are
- [ ] Establish signals (5 min warning, wrap up, etc.)

---

## Minute-by-Minute Agenda

### 6:15-6:30pm: Registration & Mingling (15 min)
**Volunteer Tasks:**
- Greet attendees at door
- Hand out name tags and markers
- Direct people to sign in (collect emails if not pre-registered)
- Encourage people to grab refreshments
- Answer basic questions
- Identify anyone with accessibility needs

**Music:** Play low background music (upbeat, instrumental)

**Facilitator Task:**
- Welcome early arrivals
- Encourage people to introduce themselves to neighbors
- Answer questions about the workshop
- Identify power users (for advanced track later)

---

### 6:30-6:35pm: Welcome & Logistics (5 min)

**Facilitator Script:**

> "Hey everyone, welcome to Code & Coffee Philadelphia! I'm Tony, and this is Workshop 05: Claude Cowork - Automate Non-Coding Work.
>
> Quick logistics:
> - **Wi-Fi:** [NETWORK] / [PASSWORD] - it's on the board
> - **Bathrooms:** [LOCATION]
> - **Duration:** We'll go until about 9pm, but feel free to leave when you need to
> - **Format:** 30 min intro, 60 min hands-on, 30 min Q&A
> - **Questions:** Raise your hand anytime, or grab a volunteer in the [COLOR] shirts
> - **Slack/Discord:** Join discord.gg/5Vev8Ur3HX for continued support
>
> This is a hands-on workshop. You'll actually automate real work tonight. Bring up your messiest folder, your most annoying spreadsheet, your weekly report you hate doing - we're fixing it.
>
> Who here has never used AI tools before? [Show of hands] Perfect.
> Who here uses ChatGPT regularly? [Hands] Great.
> Who here has used AI for automation? [Hands] Awesome, we've got advanced stuff for you.
>
> All levels welcome. Let's get started."

---

### 6:35-7:00pm: Introduction & Killer Demo (25 min)

**Slide 1: Title Slide (1 min)**
- Welcome, workshop title
- Quick intro of Code & Coffee Philadelphia
- Thank The Turkish Brew and Hack Club

**Slide 2: The Problem (3 min)**
- Show time breakdown: reports, file organization, spreadsheets, presentations
- "10-18 hours/week on non-coding tasks"
- Ask audience: "What's your biggest time sink?" (take 2-3 answers)

**Facilitator Notes:**
- Make this relatable - use real examples from attendees if possible
- Keep energy high - this is their pain point

**Slide 3: Meet Claude Cowork (3 min)**
- What it is, what it does
- Four main use cases with examples
- "Your AI assistant for everything outside your code editor"

**Slide 4: The Killer Demo (8 min)**

**LIVE DEMO:** Weekly Report Automation

**Facilitator Script:**
> "Okay, killer demo time. This is what sold me on Claude Cowork.
>
> Scenario: Every Friday, I spend 3 hours creating a weekly report for Code & Coffee sponsors. I export data from Meetup, merge attendance sheets, calculate growth metrics, create charts, make a PowerPoint, write an email. It's tedious, I hate it, but sponsors need it.
>
> Watch this."

**Demo Steps:**
1. Show "before" folder: 3 messy CSV files, old deck template
2. Open Claude Cowork
3. Type prompt (have it pre-written to copy/paste):

```
Create my weekly Code & Coffee report:
1. Pull data from these 3 CSVs (attendance, new members, event feedback)
2. Analyze trends vs last week: total attendees, first-timers, retention rate
3. Generate executive summary with 3-5 key insights
4. Create 5-slide deck:
   - Overview with headline metrics
   - Growth charts (week-over-week, month-over-month)
   - Top performing events
   - Member feedback highlights
   - Next week's plan
5. Use our brand colors: orange #E8913A, dark #0A0A0A
6. Export as PowerPoint and PDF
7. Draft email to sponsors with highlights
```

4. Let Claude work (2-3 min) - narrate what it's doing
5. Show output: polished deck, email draft, all done
6. Compare time: "3 hours → 5 minutes"

**Facilitator Notes:**
- Have this demo working perfectly beforehand
- If demo fails, have backup screenshots/video
- Emphasize the time savings
- Point out quality of output

**Slide 5: Getting Started (3 min)**
- 3 simple steps: access Claude, grant permissions, start with simple tasks
- Pricing: free vs Pro
- Quick show of hands: "Who has Claude account already?"

**Facilitator Script:**
> "Don't worry if you don't have an account yet. We'll get you set up during hands-on time. Free tier works for learning, Pro is better for real work. You can start free and upgrade anytime."

**Slides 6-9: Quick Demo Tour (5 min total)**
- File organization (1 min)
- Spreadsheet automation (1.5 min)
- Presentation creation (1.5 min)
- Multi-step workflows (1 min)

**Facilitator Notes:**
- Keep these fast - don't do full demos, just show examples
- Save detailed demos for hands-on time
- Build excitement for what's possible

**Slide 10: Safety & Best Practices (2 min)**
- Do's and Don'ts
- Golden rule: "Claude is your assistant, not autopilot"
- Emphasize: backups, verification, permission management

**Facilitator Script:**
> "Quick safety talk. Claude is powerful, but you're in control. Start with test folders. Review before executing. Don't give access to your password manager. Common sense stuff. We'll help you set permissions safely during hands-on."

---

### 7:00-7:05pm: Transition to Hands-On (5 min)

**Slide 11: Hands-On Challenges**

**Facilitator Script:**
> "Alright, hands-on time. We have three tracks: Beginner, Intermediate, Advanced.
>
> **Beginner:** You'll organize a messy folder, delete duplicates, create inventory reports. Perfect if you've never used AI tools.
>
> **Intermediate:** Data analysis, spreadsheets, charts. You've used ChatGPT before and want to level up.
>
> **Advanced:** Multi-step workflows, templates, real automation. You're ready to chain complex tasks.
>
> Pick whichever sounds interesting. You can switch tracks anytime.
>
> We have sample datasets on USB drives being passed around. OR use your own real data - even better! Just make backups first.
>
> Volunteers in [COLOR] shirts are here to help. Don't struggle alone - raise your hand!
>
> You have 60 minutes. Ready? Let's automate!"

**Volunteer Tasks:**
- Pass around USB drives with sample datasets
- Circulate to help with initial setup
- Identify people who need help getting started
- Group people by track if they want to work together

**Facilitator Task:**
- Project the challenge prompts on screen
- Announce which volunteers are assigned to which tracks
- Set timer for 60 minutes (visible)

---

### 7:05-8:05pm: Hands-On Workshop (60 min)

**Challenge Tracks:**

#### Beginner Track: File Organization
**Objective:** Organize a messy folder and create inventory report

**Sample Prompt:**
```
Organize my Downloads folder:
- Group by file type (documents, images, spreadsheets, videos, archives, other)
- Within each type, create subfolders by month (YYYY-MM format)
- Delete any duplicate files (keep newest)
- Archive files older than 1 year to Archive folder
- Generate inventory report (CSV) showing:
  - File type, count, total size
  - Oldest and newest file per category
  - List of duplicates removed
```

**Success Criteria:**
- Folder is organized by type and date
- Duplicates removed
- Inventory report generated
- Participant understands the prompt structure

**Common Issues:**
- Permission errors - help set folder access
- Unclear prompts - help make more specific
- Fear of losing files - emphasize working on copies

---

#### Intermediate Track: Data Analysis
**Objective:** Merge CSVs, analyze trends, create visualizations

**Sample Prompt:**
```
Analyze event attendance data:
1. Merge these 3 CSV files (Jan.csv, Feb.csv, Mar.csv)
2. Clean data: remove duplicates, standardize name formatting
3. Create pivot table by:
   - Total attendees per month
   - First-timers vs returning members
   - Average attendance per event type
4. Calculate:
   - Month-over-month growth rate
   - Member retention rate (returning attendees)
   - Most popular event types
5. Generate 3 charts:
   - Line chart: monthly attendance trend
   - Bar chart: event type popularity
   - Pie chart: new vs returning split
6. Create summary sheet with key insights
7. Export as Excel with all sheets
```

**Success Criteria:**
- Data merged and cleaned
- Calculations correct
- Charts generated
- Insights clearly presented

**Common Issues:**
- CSV formatting inconsistencies - help clean data
- Math errors - teach verification techniques
- Chart formatting - show customization options

---

#### Advanced Track: Multi-Step Workflow
**Objective:** Build end-to-end automation for event recap

**Sample Prompt:**
```
Create complete event recap workflow:
1. Pull attendance data from event-attendance.csv:
   - Total attendees, first-timers, returning members
   - Calculate retention rate vs last event
2. Process photos from /event-photos folder:
   - Resize all images to 1200px width (maintain aspect ratio)
   - Rename with format: event-name_YYYY-MM-DD_001.jpg
   - Save to /social-media folder
3. Generate social media content:
   - Instagram caption (fun, engaging, include stats, hashtags)
   - LinkedIn post (professional, metrics-focused)
   - Twitter thread (3-5 tweets, key highlights)
4. Create sponsor report (PDF):
   - Cover page with event name and date
   - Attendance metrics with charts
   - Photo collage (best 6 photos)
   - Testimonials section (pull from feedback.csv)
   - "What's Next" section
5. Draft thank-you email to attendees:
   - Personalized with event highlights
   - Include recap video link placeholder
   - CTA for next event
6. Update master-attendance.xlsx:
   - Append new attendees to main sheet
   - Update "Events Attended" count
   - Flag new members for follow-up
7. Save all outputs to /event-recap folder
```

**Success Criteria:**
- All 7 steps complete successfully
- Outputs are production-ready
- Workflow can be templated for reuse
- Participant can explain each step

**Common Issues:**
- Workflow too complex - help break into smaller chunks
- Dependencies between steps - teach sequential execution
- Template creation - show how to make reusable

---

**Facilitator During Hands-On:**

**Every 15 minutes:** Quick check-in
- "How's everyone doing? Raise hand if you're stuck!"
- Share interesting discoveries: "Hey everyone, [Name] just automated their invoice workflow - cool!"
- Adjust time if needed: "We can extend 10 minutes if people need more time"

**Common Questions to Prepare For:**
- "It's not working" → Check permissions, prompt clarity, file paths
- "Is this safe?" → Review permissions, emphasize test folders
- "Can it do X?" → Probably yes - help craft prompt
- "How do I make it better?" → More specific prompts, examples, iteration

**Volunteer Rotation:**
- Rotate volunteers between tracks every 20 min
- Share interesting solutions among volunteers
- Escalate complex issues to facilitator

**Time Warnings:**
- 30 min left: "Halfway point! How's everyone doing?"
- 15 min left: "15 minutes - finish up your current task"
- 5 min left: "5 minutes - save your work and get ready to share"

---

### 8:05-8:10pm: Share & Celebrate (5 min)

**Facilitator Script:**
> "Alright, time's up! Let's hear what you built. Who wants to share? Don't be shy - even if it didn't fully work, share what you learned!"

**Ask for volunteers (3-4 people, 1 min each):**
- What did you automate?
- What worked well?
- What surprised you?
- What will you use this for?

**Facilitator Notes:**
- Celebrate all wins, even small ones
- If someone struggled, frame it as learning
- Ask audience to applaud after each share
- Take photos of interesting results (with permission)

---

### 8:10-8:40pm: Q&A and Advanced Topics (30 min)

**Slide 12: Beyond the Basics**

**Facilitator Script:**
> "You've got the basics. Now let's go deeper. What questions do you have?"

**Take questions from audience. Common topics:**

#### Q: "How do I make this repeatable?"
**A:** Templates! Show template creation:
```
Create template for weekly reports:
1. Save prompt with [PLACEHOLDERS] for variable data
2. Store template file in project folder
3. Reference template in future prompts
4. Example: "Use weekly-report-template.md to process data.csv"
```

#### Q: "Can I schedule this to run automatically?"
**A:** Yes! Show integration options:
- Cron jobs (Mac/Linux)
- Task Scheduler (Windows)
- Zapier integrations
- Claude API for programmatic access

#### Q: "What if I need to process 100 files?"
**A:** Batch processing! Show example:
```
For each PDF in /reports folder:
- Extract text content
- Summarize in 3 bullet points
- Save summary to /summaries folder as TXT
- Generate master summary CSV with all findings
```

#### Q: "How do I handle errors?"
**A:** Error handling strategies:
- Preview mode before execution
- Process small batches first
- Keep backups
- Ask Claude to validate before proceeding
- Build in checkpoints for long workflows

#### Q: "Can I share this with my team?"
**A:** Team playbooks! Show collaboration:
- Create shared prompt library
- Document your best workflows
- Train team members on prompts
- Set up shared templates folder

#### Q: "What about sensitive data?"
**A:** Privacy best practices:
- Never share credentials/passwords
- Anonymize PII before processing
- Use local processing when possible
- Review Claude's data policies
- Keep sensitive files in restricted folders

**Slide 13: Real Use Cases**

Walk through 5 community examples (1 min each):
- Startup founder (investor updates)
- Freelance developer (invoicing)
- Data analyst (report generation)
- Workshop organizer (event recaps)
- Product manager (sprint planning)

**Facilitator Notes:**
- Use real testimonials if you have them
- Emphasize diversity of use cases
- Ask: "Anyone here doing something similar?"

---

### 8:40-8:50pm: Next Steps & Resources (10 min)

**Slide 14: Your Next Steps**

**Facilitator Script:**
> "You just learned a superpower. Here's how to actually use it:"

**This Week:**
1. Set up Claude Cowork account (if you haven't)
2. Identify ONE repetitive task to automate
3. Use a prompt template from handout
4. Share your win in Discord

**This Month:**
1. Automate a weekly report or update
2. Create a presentation from data
3. Build a multi-step workflow
4. Track time saved (seriously, you'll be amazed)

**Resources in Your Handout:**
- Prompt templates (copy/paste ready)
- Workflow examples
- Troubleshooting guide
- Video tutorials
- Office hours schedule

**Join Discord:** discord.gg/5Vev8Ur3HX
- #claude-cowork channel for questions
- Share your wins
- Get help
- Weekly challenges

**Office Hours:** Every Tuesday 6-8pm at The Turkish Brew
- Bring your laptop
- Work on real projects
- Get unstuck
- Meet the community

---

**Slide 15: Join the Community**

**Community Links:**
- Discord: discord.gg/5Vev8Ur3HX
- Instagram: @philly_codes
- Meetup: meetup.com/code-coffee-philly
- Website: codecoffeephilly.org

**Thank You:**
- The Turkish Brew (hosting)
- Hack Club (fiscal sponsor)
- Volunteers (support)
- You (being here)

**Next Workshop:** [ANNOUNCE NEXT TOPIC/DATE]

**Feedback Survey:** [SHOW QR CODE]
"Please fill this out - 2 minutes, helps us improve"

---

### 8:50-9:00pm: Networking & Wrap-Up (10 min)

**Facilitator Script:**
> "We're officially done, but stick around! This is the best part - meet people, swap contact info, show off what you built, ask follow-up questions. Volunteers and I will be here for another 30 minutes.
>
> Before you go:
> - Grab a handout if you didn't get one
> - Fill out the feedback survey
> - Join Discord (seriously, do it now while you're thinking about it)
> - Take a group photo if you want
>
> Thanks for coming! Go automate all the things!"

**Volunteer Tasks:**
- Circulate with feedback forms
- Help people with last-minute questions
- Exchange contact info with interested folks
- Take group photo (with permission)
- Start cleanup (but don't rush people out)

**Facilitator Tasks:**
- Stay available for questions
- Thank people individually as they leave
- Connect people with similar interests
- Collect feedback forms
- Take photos for social media

---

### 9:00-9:30pm: Extended Q&A / Cleanup (30 min)

**For people who stay:**
- Answer detailed questions
- Help with specific use cases
- Debug issues they hit during workshop
- Plan next steps for advanced users
- Recruit volunteers for future events

**Cleanup:**
- Collect all materials
- Pack up tech equipment
- Return furniture to original arrangement
- Thank The Turkish Brew staff
- Take any trash with you
- Do final sweep for lost items

---

## Troubleshooting Guide for Volunteers

### Issue: Can't Access Claude Cowork
**Symptoms:** "Page won't load" or "Access denied"
**Solutions:**
1. Check they're going to claude.ai/cowork (not claude.ai)
2. Verify they're logged in to Claude account
3. Try different browser (Chrome/Firefox recommended)
4. Clear browser cache and cookies
5. Try incognito/private mode
6. Use backup hotspot if venue Wi-Fi is down

### Issue: File Permission Errors
**Symptoms:** "Claude can't access this folder" or "Permission denied"
**Solutions:**
1. Check folder permissions in Claude settings
2. Try desktop app instead of web (better file access)
3. Start with a test folder in Documents
4. On Mac: System Preferences → Security & Privacy → Files and Folders
5. On Windows: Right-click folder → Properties → Security
6. Use absolute file paths, not relative

### Issue: Prompts Not Working Well
**Symptoms:** "Results are wrong" or "Claude didn't do what I wanted"
**Solutions:**
1. Be more specific - exact file names, clear steps
2. Break complex tasks into smaller chunks
3. Include examples of desired output
4. Specify exact formats (CSV, XLSX, PDF)
5. Ask Claude to preview before executing
6. Show them working examples from handout

### Issue: "It's Too Slow"
**Symptoms:** Tasks taking very long to complete
**Solutions:**
1. Check file sizes - large files take longer
2. Break into smaller batches
3. Upgrade to Pro for faster processing
4. Simplify the task (fewer steps)
5. Check internet connection speed

### Issue: "I Don't Know What to Automate"
**Symptoms:** Can't think of use case
**Solutions:**
1. Ask: "What do you do weekly that you hate?"
2. Start with file organization (everyone has messy folders)
3. Use provided sample datasets
4. Show examples from slide 13 (real use cases)
5. Pair them with someone who has ideas

### Issue: Results Are Inconsistent
**Symptoms:** Same prompt gives different outputs
**Solutions:**
1. Create templates for recurring tasks
2. Be more specific in prompts
3. Include exact formatting requirements
4. Add examples of good output
5. Use step-by-step numbered instructions

### Issue: Account/Payment Questions
**Symptoms:** "Do I need to pay?" or "How do I upgrade?"
**Solutions:**
1. Free tier: 20 requests/day - good for learning
2. Pro tier: $20/month unlimited - better for real work
3. Can start free and upgrade anytime
4. Billing is at claude.ai/account
5. We don't have promo codes (ask Claude Anthropic directly)

### Issue: "Is This Safe?"
**Symptoms:** Worried about data privacy, file security
**Solutions:**
1. Review privacy settings in Claude account
2. Never share passwords, credentials, API keys
3. Use test folders for practice
4. Read Claude's data policy (they don't train on your data)
5. Keep sensitive files in restricted folders
6. For ultra-sensitive: use desktop app, local processing

### Issue: Complete Beginner, Overwhelmed
**Symptoms:** "I've never used AI" or "This is too complicated"
**Solutions:**
1. Start with simplest task: "Organize this folder"
2. Walk through first prompt together step-by-step
3. Show them it's just talking to Claude like a person
4. Celebrate small wins
5. Pair with someone more experienced
6. Reassure: "Everyone starts here, you're doing great"

### Issue: Advanced User, Bored
**Symptoms:** "I already know this" or finishing tasks quickly
**Solutions:**
1. Challenge them: build multi-step workflow
2. Help others (turn them into volunteer)
3. Explore API integration
4. Create templates for team
5. Build something for their actual work
6. Discuss advanced topics: scheduled automation, integrations

---

## Volunteer Briefing Notes

**Your Role:**
- Help attendees when they're stuck
- Encourage people who are struggling
- Celebrate wins (even small ones)
- Keep energy positive and supportive
- Know when to escalate to facilitator

**Communication:**
- Use friendly, encouraging language
- Avoid jargon unless they use it first
- Ask questions to understand their goal
- Show, don't just tell
- Be patient - everyone learns at different speeds

**Signals:**
- Facilitator raises hand = quiet down
- Facilitator points at watch = time check
- Facilitator waves = volunteer needed up front

**Common Volunteer Questions:**
"What if I don't know the answer?"
→ "Great question! Let me grab someone who knows" (get facilitator)

"What if someone is rude or disruptive?"
→ Alert facilitator immediately, don't engage

"Can I show my own project?"
→ Yes, during networking time! Keep it brief during workshop.

**Remember:**
- You were a beginner once too
- Struggling is part of learning
- Your encouragement matters
- Have fun - this is a community, not a classroom

---

## Post-Event Tasks

### Immediately After (That Night)
- [ ] Collect all feedback forms
- [ ] Upload photos to shared drive
- [ ] Return any borrowed equipment
- [ ] Send thank-you message in Discord
- [ ] Post highlights on Instagram

### Next Day
- [ ] Send post-event email to attendees (use template)
- [ ] Share resources in Discord #claude-cowork
- [ ] Post photo recap on Instagram
- [ ] Update Meetup event with photos/recap
- [ ] Thank volunteers individually

### Within 3 Days
- [ ] Review feedback forms
- [ ] Compile attendee list (for future events)
- [ ] Document lessons learned
- [ ] Update workshop materials based on feedback
- [ ] Plan improvements for next workshop

### Within 1 Week
- [ ] Publish workshop recap blog post (if applicable)
- [ ] Share success stories (with permission)
- [ ] Follow up with people who wanted advanced help
- [ ] Schedule next workshop date
- [ ] Update workshop metrics (attendance, satisfaction, etc.)

---

## Success Metrics

**Quantitative:**
- Attendance: Target 40-60 attendees
- Completion rate: >80% stay for full workshop
- Satisfaction: >4.5/5 average rating
- Follow-up: >30% join Discord after event

**Qualitative:**
- Attendees successfully automate at least one task
- Positive energy and engagement throughout
- Attendees express excitement about using Claude Cowork
- Community connections made (people exchange contacts)

**Long-term:**
- Attendees share wins in Discord over next week
- Increased office hours attendance
- Community members help each other with automation
- Real-world impact stories (time saved, workflows improved)

---

## Emergency Contacts

**Venue:** The Turkish Brew - [PHONE]
**Facilitator:** Tony Siu - [PHONE]
**Backup Facilitator:** [NAME] - [PHONE]
**Hack Club Contact:** [NAME] - [PHONE]

**Emergency Procedures:**
- Fire alarm: Exit building calmly via main entrance
- Medical emergency: Call 911, notify venue staff
- Technical failure: Use backup laptop/hotspot
- Severe weather: Check venue cancellation policy

---

## Notes for Next Time

**What Worked:**
[Fill in after event]

**What Didn't Work:**
[Fill in after event]

**Surprising Questions:**
[Fill in after event]

**Ideas for Improvement:**
[Fill in after event]

**New Topics to Cover:**
[Fill in after event]

---

## Appendix: Sample Prompts for Live Demos

### File Organization Demo
```
Organize my Downloads folder:
- Create folders: Documents, Images, Spreadsheets, Presentations, Archives, Videos, Other
- Move files to appropriate folders based on extension
- Within each folder, create subfolders by year-month (YYYY-MM)
- Find and delete duplicate files (keep the newest version)
- Move files older than 1 year to an "Archive" folder
- Generate a report (CSV) showing:
  * File type and count
  * Total size per category
  * Oldest and newest file in each category
  * List of duplicates that were removed
```

### Spreadsheet Analysis Demo
```
Analyze the sales data in Q4-sales.xlsx:
1. Open all sheets and identify the data structure
2. Create a new sheet called "Analysis" with:
   - Total revenue by month
   - Top 10 products by revenue
   - Revenue by sales region
   - Month-over-month growth rates
3. Add visualizations:
   - Line chart: monthly revenue trend
   - Bar chart: top 10 products
   - Pie chart: revenue by region
4. Apply conditional formatting:
   - Green for growth >10%
   - Yellow for growth 0-10%
   - Red for negative growth
5. Create an executive summary section with key insights
6. Save as new file: Q4-sales-analysis.xlsx
```

### Presentation Creation Demo
```
Create a 10-slide pitch deck for Code & Coffee Philadelphia:
1. Pull key metrics from community-stats.csv:
   - Total members (3,500+)
   - Total events (204+)
   - Growth rate
   - Engagement stats
2. Slide structure:
   - Title slide
   - Problem statement (isolation in tech)
   - Our solution (community-driven education)
   - Growth metrics with charts
   - Impact stories (pull from testimonials.txt)
   - Event showcase (photos from /photos folder)
   - Sponsor benefits
   - Financial overview
   - What's next (roadmap)
   - Call to action
3. Design:
   - Use brand colors: orange #E8913A, dark #0A0A0A, cream #F5F0EB
   - Professional but friendly tone
   - Include photos where appropriate
   - Charts for all numerical data
4. Export as:
   - PowerPoint (.pptx)
   - PDF (for email)
   - Google Slides (shareable link)
```

---

**End of Facilitator Guide**

Questions? Check Discord #workshop-planning or contact Tony directly.

Good luck, and have fun! You're empowering people to reclaim their time and focus on what matters. That's huge.
