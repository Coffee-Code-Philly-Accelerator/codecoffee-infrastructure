# Workshop 05: Claude Cowork - Participant Handout

**Claude Cowork: Automate Non-Coding Work**
Code & Coffee Philadelphia • The Turkish Brew

---

## Quick Reference

### What is Claude Cowork?
Your AI assistant for everything outside your code editor. Handles spreadsheets, presentations, file management, and complex multi-step workflows through natural language.

### Getting Started
1. **Access:** claude.ai/cowork or desktop app (claude.ai/download)
2. **Pricing:** Free (20/day) or Pro ($20/month unlimited)
3. **Setup:** Grant folder permissions, start with test data

---

## Essential Prompts (Copy & Customize)

### File Organization

**Basic Cleanup**
```
Organize my [FOLDER_NAME] folder:
- Group by file type (documents, images, spreadsheets, videos, archives)
- Create date-based subfolders (YYYY-MM format)
- Delete duplicate files (keep newest)
- Archive files older than [TIME_PERIOD]
- Generate inventory report (CSV) with file counts and sizes
```

**Advanced Organization**
```
Smart organize my Downloads:
- Categorize by project/topic (use filename keywords)
- Create folder structure: Type > Project > Date
- Rename files with consistent format: project_description_YYYY-MM-DD
- Flag files that need review (unclear purpose)
- Create README.md in each folder explaining contents
```

---

### Spreadsheet Automation

**Data Analysis**
```
Analyze [FILENAME.xlsx]:
- Create pivot table by [DIMENSION] showing [METRICS]
- Calculate growth rates (month-over-month, year-over-year)
- Identify top 10 performers and bottom 10
- Highlight outliers (>2 standard deviations from mean)
- Generate 3-5 key insights summary
- Add conditional formatting (red/yellow/green thresholds)
```

**Data Cleaning**
```
Clean this dataset [FILENAME.csv]:
- Remove duplicate rows (keep first occurrence)
- Standardize formats: phone numbers (XXX-XXX-XXXX), emails (lowercase)
- Fill missing values: [STRATEGY - mean, median, forward-fill, etc.]
- Validate data: emails, phone numbers, zip codes
- Flag invalid/incomplete records in new column
- Export cleaned version as [OUTPUT_NAME.csv]
```

**Report Generation**
```
Create weekly report from [DATA_SOURCE.csv]:
1. Calculate KPIs: [LIST YOUR KPIs - revenue, CAC, retention, etc.]
2. Compare vs last week and same week last year
3. Generate summary sheet with:
   - Headline metrics (large, bold)
   - Trend charts (line graphs for time series)
   - Top performers table (ranked)
   - Areas of concern (flagged in red)
4. Add executive summary (3-5 bullet points of insights)
5. Export as Excel with multiple sheets
```

---

### Presentation Creation

**Data-to-Deck**
```
Create [NUMBER]-slide presentation:
- Topic: [YOUR_TOPIC]
- Data source: [FILENAME or multiple files]
- Audience: [executives, team, clients, investors]
- Include: trends, insights, recommendations, visualizations
- Tone: [professional, friendly, technical, inspiring]
- Brand colors: [COLORS] (if applicable)
- Export as PowerPoint, PDF, and Google Slides
```

**Pitch Deck**
```
Create investor pitch deck:
1. Problem slide (compelling story)
2. Solution slide (your product/service)
3. Market opportunity (TAM/SAM/SOM)
4. Business model (how you make money)
5. Traction (pull metrics from [DATA_FILE])
6. Competition (positioning)
7. Team slide
8. Financial projections
9. Ask (funding amount, use of funds)
10. Contact slide
- Use data from: [LIST DATA SOURCES]
- Professional design, compelling narrative
- Export all formats
```

---

### Multi-Step Workflows

**Weekly Report Automation**
```
Complete weekly reporting workflow:
1. Pull data from [FOLDER] containing [FILE_TYPES]
2. Merge all data sources into single dataset
3. Clean and validate data (remove duplicates, fix formats)
4. Calculate this week's metrics: [LIST METRICS]
5. Compare vs last week and identify trends
6. Generate insights: what's up, what's down, why it matters
7. Create 5-slide deck:
   - Overview (headline numbers)
   - Trends (charts)
   - Wins (highlight successes)
   - Concerns (flag issues)
   - Next steps (action items)
8. Export deck as PowerPoint and PDF
9. Draft email to [STAKEHOLDERS] with summary
10. Save all outputs to [OUTPUT_FOLDER]
```

**Event Recap Workflow**
```
Create complete event recap:
1. Attendance analysis from [ATTENDANCE_FILE.csv]:
   - Total attendees, first-timers, returning members
   - Compare vs previous event
   - Calculate retention rate
2. Process photos from [PHOTOS_FOLDER]:
   - Resize to 1200px width (maintain aspect ratio)
   - Rename: event-name_YYYY-MM-DD_###.jpg
   - Select best 10 photos for social
3. Generate social content:
   - Instagram caption (fun, engaging, stats, hashtags)
   - LinkedIn post (professional, metrics-focused)
   - Twitter thread (3-5 tweets)
4. Create sponsor report (PDF):
   - Cover with event details
   - Attendance metrics and charts
   - Photo collage (best 6 photos)
   - Member testimonials from [FEEDBACK_FILE]
   - Impact summary
5. Draft thank-you email to attendees
6. Update master spreadsheet with new data
```

**Invoice Generation Workflow**
```
Create monthly invoices:
1. Pull hours from [TIME_TRACKING_FILE]
2. Group by client and project
3. Calculate totals: hours × rate
4. Apply any discounts or adjustments
5. Generate individual invoices for each client:
   - Professional letterhead with my logo/branding
   - Itemized hours by project/task
   - Payment terms and due date
   - Payment instructions (bank details, PayPal, etc.)
6. Create summary spreadsheet of all invoices
7. Draft personalized email for each client
8. Save invoices as: ClientName_Invoice_YYYY-MM.pdf
9. Save all to [INVOICES_FOLDER]
```

---

## Template Creation

### How to Make Reusable Templates

**Step 1: Create Template File**
Save a `.txt` or `.md` file with placeholders:

```
TEMPLATE: Weekly Report

Create weekly report for [COMPANY_NAME]:
1. Pull data from [DATA_FOLDER]
2. Calculate metrics:
   - [METRIC_1]: [FORMULA]
   - [METRIC_2]: [FORMULA]
   - [METRIC_3]: [FORMULA]
3. Compare vs last week
4. Generate [NUMBER]-slide deck with:
   - [SLIDE_1_TOPIC]
   - [SLIDE_2_TOPIC]
   - [SLIDE_3_TOPIC]
5. Use brand colors: [COLOR_1], [COLOR_2]
6. Export as [FORMAT]
7. Email to [RECIPIENTS]
```

**Step 2: Use Template**
```
Use my weekly-report-template.md to create this week's report:
- Data folder: /reports/week-of-2024-01-15
- Company name: Code & Coffee Philadelphia
- Metric 1: Total attendees (sum of attendance.csv)
- Metric 2: New members (count of first_timer=true)
- Metric 3: Retention rate (returning / total)
- Number of slides: 5
- Slide topics: Overview, Growth, Events, Feedback, Next Week
- Colors: #E8913A, #0A0A0A
- Format: PowerPoint and PDF
- Recipients: sponsors@codecoffeephilly.org
```

**Step 3: Refine Over Time**
- Track what works and what doesn't
- Update template based on results
- Add examples of good outputs
- Include common edge cases

---

## Batch Processing

Process multiple files at once:

```
For each PDF in [FOLDER_PATH]:
- Extract text content
- Summarize in 3 bullet points
- Identify key topics/themes
- Extract any numerical data
- Save summary as TXT file (same name)
- Create master spreadsheet with:
  * Filename
  * Summary
  * Key topics
  * Data points
  * File size and page count
```

```
For each image in [PHOTOS_FOLDER]:
- Resize to [WIDTH]px width (maintain aspect)
- Convert to [FORMAT - JPG, PNG, WEBP]
- Compress for web (target file size <500KB)
- Rename: [PREFIX]_###.[EXT]
- Save to [OUTPUT_FOLDER]
- Generate image catalog (CSV) with filenames and dimensions
```

---

## Best Practices

### Writing Good Prompts

**Be Specific**
❌ "Organize my files"
✅ "Organize my Downloads folder by file type, create monthly subfolders, delete duplicates"

**Use Numbered Steps**
❌ "Create a report with charts and analysis"
✅ "1. Analyze data 2. Create pivot table 3. Generate 3 charts 4. Write summary"

**Include Examples**
❌ "Format the names nicely"
✅ "Format names as: Last, First (example: Smith, Jane)"

**Specify Outputs**
❌ "Make a presentation"
✅ "Create 10-slide PowerPoint, export as PPTX and PDF"

### Safety & Verification

**Always:**
- ✅ Work on copies/test data first
- ✅ Preview before executing (ask Claude to show plan)
- ✅ Verify outputs, especially calculations
- ✅ Keep backups of important files
- ✅ Start with small batches

**Never:**
- ❌ Give access to password managers or credential files
- ❌ Process sensitive PII without anonymizing
- ❌ Blindly trust outputs without spot-checking
- ❌ Grant permissions to system folders
- ❌ Skip backups for critical data

### Iteration Strategy

1. **Start simple:** Basic task, clear prompt
2. **Test small:** Use 5-10 files, not 1000
3. **Verify results:** Check outputs carefully
4. **Refine prompt:** Make more specific based on results
5. **Scale up:** Once it works, process full dataset
6. **Template it:** Save successful prompts for reuse

---

## Common Issues & Solutions

### "Claude can't access my files"
**Fix:** Check folder permissions in Claude settings. Use desktop app for better file access. Try absolute file paths.

### "Results aren't what I expected"
**Fix:** Be more specific in your prompt. Include examples. Break complex tasks into smaller steps.

### "It's taking too long"
**Fix:** Check file sizes (large files = longer processing). Try smaller batches. Upgrade to Pro for faster speed.

### "How do I know if it's right?"
**Fix:** Always spot-check results. Verify calculations manually for a few rows. Compare outputs to expected results.

### "Can it do [X]?"
**Fix:** Probably yes! Try asking Claude directly: "Can you [X]?" It will tell you if it can or can't.

---

## Try This Next (Homework)

### Week 1: Foundation
- [ ] Organize your Downloads folder (or another messy folder)
- [ ] Clean a CSV dataset (remove duplicates, standardize formats)
- [ ] Create a simple report from data you have
- [ ] Join Discord and share your first win

### Week 2: Intermediate
- [ ] Automate a weekly task you currently do manually
- [ ] Generate a presentation from a data source
- [ ] Create a template for a recurring task
- [ ] Help someone else in Discord

### Week 3: Advanced
- [ ] Build a multi-step workflow (3+ steps chained together)
- [ ] Set up batch processing for recurring file tasks
- [ ] Integrate Claude with another tool (Zapier, cron, etc.)
- [ ] Share your workflow in Discord for others to learn from

### Ongoing
- [ ] Track time saved each week (you'll be amazed)
- [ ] Build your personal prompt library
- [ ] Experiment with new use cases
- [ ] Teach someone else what you learned

---

## Real-World Examples

### Startup Founder
"I generate investor updates every month. Used to take 4 hours (export data, make charts, write narrative, format deck). Now: 10 minutes. Claude pulls from Stripe, GA, and CRM, creates deck with charts, writes compelling narrative. Game-changer."

### Freelance Developer
"End-of-month invoicing was 5 hours of pain. Claude now pulls hours from Toggl, generates itemized invoices with my branding, creates summaries for each client, drafts thank-you emails. 5 hours → 20 minutes."

### Data Analyst
"I get 15+ CSV exports weekly from different platforms. Claude merges them, cleans data, generates pivot tables, creates visualizations, produces executive summaries. Cut my prep time by 80%. Actually have time for analysis now."

### Event Organizer
"Event recaps for sponsors took 3 hours: analyze attendance, pull photos, create report, write social posts, send emails. Claude does it all in 15 minutes. I run 4 events/month - that's 11 hours back every month."

### Product Manager
"Sprint planning docs were eating my Fridays. Claude creates sprint recaps, velocity charts, burndown analysis, stakeholder summaries from our PM tool exports. Reclaimed 4 hours every week for actual product work."

---

## Advanced Techniques

### Conditional Logic
```
Analyze sales data:
- IF revenue > target: highlight in green, add "🎉 Target exceeded!"
- IF revenue within 10% of target: yellow, add note "Close to target"
- IF revenue < 90% of target: red, flag for review
- Generate summary of all flagged items
```

### Data Validation
```
Before processing this data:
1. Check for required columns: [LIST]
2. Validate data types (numbers, dates, emails)
3. Identify any missing values
4. Flag any outliers or suspicious data
5. Ask me to confirm before proceeding
```

### Progressive Enhancement
```
Create basic report first:
1. Simple metrics and tables
Then enhance:
2. Add charts and visualizations
3. Apply formatting and styling
4. Generate insights and recommendations
5. Create executive summary
Show me after each step so I can provide feedback.
```

---

## Resources

### Official Documentation
- **Claude Cowork:** claude.ai/cowork
- **Desktop App:** claude.ai/download
- **Help Center:** support.anthropic.com
- **API Docs:** docs.anthropic.com (for developers)

### Community
- **Discord:** discord.gg/5Vev8Ur3HX (#claude-cowork channel)
- **Office Hours:** Tuesdays 6-8pm at The Turkish Brew
- **Instagram:** @philly_codes (follow for updates)
- **Meetup:** meetup.com/code-coffee-philly

### Learning More
- r/ClaudeAI on Reddit (community tips and tricks)
- Anthropic blog (new features and case studies)
- YouTube: Search "Claude Cowork tutorial"
- Discord #resources channel (curated links)

### Get Help
- **Stuck on something?** Ask in Discord #claude-cowork
- **Have a specific use case?** Come to office hours
- **Want 1-on-1 help?** DM volunteers in Discord
- **Found a bug?** Report to support.anthropic.com

---

## Pricing

### Free Tier
- 20 requests per day
- Full feature access
- Good for: Learning, light personal use
- **Upgrade when:** You need more requests or hit daily limit

### Pro Tier
- **$20/month**
- Unlimited requests
- Faster processing
- Priority support
- Good for: Professional use, automation, regular workflows
- **Worth it if:** You use it 2+ times/week for work

### Teams (Coming Soon)
- Shared workspaces
- Collaborative prompts
- Usage analytics
- Check claude.ai/pricing for updates

---

## Keyboard Shortcuts (Desktop App)

- **⌘/Ctrl + N:** New conversation
- **⌘/Ctrl + K:** Search conversations
- **⌘/Ctrl + ,:** Settings
- **⌘/Ctrl + ⇧ + C:** Copy last response
- **Esc:** Cancel current request

---

## Pro Tips

### 1. Preview First
Ask Claude to show you the plan before executing:
"Before you do this, show me what files you'll modify"

### 2. Save Your Best Prompts
Create a "prompts.md" file with your go-to templates. Reference it:
"Use the prompt from my prompts.md file for weekly reports"

### 3. Use Descriptive File Names
Name your files clearly so Claude understands context:
- ❌ data.csv
- ✅ Q4-2024-sales-data.csv

### 4. Iterate in Public
Share your workflows in Discord. You'll:
- Get feedback to improve
- Help others learn
- Build your reputation
- Find collaborators

### 5. Track Your Time Savings
Keep a log:
- Task: Weekly report
- Old time: 3 hours
- New time: 5 minutes
- Saved: 2h 55min per week = 152 hours/year

Seeing the numbers is motivating!

### 6. Teach Someone Else
Best way to solidify learning:
- Show a coworker
- Write a blog post
- Create a tutorial video
- Present at a meetup

---

## Quick Wins to Start

### 15-Minute Wins
- Organize your Desktop or Downloads folder
- Merge 2-3 CSV files into one
- Resize a batch of images
- Generate a summary from meeting notes

### 30-Minute Wins
- Create a weekly report from existing data
- Build a presentation from a spreadsheet
- Clean and analyze a messy dataset
- Automate your expense categorization

### 60-Minute Wins
- Build a complete multi-step workflow
- Create templates for recurring tasks
- Set up batch processing for file management
- Integrate Claude into your existing workflow

---

## Your Automation Journey

**Today:** You learned Claude Cowork exists and what's possible

**This Week:** Automate one simple task, see the time savings

**This Month:** Build templates for recurring work, integrate into workflow

**This Quarter:** Save 10+ hours/week, teach others, build complex automations

**This Year:** Reclaim 500+ hours, level up your career, help your whole team

---

## Share Your Success

We love hearing wins! Share in Discord or tag us:

**Big Win?**
"I automated [X] and saved [Y] hours per week!"

**Unexpected Use Case?**
"I never thought to use Claude for [X], but it works perfectly!"

**Help Others?**
"Here's a prompt that worked really well for [use case]..."

**Build Something Cool?**
"Check out this workflow I built for [purpose]..."

---

## Final Thoughts

You just learned how to automate hours of tedious work in minutes. This is a superpower.

**Use it to:**
- Reclaim your time
- Focus on creative work
- Reduce stress and burnout
- Help your team
- Build the things you actually care about

**Remember:**
- Start small
- Iterate and improve
- Share what you learn
- Help others

**Most importantly:**
- Have fun with it
- Experiment boldly
- Break things (in test folders)
- Be proud of what you build

---

**See you in Discord!**

Discord: discord.gg/5Vev8Ur3HX
Office Hours: Tuesdays 6-8pm at The Turkish Brew
Next Workshop: Check Discord for announcements

Go automate all the things. 🚀

---

*Code & Coffee Philadelphia is fiscally sponsored by Hack Club (EIN 81-2908499), a 501(c)(3) nonprofit. We're committed to keeping tech education free and accessible for everyone.*

**Questions?** Ask in Discord or email us.
**Want to volunteer?** We'd love your help! DM in Discord.
**Have feedback?** Tell us what to improve - we're always learning too.

---

**Workshop 05: Claude Cowork: Automate Non-Coding Work**
Code & Coffee Philadelphia • codecoffeephilly.org
