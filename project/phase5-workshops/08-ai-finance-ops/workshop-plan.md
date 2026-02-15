# Workshop Plan: AI for Finance & Operations

## Workshop Overview

| Field | Detail |
|-------|--------|
| **Workshop** | AI for Finance & Operations |
| **Code** | WS-08 |
| **Price Range** | $3,000 - $7,000 |
| **Duration** | 2.5 - 3 hours |
| **Capacity** | 8-25 participants |
| **Venue** | The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122 |
| **Room Setup** | Classroom style, power strips at every table, projector |
| **Target Audience** | Finance and operations teams: analysts, controllers, FP&A, bookkeepers, ops managers |
| **Hook** | "Automate 80% of your Excel work and never manually build a report again" |
| **Promise** | Bring your ugliest spreadsheet -- we clean, analyze, and generate insights live |
| **AI Tools** | Claude Code, Claude Cowork, Manus AI |
| **Facilitator Ratio** | 1:6 recommended (finance teams need more 1-on-1 support due to data complexity) |

---

## Pre-Workshop Checklist

### 1 Week Before
- [ ] Review registrations -- note spreadsheet tools, data sensitivity levels, report types, pain points
- [ ] Prepare sample financial datasets (GL export, expense data, budget workbook, vendor payments)
- [ ] Prepare data anonymization guide for sensitive data participants
- [ ] Build 3 demo scripts: data cleaning, report generation, variance analysis
- [ ] Create printed "prompt cards" for common finance tasks
- [ ] Test all tools with large datasets (10K+ rows) on venue WiFi
- [ ] Prepare backup: pre-recorded demos in case of WiFi issues

### Day Before
- [ ] Print materials: worksheets, prompt cards, handout packets
- [ ] Load sample datasets onto USB drives (backup for WiFi issues)
- [ ] Test projector with Excel/Sheets visible at readable resolution
- [ ] Prepare name tags with company, role, and primary spreadsheet tool

### Day Of (60 min before)
- [ ] Arrive 60 min early
- [ ] Set up projector, test screen sharing with terminal and spreadsheet visible
- [ ] Place power strips and extension cords at every table (finance teams need outlets)
- [ ] Place materials and USB drives with sample data at each seat
- [ ] Write WiFi credentials prominently
- [ ] Set up tool help station
- [ ] Final tool check with a 10K-row dataset

---

## Minute-by-Minute Facilitator Guide

### OPENING BLOCK (0:00 - 0:15)

**0:00 - 0:05 | Welcome & Data Security Acknowledgment**
- "Welcome to AI for Finance & Operations."
- Logistics: WiFi, power outlets, coffee, restrooms
- **Critical -- data security statement:**
  - "We take data security seriously. Today you work with your own data on your own laptop. AI tools do not store your uploaded data."
  - "If you have sensitive data, use the anonymized versions or our sample datasets."
  - "Nothing leaves your laptop unless you choose to share it."
- Introduce facilitators (emphasize any finance/accounting background)

**0:05 - 0:12 | Introductions + Pain Point Inventory**
- Each participant: Name, role, "Describe your ugliest spreadsheet in one sentence."
- Facilitator captures on flip chart -- look for common themes
- Common responses: "Our GL export has 50,000 rows and takes 3 hours to clean," "Our budget workbook has 20 tabs and breaks every month," "I copy-paste between 4 systems to build our monthly close report."

**0:12 - 0:15 | Setup Verification + Data Check**
- "Open your laptop. Can you access claude.ai?"
- "Open the spreadsheet you brought. If you did not bring one, grab the USB drive with sample data."
- Assistants circulate to help with setup and data loading

---

### CONTEXT BLOCK (0:15 - 0:35)

**0:15 - 0:25 | The Spreadsheet Problem** (Slides 1-2)
- Present the data: 80% of time on data gathering, $19B in errors, 88% of spreadsheets contain errors
- "Your team is not slow. Your tools are. You are using a 1985 paradigm for 2026 data complexity."
- Connect to their pain points from the flip chart
- Show the progression: Manual entry --> Excel formulas --> VBA macros --> Python scripts --> AI agents
- "AI is the next step. And unlike macros and scripts, you do not need to learn to code."

**0:25 - 0:35 | Live Demo: Ugly Spreadsheet to Dashboard** (Slides 3-4)
- Use a pre-prepared messy dataset (10,000+ rows, mixed date formats, duplicates, inconsistent categories)
- **Step 1 (90 sec):** Feed to Claude Code: "Clean this data -- fix dates, remove duplicates, standardize categories"
- **Step 2 (60 sec):** "Analyze this data. Top 10 vendors by spend, monthly trend, largest anomalies"
- **Step 3 (60 sec):** "Generate a monthly report for the CFO with executive summary, key metrics, and recommendations"
- Show the output side-by-side with the original messy spreadsheet
- "That took 3 minutes. How long does this take your team?"
- Let the comparison sink in. Finance people respect precision -- they will be calculating the ROI in their heads already.

---

### EXERCISE BLOCK 1 (0:35 - 0:55)

**0:35 - 0:40 | Exercise 1 Setup**
- "Open your ugliest spreadsheet. Or pick a sample dataset from the USB."
- "Describe its problems to Claude. Be specific: 'This data has mixed date formats in column C, duplicate vendor names spelled differently, and missing values in the Amount column.'"

**0:40 - 0:55 | Exercise 1: Clean Your Data** (Slide 6)
- Each participant feeds their spreadsheet to Claude Code or Claude Chat
- Focus areas:
  - Date standardization
  - Duplicate detection and removal
  - Category/name standardization
  - Missing value identification
  - Data type fixes (text stored as numbers, etc.)
- Facilitators circulate with checklist questions:
  - "How many rows did it start with? How many after deduplication?"
  - "Were any values changed that should not have been?"
  - "What did it catch that you usually miss?"
- At 0:52, spot-check: "Compare row 100 in your original to the cleaned version. Is it correct?"
- At 0:55, 2-3 volunteers share: "What did Claude find in your data that surprised you?"

---

### BREAK (0:55 - 1:05)

- 10-minute break, Turkish coffee
- Facilitators check in with anyone behind
- Encourage table-level sharing of findings

---

### EXERCISE BLOCK 2 (1:05 - 1:50)

**1:05 - 1:10 | Exercise 2 Setup**
- "Your data is clean. Now let us build the report that usually takes you 4-8 hours."
- Walk through the report prompt structure: audience, metrics, comparisons, format

**1:10 - 1:50 | Exercise 2: Build Your Automated Report** (Slide 7)
- **Phase 1 (15 min): Define and Generate**
  - Participants define their report: Who reads it? What metrics matter? What period?
  - Feed clean data + report spec into Claude
  - Generate first draft of the automated report

- **Phase 2 (15 min): Iterate and Refine**
  - "Add a variance column comparing to last month"
  - "Highlight any line items over $10K"
  - "Add a 3-sentence executive summary at the top"
  - "Format this as a table I can paste into our board deck"
  - Facilitators guide iterations: "What would your CFO say is missing? Add that."

- **Phase 3 (10 min): Automate**
  - For Claude Code users: "Save this as a script I can run on new data each month"
  - For Claude Cowork users: "Set up a workflow that opens my spreadsheet, cleans it, and generates this report"
  - For Claude Chat users: "Create a master prompt I can paste next month with new data"

- **1:40 checkpoint:** "Can you run your automation on the sample data and get a correct report? Raise your hand if yes."
- **1:45:** "Select your best before/after comparison for the showcase."

---

### SHOWCASE BLOCK (1:50 - 2:15)

**1:50 - 2:10 | Before/After Presentations** (Slide 10)
- Each participant shows (2 minutes):
  - The original ugly spreadsheet
  - The cleaned, analyzed output
  - One insight the AI found that they would have missed
  - Estimated time savings
- Facilitator tracks cumulative time saved on flip chart
- Applause and peer recognition for each presentation
- For large groups: select 8-10 best, others share at tables

**2:10 - 2:15 | Advanced Patterns Preview** (Slide 9)
- Quick overview of advanced finance AI workflows:
  - Variance analysis with auto-generated explanations
  - Expense categorization at scale
  - Forecast generation from historical data
  - Compliance scanning
- "These are your Month 2 projects."

---

### CLOSING BLOCK (2:15 - 2:45)

**2:15 - 2:25 | 30-Day Implementation Roadmap** (Slide 11)
- Walk through the 4-week plan
- "Week 1 is validation. Run the automated report alongside your manual one. Make sure they match."
- Specific Monday morning action: "This month's close report -- use the automation. Compare to manual."

**2:25 - 2:35 | Next Steps & Upsell** (Slides 12-13)
- Code & Coffee overview
- Next workshops:
  - Executive AI Strategy ($5K-$15K) -- "Your CFO needs to see what you just built"
  - Custom Workflow Sprint ($5K-$10K) -- "Redesign your entire month-end close process"
- Free community resources

**2:35 - 2:45 | Q&A + Close** (Slide 14)
- Open Q&A (expect questions about data security, compliance, and scale)
- Collect feedback
- Facilitator stays 15-20 min for 1-on-1 questions

---

## Contingency Plans

| Issue | Solution |
|-------|----------|
| Participant data is too sensitive to use | Provide USB with sample financial datasets. Pair them with sample data that mirrors their report structure. |
| Large files fail to upload to Claude | Use Claude Code (processes local files). Break file into smaller chunks. Use the "analyze first 1000 rows" approach. |
| WiFi issues with large data transfers | Provide USB drives with Claude Code installer and sample data. Have pre-recorded demos ready. |
| Participant has no spreadsheet tool | Google Sheets works in any browser. Set up a Google account during break. |
| Compliance concerns from regulated industries | Emphasize local processing with Claude Code. Provide anonymization guide. Offer post-workshop consultation on enterprise AI security. |

---

## Pricing Guide

| Team Size | Suggested Price | Per Person | Includes |
|-----------|----------------|------------|----------|
| 2-5 | $3,000 | $600-$1,500 | 1 facilitator, sample datasets, all materials |
| 6-10 | $4,500 | $450-$750 | 1 lead + 1 assistant, custom sample data |
| 11-15 | $5,500 | $367-$500 | 1 lead + 2 assistants, data anonymization support |
| 16-25 | $7,000 | $280-$438 | 1 lead + 3 assistants, full customization, follow-up call |

Includes venue, catering, printed materials, USB drives with sample data, and 1-week post-workshop support.

---

## Key Facilitation Tips

1. **Data security first:** Finance teams will not engage if they feel their data is at risk. Lead with the security statement. Repeat it.
2. **Precision matters:** Finance professionals catch errors. Test all demos with exact data. If the AI makes a calculation error during the demo, acknowledge it and show how to catch and correct it.
3. **Show the validation step:** Always demonstrate how to verify AI output. "Trust but verify" resonates with this audience.
4. **Excel is their language:** Show outputs in Excel/Sheets format, not code. Even if Claude Code generates a Python script, show them the resulting spreadsheet.
5. **ROI in their terms:** Finance people think in dollars and hours. Calculate both. "4 hours saved per month at $75/hr loaded = $3,600/year per person."
6. **Month-end close is the holy grail:** If you can shave 2 days off their month-end close, you have a customer for life. Focus on this use case.
