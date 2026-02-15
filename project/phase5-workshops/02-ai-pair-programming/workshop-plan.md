# Workshop Plan: AI Pair Programming Night

## Facilitator Guide -- Minute-by-Minute

**Workshop Title:** AI Pair Programming Night
**Duration:** 2.5 hours (150 minutes)
**Venue:** The Turkish Brew, 1444 North 7th Street, Philadelphia, PA 19122
**Capacity:** 60 seated
**Target Audience:** Developers with basic Claude Code familiarity
**Prerequisite:** Attended Zero to Hero workshop OR have Claude Code installed and used at least once
**Required Equipment:** Projector, facilitator laptop, backup hotspot, microphone (optional for larger crowd)
**Facilitator Prep:** Arrive 45 minutes early. Pre-collect bug submissions from registration forms.

---

## Pre-Workshop Checklist (45 minutes before)

- [ ] Arrive at Turkish Brew, confirm projector and WiFi
- [ ] Review all bug submissions from registration form (sort by complexity/interest)
- [ ] Select 3-5 bugs for live solving (diverse stacks, interesting problems, willing volunteers)
- [ ] Prepare backup bugs in case volunteers are shy (pre-cloned repos with known issues)
- [ ] Set up facilitator laptop with Claude Code, multiple terminal tabs
- [ ] Place handouts on seats
- [ ] Write WiFi password on whiteboard
- [ ] Confirm volunteers for roaming assistance
- [ ] Test screen sharing / projector resolution
- [ ] Have backup demo repos pre-cloned:
  - A React app with a state management race condition
  - A Node.js API with an authentication bypass
  - A legacy Express app with callback hell and no tests

---

## Minute-by-Minute Breakdown

### BLOCK 1: Advanced Claude Code Patterns (0:00 - 0:20)

#### 0:00 - 0:08 | Welcome + Context
**Talking Points:**
- "Welcome back to Code & Coffee. If you were at Zero to Hero, you learned the basics. Tonight we go deep."
- "Quick show of hands: who has used Claude Code since the last workshop? Who used it at work? Who fixed a real bug with it?"
- "Tonight's goal: every single person leaves with advanced techniques that change how they work. Not someday -- Monday morning."
- Brief Code & Coffee intro for newcomers: 3,500+ members, 204+ events, backed by Anthropic and Google

#### 0:08 - 0:20 | Advanced Patterns Walkthrough (Slides 3-5)
**Action:** Walk through the three advanced patterns with live demonstrations.

**Demo 1: The Surgical Debugger (3 minutes)**
Show the difference between a vague prompt and a specific one. Open a pre-prepared project with a known bug.

Bad prompt:
```
Fix the bug in the user component
```

Expert prompt:
```
The UserList component in src/components/UserList.jsx crashes with "TypeError: Cannot read property 'map' of undefined" on line 42. The API call in the useEffect on line 18 returns data correctly (verified in browser Network tab). The state initializes as null on line 8. I think the issue is a timing problem between the fetch completing and the component rendering. Check the state initialization, add a loading state, and handle the race condition.
```

**Demo 2: Full-Codebase Review (3 minutes)**
Open a sample project and run:
```
Review every file in this project for security vulnerabilities. Check for SQL injection, XSS, exposed secrets, insecure auth, missing input validation. Rank by severity.
```
Show Claude scanning multiple files and finding cross-file issues.

**Demo 3: Pipe-Based Debugging (2 minutes)**
```bash
npm run build 2>&1 | claude -p "Explain these build errors and fix each one. Show me the file changes needed."
```

**Talking Points:**
- "Notice the pattern: more context = better fixes. Less context = generic suggestions you could have Googled."
- "Claude Code's superpower is that it sees your ENTIRE project. Use that. Reference specific files, line numbers, and what you've already tried."

---

### BLOCK 2: AI Debugging Masterclass (0:20 - 0:50)

#### 0:20 - 0:30 | The 5-Step Debug Protocol (Slide 6)
**Action:** Introduce the framework on slides, then demonstrate each step live.

**Live Demo: Debugging a Race Condition**

Open the pre-prepared React app with a race condition bug.

Step 1 -- REPRODUCE:
```
I have a React app with a data fetching issue. When I navigate quickly between the Users page and Products page, the wrong data appears. The Users page shows Products data. Here's the error flow: I click Users, then immediately click Products before Users loads. The Products data loads, but then the Users data arrives late and overwrites it.
```

Step 2 -- ISOLATE:
```
I've verified the API endpoints return correct data. The issue is in the frontend state management. Both pages use the same useEffect pattern. I'm using React 18 with no state library.
```

Step 3 -- HYPOTHESIZE:
```
Given the race condition pattern, what are the top 3 most likely root causes? Consider cleanup functions, abort controllers, and stale closures.
```

Step 4 -- FIX:
```
Implement the fix using an AbortController in the useEffect cleanup. Show me the before and after code.
```

Step 5 -- VERIFY:
```
Write a test that simulates rapid navigation between pages and verifies the correct data appears. Use React Testing Library.
```

**Talking Points:**
- Walk through each step slowly, explaining WHY the protocol works
- "Step 2 is the most important. What you've ruled out is as valuable as the error itself."
- "Step 5 is what separates a fix from a permanent fix. If you don't write the test, the bug will come back."

#### 0:30 - 0:40 | Guided Practice
**Action:** Attendees practice the protocol on a prepared bug.

Provide a GitHub repo link (or pre-downloaded zip) with a Node.js API that has an authentication bypass:
- The `/api/admin` route checks for an auth token
- But the `/api/admin/export` route forgot to include the middleware
- Claude should find the inconsistency and fix it

**Instructions to attendees:**
1. Clone the repo (or open the provided folder)
2. Use the 5-step protocol with Claude Code
3. Try to find and fix the security issue
4. Write a test that catches the missing middleware

#### 0:40 - 0:50 | Debrief
**Action:** Ask 2-3 attendees to share what Claude found and how.

**Talking Points:**
- "Who found the missing middleware? How did Claude's approach differ from how you would have found it manually?"
- "Notice how Claude checks ALL routes for consistency, not just the one you pointed at. That's the benefit of full-codebase access."

---

### BLOCK 3: Automated Code Review (0:50 - 1:15)

#### 0:50 - 1:05 | Code Review Patterns (Slide 9)
**Action:** Live demo of three code review workflows.

**Demo 1: Pre-Commit Review (5 minutes)**
Make some changes to the demo project, stage them, then:
```
Review my staged changes. Check for: bugs, security issues, performance problems, style inconsistencies, missing tests. Format as a code review with line-specific comments.
```

**Demo 2: Security Audit (5 minutes)**
```
Perform a security audit of this entire project. Check for: SQL injection, XSS, CSRF, exposed secrets in code or config, insecure dependencies, authentication bypasses, authorization gaps. Rank each issue as CRITICAL, HIGH, MEDIUM, or LOW.
```

**Demo 3: PR Description Generator (3 minutes)**
```
Look at all commits on this branch compared to main. Write a pull request description with: summary, motivation, testing done, breaking changes, and migration steps.
```

**Talking Points:**
- "Run the pre-commit review before EVERY pull request. It takes 30 seconds and catches things human reviewers miss."
- "The security audit finds cross-file vulnerabilities that no linter can detect. An API route that trusts user input because the frontend validates it -- but someone can bypass the frontend."
- "The PR description generator saves 10-15 minutes per PR and produces better descriptions than most humans write."

#### 1:05 - 1:15 | Hands-On: Review Your Own Code
**Action:** Everyone runs a code review on their own project.

**Instructions:**
- Open your project in Claude Code
- Run the pre-commit review prompt (from the handout)
- Run the security audit prompt
- Share any surprising findings with your neighbor

**Roaming Guidance:**
- Help people who don't have their own project (use the demo project)
- Encourage people to try the review on different types of projects (frontend, backend, full-stack)

---

### BLOCK 4: Legacy Code Refactoring (1:15 - 1:45)

#### 1:15 - 1:30 | Refactoring Framework (Slide 7)
**Action:** Live demo of the 4-step refactoring process.

Open the pre-prepared legacy Express app with callback hell:

**Step 1: Understand**
```
Read all files in /src/legacy/ and explain what this code does. Create a dependency map showing which files import from which. Identify the messiest files that need refactoring most.
```

**Step 2: Test First**
```
Write comprehensive tests for /src/legacy/orderService.js. Don't change the implementation. Capture every behavior including edge cases. Use Jest. I need these tests as a safety net before refactoring.
```

**Step 3: Refactor**
```
Refactor /src/legacy/orderService.js:
- Replace callbacks with async/await
- Extract database queries into a repository layer
- Add proper error handling with custom error classes
- Add TypeScript types (rename to .ts)
Keep all existing tests passing.
```

**Step 4: Verify**
```
Run all tests. Fix any failures. Then add new tests for edge cases we missed.
```

**Talking Points:**
- "The test-first approach is non-negotiable. Without tests, you're refactoring blind."
- "Claude is excellent at capturing existing behavior. It reads the code and understands what the edge cases are, even when the original developer didn't document them."
- "After refactoring: same behavior, better code, full test coverage. That's a win your team can trust."

#### 1:30 - 1:45 | Hands-On: Refactor Something
**Action:** Everyone picks a file in their project (or the demo) and applies the framework.

**Instructions:**
1. Pick the scariest file in your codebase
2. Have Claude write tests for it FIRST
3. Then ask Claude to refactor it
4. Run the tests -- do they still pass?

**Troubleshooting:**
| Issue | Fix |
|-------|-----|
| No project to refactor | Use the provided legacy demo project |
| Tests fail after refactoring | "The tests are failing after refactoring. Fix the implementation to match original behavior." |
| Claude changes behavior | "The refactored code changed behavior: [describe]. Revert that specific change." |

---

### BLOCK 5: Live Bug Fixing (1:45 - 2:10)

#### 1:45 - 2:10 | The Main Event: YOUR Bugs, Solved
**Action:** Volunteer attendees bring their bugs to the projector.

**Facilitation Protocol:**
1. Ask for volunteers (or use pre-submitted bugs from registration)
2. Volunteer connects their laptop to projector (or describes the bug while facilitator types)
3. Apply the 5-step debug protocol publicly
4. Claude Code investigates and proposes a fix
5. Implement the fix live
6. Write a regression test
7. Celebrate. Move to next bug.

**Target:** 3-5 bugs in 25 minutes (5-8 minutes each)

**Facilitator Techniques:**
- Keep energy high: "Alright, who's got the nastiest bug? Don't be shy. We've all been there."
- Narrate Claude's thought process: "See how it's checking the database schema against the API route? It found a column name mismatch."
- If a bug is too complex for the time slot: "We've identified the root cause. [Volunteer name], let's solve the last step after the session. I'll stay a few extra minutes."
- If no volunteers: Use the pre-prepared bugs and solve them as a group exercise

**Privacy Considerations:**
- Ask volunteer to close any tabs with sensitive info (API keys, customer data)
- Offer to blur parts of the screen if needed
- "If your project has proprietary code, you can describe the bug pattern and we'll reproduce it on a demo project."

---

### BLOCK 6: Q&A + Networking (2:10 - 2:30)

#### 2:10 - 2:20 | Q&A (Slides 12-13)
**Common Questions:**
1. "Can Claude Code replace code reviews?" -- No. It catches the 60% of issues that are pattern-based. Human reviewers add architectural judgment and domain expertise. Use both.
2. "Is it safe to use on proprietary code?" -- Your code is sent to Anthropic's API. Review their privacy policy. Many companies allow it; check your employer's AI policy.
3. "What about AI hallucinations?" -- Claude Code can make mistakes, which is why Step 5 (verify with tests) exists. Never merge AI-generated code without testing.
4. "How do I convince my team to use this?" -- Start by using it yourself. Show the time savings. Run a pre-commit review that catches a bug your human reviewer missed.

#### 2:20 - 2:30 | Networking + Closing (Slide 14-15)
**Talking Points:**
- Announce next workshop: "Build Your Startup MVP in One Night"
- Remind about Saturday meetups, Discord, Founder Fridays
- "Share your debug wins this week in Discord #show-and-tell"
- Thank Turkish Brew, volunteers, and attendees

---

## Post-Workshop Checklist

- [ ] Send post-event email (Sunday morning)
- [ ] Post event photos to Instagram and Discord
- [ ] Share solved-bug summaries in Discord (with permission from volunteers)
- [ ] Send feedback survey
- [ ] Update Meetup event page with recap
- [ ] Log attendance and issues
- [ ] Thank Turkish Brew staff
- [ ] Follow up with bug-submitting volunteers who need additional help

---

## Emergency Fallbacks

| Scenario | Plan B |
|----------|--------|
| No one volunteers bugs | Use the 3 pre-prepared demo bugs |
| WiFi fails | Work from pre-cloned local repos. Use mobile hotspot for Claude Code. |
| Projector fails | Screen share via Discord call on personal laptops |
| Claude Code is slow/down | Switch to claude.ai web interface for demonstrations |
| Attendee code has exposed secrets | Immediately ask to close the tab. Never screenshot. |

---

## Volunteer Briefing Notes

1. **Your job:** Help attendees during hands-on sections. Focus on people who look stuck.
2. **Key skill:** You should know how to start a Claude Code session and run a basic prompt. You don't need to be an expert.
3. **Common issues:** Authentication, slow responses, context window limits. For auth: re-run `claude`. For slow: suggest `/compact`. For context: suggest `/clear`.
4. **Bug fixing section:** If someone wants help but doesn't want to go on stage, help them at their seat using the 5-step protocol.
5. **Vibe:** This is a support role. Encouraging, patient, celebrating wins.

---

*Workshop plan prepared by Code & Coffee Philadelphia*
*Facilitator guide version 1.0*
*Contact: codephilly.com | discord.gg/5Vev8Ur3HX*
