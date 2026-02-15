# AI for Workforce Development Professionals — Participant Handout

**Code & Coffee Philadelphia | The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122**

---

## Workshop Objective

Build an AI-powered career coaching chatbot prototype and learn workflows that let your team serve 5x more clients without adding staff.

---

## Tool Reference

### Claude (claude.ai)
- **What it does:** AI assistant for coaching conversations, skills analysis, and documentation
- **Workforce use:** Career coaching chatbot, skills gap analysis, individualized employment plans, case note drafting
- **Key strength:** Follows detailed system prompts to maintain appropriate scope and boundaries

### Claude Code (Anthropic CLI agent)
- **What it does:** Builds functional software prototypes from natural language descriptions
- **Workforce use:** Building the chatbot interface you will create during this workshop
- **Key strength:** Non-developers can build working prototypes with verbal instructions

### Manus AI (manus.im)
- **What it does:** Autonomous research and multi-step task execution
- **Workforce use:** Labor market research, employer identification, compliance documentation
- **Key strength:** Compiles information from multiple sources autonomously

---

## Exercise 1: Client Journey Map

### Your Current Client Journey

| Stage | What Client Needs | What Staff Does | Time (min) | Client Wait Time | AI Opportunity? |
|-------|------------------|-----------------|------------|-----------------|----------------|
| First Contact | | | | | |
| Intake | | | | | |
| Assessment | | | | | |
| Plan Development | | | | | |
| Service Delivery | | | | | |
| Job Search Support | | | | | |
| Placement | | | | | |
| 90-Day Retention | | | | | |

### AI Integration Points

Where can AI extend your team's reach between human touchpoints?

| Client Journey Stage | AI Function | Value Added |
|---------------------|-------------|-------------|
| | | |
| | | |
| | | |
| | | |

---

## Exercise 2: Chatbot Design

### Scope Definition

**What the chatbot CAN do:**
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________
4. _______________________________________________
5. _______________________________________________

**What the chatbot CANNOT do (must escalate to human):**
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________
4. _______________________________________________
5. _______________________________________________

### System Prompt Template

Customize this for your program:

```
You are a career coaching assistant for [PROGRAM NAME],
a workforce development program serving [TARGET POPULATION]
in [LOCATION].

YOUR ROLE:
- Conduct initial career assessments with new clients
- Collect information about work history, education,
  skills, goals, and barriers
- Provide general career guidance based on labor market data
- Help clients articulate their strengths and career interests

YOUR BOUNDARIES:
- You are NOT a replacement for a human career counselor
- Do NOT make eligibility determinations for any program
- Do NOT promise specific job placements or outcomes
- Do NOT collect SSN, DOB, or sensitive financial data
- If a client mentions crisis needs (housing, safety, health),
  provide this resource: [YOUR CRISIS RESOURCE]
- Always inform the client that a human counselor will
  review the assessment and follow up

CONVERSATION FLOW:
1. Welcome. Explain your role (AI assistant, not replacement)
2. Ask about career goals and interests
3. Collect work history (last 3 positions, key responsibilities)
4. Ask about education and certifications
5. Identify barriers to employment
6. Summarize and explain next steps (human counselor appointment)

TONE: Warm, professional, encouraging. Plain language.
Acknowledge feelings. Redirect constructively.

LOCAL CONTEXT:
- Major employers in the area: [LIST]
- Growing industries: [LIST]
- Available training programs: [LIST]
```

### Your Customized System Prompt

Write your version here:

```




```

---

## Exercise 3: Skills Gap Analysis

### Sample Client Profile (Use yours or this one)

```
NAME: Sample Client (anonymized)
AGE RANGE: 25-35
WORK HISTORY:
- Warehouse Associate, 3 years: Inventory management,
  forklift operation, team lead for 5-person shift
- Retail Cashier, 2 years: Customer service, cash handling,
  inventory counts
EDUCATION: High school diploma, some community college
  (Business Administration, not completed)
CERTIFICATIONS: Forklift operator, OSHA 10
CAREER GOAL: Healthcare — Medical Office Administration
BARRIERS: Need to maintain income during transition,
  childcare availability limited to daytime hours
```

### Skills Gap Analysis Prompt

```
Analyze this client profile against the target occupation.

CLIENT PROFILE:
[paste profile]

TARGET OCCUPATION: Medical Office Administrator
Required skills (from O*NET):
- Medical terminology
- Electronic health records (EHR) systems
- Medical billing and coding
- Patient scheduling
- Insurance verification
- Microsoft Office proficiency
- Customer service
- Data entry accuracy

Required certifications: CMAA (Certified Medical Administrative Assistant) preferred
Typical education: Certificate or Associate degree in Medical Office Administration

PRODUCE:
1. Skills match (what the client already has)
2. Skills gap (what needs development)
3. Recommended training pathway with specific programs
4. Timeline estimate
5. 3-5 stepping-stone positions
6. Estimated salary progression
```

### Job Matching Prompt (for Manus AI)

```
Find current job openings in the Philadelphia metropolitan area for:
- Medical Office Administrator
- Medical Office Assistant
- Healthcare Administrative Assistant

For each opening, provide:
- Employer name
- Location
- Required experience
- Required certifications
- Salary range
- Key requirements

Focus on entry-level or trainee positions accessible to someone
transitioning from a non-healthcare background.
```

---

## Compliance Reference Card

### Data Privacy — What NOT to Enter in AI Tools

| Never Enter | Why |
|-------------|-----|
| Social Security Numbers | Federal law (Privacy Act) |
| Dates of birth | PII protection |
| Home addresses | PII protection |
| Financial information | PII protection |
| Medical/disability details | ADA/HIPAA implications |
| Immigration status | Legal sensitivity |

**Instead:** Use anonymized profiles. Replace names with "Client A." Remove identifying details. Focus on skills, experience, and goals.

### WIOA Compliance Points

| WIOA Requirement | How AI Supports It |
|-----------------|-------------------|
| Comprehensive Assessment (Sec. 134) | AI supplements (not replaces) required assessments |
| Individualized Employment Plan | AI drafts plans; counselor reviews and co-signs |
| Entered Employment Rate | AI tracks and flags at-risk clients for intervention |
| Credential Attainment | AI monitors progress toward certification milestones |
| Measurable Skill Gains | AI documents skill development through assessment comparisons |

### Ethical Guardrails

1. Clients must know when they are interacting with AI
2. AI cannot make eligibility determinations
3. All AI-generated plans require human review
4. Monitor for bias: test with diverse client profiles
5. Document AI usage in case notes

---

## 90-Day Implementation Roadmap

### Month 1: Pilot
- Refine chatbot with 10-15 test clients
- Obtain data privacy approvals
- Collect client and staff feedback
- Establish monitoring protocols

### Month 2: Integration
- Connect AI to case management workflow
- Train all case managers
- Implement skills gap analysis as standard intake
- Set up automated follow-up sequences

### Month 3: Scale and Report
- Expand to all new intakes
- Track outcomes quantitatively
- Report to funders and leadership
- Plan next phase

---

## ROI Estimation

| Metric | Current | With AI (Projected) | Improvement |
|--------|---------|-------------------|-------------|
| Clients assessed per week | | | |
| Time per intake (minutes) | | | |
| Follow-up completion rate | | | |
| Case notes per day | | | |
| Placement rate | | | |

---

## Contact and Follow-Up

| Resource | Link |
|----------|------|
| Code & Coffee Philadelphia | codephiladelphia.com |
| Event Calendar | phillycodes.rsvp |
| Community Discord | discord.gg/5Vev8Ur3HX |
| Claude AI | claude.ai |
| Manus AI | manus.im |
| O*NET OnLine | onetonline.org |
| BLS Occupational Outlook | bls.gov/ooh |

**Code & Coffee Philadelphia** — Philadelphia's largest community-driven tech nonprofit.
3,500+ members. 204+ events. Backed by Google and Anthropic.

*Fiscally sponsored under The Hack Foundation, 501(c)(3), EIN 81-2908499*
