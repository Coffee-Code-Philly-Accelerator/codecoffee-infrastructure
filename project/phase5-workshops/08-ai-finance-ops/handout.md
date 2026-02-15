# AI for Finance & Operations -- Participant Handout

**Code & Coffee Philadelphia | Corporate Workshop**
**Venue:** The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122

---

## The Finance AI Workflow

| Step | What AI Does | Your Role |
|------|-------------|-----------|
| **1. INGEST** | Reads your raw data (CSV, Excel, Google Sheets) | Provide the data source |
| **2. CLEAN** | Fixes dates, removes duplicates, standardizes categories | Verify the changes |
| **3. ANALYZE** | Identifies trends, anomalies, key metrics | Review insights for accuracy |
| **4. REPORT** | Generates formatted report with executive summary | Edit for context and nuance |
| **5. AUTOMATE** | Saves as reusable script or workflow | Run it next month with new data |

---

## Essential Commands

### Claude Code for Finance

```bash
# Install Claude Code
npm install -g @anthropic-ai/claude-code

# Navigate to your data folder
cd /path/to/your/data

# Start Claude Code
claude

# Clean a messy spreadsheet
claude "Read expenses_2025.csv, fix date formats to YYYY-MM-DD,
remove duplicate rows, standardize vendor names to Title Case,
and save as expenses_2025_clean.csv"

# Generate a financial report
claude "Read the clean data in expenses_2025_clean.csv.
Generate a monthly expense report with:
- Total spend by category
- Top 10 vendors by amount
- Month-over-month trend
- Anomalies (any single transaction over $5,000)
- Executive summary
Save as monthly_report.md"

# Build a reusable analysis script
claude "Create a Python script called monthly_close.py that:
1. Reads any CSV with columns: Date, Vendor, Category, Amount
2. Cleans the data (same rules as before)
3. Generates the monthly report
4. Outputs to both CSV summary and formatted markdown
5. Can be run with: python monthly_close.py input.csv"

# Variance analysis
claude "Compare budget_2025.csv to actuals_2025.csv.
For each line item, calculate dollar and percentage variance.
Flag anything over 10% variance.
Rank by absolute dollar impact.
Draft explanations for the top 5 variances."
```

### Claude Chat Prompts for Finance

**Data Cleaning Prompt:**
```
I have a spreadsheet with these problems:
- [List specific issues: mixed date formats, duplicates, missing values, etc.]

Clean this data following these rules:
1. Standardize dates to YYYY-MM-DD
2. Remove exact duplicates
3. Flag (do not delete) rows with missing amounts
4. Standardize text fields to Title Case
5. Report: how many rows cleaned, issues found, changes made

[Paste your data or upload the file]
```

**Monthly Report Prompt:**
```
Generate a monthly financial report from this data.

Audience: [CFO / Board / Department Heads]
Period: [Month Year]
Compare to: [Prior month / Budget / Same month last year]

Include these sections:
1. Executive Summary (3-5 bullets, lead with most important finding)
2. Key Metrics Table (revenue, COGS, gross margin, opex, net income)
3. Top 5 Variances ($ and %, with 1-sentence explanations)
4. Trend Analysis (3-month view: improving, stable, or declining)
5. Items Requiring Attention (anomalies, risks)
6. Recommended Actions (2-3 specific next steps)

Format as a clean, professional document with headers and tables.
[Upload or paste data]
```

**Variance Analysis Prompt:**
```
Perform variance analysis:

Actual data: [paste or upload]
Budget data: [paste or upload]

For each line item:
- Calculate $ variance and % variance
- Classify as Favorable or Unfavorable
- Rank by absolute dollar impact
- For the top 10 variances, draft a 1-2 sentence explanation
- Categorize each as: Timing, Volume, Rate, or One-time
- Highlight any that need management attention

Output as a table sorted by impact.
```

**Expense Categorization Prompt:**
```
Categorize these transactions:

Chart of Accounts categories:
[List your categories, e.g., Travel, Software, Professional Services, etc.]

Rules:
- Match vendor name and description to most likely category
- Flag ambiguous transactions with "REVIEW" tag
- Flag potential duplicate payments (same vendor, same amount, within 3 days)
- Flag any single transaction above $[your threshold]
- Sum by category at the bottom

[Paste transactions]
```

**Forecast Prompt:**
```
Generate a financial forecast:

Historical data: [paste 12-24 months of monthly data]
Forecast: Next [3/6/12] months

Provide:
1. Base forecast using linear trend
2. Seasonal adjustments (if patterns detected)
3. Three scenarios: Conservative (-10%), Base, Optimistic (+10%)
4. Assumptions listed
5. Key risks to the forecast
6. Confidence level for each line item
7. Output as a table for easy chart creation
```

### Claude Cowork for Finance

Give these instructions in plain English to Claude Cowork:

- "Open the Excel file on my desktop called Q4_Close.xlsx. In the Summary tab, update the date to [current month]. Recalculate all formulas. Highlight any cells with errors in red."
- "Take the data from this CSV and create a pivot table in Excel showing spend by vendor by month."
- "Format this spreadsheet for board presentation: freeze the header row, auto-fit column widths, add borders, bold the totals row."
- "Copy the summary table from this report and paste it into my PowerPoint deck on slide 3."

---

## Exercise 1: Data Cleaning Worksheet

**Original Data Profile:**
- File name: ________________________________
- Row count: ________________________________
- Known issues: ________________________________

**After AI Cleaning:**
- Rows removed (duplicates): ________________________________
- Date formats fixed: ________________________________
- Categories standardized: ________________________________
- Missing values flagged: ________________________________
- Other issues found: ________________________________
- New row count: ________________________________

**Verification Checklist:**
- [ ] Spot-checked 10 random rows -- data matches original (except fixes)
- [ ] Totals match original data (minus removed duplicates)
- [ ] Date sorting works correctly
- [ ] No legitimate data was accidentally removed
- [ ] Category names are consistent

---

## Exercise 2: Report Automation Worksheet

**Report Being Automated:**
- Report name: ________________________________
- Current frequency: ________________________________
- Current time to build: ________________________________
- Audience: ________________________________
- Key metrics: ________________________________

**Automation Method:**
- [ ] Claude Code script (reusable, runs from terminal)
- [ ] Claude Chat prompt (copy-paste with new data each month)
- [ ] Claude Cowork workflow (desktop automation)

**Results:**
- Automated report matches manual: [ ] Yes  [ ] Mostly (note differences)
- Time to run automation: ________________________________
- Time saved per cycle: ________________________________
- Annual time saved: ________________________________
- Annual dollar value (hours x loaded rate): $________________________________

---

## Data Security Best Practices

| Practice | Why It Matters |
|----------|---------------|
| Anonymize before uploading | Protects client and employee PII |
| Use Claude Code for sensitive data | Processes locally, data stays on your machine |
| Review AI output before sharing | Catch any hallucinated numbers or misinterpretations |
| Check your company AI policy | Ensure compliance with internal guidelines |
| Do not paste account numbers | Remove financial identifiers before analysis |
| Multiply values by random factor | Preserves trends while obscuring actual figures |

### Quick Anonymization Script
```
claude "Read financial_data.csv. Replace all names in the 'Client'
column with 'Client_001', 'Client_002', etc. Multiply all dollar
amounts by 1.37. Replace any account numbers with 'ACCT_XXX'.
Save as financial_data_anonymized.csv."
```

---

## 30-Day Implementation Roadmap

### Week 1: Validate
- [ ] Run your automated report on real current-month data
- [ ] Compare AI output line-by-line with your manual report
- [ ] Document any discrepancies and adjust the prompt/script
- [ ] Time the automated process vs. your manual process
- [ ] Share results with one colleague

### Week 2: Expand
- [ ] Automate your second most painful report
- [ ] Start a Finance AI Prompt Library (shared doc with working prompts)
- [ ] Experiment with variance analysis automation
- [ ] Track cumulative time saved

### Week 3: Integrate
- [ ] Connect the automation to your data source (automate the export step)
- [ ] Train one additional team member
- [ ] Run a 15-minute demo for your manager
- [ ] Test with edge cases: end-of-quarter, year-end adjustments, unusual entries

### Week 4: Report ROI
- [ ] Calculate: total hours saved, error reduction, faster turnaround
- [ ] Prepare 1-page ROI summary for leadership
- [ ] Identify next quarter's automation targets
- [ ] Consider booking the Custom AI Workflow Sprint for deeper integration

---

## Tool Comparison for Finance

| Task | Best Tool | Time (Manual) | Time (AI) |
|------|-----------|---------------|-----------|
| Clean 10K-row dataset | Claude Code | 2-4 hours | 2-5 minutes |
| Monthly close report | Claude Code / Chat | 4-8 hours | 15-30 minutes |
| Variance analysis | Claude Chat | 1-2 hours | 5-10 minutes |
| Expense categorization | Claude Code | 3-6 hours | 10-15 minutes |
| Format board deck | Claude Cowork | 1-2 hours | 10-20 minutes |
| Competitive benchmarking | Manus AI | 4-8 hours | 15-30 minutes |
| Forecast model | Claude Code | 2-4 hours | 10-20 minutes |

---

## Resources

### Recommended Next Workshops
| Workshop | Price | Best For |
|----------|-------|----------|
| Executive AI Strategy Briefing | $5K-$15K | Get CFO alignment on AI adoption |
| Custom AI Workflow Sprint | $5K-$10K | Redesign month-end close, AP, FP&A |
| AI-Powered Team Productivity | $2K-$5K | Extend AI to non-finance departments |

### Community
- **Discord:** discord.gg/5Vev8Ur3HX
- **Saturday Meetups:** 1pm at Turkish Brew (free)
- **Claude Code Saturdays:** Hands-on AI coding

### Contact
- **Tony Siu:** tony@codephiladelphia.com
- **Website:** codephiladelphia.com

---

*Code & Coffee Philadelphia -- 501(c)(3) nonprofit (EIN 81-2908499)*
*3,500+ members | Backed by Google, Anthropic, and 10 other sponsors*
*"Your Space to Build & Brew"*
