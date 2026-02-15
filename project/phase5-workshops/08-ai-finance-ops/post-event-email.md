# Post-Event Email: AI for Finance & Operations

**Send: 1 day after the workshop**
**From:** Tony Siu <tony@codephiladelphia.com>
**Subject:** Your monthly close just got {{HOURS_SAVED}} hours shorter -- here's the playbook

---

Hi {{FIRST_NAME}},

Yesterday your {{COMPANY}} team turned messy spreadsheets into automated reports. Here is everything you need to make that permanent.

---

## WHAT YOUR TEAM ACCOMPLISHED

- **{{NUM_ATTENDEES}} team members** each cleaned and automated a real financial dataset
- **{{NUM_REPORTS}} automated reports** built during the workshop
- **Estimated monthly time saved:** {{HOURS_SAVED}} hours
- **Estimated annual value:** ${{ANNUAL_SAVINGS}} (at loaded cost rates)
- **Errors eliminated:** formatting inconsistencies, duplicate entries, manual calculation mistakes

---

## YOUR 30-DAY AUTOMATION ROADMAP

### Week 1: Deploy and Validate
- [ ] Run your automated report on this month's data
- [ ] Compare AI output to your manually-built report -- verify accuracy
- [ ] Fix any edge cases the automation missed
- [ ] Document the process: input file format, commands used, output expectations
- [ ] Time it: how long does the automated process take vs. the manual one?

### Week 2: Automate Report #2
- [ ] Identify your second most painful report
- [ ] Build the automation using the same patterns from the workshop
- [ ] Start a "Finance AI Prompt Library" -- a shared doc of working prompts
- [ ] Set up a scheduled reminder to run automated reports instead of building manually

### Week 3: Integrate and Train
- [ ] Connect data sources: automate the data export step if possible
- [ ] Train one additional team member on Claude Code or Cowork
- [ ] Run a "before/after" demo for your manager or team lead
- [ ] Explore advanced patterns: variance analysis, forecasting, anomaly detection

### Week 4: Measure and Report to Leadership
- [ ] Calculate total hours saved across all automated reports
- [ ] Document error reduction (compare error rates in manual vs. AI reports)
- [ ] Prepare a 1-page ROI summary for your CFO/VP Finance
- [ ] Identify next quarter's automation targets

---

## PROMPT LIBRARY FOR FINANCE TEAMS

### Data Cleaning
```
I have a spreadsheet with the following issues:
- Inconsistent date formats (MM/DD/YYYY and DD-Mon-YY mixed)
- Duplicate rows
- Missing values in the Amount column
- Category names spelled differently (e.g., "Travel" vs "travel" vs "TRAVEL")

Clean this data:
1. Standardize all dates to YYYY-MM-DD format
2. Remove exact duplicate rows, flag near-duplicates for review
3. Flag rows with missing amounts (do not delete them)
4. Standardize all category names to Title Case
5. Output a summary of changes made

[Paste or upload your data]
```

### Automated Report Generator
```
Generate a monthly financial report from this data:

Audience: [CFO / Board / Department heads]
Period: [Month, Year]
Comparison: [vs. prior month / vs. budget / vs. same month last year]

Include:
1. Executive summary (3-5 bullet points, most important findings first)
2. Key metrics table (revenue, expenses, net income, cash position)
3. Top 5 variances with explanations
4. Trend analysis (3-month or 6-month view)
5. Anomalies or items requiring attention
6. Recommended actions

Format as a professional report with clear section headers.
Data: [paste or upload]
```

### Variance Analysis
```
Compare these two datasets:
- Actual: [paste actual figures]
- Budget: [paste budget figures]

For each line item:
1. Calculate variance ($ and %)
2. Flag variances exceeding 10%
3. Rank variances by absolute dollar impact
4. Draft a 1-2 sentence explanation for the top 5 variances
5. Suggest whether each variance is timing, volume, or rate-driven
```

### Expense Categorization
```
Categorize these transactions into the following categories:
[List your chart of accounts categories]

For each transaction:
1. Assign a category based on vendor name and description
2. Flag any transactions that are ambiguous
3. Identify potential duplicate payments
4. Flag any transactions above $[threshold] for review
5. Output a summary by category with totals

Data: [paste transactions]
```

### Forecast Generation
```
Based on this historical financial data, generate a forecast:

Data: [12-24 months of historical data]
Forecast period: [next 3/6/12 months]

Include:
1. Baseline forecast using trend analysis
2. Seasonal adjustments if patterns detected
3. Confidence intervals (optimistic / base / pessimistic)
4. Key assumptions listed
5. Risks to the forecast
6. Visual-friendly output (table format for chart creation)
```

---

## RESOURCES

### Tools
| Tool | Best For | Cost |
|------|----------|------|
| Claude Code | Large dataset processing, script automation, pipeline building | $20/mo |
| Claude Cowork | Excel/Sheets control, formatting, chart creation | Included w/ Pro |
| Claude Chat | Ad-hoc analysis, report drafting, formula help | Free / Pro $20/mo |
| Manus AI | Benchmark research, regulatory updates, market data | Free tier |

### Data Security Best Practices
- Claude does not retain uploaded data after the conversation ends
- For highly sensitive data, anonymize before uploading (multiply values, replace names)
- Consider your company's AI usage policy -- share this workshop's approach with IT/compliance
- Claude Code processes files locally on your machine -- data never leaves your laptop

---

## NEXT WORKSHOPS

**Executive AI Strategy Briefing** -- $5,000-$15,000
Your CFO should see what you just built. This briefing gives leadership a roadmap for rolling AI across the entire finance function.

**Custom AI Workflow Design Sprint** -- $5,000-$10,000
Go deep: we redesign your month-end close, accounts payable, and FP&A workflows to be AI-native. Working prototypes included.

**AI-Powered Team Productivity** -- $2,000-$5,000
Extend AI to non-finance departments. Every team member automates their biggest time-waster.

Reply to schedule.

### Free Community Resources
- **Saturday Meetups:** 1pm at Turkish Brew
- **Discord:** discord.gg/5Vev8Ur3HX
- **Claude Code Saturdays:** Hands-on AI coding sessions

---

## FEEDBACK

**[Workshop Feedback Form Link]**

---

Your reports build themselves now. Go tell your CFO.

**Tony Siu**
Founder, Code & Coffee Philadelphia

---

*Code & Coffee Philadelphia | 3,500+ members | Backed by Google & Anthropic*
*codephiladelphia.com | @philly_codes | discord.gg/5Vev8Ur3HX*
