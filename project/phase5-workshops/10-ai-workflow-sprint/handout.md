# Custom AI Workflow Design Sprint - Participant Handout

**Workshop 10: Corporate Edition**
**Code & Coffee Philadelphia**

---

## Your AI Workflow Transformation Framework

This handout is your guide to redesigning workflows with AI-first principles. Use it during the workshop and as a reference during implementation.

---

## The AI-Native Workflow Redesign Process

### Step 1: Deconstruct Current Workflow

Map your existing process to identify automation opportunities.

**Questions to answer:**
- **Trigger:** What initiates this workflow?
- **Steps:** List every manual action in sequence
- **Tools:** What platforms/software are used?
- **People:** Who performs each step?
- **Time:** How long does each step take?
- **Pain points:** What's frustrating, error-prone, or slow?
- **Bottlenecks:** Where does work get stuck?
- **Output:** What's the final deliverable?

**Template:**

```
WORKFLOW NAME: _________________________________

TRIGGER: _______________________________________

CURRENT STEPS:
1. ____________________________________________
2. ____________________________________________
3. ____________________________________________
4. ____________________________________________
5. ____________________________________________

TOOLS USED: ___________________________________

PEOPLE INVOLVED: _______________________________

TIME COST:
- Frequency: _________ (per day/week/month)
- Time per instance: _________ minutes
- Total weekly time: _________ hours

PAIN POINTS:
- ____________________________________________
- ____________________________________________
- ____________________________________________

DESIRED OUTCOME: _______________________________
```

---

### Step 2: Identify Automation Opportunities

Categorize each step by automation potential.

**Decision framework:**

| Step Type | Automation Approach | AI Tool |
|-----------|-------------------|---------|
| **Purely repetitive** | Automate completely | Claude Code, Manus AI |
| **Pattern-based** | AI-assisted with oversight | Claude Cowork |
| **Requires judgment** | AI suggests, human decides | Claude Cowork |
| **Creative/strategic** | Human-led, AI supports research | Claude Cowork |

**Mark each step in your workflow:**
- ✅ **Full automation** - AI handles completely
- ⚡ **AI-assisted** - AI suggests, human reviews
- 👤 **Human-led** - AI provides research/drafts
- ❌ **Keep manual** - Requires human creativity

---

### Step 3: Design AI-Native Workflow

Reimagine the process from scratch with AI at the core.

**New workflow template:**

```
REDESIGNED WORKFLOW: ___________________________

TRIGGER: _______________________________________
(Schedule, event, webhook, manual start)

AI AUTOMATION STEPS:
1. [Tool] ______________________________________
2. [Tool] ______________________________________
3. [Tool] ______________________________________

HUMAN TOUCHPOINTS:
- Review at: __________________________________
- Approve at: _________________________________
- Override if: ________________________________

OUTPUT DELIVERY:
- Format: _____________________________________
- Destination: ________________________________
- Frequency: __________________________________

SUCCESS METRICS:
- Accuracy: ____% match to manual process
- Time savings: ____% reduction
- Error rate: < ____%
- Adoption: ____% team usage
```

---

## AI Tool Selection Guide

### Tool 1: Claude Code

**Best for:** Custom automation, API integrations, data transformation

**Use cases:**
- Extracting data from files (CSV, PDF, Excel)
- Calling APIs to fetch/send data
- Transforming data between formats
- Writing automation scripts
- Building custom integrations
- Generating reports from structured data

**Example workflows:**
- "Extract invoice data from PDFs and update accounting system"
- "Pull sales data from CRM API and generate weekly report"
- "Transform customer data from spreadsheet to CRM format"

**When to use:**
- You have structured data to process
- You need to connect different systems
- You want repeatable, scheduled automation
- You have clear input → output transformation

---

### Tool 2: Claude Cowork

**Best for:** Multi-step research, analysis, complex orchestration

**Use cases:**
- Researching competitors, markets, or prospects
- Synthesizing information from multiple sources
- Generating reports that require analysis
- Multi-step workflows with decision points
- Cross-functional coordination tasks
- Content research and brief creation

**Example workflows:**
- "Research 10 competitors, analyze positioning, generate comparison report"
- "Analyze customer support tickets, identify trends, suggest improvements"
- "Research prospect company and draft personalized outreach email"

**When to use:**
- Workflow requires research and synthesis
- Multiple sources of information to analyze
- Need intelligent decision-making at each step
- Output requires judgment and context

---

### Tool 3: Manus AI

**Best for:** Browser automation, web scraping, cross-platform workflows

**Use cases:**
- Monitoring competitor websites
- Automating form submissions
- Collecting data from web sources
- Social media monitoring and posting
- Cross-platform data synchronization
- Automated testing of web applications

**Example workflows:**
- "Check competitor pricing pages daily and alert on changes"
- "Scrape job postings from 5 sites and compile into spreadsheet"
- "Auto-fill customer onboarding forms from CRM data"

**When to use:**
- Tasks involve clicking through websites
- Need to monitor web pages for changes
- Moving data between web-based tools
- No API available for the platform

---

### Combining Tools for Complex Workflows

**Multi-tool workflow example:**

**Workflow:** Automated Competitor Intelligence Report

1. **Manus AI:** Scrape competitor websites for pricing, features, news
2. **Claude Code:** Structure scraped data into consistent format
3. **Claude Cowork:** Analyze changes, identify trends, generate insights
4. **Claude Code:** Create formatted report and send via Slack/email

**Decision tree:**

```
Start with data source:
├─ Structured data (API, database, files)
│  └─ Use Claude Code
├─ Unstructured web data
│  ├─ Single page → Manus AI
│  └─ Requires analysis → Manus AI + Claude Cowork
└─ Research & synthesis needed
   └─ Use Claude Cowork

End with output format:
├─ Need custom formatting/distribution
│  └─ Add Claude Code for delivery
└─ Simple text output
   └─ Claude Cowork handles it
```

---

## Prompt Engineering Best Practices

### Anatomy of an Effective Prompt

**Template:**

```
[ROLE]: You are a [specific role] with expertise in [domain].

[CONTEXT]: Here's the background you need to know: [relevant context]

[TASK]: Your task is to [specific action] by [method/approach].

[INPUT]: Here is the input data: [data, links, files]

[OUTPUT FORMAT]: Provide the output as [format specification]:
- [Detail 1]
- [Detail 2]
- [Detail 3]

[CONSTRAINTS]:
- [Constraint 1]
- [Constraint 2]

[EXAMPLES]: Here's an example of good output: [example]
```

**Example:**

```
ROLE: You are a sales researcher with expertise in B2B SaaS.

CONTEXT: Our company sells project management software to mid-market companies (100-500 employees). We're prospecting in the consulting industry.

TASK: Research this company and create a personalized outreach email.

INPUT: Company LinkedIn URL: [URL]

OUTPUT FORMAT:
- Company overview (2 sentences)
- 3 specific pain points they likely face
- How our product addresses each pain point
- Personalized email (150 words max)

CONSTRAINTS:
- Don't mention competitors by name
- Keep tone professional but friendly
- Include a specific call-to-action

EXAMPLES: [Paste example of good outreach email]
```

---

### Common Prompt Patterns

#### Pattern 1: Data Extraction

```
Extract the following information from [source]:
- [Field 1]: [description]
- [Field 2]: [description]
- [Field 3]: [description]

Format the output as JSON with this structure:
{
  "field1": "value",
  "field2": "value",
  "field3": "value"
}

If information is not found, use "N/A" as the value.
```

#### Pattern 2: Multi-Source Research

```
Research [topic] using these sources:
1. [Source 1]
2. [Source 2]
3. [Source 3]

For each source, extract:
- Key finding
- Supporting data/evidence
- Relevance to our use case

Then synthesize findings into a summary with:
- Top 3 insights
- Recommended actions
- Confidence level (high/medium/low) for each insight
```

#### Pattern 3: Workflow Automation

```
You are automating [workflow name].

For each input, perform these steps:
1. [Step 1 with specific instructions]
2. [Step 2 with specific instructions]
3. [Step 3 with specific instructions]

If you encounter [error condition], [how to handle it].

Final output should be [format and destination].
```

#### Pattern 4: Quality Control

```
Review this [content type] for:
- [Quality criterion 1]
- [Quality criterion 2]
- [Quality criterion 3]

Rate each criterion as: Pass / Needs Improvement / Fail

For any "Needs Improvement" or "Fail", provide:
- Specific issue
- Suggested fix
- Revised version (if Fail)
```

---

## 50+ Prompt Templates by Department

### Marketing

**Competitor Analysis**
```
Monitor [competitor website URL] and track:
- New product announcements
- Pricing changes
- Feature updates
- Blog posts and content themes

Compare to our positioning at [our website].
Highlight gaps and opportunities.
Format as weekly summary email.
```

**Content Research**
```
Research [topic] for a blog post targeted at [audience].

Find:
- 5 recent high-quality articles (with links)
- 3 unique angles not commonly covered
- Key statistics and data points
- Common questions/pain points in the space

Create a content brief with:
- Recommended angle
- Outline (H2 and H3 headings)
- Key points to cover
- SEO keywords to target
```

**Social Media Monitoring**
```
Track social media mentions of [brand/topic] across:
- Twitter
- LinkedIn
- Reddit

Categorize mentions as:
- Positive feedback
- Negative feedback
- Questions/support requests
- Opportunities for engagement

Daily digest format with top 5 priority items.
```

**Campaign Performance Synthesis**
```
Analyze campaign performance data from [source]:
- [Metric 1]
- [Metric 2]
- [Metric 3]

Compare to:
- Previous campaign benchmarks
- Industry standards
- Goals/targets

Generate executive summary with:
- Performance highlights
- Areas of concern
- Recommended optimizations
```

---

### Sales

**Lead Enrichment**
```
Research this lead:
- Company: [name]
- LinkedIn: [URL]
- Website: [URL]

Extract:
- Company size and growth trajectory
- Industry and market position
- Recent news (funding, leadership changes, expansion)
- Technology stack (if visible)
- Potential pain points our product solves
- Key decision-makers (name, title, LinkedIn)

Output as structured JSON for CRM import.
```

**Personalized Outreach**
```
Create a personalized cold email for:
- Prospect: [name and title]
- Company: [name]
- Our product: [brief description]

Research their company and role to identify:
- 2-3 specific challenges they likely face
- Recent company initiatives or changes
- How our product uniquely helps

Email should:
- Open with relevant insight (not generic)
- Connect their challenge to our solution
- Include specific call-to-action
- Stay under 150 words
- Tone: professional, helpful, not salesy
```

**Meeting Preparation**
```
Prepare briefing for meeting with:
- Company: [name]
- Attendees: [names and titles]
- Meeting purpose: [e.g., discovery call, demo, negotiation]

Research and compile:
- Company background and recent news
- Attendee backgrounds and interests
- Their likely goals/concerns for this meeting
- Our past interactions (from CRM)
- Competitive landscape
- Suggested talking points and questions
- Potential objections and responses

Format as one-page briefing document.
```

**CRM Data Entry**
```
From this meeting transcript/notes:
[Paste notes]

Extract and format for CRM:
- Next steps and action items
- Key discussion points
- Decision-makers and influencers mentioned
- Timeline and budget discussed
- Objections or concerns raised
- Opportunity stage (awareness/consideration/decision)
- Recommended follow-up actions

Output as structured fields for Salesforce/HubSpot.
```

---

### Operations

**Invoice Processing**
```
Extract data from this invoice:
[Attach invoice PDF or image]

Fields to extract:
- Vendor name
- Invoice number
- Invoice date
- Due date
- Line items (description, quantity, unit price, total)
- Subtotal
- Tax
- Total amount
- Payment terms

Validate:
- Math is correct
- PO number matches our records (if applicable)
- Terms align with vendor agreement

Flag any discrepancies or anomalies.
Output as JSON for accounting system import.
```

**Vendor Data Management**
```
Research and update vendor record:
- Vendor: [name]
- Website: [URL]

Update fields:
- Contact information (phone, email)
- Physical address
- Payment methods accepted
- Standard payment terms
- Key contacts (name, role, email)
- Service/product categories
- Certifications or compliance (e.g., SOC2, ISO)

Flag any changes from previous record.
```

**Report Generation**
```
Generate [weekly/monthly] operations report from this data:
[Attach CSV or link to data source]

Report sections:
1. Executive Summary
   - Key metrics vs. targets
   - Notable wins or issues
   - Trend direction (up/down/stable)

2. Detailed Metrics
   - [Metric 1]: current, previous period, YoY
   - [Metric 2]: current, previous period, YoY
   - [Metric 3]: current, previous period, YoY

3. Analysis
   - What's driving changes?
   - Anomalies or outliers
   - Recommended actions

Format as PDF with charts/graphs.
```

**Compliance Documentation**
```
Review this document for compliance with [regulation/standard]:
[Attach document]

Check for:
- Required sections present
- Proper formatting per guidelines
- Accurate terminology
- Missing information
- Date stamps and version control

Output:
- Compliance checklist (pass/fail for each requirement)
- List of issues with specific remediation steps
- Risk level (high/medium/low) for each gap
```

---

### Engineering

**Code Review Automation**
```
Review this pull request:
[Link to PR or paste code diff]

Check for:
- Code quality and readability
- Potential bugs or edge cases
- Security vulnerabilities
- Performance concerns
- Test coverage
- Documentation completeness
- Adherence to style guide

Provide:
- Overall assessment (approve / request changes / needs discussion)
- Specific feedback by file/line
- Suggested improvements
- Priority level (blocking / nice-to-have)
```

**Documentation Generation**
```
Generate documentation for this code:
[Paste code]

Include:
- Purpose and functionality overview
- Function/method descriptions
  - Parameters (type, description)
  - Return values
  - Exceptions/errors
- Usage examples
- Dependencies
- Edge cases or limitations

Format as Markdown suitable for README or docs site.
```

**Bug Triage**
```
Categorize this bug report:
[Paste bug description]

Determine:
- Severity (critical / high / medium / low)
  - Critical: System down, data loss, security breach
  - High: Major feature broken, affects many users
  - Medium: Feature partially broken, workaround exists
  - Low: Minor issue, cosmetic problem

- Component affected (frontend / backend / database / infrastructure)
- Likely root cause category (code bug / config issue / data problem / external dependency)
- Estimated effort (hours)
- Recommended priority for sprint planning

Flag if this is:
- Duplicate of existing issue
- Actually a feature request
- Needs more information from reporter
```

**Release Notes Generation**
```
Generate release notes from these commits/PRs:
[Paste list of commits or PR titles]

Group changes into:
- ✨ New Features
- 🐛 Bug Fixes
- ⚡ Performance Improvements
- 📝 Documentation
- 🔧 Internal/Technical Changes

For each item:
- User-facing description (not technical jargon)
- Link to relevant issue/PR
- Credit contributor (if applicable)

Format for:
- Internal team changelog (technical details)
- Public-facing release notes (user benefits)
```

---

### Customer Success

**Ticket Categorization**
```
Categorize this support ticket:
[Paste ticket content]

Determine:
- Type (question / bug / feature request / feedback)
- Priority (urgent / high / normal / low)
  - Urgent: Service down, blocking critical workflow
  - High: Significant impact, no workaround
  - Normal: Issue with workaround available
  - Low: Minor inconvenience or question

- Product area affected
- Customer sentiment (frustrated / neutral / happy)
- Suggested routing (tier 1 / tier 2 / engineering / product)

Recommend:
- Canned response to use (if applicable)
- SLA response time based on priority
- Escalation needed? (yes/no)
```

**Response Template Personalization**
```
Personalize this support response template:

Template:
[Paste canned response]

Customer context:
- Name: [name]
- Issue: [description]
- Account type: [plan level]
- Previous interactions: [summary]

Customize template to:
- Address customer by name
- Reference their specific situation
- Adjust tone based on sentiment
- Add relevant links or resources
- Include next steps specific to their case

Keep professional, helpful, empathetic tone.
```

**Customer Health Scoring**
```
Calculate health score for this customer:

Data inputs:
- Usage metrics: [login frequency, feature adoption, etc.]
- Support tickets: [count, severity, resolution time]
- NPS/satisfaction score: [score]
- Contract details: [renewal date, MRR, tenure]
- Engagement: [training attended, emails opened, etc.]

Output:
- Overall health score (0-100)
- Health status (healthy / at-risk / churning)
- Key factors influencing score (positive and negative)
- Recommended actions:
  - If healthy: Expansion opportunity? Case study?
  - If at-risk: Outreach needed? Training?
  - If churning: Save plan? Gather feedback?
```

**Onboarding Automation**
```
Create personalized onboarding plan for new customer:

Customer profile:
- Company: [name]
- Industry: [industry]
- Team size: [number]
- Use case: [primary goal]
- Technical sophistication: [beginner / intermediate / advanced]

Generate:
- Week-by-week onboarding checklist (first 30 days)
- Recommended training resources (docs, videos, webinars)
- Key milestones and success metrics
- Proactive check-in schedule
- Red flags to watch for

Tailor recommendations to their use case and experience level.
```

---

### HR & Recruiting

**Resume Screening**
```
Screen this resume for [job title] position:
[Attach resume PDF or paste text]

Our requirements:
- Must-have skills: [list]
- Nice-to-have skills: [list]
- Experience level: [X years]
- Education: [requirements]

Evaluate:
- Skills match (% of must-haves, % of nice-to-haves)
- Relevant experience (years and quality)
- Career progression and stability
- Red flags (gaps, job-hopping, etc.)
- Cultural fit indicators (if mentioned)

Output:
- Recommendation (strong yes / maybe / no)
- Key strengths
- Potential concerns
- Interview focus areas (if yes/maybe)
- Suggested interview questions based on background
```

**Interview Scheduling Coordination**
```
Coordinate interview for candidate:
- Candidate: [name]
- Position: [title]
- Interview panel: [list of interviewers]

Tasks:
1. Check calendar availability for [list of people]
2. Find 3 time slots that work for all (prefer afternoons)
3. Draft calendar invite with:
   - Zoom link (if remote)
   - Interview agenda
   - Candidate's resume attached
   - Interviewer assignments (who covers what topics)
4. Send confirmation email to candidate with:
   - Interview logistics
   - What to prepare
   - Who they'll meet
   - Expected duration

Format all communications professionally and warmly.
```

**Candidate Follow-Up**
```
Draft follow-up email sequence for [stage] of hiring process:

Candidate: [name]
Position: [title]
Current status: [e.g., "Applied 3 days ago", "Interviewed yesterday", "Waiting on references"]

Email types needed:
- Application received confirmation
- Interview invitation
- Post-interview thank you
- Rejection (kind and helpful)
- Offer letter

For each email:
- Personalize based on candidate's background
- Set clear expectations for next steps and timeline
- Maintain enthusiasm and professionalism
- Include specific call-to-action if needed

Ensure all comply with employment law (no discriminatory language).
```

**Onboarding Checklist Management**
```
Generate onboarding checklist for new hire:

New hire details:
- Name: [name]
- Role: [title]
- Department: [department]
- Start date: [date]
- Manager: [name]

Checklist categories:
1. Pre-Day 1 (HR sends before start)
   - Paperwork (I-9, W-4, etc.)
   - Benefits enrollment
   - Equipment setup
   - Account creation

2. Day 1
   - Office tour
   - Team introductions
   - IT setup and training
   - First-day orientation

3. Week 1
   - Role-specific training
   - System access and tools
   - 1-on-1 with manager
   - Meet key stakeholders

4. Month 1
   - Project onboarding
   - Department overview sessions
   - 30-day check-in

Assign owners and due dates for each task.
Track completion status.
```

---

## Workflow Implementation Checklist

Use this checklist to deploy your AI workflows after the workshop.

### Week 1: Pilot Testing

- [ ] Select 2-3 pilot users for Workflow 1
- [ ] Deploy workflow in test environment (not production)
- [ ] Run workflow in parallel with current manual process
- [ ] Document all issues, edge cases, and failures
- [ ] Collect pilot user feedback
- [ ] Measure: Accuracy (target: 90% vs. manual process)
- [ ] Attend office hours for troubleshooting support

**Key question:** Does the AI workflow produce equivalent results to manual process?

---

### Week 2: Refinement & Training

- [ ] Fix issues identified in Week 1 pilot
- [ ] Optimize prompts based on edge cases
- [ ] Add error handling and fallback processes
- [ ] Create internal documentation:
  - How to run the workflow
  - What to do if it fails
  - FAQ for common questions
- [ ] Conduct team training session (1 hour):
  - Demo the new workflow
  - Explain when/how to use it
  - Address concerns and questions
- [ ] Set up monitoring and alerts (if needed)

**Key question:** Is the team comfortable using the new workflow?

---

### Week 3: Full Deployment

- [ ] Roll out Workflow 1 to full team
- [ ] Deploy Workflows 2 and 3 (one at a time)
- [ ] Sunset manual processes (or mark as backup only)
- [ ] Monitor adoption rate (target: 80% of team)
- [ ] Track performance metrics:
  - Time saved per workflow run
  - Error rate
  - User satisfaction
- [ ] Collect feedback via quick survey
- [ ] Address blockers preventing adoption

**Key question:** Is the workflow being used consistently by the team?

---

### Week 4: Optimization & Scaling

- [ ] Fine-tune prompts based on production usage
- [ ] Calculate actual ROI vs. projections:
  - Hours saved per week
  - Labor cost savings
  - Productivity increase
- [ ] Document lessons learned
- [ ] Identify next workflows to redesign
- [ ] Plan scaling:
  - Apply patterns to similar workflows
  - Train additional team members
  - Integrate with other systems
- [ ] Attend final office hours session
- [ ] Decide on ongoing support needs

**Key question:** What's the measured impact and what should we automate next?

---

## ROI Calculation Worksheet

Use this to quantify the value of your AI workflows.

### Time Savings Calculation

**Workflow 1:**
```
Before automation:
- Frequency: _____ times per [day/week/month]
- Time per instance: _____ minutes
- People involved: _____ people
- Total time: _____ × _____ × _____ = _____ hours/week

After automation:
- Time per instance: _____ minutes (mostly oversight)
- Total time: _____ hours/week

Weekly time saved: _____ hours
Annual time saved: _____ × 52 = _____ hours
```

**Workflow 2:**
```
Before: _____ hours/week
After: _____ hours/week
Weekly savings: _____ hours
Annual savings: _____ hours
```

**Workflow 3:**
```
Before: _____ hours/week
After: _____ hours/week
Weekly savings: _____ hours
Annual savings: _____ hours
```

---

### Cost Savings Calculation

```
Total annual hours saved: _____ hours

Average labor cost (salary + benefits):
- If unsure, use $75/hour as industry average

Annual labor cost savings:
_____ hours × $_____ /hour = $_____

Workshop investment: $_____

Payback period:
$_____ investment ÷ ($_____/year ÷ 52 weeks) = _____ weeks

5-year ROI:
(($_____/year × 5) - $_____) ÷ $_____ × 100 = _____% ROI
```

---

### Productivity Gains

Beyond cost savings, consider:

**Capacity unlocked:**
- Team members freed up: _____ people × _____ hours/week = _____ hours
- This capacity can be redirected to:
  - Strategic initiatives
  - Revenue-generating activities
  - Higher-value work
  - New projects that were previously backlogged

**Quality improvements:**
- Reduced error rate: _____ % → _____ %
- Consistency increase: _____ % of time vs. _____ % before
- Faster turnaround: _____ days → _____ days

**Customer impact:**
- Faster response times
- More personalized service
- Reduced wait times
- Better insights and recommendations

**Employee impact:**
- Less time on repetitive tasks
- More engaging work
- Reduced burnout
- Better work-life balance

---

## Troubleshooting Common Issues

### Issue: AI output is inconsistent

**Solution:**
- Make prompts more specific and detailed
- Provide more examples of desired output
- Add output format constraints (JSON schema, specific structure)
- Break complex tasks into smaller, sequential steps
- Use temperature=0 for deterministic outputs (if API allows)

---

### Issue: Workflow fails on edge cases

**Solution:**
- Add explicit handling for edge cases in prompt
- Implement fallback: "If you can't determine X, do Y instead"
- Add human review step for uncertain outputs
- Create error logs to track failures and refine over time

---

### Issue: Integration with existing tools doesn't work

**Solution:**
- Check API credentials and permissions
- Verify data format matches what tool expects
- Add data transformation step (Claude Code) between AI and tool
- Consider Manus AI for tools without APIs (browser automation)
- Reach out to office hours for debugging support

---

### Issue: Team isn't adopting the workflow

**Solution:**
- Identify resistance reasons (fear, unfamiliarity, trust issues)
- Conduct additional training sessions
- Start with enthusiastic early adopters to create champions
- Show results and success stories
- Make workflow easier to use (simpler interface, fewer steps)
- Address specific concerns about job security or job changes

---

### Issue: AI is too slow for real-time needs

**Solution:**
- Run workflow on schedule (batch processing) vs. on-demand
- Pre-compute results where possible
- Use faster AI models if available
- Parallelize steps that don't depend on each other
- Consider if real-time is actually required or just nice-to-have

---

### Issue: Costs are higher than expected

**Solution:**
- Optimize prompts to reduce token usage
- Batch similar requests together
- Cache common queries/results
- Use cheaper models for simpler tasks
- Calculate ROI—are time savings worth the AI costs?
- Consider annual plans for tools to reduce per-use costs

---

## Next Steps After the Workshop

### Immediate (This Week)
- [ ] Download all deliverables from shared Google Drive
- [ ] Review prototypes with full team
- [ ] Designate pilot users for testing
- [ ] Schedule first office hours session
- [ ] Join private Slack channel

### Short-Term (Weeks 1-4)
- [ ] Execute 30-day implementation roadmap
- [ ] Attend weekly office hours for support
- [ ] Track metrics and ROI
- [ ] Refine workflows based on real usage

### Long-Term (Months 2-6)
- [ ] Scale successful workflows to broader team
- [ ] Identify next 3 workflows to redesign
- [ ] Consider follow-up workshops:
  - Executive AI Strategy Briefing
  - Advanced AI Agent Development
- [ ] Explore ongoing support options:
  - Monthly office hours
  - Quarterly optimization reviews

---

## Additional Resources

### Community
- **Private Slack Channel:** [Link in email]
- **Monthly AI Showcases:** Last Wednesday of each month, 6:30pm
- **Corporate Resources Hub:** codecoffeephilly.org/corporate

### Learning
- **Prompt Library:** 50+ tested prompts (updated monthly)
- **Case Studies:** Real results from Philly companies
- **Tool Tutorials:** Video guides for Claude Code, Cowork, Manus AI
- **Integration Templates:** Code samples for common tools

### Support
- **Office Hours:** Weekly during your support period
- **Email:** workshops@codecoffeephilly.org (8-hour response time)
- **Emergency:** Slack @mention for urgent issues (2-hour response)

---

## About Code & Coffee Philadelphia

We're Philadelphia's largest community-driven tech nonprofit with 3,500+ members and 204+ events. Our mission is to make cutting-edge technology accessible and practical for businesses of all sizes.

**Founder:** Tony Siu (self-taught, ex-Google research, a16z-backed startup founder)
**Fiscally sponsored by:** Hack Club (EIN: 81-2908499)
**Website:** codecoffeephilly.org

---

## Questions?

**Contact us:**
- Email: workshops@codecoffeephilly.org
- Phone: (267) 555-TECH
- Slack: [Private channel link]
- Website: codecoffeephilly.org

**Book follow-up workshops:**
- Executive AI Strategy Briefing ($3K, 20% alumni discount)
- Monthly Office Hours ($1.5K/month)
- Quarterly Optimization Reviews ($2K/quarter)

---

**Keep this handout for reference during implementation. We're here to support you every step of the way.**

---

*Last updated: [Workshop date]*
*© 2026 Code & Coffee Philadelphia*
