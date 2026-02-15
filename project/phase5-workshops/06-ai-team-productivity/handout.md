# AI-Powered Team Productivity -- Participant Handout

**Code & Coffee Philadelphia | Corporate Workshop**
**Venue:** The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122

---

## The 4-Step Automation Method

| Step | Action | Key Question |
|------|--------|-------------|
| **1. IDENTIFY** | Find your #1 time-wasting task | "What do I dread doing every week?" |
| **2. DECOMPOSE** | Break it into sequential steps | "Which steps are mechanical vs. judgment?" |
| **3. AUTOMATE** | Build it with AI tools | "Can I describe this task in plain English?" |
| **4. VALIDATE** | Test with real data, measure savings | "How much time did this actually save?" |

---

## Quick-Start Commands

### Claude Code (Terminal)

```bash
# Install Claude Code
npm install -g @anthropic-ai/claude-code

# Start Claude Code in your project directory
cd /path/to/your/project
claude

# Example: Generate a report from data
claude "Read sales_data.csv and generate a weekly summary report with charts"

# Example: Automate email drafting
claude "Draft 5 follow-up emails based on the meeting notes in notes.txt"

# Example: Clean and analyze a spreadsheet
claude "Clean the data in messy_data.xlsx, remove duplicates, and create a pivot table summary"
```

### Claude Chat (Web / Desktop)

**Report Generation Prompt:**
```
I need to create a weekly status report. Here is my raw data:
[paste your data]

Generate a professional report with:
- Executive summary (3 sentences)
- Key metrics with week-over-week changes
- Top 3 risks or issues
- Recommended actions
Format it for email.
```

**Meeting Summary Prompt:**
```
Here are my meeting notes:
[paste notes]

Create:
1. A 3-sentence summary
2. Action items with owners and deadlines
3. Decisions made
4. Open questions for follow-up
```

**Email Drafting Prompt:**
```
Draft a professional email:
- To: [recipient and their role]
- Purpose: [what you need]
- Tone: [formal/friendly/urgent]
- Key points: [list them]
- Desired action: [what you want them to do]
```

### Claude Cowork (Desktop App)

Claude Cowork controls your desktop applications directly. Give it instructions in plain English:

- "Open the spreadsheet on my desktop called Q4_Report.xlsx and format the header row as bold with the company brand color"
- "Take the data from this email and enter it into the CRM"
- "Create a PowerPoint presentation with 5 slides summarizing this document"

### Manus AI (Web)

Best for research and multi-step autonomous tasks:

- "Research the top 10 competitors in [industry] and create a comparison table with pricing, features, and market share"
- "Find the latest industry reports on [topic] and summarize the key findings"
- "Create a content calendar for the next month based on trending topics in [industry]"

---

## Exercise 1 Worksheet: Task Identification

### My Top 5 Repetitive Tasks

| # | Task | Frequency | Time Per Occurrence | Weekly Total |
|---|------|-----------|-------------------|-------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

**Total weekly time on repetitive tasks: _____ hours**

### My #1 Time Waster -- Decomposed

**Task Name:** _________________________________

| Step # | What Happens | Mechanical or Judgment? |
|--------|-------------|----------------------|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |
| 8 | | |

**Mechanical steps (AI can automate):** _____ out of _____ total steps

---

## Exercise 2 Worksheet: Automation Blueprint

**Task Being Automated:** _________________________________

**Tool Selected:** [ ] Claude Code  [ ] Claude Cowork  [ ] Manus AI  [ ] Claude Chat

**Input(s):** _________________________________

**Expected Output:** _________________________________

**Prompt I Used:**
```
[Write your prompt here]
```

**Result:** [ ] Worked first try  [ ] Needed 1-2 iterations  [ ] Needed 3+ iterations  [ ] Needed facilitator help

**Time Before Automation:** _____ minutes/hours per occurrence

**Time After Automation:** _____ minutes per occurrence

**Time Saved Per Week:** _____ hours

**Annual Value (x 52 weeks x $60/hr):** $_____

---

## 30-Day Implementation Roadmap

### Week 1: Deploy
- [ ] Polish today's automation
- [ ] Use it in real work at least 3 times this week
- [ ] Track actual time saved (log it)
- [ ] Note any issues or improvements needed

### Week 2: Expand
- [ ] Automate task #2 from your list
- [ ] Share Week 1 results with your team
- [ ] Try a different AI tool than the one you used today

### Week 3: Team Multiply
- [ ] Run a 30-minute "Automation Show & Tell" with your broader team
- [ ] Identify 3 team-wide tasks that could be automated
- [ ] Create a shared document of team automations and prompts

### Week 4: Measure & Report
- [ ] Calculate total time saved across the team
- [ ] Prepare a 1-page ROI summary for leadership
- [ ] Identify next quarter's automation targets
- [ ] Consider booking a follow-up workshop for deeper work

---

## Prompting Best Practices

### The STAR Framework for AI Prompts
- **S**ituation: Give context about your role and the task
- **T**ask: Be specific about what you need done
- **A**ction: Describe the steps or format you want
- **R**esult: Define what the output should look like

### Common Mistakes to Avoid
1. **Too vague:** "Help me with my report" --> Better: "Create a Q4 sales report comparing revenue by region with month-over-month trends"
2. **No context:** Provide sample data, formatting preferences, and audience
3. **One-shot thinking:** Iterate. Give feedback. Say "Make it more concise" or "Add a chart for the revenue data"
4. **Ignoring output:** Always review AI output before sending. AI assists -- you decide.

### Power Patterns
- **Chain prompts:** "First do X, then use that output to do Y, then format the result as Z"
- **Role prompts:** "Act as a financial analyst reviewing this data for the CFO"
- **Template prompts:** "Use this template: [paste template] and fill it with this data: [paste data]"
- **Critique prompts:** "Review this [document] and suggest 5 specific improvements"

---

## Tool Comparison Quick Reference

| Feature | Claude Code | Claude Cowork | Manus AI |
|---------|------------|---------------|----------|
| Best for | Developers, data work, scripting | Non-technical desktop automation | Research, analysis, multi-step tasks |
| Interface | Terminal / CLI | Desktop GUI | Web browser |
| Coding required | Yes (but it writes the code) | No | No |
| Can access files | Yes (local files) | Yes (desktop apps) | No (web-based) |
| Cost | $20/mo (Max) or standalone | Included with Pro/Max | Free tier available |
| Best use case | Build tools, process data, automate code tasks | Control spreadsheets, email, presentations | Compile research, create documents |

---

## Resources

### Continue Learning
- **Claude Documentation:** docs.anthropic.com
- **Code & Coffee Discord:** discord.gg/5Vev8Ur3HX (ask questions in #workshop-support)
- **Weekly Meetups:** Saturdays 1pm at The Turkish Brew (free, open to all)
- **Claude Code Saturdays:** Hands-on AI coding sessions (free)

### Recommended Next Workshops
| Workshop | Price | Best For |
|----------|-------|----------|
| AI for Sales & Marketing Teams | $3K-$7K | Marketing and sales departments |
| AI for Finance & Operations | $3K-$7K | Finance, ops, and data teams |
| Executive AI Strategy Briefing | $5K-$15K | C-suite and senior leadership |
| Custom AI Workflow Design Sprint | $5K-$10K | Teams ready for deep workflow redesign |

### Contact
- **Email:** tony@codephiladelphia.com
- **Website:** codephiladelphia.com
- **RSVP:** phillycodes.rsvp

---

*Code & Coffee Philadelphia -- 501(c)(3) nonprofit (EIN 81-2908499)*
*3,500+ members | Backed by Google, Anthropic, and 10 other sponsors*
*"Your Space to Build & Brew"*
