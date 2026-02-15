# AI for Government Efficiency — Participant Handout

**Code & Coffee Philadelphia | The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122**

---

## Workshop Objective

Automate your most time-consuming monthly report from 2 days to 30 minutes using AI tools appropriate for government operations.

---

## Tool Reference

### Claude (claude.ai)
- **What it does:** Drafts text, summarizes documents, analyzes data, answers questions
- **Best for:** Report narrative generation, memo drafting, data interpretation
- **Government use:** Internal documents, data analysis, meeting summaries
- **Limitation:** Do not input PII, classified, or sensitive constituent data

### Claude Cowork (Anthropic desktop agent)
- **What it does:** Automates desktop tasks — spreadsheets, file management, formatting
- **Best for:** Pulling data from spreadsheets, formatting templates, routine file operations
- **Government use:** Monthly data collection, report template population
- **Limitation:** Requires Anthropic Pro/Max subscription; operates on your local machine

### Manus AI (manus.im)
- **What it does:** Autonomous multi-step research and document assembly
- **Best for:** Policy research, cross-referencing regulations, assembling briefing documents
- **Government use:** Compliance research, stakeholder briefing preparation
- **Limitation:** Operates autonomously — always review outputs before use

---

## Exercise 1: Process Mapping Template

Map the steps of your most time-consuming monthly report.

| Step # | Task Description | Data Source | Time (hrs) | People Involved | Repetitive? (Y/N) | AI Candidate? (Y/N) |
|--------|-----------------|-------------|------------|-----------------|-------------------|---------------------|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |
| 7 | | | | | | |
| 8 | | | | | | |

**Total estimated monthly hours:** ___________
**Number of steps marked as AI candidates:** ___________

### Identifying AI Candidates

A task is a good AI candidate if it meets 2 or more of these criteria:
- High volume (occurs frequently or involves large amounts of data)
- Low variability (follows a consistent format or template)
- Format-heavy (mostly about organizing/presenting existing information)
- Time-consuming but low-judgment (does not require policy interpretation)

---

## Exercise 2: Prompt Engineering for Reports

### The Effective Prompt Formula

```
CONTEXT:  Who you are, what the report is for
TASK:     What you need Claude to produce
FORMAT:   Structure, length, tone, audience
DATA:     The actual information to work with
CONSTRAINTS: What to avoid, what rules to follow
```

### Example Prompt (Adapt for Your Report)

```
CONTEXT: I am a program manager at a city housing department.

TASK: Write the narrative summary section of our monthly
performance report covering January 2026 data.

FORMAT: 3-4 paragraphs, formal but accessible tone,
written for department leadership. Use specific numbers
from the data. Include a brief comparison to the prior month.

DATA:
- Applications received: 342 (Dec: 298)
- Applications processed: 311 (Dec: 285)
- Average processing time: 4.2 days (Dec: 5.1 days)
- Backlog: 127 (Dec: 96)
- Staff FTEs on task: 6

CONSTRAINTS: Do not speculate on causes for trends.
State only what the data shows. Flag any anomalies
with "Note:" rather than drawing conclusions.
```

### Your Prompt (Fill In)

```
CONTEXT:


TASK:


FORMAT:


DATA:


CONSTRAINTS:

```

---

## Exercise 3: Workflow Design Template

Document your AI-assisted workflow so any team member can execute it.

### Workflow Name: _________________________________

**Purpose:** _________________________________

**Frequency:** _________________________________

**Estimated Time (AI-assisted):** _________________________________

| Step | Action | Tool | Human or AI | Time | Notes |
|------|--------|------|-------------|------|-------|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |
| 6 | | | | | |

### Quality Checkpoints

- [ ] Data accuracy verified by human reviewer at Step ___
- [ ] AI-generated narrative reviewed and edited at Step ___
- [ ] Final output approved by _______________ before distribution
- [ ] Prompts and outputs saved for audit trail at Step ___

---

## Governance Principles for AI in Government

1. **No PII in external tools.** Never input personally identifiable information, classified data, or sensitive constituent information into cloud-based AI tools.

2. **Human-in-the-loop.** All AI-generated content must be reviewed and approved by a qualified human before distribution or action.

3. **Document everything.** Save your prompts, AI outputs, and human review decisions. This creates an audit trail.

4. **Start internal.** Begin with internal-facing, low-risk tasks before expanding to constituent-facing outputs.

5. **Consult stakeholders.** Engage your IT department, legal counsel, and leadership before deploying AI in production workflows.

---

## ROI Calculation Worksheet

### Time Savings

| Metric | Before AI | After AI | Savings |
|--------|-----------|----------|---------|
| Hours per report cycle | | | |
| Staff members involved | | | |
| Total staff-hours per month | | | |
| Error/rework hours per month | | | |
| **Total monthly hours saved** | | | |

### Cost Savings

```
Average hourly rate (fully loaded): $________
Monthly hours saved: ________
Monthly cost savings: $________
Annual projected savings: $________
```

### For Reference: Approximate Fully-Loaded Hourly Rates

| Level | Approximate Rate |
|-------|-----------------|
| GS-9 equivalent | $45/hour |
| GS-11 equivalent | $55/hour |
| GS-12 equivalent | $70/hour |
| GS-13 equivalent | $85/hour |
| GS-14 equivalent | $100/hour |

---

## 90-Day Implementation Roadmap

### Weeks 1-2: Quick Wins
- Implement Claude for meeting notes and memo drafts
- Set up one automated report template
- Brief your team on responsible AI use guidelines

### Weeks 3-6: Build Capacity
- Train 2-3 team members on AI-assisted workflows
- Automate your highest-volume monthly report
- Establish review and approval checkpoints

### Weeks 7-12: Scale and Measure
- Expand to additional reports and processes
- Track time savings and error reduction metrics
- Present results to leadership for broader adoption

---

## Additional Prompt Templates

### Meeting Notes Formatter
```
Summarize the following meeting notes into:
(1) Attendees
(2) Key Decisions
(3) Action Items with owners and due dates
(4) Open Questions

Notes: [paste raw notes]
```

### Policy Document Summarizer
```
Summarize this policy document in 500 words.
Highlight: (1) key requirements, (2) deadlines,
(3) who is affected, (4) what actions are required.
Write for a non-specialist audience.

Document: [paste text]
```

### Data Anomaly Checker
```
Review this dataset for:
- Missing values
- Entries that deviate more than 20% from the 6-month average
- Duplicate records
- Format inconsistencies

Flag each issue with a brief explanation.

Dataset: [paste data]
```

---

## Contact and Follow-Up

| Resource | Link |
|----------|------|
| Code & Coffee Philadelphia | codephiladelphia.com |
| Event Calendar | phillycodes.rsvp |
| Community Discord | discord.gg/5Vev8Ur3HX |
| Claude AI | claude.ai |
| Manus AI | manus.im |

**Code & Coffee Philadelphia** — Philadelphia's largest community-driven tech nonprofit.
3,500+ members. 204+ events. Backed by Google and Anthropic.

*Fiscally sponsored under The Hack Foundation, 501(c)(3), EIN 81-2908499*
