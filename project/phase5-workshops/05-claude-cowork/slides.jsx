import { useState } from 'react';

export default function Workshop05Slides() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      type: 'title',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center px-16">
          <div className="mb-8 text-[#E8913A] font-mono text-sm tracking-wider">
            CODE & COFFEE PHILADELPHIA • WORKSHOP 05
          </div>
          <h1 className="text-7xl font-serif mb-8 leading-tight">
            Claude Cowork:<br />Automate Non-Coding Work
          </h1>
          <p className="text-2xl text-[#F5F0EB]/70 mb-12 max-w-3xl">
            Let AI handle your spreadsheets, presentations, and file management while you code
          </p>
          <div className="text-lg text-[#F5F0EB]/60">
            The Turkish Brew • Philadelphia, PA
          </div>
        </div>
      )
    },

    // Slide 2: The Problem
    {
      type: 'content',
      title: 'The Silent Productivity Killer',
      content: (
        <div className="space-y-8">
          <p className="text-2xl text-[#F5F0EB]/80 mb-12">
            You're a developer. But how much time do you actually spend developing?
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-4xl font-bold text-[#E8913A] mb-2">3-5 hours</div>
              <div className="text-lg text-[#F5F0EB]/70">Weekly reports & updates</div>
            </div>
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-4xl font-bold text-[#E8913A] mb-2">2-4 hours</div>
              <div className="text-lg text-[#F5F0EB]/70">File organization & cleanup</div>
            </div>
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-4xl font-bold text-[#E8913A] mb-2">4-6 hours</div>
              <div className="text-lg text-[#F5F0EB]/70">Spreadsheet management</div>
            </div>
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-4xl font-bold text-[#E8913A] mb-2">1-3 hours</div>
              <div className="text-lg text-[#F5F0EB]/70">Presentation creation</div>
            </div>
          </div>
          <p className="text-xl text-[#E8913A] font-semibold mt-12">
            That's 10-18 hours per week on non-coding tasks. What if you could get it down to 1 hour?
          </p>
        </div>
      )
    },

    // Slide 3: What is Claude Cowork?
    {
      type: 'content',
      title: 'Meet Claude Cowork',
      content: (
        <div className="space-y-8">
          <p className="text-2xl text-[#F5F0EB]/80 mb-8">
            Your AI assistant for everything outside your code editor
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-6 bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/10">
              <div className="text-4xl">📊</div>
              <div>
                <div className="text-xl font-semibold mb-2">Spreadsheet Automation</div>
                <div className="text-[#F5F0EB]/70">
                  "Analyze sales data, create pivot tables, generate charts, export reports"
                </div>
              </div>
            </div>
            <div className="flex items-start gap-6 bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/10">
              <div className="text-4xl">🎨</div>
              <div>
                <div className="text-xl font-semibold mb-2">Presentation Generation</div>
                <div className="text-[#F5F0EB]/70">
                  "Create a 10-slide investor deck from our Q4 data with charts and branding"
                </div>
              </div>
            </div>
            <div className="flex items-start gap-6 bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/10">
              <div className="text-4xl">📁</div>
              <div>
                <div className="text-xl font-semibold mb-2">File Organization</div>
                <div className="text-[#F5F0EB]/70">
                  "Organize my Downloads folder by file type and date, delete duplicates"
                </div>
              </div>
            </div>
            <div className="flex items-start gap-6 bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/10">
              <div className="text-4xl">🔄</div>
              <div>
                <div className="text-xl font-semibold mb-2">Multi-Step Workflows</div>
                <div className="text-[#F5F0EB]/70">
                  "Pull data from 3 sources, combine, analyze, create dashboard, email to team"
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 4: The Killer Demo
    {
      type: 'content',
      title: 'The Killer Demo: Weekly Reports',
      content: (
        <div className="space-y-8">
          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-6 rounded-lg mb-8">
            <p className="text-xl text-[#F5F0EB]/90">
              <strong className="text-[#E8913A]">The Old Way:</strong> 3 hours every Friday
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#E8913A]">Manual Process</h3>
              <ol className="space-y-3 text-[#F5F0EB]/70">
                <li>1. Export data from 3 platforms</li>
                <li>2. Clean & format in Excel (30 min)</li>
                <li>3. Create pivot tables (20 min)</li>
                <li>4. Generate charts (25 min)</li>
                <li>5. Copy to PowerPoint (15 min)</li>
                <li>6. Format slides (40 min)</li>
                <li>7. Write summary (30 min)</li>
                <li>8. Email to stakeholders (10 min)</li>
              </ol>
              <div className="mt-6 text-2xl font-bold text-[#E8913A]">= 3 hours</div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#E8913A]">With Claude Cowork</h3>
              <div className="bg-[#0A0A0A] border border-[#E8913A]/20 p-4 rounded-lg font-mono text-sm mb-6">
                <div className="text-[#E8913A]">Prompt:</div>
                <div className="text-[#F5F0EB]/80 mt-2">
                  "Create my weekly report:<br />
                  1. Pull data from exports folder<br />
                  2. Analyze trends vs last week<br />
                  3. Generate executive summary<br />
                  4. Create 5-slide deck with charts<br />
                  5. Email to leadership team"
                </div>
              </div>
              <div className="mt-6 text-2xl font-bold text-[#E8913A]">= 5 minutes</div>
            </div>
          </div>
          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-6 rounded-lg mt-8">
            <p className="text-xl text-center">
              <strong className="text-[#E8913A]">36x faster.</strong> Reclaim 156 hours per year.
            </p>
          </div>
        </div>
      )
    },

    // Slide 5: Getting Started
    {
      type: 'content',
      title: 'Getting Started: 3 Simple Steps',
      content: (
        <div className="space-y-10">
          <div className="flex items-start gap-6">
            <div className="bg-[#E8913A] text-[#0A0A0A] w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Access Claude Cowork</h3>
              <p className="text-[#F5F0EB]/70 text-lg">
                Visit <span className="text-[#E8913A] font-mono">claude.ai/cowork</span> or use the desktop app
              </p>
              <p className="text-[#F5F0EB]/60 mt-2">
                Free tier: 20 requests/day • Pro: Unlimited ($20/month)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6">
            <div className="bg-[#E8913A] text-[#0A0A0A] w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Grant File Access</h3>
              <p className="text-[#F5F0EB]/70 text-lg">
                Allow Claude to read/write files in specific folders
              </p>
              <p className="text-[#F5F0EB]/60 mt-2">
                You control permissions - start with a test folder
              </p>
            </div>
          </div>

          <div className="flex items-start gap-6">
            <div className="bg-[#E8913A] text-[#0A0A0A] w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3">Start with Simple Tasks</h3>
              <p className="text-[#F5F0EB]/70 text-lg">
                "Organize my Downloads folder by file type"
              </p>
              <p className="text-[#F5F0EB]/70 text-lg mt-2">
                "Create a summary of all PDFs in this folder"
              </p>
              <p className="text-[#F5F0EB]/70 text-lg mt-2">
                "Merge these 3 CSV files and remove duplicates"
              </p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 6: File Organization Demo
    {
      type: 'content',
      title: 'Demo 1: Smart File Organization',
      content: (
        <div className="space-y-8">
          <div className="bg-[#0A0A0A] border border-[#E8913A]/20 p-6 rounded-lg">
            <div className="font-mono text-[#E8913A] mb-2">Scenario:</div>
            <p className="text-[#F5F0EB]/80">
              Your Downloads folder has 347 files. Mix of screenshots, PDFs, presentations, random CSVs from 2019. Total chaos.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#E8913A]">Manual Approach</h4>
              <ul className="space-y-2 text-[#F5F0EB]/70">
                <li>• Create folder structure</li>
                <li>• Sort by file type</li>
                <li>• Drag and drop files</li>
                <li>• Find and delete duplicates</li>
                <li>• Archive old files</li>
                <li>• Rename for consistency</li>
              </ul>
              <div className="mt-4 text-[#E8913A] font-semibold">Time: 2+ hours</div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-[#E8913A]">Claude Cowork</h4>
              <div className="bg-[#0A0A0A] border border-[#E8913A]/20 p-4 rounded-lg font-mono text-sm">
                <p className="text-[#F5F0EB]/80">
                  "Organize my Downloads folder:
                </p>
                <ul className="mt-2 space-y-1 text-[#F5F0EB]/70 text-xs">
                  <li>• Group by file type</li>
                  <li>• Create date-based subfolders</li>
                  <li>• Delete duplicates</li>
                  <li>• Archive files older than 1 year</li>
                  <li>• Generate inventory report"</li>
                </ul>
              </div>
              <div className="mt-4 text-[#E8913A] font-semibold">Time: 2 minutes</div>
            </div>
          </div>

          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-4 rounded-lg">
            <p className="text-center text-[#F5F0EB]/90">
              <strong className="text-[#E8913A]">Pro Tip:</strong> Ask for a preview before executing. Claude will show you what it plans to do.
            </p>
          </div>
        </div>
      )
    },

    // Slide 7: Spreadsheet Automation
    {
      type: 'content',
      title: 'Demo 2: Spreadsheet Superpowers',
      content: (
        <div className="space-y-6">
          <p className="text-xl text-[#F5F0EB]/80">
            Stop fighting with Excel formulas. Just describe what you want.
          </p>

          <div className="space-y-4">
            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <div className="font-mono text-sm text-[#E8913A] mb-2">Example 1: Data Analysis</div>
              <p className="text-[#F5F0EB]/80">
                "Analyze this sales data: create pivot table by region, calculate month-over-month growth, highlight outliers, generate trend charts"
              </p>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <div className="font-mono text-sm text-[#E8913A] mb-2">Example 2: Data Cleaning</div>
              <p className="text-[#F5F0EB]/80">
                "Clean this customer list: remove duplicates, standardize phone format, validate emails, flag incomplete records"
              </p>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <div className="font-mono text-sm text-[#E8913A] mb-2">Example 3: Report Generation</div>
              <p className="text-[#F5F0EB]/80">
                "Merge these 3 CSVs, calculate KPIs (CAC, LTV, churn rate), create executive summary sheet with color-coded metrics"
              </p>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <div className="font-mono text-sm text-[#E8913A] mb-2">Example 4: Budget Tracking</div>
              <p className="text-[#F5F0EB]/80">
                "Create monthly budget tracker: categorize expenses, flag items over budget, project end-of-year totals, generate spending chart"
              </p>
            </div>
          </div>

          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-4 rounded-lg mt-6">
            <p className="text-center">
              Works with Excel (.xlsx), Google Sheets, CSV, Numbers
            </p>
          </div>
        </div>
      )
    },

    // Slide 8: Presentation Creation
    {
      type: 'content',
      title: 'Demo 3: Instant Presentations',
      content: (
        <div className="space-y-8">
          <p className="text-xl text-[#F5F0EB]/80">
            From data to polished deck in minutes, not hours
          </p>

          <div className="bg-[#0A0A0A] border border-[#E8913A]/20 p-6 rounded-lg font-mono text-sm">
            <div className="text-[#E8913A] mb-3">Real Prompt:</div>
            <p className="text-[#F5F0EB]/80 leading-relaxed">
              "Create a 10-slide investor pitch deck for Code & Coffee Philadelphia:
            </p>
            <ul className="mt-3 space-y-1 text-[#F5F0EB]/70 ml-4">
              <li>• Use data from our metrics spreadsheet</li>
              <li>• Include growth charts (members, events, sponsors)</li>
              <li>• Add community testimonials from testimonials.txt</li>
              <li>• Use our brand colors (orange #E8913A, dark #0A0A0A)</li>
              <li>• Professional but friendly tone</li>
              <li>• Export as PowerPoint and PDF"</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-8">
            <div>
              <h4 className="text-lg font-semibold mb-3 text-[#E8913A]">What Claude Does</h4>
              <ul className="space-y-2 text-[#F5F0EB]/70">
                <li>• Pulls data from spreadsheet</li>
                <li>• Generates charts & graphs</li>
                <li>• Writes compelling copy</li>
                <li>• Applies consistent design</li>
                <li>• Creates multiple formats</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 text-[#E8913A]">You Get</h4>
              <ul className="space-y-2 text-[#F5F0EB]/70">
                <li>• Professional slide deck</li>
                <li>• Ready to present</li>
                <li>• Multiple export formats</li>
                <li>• Easy to customize</li>
                <li>• In under 5 minutes</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },

    // Slide 9: Multi-Step Workflows
    {
      type: 'content',
      title: 'Advanced: Chain Complex Workflows',
      content: (
        <div className="space-y-6">
          <p className="text-xl text-[#F5F0EB]/80">
            The real power: automating entire workflows end-to-end
          </p>

          <div className="bg-[#0A0A0A] border border-[#E8913A]/20 p-6 rounded-lg">
            <div className="font-mono text-sm text-[#E8913A] mb-3">Workflow Example: Event Recap</div>
            <div className="space-y-4 text-[#F5F0EB]/80">
              <div className="flex items-start gap-3">
                <div className="text-[#E8913A] font-mono text-xs mt-1">STEP 1</div>
                <div>Pull attendance data from Meetup export CSV</div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-[#E8913A] font-mono text-xs mt-1">STEP 2</div>
                <div>Analyze demographics, first-timers vs returning</div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-[#E8913A] font-mono text-xs mt-1">STEP 3</div>
                <div>Pull photos from event-photos folder, resize for social</div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-[#E8913A] font-mono text-xs mt-1">STEP 4</div>
                <div>Generate social media captions (Instagram, LinkedIn)</div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-[#E8913A] font-mono text-xs mt-1">STEP 5</div>
                <div>Create thank-you email draft for attendees</div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-[#E8913A] font-mono text-xs mt-1">STEP 6</div>
                <div>Update master attendance spreadsheet with new data</div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-[#E8913A] font-mono text-xs mt-1">STEP 7</div>
                <div>Generate event report PDF for sponsors</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg">
              <div className="text-[#E8913A] font-semibold mb-2">Manual Time:</div>
              <div className="text-3xl font-bold">3-4 hours</div>
            </div>
            <div className="bg-[#E8913A]/10 p-5 rounded-lg border border-[#E8913A]/30">
              <div className="text-[#E8913A] font-semibold mb-2">With Claude Cowork:</div>
              <div className="text-3xl font-bold">10 minutes</div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 10: Safety & Best Practices
    {
      type: 'content',
      title: 'Safety & Best Practices',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#E8913A]">Do's</h3>
              <ul className="space-y-3 text-[#F5F0EB]/80">
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✓</span>
                  <span>Start with test folders/files</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✓</span>
                  <span>Review actions before executing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✓</span>
                  <span>Keep backups of important files</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✓</span>
                  <span>Use clear, specific prompts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✓</span>
                  <span>Verify outputs, especially financial data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✓</span>
                  <span>Grant minimal necessary permissions</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#E8913A]">Don'ts</h3>
              <ul className="space-y-3 text-[#F5F0EB]/80">
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✗</span>
                  <span>Give access to sensitive folders (passwords, keys)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✗</span>
                  <span>Share files with PII without anonymizing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✗</span>
                  <span>Blindly execute without preview</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✗</span>
                  <span>Trust outputs without spot-checking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✗</span>
                  <span>Skip backups of critical data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E8913A]">✗</span>
                  <span>Use vague, ambiguous instructions</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-5 rounded-lg mt-8">
            <p className="text-center text-lg">
              <strong className="text-[#E8913A]">Golden Rule:</strong> Claude is your assistant, not autopilot. Review, verify, iterate.
            </p>
          </div>
        </div>
      )
    },

    // Slide 11: Hands-On Challenges
    {
      type: 'content',
      title: 'Hands-On Challenges (60 min)',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/20">
              <div className="text-[#E8913A] font-mono text-xs mb-2">BEGINNER</div>
              <h4 className="font-semibold mb-3">File Cleanup</h4>
              <p className="text-sm text-[#F5F0EB]/70">
                Organize a messy folder, delete duplicates, create inventory report
              </p>
              <div className="mt-3 text-xs text-[#E8913A]">15 minutes</div>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/20">
              <div className="text-[#E8913A] font-mono text-xs mb-2">INTERMEDIATE</div>
              <h4 className="font-semibold mb-3">Data Dashboard</h4>
              <p className="text-sm text-[#F5F0EB]/70">
                Merge 3 CSVs, analyze trends, create charts, generate summary
              </p>
              <div className="mt-3 text-xs text-[#E8913A]">25 minutes</div>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/20">
              <div className="text-[#E8913A] font-mono text-xs mb-2">ADVANCED</div>
              <h4 className="font-semibold mb-3">Full Workflow</h4>
              <p className="text-sm text-[#F5F0EB]/70">
                Data pull → analysis → presentation → email draft → scheduling
              </p>
              <div className="mt-3 text-xs text-[#E8913A]">45 minutes</div>
            </div>
          </div>

          <div className="bg-[#0A0A0A] border border-[#E8913A]/20 p-6 rounded-lg mt-8">
            <h4 className="font-semibold mb-4 text-[#E8913A]">What You'll Learn:</h4>
            <div className="grid grid-cols-2 gap-4">
              <ul className="space-y-2 text-[#F5F0EB]/80">
                <li>• Crafting effective prompts</li>
                <li>• File system operations</li>
                <li>• Spreadsheet manipulation</li>
                <li>• Data visualization</li>
              </ul>
              <ul className="space-y-2 text-[#F5F0EB]/80">
                <li>• Presentation generation</li>
                <li>• Workflow chaining</li>
                <li>• Error handling & debugging</li>
                <li>• Permission management</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-4 rounded-lg">
            <p className="text-center">
              Sample datasets provided • Work at your own pace • Volunteers available to help
            </p>
          </div>
        </div>
      )
    },

    // Slide 12: Beyond the Basics
    {
      type: 'content',
      title: 'Beyond the Basics: Power User Tips',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <h4 className="font-semibold mb-3 text-[#E8913A]">1. Create Templates</h4>
              <p className="text-sm text-[#F5F0EB]/70 mb-3">
                Save your best prompts as reusable templates
              </p>
              <div className="bg-[#0A0A0A] p-3 rounded font-mono text-xs text-[#F5F0EB]/60">
                "Use my weekly-report-template.md to create this week's report from data.csv"
              </div>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <h4 className="font-semibold mb-3 text-[#E8913A]">2. Batch Processing</h4>
              <p className="text-sm text-[#F5F0EB]/70 mb-3">
                Process multiple files at once
              </p>
              <div className="bg-[#0A0A0A] p-3 rounded font-mono text-xs text-[#F5F0EB]/60">
                "For each CSV in /reports folder, generate summary PDF and save to /output"
              </div>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <h4 className="font-semibold mb-3 text-[#E8913A]">3. Scheduled Automation</h4>
              <p className="text-sm text-[#F5F0EB]/70 mb-3">
                Combine with cron/Task Scheduler
              </p>
              <div className="bg-[#0A0A0A] p-3 rounded font-mono text-xs text-[#F5F0EB]/60">
                Set up recurring tasks to run Claude prompts on schedule
              </div>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <h4 className="font-semibold mb-3 text-[#E8913A]">4. Integration Hooks</h4>
              <p className="text-sm text-[#F5F0EB]/70 mb-3">
                Trigger from other tools
              </p>
              <div className="bg-[#0A0A0A] p-3 rounded font-mono text-xs text-[#F5F0EB]/60">
                Zapier → Claude Cowork → Slack notification workflow
              </div>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <h4 className="font-semibold mb-3 text-[#E8913A]">5. Custom Scripts</h4>
              <p className="text-sm text-[#F5F0EB]/70 mb-3">
                Generate Python/Node scripts for repetitive tasks
              </p>
              <div className="bg-[#0A0A0A] p-3 rounded font-mono text-xs text-[#F5F0EB]/60">
                "Write a Python script to automate this monthly, with error handling"
              </div>
            </div>

            <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border border-[#E8913A]/10">
              <h4 className="font-semibold mb-3 text-[#E8913A]">6. Team Playbooks</h4>
              <p className="text-sm text-[#F5F0EB]/70 mb-3">
                Document workflows for your team
              </p>
              <div className="bg-[#0A0A0A] p-3 rounded font-mono text-xs text-[#F5F0EB]/60">
                Create shared prompt library for common team tasks
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 13: Real Use Cases
    {
      type: 'content',
      title: 'Real Use Cases from Our Community',
      content: (
        <div className="space-y-5">
          <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border-l-4 border-[#E8913A]">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🚀</div>
              <div>
                <div className="font-semibold mb-1">Startup Founder</div>
                <p className="text-sm text-[#F5F0EB]/70">
                  "I use Claude to generate investor updates every month. What used to take 4 hours now takes 10 minutes. I pull metrics from Stripe, Google Analytics, and our CRM, and Claude creates a polished deck with charts and narrative."
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border-l-4 border-[#E8913A]">
            <div className="flex items-start gap-4">
              <div className="text-2xl">💼</div>
              <div>
                <div className="font-semibold mb-1">Freelance Developer</div>
                <p className="text-sm text-[#F5F0EB]/70">
                  "End-of-month invoicing was my nightmare. Now Claude pulls hours from Toggl, generates itemized invoices with my branding, creates summaries for each client, and drafts thank-you emails. 5 hours → 20 minutes."
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border-l-4 border-[#E8913A]">
            <div className="flex items-start gap-4">
              <div className="text-2xl">📊</div>
              <div>
                <div className="font-semibold mb-1">Data Analyst</div>
                <p className="text-sm text-[#F5F0EB]/70">
                  "I receive 15+ CSV exports weekly from different platforms. Claude merges them, cleans data, generates pivot tables, creates visualizations, and produces executive summaries. Cut my prep time by 80%."
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border-l-4 border-[#E8913A]">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🎓</div>
              <div>
                <div className="font-semibold mb-1">Workshop Organizer</div>
                <p className="text-sm text-[#F5F0EB]/70">
                  "Event recaps for sponsors used to take forever. Now Claude analyzes attendance data, pulls photos, generates social posts, creates sponsor reports, and drafts follow-up emails. From 3 hours to 15 minutes per event."
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F0EB]/5 p-5 rounded-lg border-l-4 border-[#E8913A]">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🏢</div>
              <div>
                <div className="font-semibold mb-1">Product Manager</div>
                <p className="text-sm text-[#F5F0EB]/70">
                  "Sprint planning documentation was eating my Fridays. Claude now creates sprint recaps, velocity charts, burndown analysis, and stakeholder summaries from our project management exports. Reclaimed 4 hours every week."
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 14: Next Steps
    {
      type: 'content',
      title: 'Your Next Steps',
      content: (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#E8913A]">This Week</h3>
              <ul className="space-y-3 text-[#F5F0EB]/80">
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</div>
                  <span>Set up Claude Cowork account</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</div>
                  <span>Identify one repetitive task to automate</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</div>
                  <span>Start with file organization in test folder</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">4</div>
                  <span>Join our Discord to share wins</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-[#E8913A]">This Month</h3>
              <ul className="space-y-3 text-[#F5F0EB]/80">
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">5</div>
                  <span>Automate a weekly report or update</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">6</div>
                  <span>Create presentation from data source</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">7</div>
                  <span>Build a multi-step workflow</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#E8913A] text-[#0A0A0A] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">8</div>
                  <span>Track time saved, share with community</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-6 rounded-lg">
            <h4 className="font-semibold mb-3 text-[#E8913A]">Resources in Your Handout:</h4>
            <div className="grid grid-cols-3 gap-4 text-sm text-[#F5F0EB]/80">
              <div>• Prompt templates</div>
              <div>• Workflow examples</div>
              <div>• Troubleshooting guide</div>
              <div>• Video tutorials</div>
              <div>• Community Discord</div>
              <div>• Office hours schedule</div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 15: Join the Community
    {
      type: 'content',
      title: 'Join Code & Coffee Philadelphia',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-serif mb-4">Stay Connected</h2>
            <p className="text-xl text-[#F5F0EB]/70">
              3,500+ members • 204+ events • Philadelphia's largest tech community
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 max-w-3xl mb-12">
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-3xl mb-2">💬</div>
              <div className="font-semibold mb-2">Discord</div>
              <div className="font-mono text-sm text-[#E8913A]">discord.gg/5Vev8Ur3HX</div>
            </div>
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-3xl mb-2">📅</div>
              <div className="font-semibold mb-2">Meetup</div>
              <div className="text-sm text-[#F5F0EB]/70">meetup.com/code-coffee-philly</div>
            </div>
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-3xl mb-2">📸</div>
              <div className="font-semibold mb-2">Instagram</div>
              <div className="text-sm text-[#E8913A]">@philly_codes</div>
            </div>
            <div className="bg-[#F5F0EB]/5 p-6 rounded-lg border border-[#E8913A]/20">
              <div className="text-3xl mb-2">🌐</div>
              <div className="font-semibold mb-2">Website</div>
              <div className="text-sm text-[#F5F0EB]/70">codecoffeephilly.org</div>
            </div>
          </div>

          <div className="bg-[#E8913A]/10 border border-[#E8913A]/30 p-6 rounded-lg max-w-2xl">
            <p className="text-lg mb-4">
              <strong className="text-[#E8913A]">Next Workshop:</strong> Coming soon - check Discord for announcements
            </p>
            <p className="text-[#F5F0EB]/70">
              Weekly office hours • Project showcases • Networking events • And more!
            </p>
          </div>

          <div className="mt-12 text-[#F5F0EB]/60">
            <p>Fiscally sponsored by Hack Club (EIN 81-2908499)</p>
            <p className="mt-2">Thanks to The Turkish Brew for hosting us!</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F0EB] font-sans">
        <style>{`
          body { margin: 0; padding: 0; }
          .font-serif { font-family: 'Instrument Serif', serif; }
          .font-sans { font-family: 'DM Sans', sans-serif; }
          .font-mono { font-family: 'Space Mono', monospace; }
        `}</style>

        {/* Main slide container */}
        <div className="relative h-screen flex flex-col">
          {/* Slide content */}
          <div className="flex-1 p-16">
            {slides[currentSlide].type === 'title' ? (
              slides[currentSlide].content
            ) : (
              <div className="h-full flex flex-col">
                <h2 className="text-5xl font-serif mb-12 text-[#E8913A]">
                  {slides[currentSlide].title}
                </h2>
                <div className="flex-1 overflow-auto">
                  {slides[currentSlide].content}
                </div>
              </div>
            )}
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 pb-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-[#E8913A] w-8'
                    : 'bg-[#F5F0EB]/30 hover:bg-[#F5F0EB]/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation arrows */}
          <div className="absolute bottom-8 left-8 right-8 flex justify-between pointer-events-none">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`pointer-events-auto px-4 py-2 rounded font-mono text-sm ${
                currentSlide === 0
                  ? 'text-[#F5F0EB]/20 cursor-not-allowed'
                  : 'text-[#E8913A] hover:bg-[#E8913A]/10'
              }`}
            >
              ← PREV
            </button>
            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className={`pointer-events-auto px-4 py-2 rounded font-mono text-sm ${
                currentSlide === slides.length - 1
                  ? 'text-[#F5F0EB]/20 cursor-not-allowed'
                  : 'text-[#E8913A] hover:bg-[#E8913A]/10'
              }`}
            >
              NEXT →
            </button>
          </div>

          {/* Slide counter */}
          <div className="absolute top-8 right-8 font-mono text-sm text-[#F5F0EB]/40">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>
      </div>
    </>
  );
}
