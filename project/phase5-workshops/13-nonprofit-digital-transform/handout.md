# Digital Transformation for Nonprofits — Participant Handout

**Code & Coffee Philadelphia | The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122**

---

## Workshop Objective

Set up 3 automated workflows that save your team 10 hours per week. No technical background required.

---

## Tool Reference

### Claude (claude.ai)
- **What it does:** Writes, analyzes, designs processes, answers questions
- **Nonprofit use:** Communication templates, report narratives, form design, process documentation
- **Free tier:** Sufficient for all exercises and ongoing use

### Claude Cowork (Anthropic desktop agent)
- **What it does:** Automates spreadsheet operations, file management, document formatting
- **Nonprofit use:** Auto-populate reports, organize donor data, format recurring documents
- **Access:** Included with Anthropic Pro/Max plans

### Manus AI (manus.im)
- **What it does:** Autonomous research and multi-step task execution
- **Nonprofit use:** Funder research, benchmarking, compiling board briefings
- **Access:** Free tier available

---

## Exercise 1: Communication Automation Worksheet

### Current Communication Map

| Communication Type | Recipient | Frequency | Current Method | Time/Instance |
|-------------------|-----------|-----------|---------------|--------------|
| Thank-you | | | | |
| Update/Newsletter | | | | |
| Appeal/Ask | | | | |
| Event Invitation | | | | |
| Welcome/Onboarding | | | | |

**Total weekly communication time:** _____ hours

### Template Design

For each communication type, use this prompt structure:

```
Write a [communication type] email template for [Organization Name],
a nonprofit that [brief mission description].

Context: [when this is sent and why]
Tone: [warm/professional/urgent/celebratory]
Length: [word count]
Merge fields to include: [donor name, amount, date, program, etc.]
Call to action: [what you want the recipient to do next]
```

### Trigger Logic

| Template | Trigger Event | Timing | Responsible Person |
|----------|--------------|--------|-------------------|
| Thank-you | Donation received | Within 24 hours | |
| Update | [monthly/quarterly] | First of month | |
| Appeal | [specific campaign] | [date] | |
| Event Invite | New event created | 3 weeks before event | |
| Welcome | New donor/volunteer/client | Same day | |

---

## Exercise 2: Report Automation Worksheet

### Report Identification

| Field | Your Answer |
|-------|-------------|
| Report name | |
| Frequency | |
| Current time to complete | |
| Number of data sources | |
| Audience | |

### Data Source Map

| Source # | Description | Format | Location | Who Maintains It |
|----------|-------------|--------|----------|-----------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

### Automation Workflow

| Step | Action | Tool | Human or AI | Time |
|------|--------|------|-------------|------|
| 1 | Pull data from sources | Claude Cowork | AI | |
| 2 | Validate data completeness | Claude | AI | |
| 3 | Populate report template | Claude Cowork | AI | |
| 4 | Generate narrative summary | Claude | AI | |
| 5 | Flag anomalies for review | Claude | AI | |
| 6 | Human review and approval | -- | Human | |
| 7 | Format and distribute | Claude Cowork | AI | |

### Report Narrative Prompt

```
Write a narrative summary for our [report type] covering [time period].

Data:
[paste key metrics]

Requirements:
- [200-400] words
- Highlight top 3 trends or results
- Written for [audience]
- Flag anything unusual with "Note:" prefix
- Professional but not overly formal tone
```

---

## Exercise 3: Digital Intake Worksheet

### Intake Process Identification

| Field | Your Answer |
|-------|-------------|
| Intake type (volunteer/client/event/donation) | |
| Current volume per month | |
| Current method (paper/email/phone) | |
| Current processing time per submission | |

### Form Design

| Field Name | Field Type | Required? | Where Data Routes |
|------------|-----------|-----------|------------------|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

### Intake Form Prompt

```
Design a [volunteer/client/event] intake form for [Organization Name].

We need to collect:
[list all fields from the table above]

Requirements:
- Group fields logically (personal info, availability, interests, etc.)
- Mark required vs. optional fields
- Include a brief intro paragraph explaining the purpose
- Design a confirmation message for after submission
- Specify where each data field should route (spreadsheet column, CRM field, email notification)
```

### Post-Submission Workflow

| Action | Timing | Method |
|--------|--------|--------|
| Confirmation to respondent | Immediate | Auto-email |
| Notification to staff | Immediate | Email to [who] |
| Data entry to [system] | Immediate | Auto-route |
| Follow-up communication | [timing] | [method] |

---

## ROI Calculation Worksheet

### Time Savings Per Workflow

| Workflow | Hours/Week Before | Hours/Week After | Weekly Savings |
|----------|------------------|-----------------|----------------|
| Communications | | | |
| Report Generation | | | |
| Intake Processing | | | |
| **Total** | | | |

### Annual Value

```
Weekly hours saved: _______
Annual hours saved: _______ x 50 weeks = _______
Average hourly cost of staff involved: $_______
Annual dollar value: _______ hours x $_______ = $_______
```

### For Reference: Nonprofit Salary Benchmarks (Philadelphia)

| Role | Approximate Hourly Rate |
|------|------------------------|
| Program Coordinator | $23-28/hour |
| Development Associate | $28-35/hour |
| Operations Manager | $30-40/hour |
| Executive Director (small org) | $35-50/hour |

---

## 60-Day Implementation Roadmap

### Week 1-2: First Workflow
- Choose the workflow you are most confident about
- Set up and test with real data for 5 business days
- Adjust based on actual results
- Train one colleague

### Week 3-4: Second Workflow
- Launch workflow two
- Begin tracking time savings quantitatively
- Review automated outputs for quality

### Week 5-6: Third Workflow
- Deploy workflow three
- Cross-train at least 2 team members on all workflows
- Create shared documentation folder

### Week 7-8: Measure and Present
- Compile time savings data
- Calculate annual value
- Present results to board or leadership
- Identify next automation opportunities

---

## Sustainability Checklist

- [ ] All workflows are documented in a shared, accessible location
- [ ] At least 2 people are trained on each workflow
- [ ] Monthly review is scheduled to update templates and check quality
- [ ] Time savings are being tracked for ongoing measurement
- [ ] New staff onboarding includes workflow training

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
