# AI Pair Programming Night -- Participant Handout

**Code & Coffee Philadelphia** | codephilly.com | @philly_codes
**Workshop:** AI Pair Programming Night
**Venue:** The Turkish Brew, 1444 N 7th St, Philadelphia

---

## The 5-Step AI Debug Protocol

Use this framework every time you encounter a bug:

### Step 1: REPRODUCE
Give Claude the exact error with full context.
```
I'm seeing a [exact error message] when I [steps to reproduce].
Stack trace: [paste full trace]
Environment: [Node version, browser, OS]
```

### Step 2: ISOLATE
Tell Claude what you've already ruled out.
```
I've already checked:
- [X] is NOT the issue because [reason]
- [Y] works correctly (verified by [how])
- The problem is isolated to [area/file/function]
```

### Step 3: HYPOTHESIZE
Ask Claude for ranked theories.
```
Given everything above, what are the top 3 most likely root causes?
Explain the reasoning for each.
```

### Step 4: FIX
Have Claude implement the most likely fix.
```
Implement the fix for [chosen hypothesis].
Explain exactly what was wrong and why this fix resolves it.
```

### Step 5: VERIFY
Write a test that prevents regression.
```
Write a test that would have caught this bug before it shipped.
Then run all existing tests to make sure the fix doesn't break anything.
```

---

## Advanced Claude Code Commands

| Command | Purpose |
|---------|---------|
| `claude --continue` | Resume your last conversation |
| `claude --resume` | Pick from recent conversations |
| `claude -p "prompt"` | Print mode (output only, no interactive session) |
| `cat error.log \| claude -p "explain"` | Pipe files or logs directly to Claude |
| `/compact [focus]` | Compress context with custom focus area |
| `/clear` | Start fresh conversation |
| `/cost` | Check token usage |
| `Shift+Tab` | Multi-line input mode |

---

## Code Review Prompt Templates

### Pre-Commit Review (run before every PR)
```
Review my staged changes (git diff --staged). Check for:
- Bugs and logic errors
- Security vulnerabilities
- Performance issues
- Style inconsistencies with the rest of the codebase
- Missing error handling
- Missing tests

Format as a code review: APPROVE, REQUEST CHANGES, or COMMENT
for each issue. Include file paths and line numbers.
```

### Security Audit (run monthly)
```
Perform a security audit of this entire project. Check for:
- SQL injection / NoSQL injection
- Cross-site scripting (XSS)
- Cross-site request forgery (CSRF)
- Exposed secrets in code, config, or environment files
- Insecure dependencies (check package.json)
- Authentication bypasses
- Authorization gaps (routes missing auth middleware)
- Insecure data storage

Rank each issue: CRITICAL, HIGH, MEDIUM, LOW
Provide specific fixes for each.
```

### Performance Audit
```
Analyze this codebase for performance issues:
- N+1 database queries
- Unnecessary re-renders (React)
- Missing memoization / caching
- Unoptimized images or assets
- Bundle size issues
- Synchronous operations that should be async
- Memory leaks

For each issue, estimate the performance impact and provide
a specific fix with before/after code.
```

### PR Description Generator
```
Look at all commits on this branch compared to main
(git log main..HEAD and git diff main...HEAD).
Write a pull request description with:
- Summary of changes (2-3 sentences)
- Motivation (why these changes)
- What was tested
- Breaking changes (if any)
- Migration steps (if needed)
```

---

## Legacy Code Refactoring Playbook

### Phase 1: Understand
```
Read all files in [directory]. Explain what this code does.
Create a dependency map. Identify the files most in need
of refactoring and explain why.
```

### Phase 2: Test (BEFORE refactoring)
```
Write comprehensive tests for [file] that capture its
CURRENT behavior. Do NOT change the implementation.
Include edge cases, error paths, and integration points.
These tests are my safety net for refactoring.
```

### Phase 3: Refactor
```
Refactor [file] to:
- [specific improvement 1]
- [specific improvement 2]
- [specific improvement 3]
Keep ALL existing tests passing. Do not change behavior.
```

### Phase 4: Verify
```
Run all tests. If any fail, fix the implementation to
match original behavior. Then add tests for edge cases
we missed in Phase 2.
```

---

## Debugging Cheat Sheet by Error Type

### TypeError: Cannot read property 'X' of undefined
```
[Component/file] throws "TypeError: Cannot read property
'X' of undefined" on line [N]. The data comes from
[source]. Check: null initialization, async timing,
optional chaining, and data shape assumptions.
```

### 500 Internal Server Error
```
The [endpoint] returns 500. Server logs show: [log output].
The request payload is: [payload]. Check: input validation,
database query, error handling middleware, and environment
variables.
```

### Build / Compilation Errors
```bash
npm run build 2>&1 | claude -p "Explain each error and provide the specific file changes to fix them."
```

### Flaky Tests
```
This test passes sometimes and fails sometimes: [test name
in test file]. When it fails, the error is: [error].
Check for: race conditions, shared state between tests,
time-dependent logic, and external dependencies.
```

### Memory Leak
```
The Node.js process memory grows from [X]MB to [Y]MB over
[time period]. It doesn't return to baseline after GC.
Analyze event listeners, closures, caches without eviction,
and stream handling for potential leaks.
```

---

## This Week's Homework

### Challenge 1: Monday Morning Debug
Use the 5-step protocol on the first bug you encounter at work. Time the fix vs your usual approach. Share results in Discord #show-and-tell.

### Challenge 2: Pre-Commit Review Habit
Run the pre-commit review prompt before your next 3 pull requests. Note what Claude catches that you wouldn't have.

### Challenge 3: Legacy File Refactor
Pick the one file in your codebase everyone is afraid to touch. Apply the 4-phase refactoring playbook. Push the result if all tests pass.

---

## Resources

### Workshop Materials
- Slide deck: [Link]
- Demo repo (race condition bug): [Link]
- Demo repo (auth bypass): [Link]
- Demo repo (legacy Express app): [Link]

### Documentation
- Claude Code docs: docs.anthropic.com/claude-code
- Anthropic cookbook: github.com/anthropics/anthropic-cookbook

### Community
- Discord: discord.gg/5Vev8Ur3HX
- Meetup: meetup.com/code-coffee-philly
- Instagram: @philly_codes
- Website: codephilly.com
- Substack: @codecoffeephilly

### Next Workshop
**Build Your Startup MVP in One Night** -- Walk out with a working prototype. Combines Claude Code + Manus AI + Claude Cowork. Check Meetup for date.

### Weekly Events
- **Saturday Meetups** -- Every Saturday, 1 PM at Turkish Brew
- **Claude Code Saturdays** -- Hands-on AI coding sessions
- **LeetCode Wednesdays** -- Biweekly coding challenges
- **Founder Fridays** -- Pennovation Center, 10am-6pm

---

*"Philadelphia does more with less." -- Tony Siu, Founder*

*Code & Coffee Philadelphia | 3,500+ members | 204+ events | Your Space to Build & Brew*
