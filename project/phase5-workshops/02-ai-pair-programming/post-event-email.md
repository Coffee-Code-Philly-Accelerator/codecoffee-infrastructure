# Post-Event Email: AI Pair Programming Night

**Send:** Day after the workshop (Sunday morning, 10 AM)
**Subject Line:** The bugs are dead. Here are all the techniques we used.
**Preview Text:** Every debugging pattern, code review prompt, and refactoring workflow from last night -- plus the full handout.

---

Hey {{firstName}},

Last night we squashed bugs, reviewed codebases, and refactored legacy code -- all live, all real, all with AI pair programming techniques you can use starting tomorrow.

Here's your complete recap.

---

## What Happened Last Night

- **Advanced Prompting Patterns:** You learned why "fix the bug" fails and why the 5-step debug protocol works. The difference is specificity: symptoms, ruled-out causes, and focused hypotheses.
- **Live Debugging:** We took real bugs from attendees -- race conditions, API failures, state management nightmares -- and resolved them on stage using Claude Code. Every fix included a regression test.
- **Code Review Automation:** You now have prompts that catch security vulnerabilities, performance issues, and architectural problems before they reach code review.
- **Legacy Refactoring:** The test-first approach (write tests for existing behavior, then refactor, then verify) takes the fear out of touching old code.

---

## All Resources from the Workshop

- **Slide deck:** [Link to slides]
- **Handout / Cheat Sheet:** [Link to handout PDF] -- the complete reference for every technique
- **Example code repo:** [Link to GitHub] -- all the demo projects and bug examples
- **5-Step Debug Protocol (one-pager):** [Link to protocol PDF]

---

## The 5-Step Debug Protocol (Quick Reference)

Use this every time you hit a bug:

| Step | Prompt Pattern |
|------|---------------|
| 1. REPRODUCE | "I'm seeing [exact error] when I [steps]. Here is the stack trace: [paste]" |
| 2. ISOLATE | "I've already checked [X] and [Y]. The issue is not in [Z]. Focus on [area]." |
| 3. HYPOTHESIZE | "Given what you see, what are the top 3 most likely root causes?" |
| 4. FIX | "Implement the fix for [chosen hypothesis]. Explain what was wrong." |
| 5. VERIFY | "Write a test that would have caught this bug. Then run all existing tests." |

---

## Your Homework: The Monday Morning Challenge

### Challenge 1: Pre-Commit Review
Before your next PR, run this in your project:
```
claude "Review my staged changes (git diff --staged). Check for bugs, security issues, performance problems, and missing tests. Format as a code review."
```
Compare Claude's review to what your human reviewer finds. Share the results in Discord.

### Challenge 2: Debug Something
The next time you hit a bug at work, use the 5-step protocol instead of your usual approach. Time both methods. Post the time comparison in #show-and-tell.

### Challenge 3: Refactor One File
Pick the scariest file in your codebase. Have Claude write tests for its current behavior, then refactor it. Push the result if the tests pass.

---

## Feedback Survey

Your feedback shapes every future workshop. 2 minutes:

**[Take the Survey]({{survey_link}})**

---

## Up Next: Build Your Startup MVP in One Night

The next workshop is for builders and founders:

**"Build Your Startup MVP in One Night"** -- Walk out with a working prototype, not just a pitch deck. We combine Claude Code (for building), Manus AI (for market research), and Claude Cowork (for business docs) into one evening of maximum output.

**Date:** [Next workshop date]
**Where:** Turkish Brew
**Register:** [Registration link]

Whether you have a startup idea or just want to build something cool, this is the one.

---

## Stay Connected

| Platform | Link | What Happens There |
|----------|------|-------------------|
| **Discord** | [discord.gg/5Vev8Ur3HX](https://discord.gg/5Vev8Ur3HX) | Post debug wins, get help, share code |
| **Saturday Meetup** | [meetup.com/code-coffee-philly](https://meetup.com/code-coffee-philly) | Every Saturday 1pm at Turkish Brew |
| **Instagram** | [@philly_codes](https://instagram.com/philly_codes) | Event photos and highlights |
| **Substack** | [@codecoffeephilly](https://codecoffeephilly.substack.com) | Weekly newsletter |

---

## A Quote to End On

Derek Meegan, one of our community members: *"Code and Coffee Philadelphia is responsible for transforming my career. Not only are you surrounded by an awesome group of professionals and technologists, but the group is very encouraging and empowering for those who wish to contribute."*

That's what happened last night. Professionals helping each other get better. No gatekeeping, no judgment, just people who care about the craft.

Keep debugging. Keep building. See you Saturday.

-- The Code & Coffee Philadelphia Team

---

*Code & Coffee Philadelphia | codephilly.com | @philly_codes*
*Your Space to Build & Brew*
*Unsubscribe: {{unsubscribe_link}}*
