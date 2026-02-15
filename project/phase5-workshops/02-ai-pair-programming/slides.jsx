import { useState } from "react";
import { Bug, Code2, RefreshCw, GitPullRequest, Search, Shield, ChevronLeft, ChevronRight, Coffee, Zap, CheckCircle, ArrowRight, Terminal, Wrench, Brain, Layers } from "lucide-react";

const BRAND = {
  bg: "#0A0A0A",
  bgCard: "#111111",
  text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)",
  textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A",
  accentDark: "#C4722C",
  accentGlow: "rgba(232,145,58,0.08)",
  border: "rgba(245,240,235,0.06)",
  borderHover: "rgba(232,145,58,0.25)",
};

const slides = [
  {
    type: "title",
    label: "CODE & COFFEE PHILADELPHIA",
    title: "AI Pair\nProgramming Night",
    subtitle: "Bring your toughest bug -- we'll fix it with AI in real-time",
    footer: "The Turkish Brew | 1444 N 7th St, Philadelphia",
    icon: Bug,
  },
  {
    type: "agenda",
    label: "TONIGHT'S PLAN",
    title: "From Stuck to Shipped",
    items: [
      { time: "0:00 - 0:20", text: "Advanced Claude Code Patterns", icon: Brain },
      { time: "0:20 - 0:50", text: "AI Debugging Masterclass", icon: Bug },
      { time: "0:50 - 1:15", text: "Automated Code Review", icon: Search },
      { time: "1:15 - 1:45", text: "Refactoring Legacy Code with AI", icon: RefreshCw },
      { time: "1:45 - 2:10", text: "Live Bug Fixing: YOUR Bugs, Solved", icon: Wrench },
      { time: "2:10 - 2:30", text: "Q&A + Networking + Turkish Coffee", icon: Coffee },
    ],
  },
  {
    type: "stat",
    label: "THE PRODUCTIVITY GAP",
    title: "Most Developers Underuse AI by 80%",
    stats: [
      { number: "73%", label: "Of devs use AI for autocomplete only" },
      { number: "4hrs", label: "Average time lost per week to debugging" },
      { number: "60%", label: "Of code review comments are pattern-based" },
      { number: "$150K", label: "Annual cost of one dev's debugging time" },
    ],
    footnote: "Sources: GitHub Developer Survey 2025, Stack Overflow Annual Survey",
  },
  {
    type: "content",
    label: "ADVANCED PATTERN 1",
    title: "The Surgical Debugger",
    blocks: [
      { heading: "The Naive Approach", code: '"Fix the bug"' },
      { heading: "The Expert Approach", code: '"I\'m seeing a TypeError: Cannot read property \'map\' of undefined in UserList.jsx line 42. The API call in useEffect returns data correctly (I verified in Network tab), but the state update seems to lose the array. Check the state initialization, the useEffect dependency array, and any race conditions between the fetch and render."' },
      { heading: "Why This Works", text: "You give Claude the symptoms, what you've already ruled out, and where to focus. It skips the obvious suggestions and goes straight to the real issue." },
    ],
    tip: "The more context you give Claude, the more surgical its fix. Include error messages verbatim, steps to reproduce, and what you've already tried.",
  },
  {
    type: "content",
    label: "ADVANCED PATTERN 2",
    title: "The Full-Codebase Reviewer",
    blocks: [
      { heading: "Security Audit", code: '"Review every file in this project for security vulnerabilities. Check for: SQL injection, XSS, exposed secrets, insecure auth, missing input validation. Rank issues by severity and provide specific fixes."' },
      { heading: "Performance Audit", code: '"Analyze this codebase for performance issues. Check for: N+1 queries, unnecessary re-renders, missing memoization, unoptimized images, bundle size issues. Show me the impact of each fix."' },
      { heading: "Architecture Review", code: '"Review the architecture of this project. Identify: tight coupling, missing abstractions, inconsistent patterns, scalability bottlenecks. Suggest refactors with before/after examples."' },
    ],
    tip: "Claude Code reads your entire project. It finds issues across files that no linter can catch -- like an API route that trusts user input because the frontend validation doesn't cover a specific edge case.",
  },
  {
    type: "twoCol",
    label: "DEBUGGING FRAMEWORK",
    title: "The 5-Step AI Debug Protocol",
    left: {
      heading: "The Process",
      items: [
        "1. REPRODUCE: Paste the exact error + steps",
        "2. ISOLATE: Tell Claude what you've ruled out",
        "3. HYPOTHESIZE: Ask Claude for top 3 theories",
        "4. FIX: Have Claude implement the most likely fix",
        "5. VERIFY: Ask Claude to write a test that prevents regression",
      ],
    },
    right: {
      heading: "Example Prompt",
      items: [
        "\"The checkout flow fails on the payment step.\"",
        "\"Error: Stripe returns 'card_declined' even with test cards.\"",
        "\"The Stripe dashboard shows no failed charges.\"",
        "\"I've verified the API keys are correct.\"",
        "\"Check the request payload format and Stripe SDK version.\"",
      ],
    },
  },
  {
    type: "content",
    label: "ADVANCED PATTERN 3",
    title: "Refactoring Legacy Code",
    blocks: [
      { heading: "Step 1: Understand", code: '"Read all files in /src/legacy/ and explain what this code does. Create a dependency map showing which files import from which."' },
      { heading: "Step 2: Test First", code: '"Write comprehensive tests for the existing behavior in /src/legacy/userService.js. Don\'t change the implementation -- just capture what it currently does so we know if refactoring breaks anything."' },
      { heading: "Step 3: Refactor", code: '"Refactor /src/legacy/userService.js to: extract database queries into a repository layer, add proper error handling, replace callbacks with async/await, and add TypeScript types. Keep all existing tests passing."' },
      { heading: "Step 4: Verify", code: '"Run all tests. If any fail, fix the implementation to match the original behavior. Then add new tests for edge cases we missed."' },
    ],
    tip: "Always write tests BEFORE refactoring. Claude can capture existing behavior even when the code is messy, giving you a safety net for changes.",
  },
  {
    type: "demo",
    label: "LIVE SESSION",
    title: "We Fix YOUR Bugs",
    steps: [
      "Attendees volunteer their toughest bug (Slack/Discord or screen share)",
      "We read the error together on the projector",
      "Apply the 5-Step Debug Protocol live",
      "Claude Code identifies the root cause",
      "We implement the fix in real-time",
      "Write a regression test so it never happens again",
    ],
    callout: "This is not scripted. Real bugs. Real code. Real fixes. Bring your worst.",
  },
  {
    type: "content",
    label: "ADVANCED PATTERN 4",
    title: "AI-Powered Code Review",
    blocks: [
      { heading: "Pre-Commit Review", code: '"Review my staged changes (git diff --staged). Check for: bugs, security issues, performance problems, style inconsistencies, missing tests. Format as a code review with APPROVE, REQUEST CHANGES, or COMMENT."' },
      { heading: "PR Description Generator", code: '"Look at all commits on this branch vs main. Write a pull request description with: summary of changes, motivation, testing done, and any migration steps needed."' },
      { heading: "Team Onboarding", code: '"A new developer is joining our team tomorrow. Generate an onboarding document that explains: project architecture, key files to understand first, development workflow, common gotchas, and how to run the project locally."' },
    ],
    tip: "Run Claude Code review before every PR. It catches the 60% of issues that are pattern-based, freeing human reviewers to focus on logic and design.",
  },
  {
    type: "checklist",
    label: "CHEAT SHEET",
    title: "Advanced Claude Code Techniques",
    items: [
      { cmd: "claude --continue", desc: "Resume your last conversation" },
      { cmd: "claude --resume", desc: "Pick from recent conversations" },
      { cmd: 'claude -p "prompt"', desc: "Print mode: output only, no interactivity" },
      { cmd: "cat file.log | claude -p \"explain\"", desc: "Pipe files/logs directly to Claude" },
      { cmd: "/compact [instructions]", desc: "Compress context with custom focus" },
      { cmd: "CLAUDE.md", desc: "Project-level persistent instructions" },
      { cmd: "~/.claude/CLAUDE.md", desc: "Global instructions for ALL projects" },
      { cmd: "Multi-turn debugging", desc: "Keep the session open across multiple fix attempts" },
    ],
  },
  {
    type: "twoCol",
    label: "REAL-WORLD PATTERNS",
    title: "Monday Morning Playbook",
    left: {
      heading: "At Work This Week",
      items: [
        "Pre-commit code review on every PR",
        "Debug that flaky test with full error context",
        "Generate API documentation from code",
        "Refactor that module everyone is afraid to touch",
        "Write missing tests for legacy code",
      ],
    },
    right: {
      heading: "For Side Projects",
      items: [
        "Full security audit of your app",
        "Performance optimization pass",
        "Add TypeScript to a JavaScript project",
        "Modernize a project from 2 years ago",
        "Generate a README and contribution guide",
      ],
    },
  },
  {
    type: "stat",
    label: "WHAT YOU'RE LEAVING WITH",
    title: "Tonight's Takeaways",
    stats: [
      { number: "5", label: "Advanced debugging patterns" },
      { number: "3", label: "Code review workflows" },
      { number: "1", label: "Legacy refactoring playbook" },
      { number: "100%", label: "Usable at work Monday morning" },
    ],
    footnote: "Plus the handout with every command, pattern, and workflow we covered",
  },
  {
    type: "cta",
    label: "NEXT STEPS",
    title: "Keep Leveling Up",
    items: [
      { text: "Next: Build Your Startup MVP in One Night", sub: "Walk out with a working prototype, not just a pitch deck" },
      { text: "Saturday Meetups at Turkish Brew", sub: "Every Saturday 1pm -- bring your laptop and build" },
      { text: "Discord: Share Your Debug Wins", sub: "discord.gg/5Vev8Ur3HX -- post in #show-and-tell" },
      { text: "Founder Friday at Pennovation", sub: "All-day coworking for builders and founders" },
    ],
    links: { meetup: "meetup.com/code-coffee-philly", discord: "discord.gg/5Vev8Ur3HX", web: "codephilly.com" },
  },
  {
    type: "closing",
    label: "CODE & COFFEE PHILADELPHIA",
    title: "Thank You",
    subtitle: "\"Code & Coffee is the only community that provides a space to sit down, laptops out, and share what we're working on in detail.\"\n-- Christian Iosif",
    footer: "Your Space to Build & Brew | codephilly.com | @philly_codes",
    icon: Coffee,
  },
];

export default function AIPairProgrammingSlides() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;
  const slide = slides[current];

  const nav = (dir) => setCurrent((p) => Math.max(0, Math.min(total - 1, p + dir)));
  const handleKey = (e) => {
    if (e.key === "ArrowRight" || e.key === " ") nav(1);
    if (e.key === "ArrowLeft") nav(-1);
  };

  const base = {
    width: "100vw", height: "100vh", background: BRAND.bg,
    backgroundImage: `radial-gradient(ellipse at 50% 0%, ${BRAND.accentGlow} 0%, transparent 70%)`,
    color: BRAND.text, fontFamily: "'DM Sans', sans-serif",
    display: "flex", flexDirection: "column", outline: "none", overflow: "hidden", position: "relative",
  };

  const labelStyle = { fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "16px" };
  const h1Style = { fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.1, margin: "0 0 24px 0", fontWeight: 400, whiteSpace: "pre-line" };
  const cardStyle = { background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: "14px", padding: "20px 24px" };
  const codeStyle = { fontFamily: "'Space Mono', monospace", fontSize: "13px", background: "rgba(232,145,58,0.08)", border: `1px solid ${BRAND.borderHover}`, borderRadius: "8px", padding: "12px 16px", color: BRAND.accent, wordBreak: "break-all", whiteSpace: "pre-wrap" };
  const counter = { position: "absolute", bottom: "24px", right: "32px", fontFamily: "'Space Mono', monospace", fontSize: "13px", color: BRAND.textMuted };
  const navBtn = (dir) => ({
    position: "absolute", top: "50%", transform: "translateY(-50%)",
    [dir === -1 ? "left" : "right"]: "16px",
    background: "rgba(245,240,235,0.06)", border: `1px solid ${BRAND.border}`, borderRadius: "50%",
    width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: BRAND.textMuted,
  });

  const renderSlide = () => {
    const Icon = slide.icon;
    switch (slide.type) {
      case "title":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 64px" }}>
            <div style={labelStyle}>{slide.label}</div>
            {Icon && <Icon size={56} color={BRAND.accent} style={{ marginBottom: "24px" }} />}
            <h1 style={h1Style}>{slide.title}</h1>
            <p style={{ fontSize: "20px", color: BRAND.textMuted, maxWidth: "700px", lineHeight: 1.6 }}>{slide.subtitle}</p>
            <div style={{ marginTop: "40px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, letterSpacing: "2px" }}>{slide.footer}</div>
          </div>
        );
      case "closing":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 64px" }}>
            <div style={labelStyle}>{slide.label}</div>
            {Icon && <Icon size={56} color={BRAND.accent} style={{ marginBottom: "24px" }} />}
            <h1 style={{ ...h1Style, fontSize: "clamp(48px, 6vw, 80px)" }}>{slide.title}</h1>
            <p style={{ fontSize: "18px", color: BRAND.textMuted, maxWidth: "600px", lineHeight: 1.8, whiteSpace: "pre-line", fontStyle: "italic" }}>{slide.subtitle}</p>
            <div style={{ marginTop: "40px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, letterSpacing: "2px" }}>{slide.footer}</div>
          </div>
        );
      case "agenda":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
            <div style={labelStyle}>{slide.label}</div>
            <h1 style={{ ...h1Style, fontSize: "clamp(32px, 4vw, 48px)" }}>{slide.title}</h1>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "800px" }}>
              {slide.items.map((item, i) => {
                const ItemIcon = item.icon;
                return (
                  <div key={i} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: "16px" }}>
                    <ItemIcon size={22} color={BRAND.accent} />
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", color: BRAND.accent, minWidth: "120px" }}>{item.time}</span>
                    <span style={{ fontSize: "16px" }}>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "stat":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 80px" }}>
            <div style={labelStyle}>{slide.label}</div>
            <h1 style={{ ...h1Style, fontSize: "clamp(32px, 4vw, 48px)" }}>{slide.title}</h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px", maxWidth: "900px", width: "100%", marginTop: "16px" }}>
              {slide.stats.map((s, i) => (
                <div key={i} style={{ ...cardStyle, textAlign: "center" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "42px", fontWeight: 700, color: BRAND.accent }}>{s.number}</div>
                  <div style={{ fontSize: "14px", color: BRAND.textMuted, marginTop: "8px" }}>{s.label}</div>
                </div>
              ))}
            </div>
            {slide.footnote && <div style={{ marginTop: "24px", fontSize: "12px", color: BRAND.textFaint }}>{slide.footnote}</div>}
          </div>
        );
      case "content":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
            <div style={labelStyle}>{slide.label}</div>
            <h1 style={{ ...h1Style, fontSize: "clamp(28px, 3.5vw, 44px)" }}>{slide.title}</h1>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "850px" }}>
              {slide.blocks.map((b, i) => (
                <div key={i} style={cardStyle}>
                  <div style={{ fontWeight: 700, fontSize: "14px", color: BRAND.accent, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>{b.heading}</div>
                  {b.code && <div style={codeStyle}>{b.code}</div>}
                  {b.text && <div style={{ fontSize: "15px", color: BRAND.textMuted, lineHeight: 1.6 }}>{b.text}</div>}
                </div>
              ))}
            </div>
            {slide.tip && (
              <div style={{ marginTop: "16px", padding: "12px 20px", background: "rgba(232,145,58,0.06)", borderLeft: `3px solid ${BRAND.accent}`, borderRadius: "0 8px 8px 0", fontSize: "14px", color: BRAND.textMuted, maxWidth: "850px" }}>
                <strong style={{ color: BRAND.accent }}>TIP: </strong>{slide.tip}
              </div>
            )}
          </div>
        );
      case "twoCol":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
            <div style={labelStyle}>{slide.label}</div>
            <h1 style={{ ...h1Style, fontSize: "clamp(28px, 3.5vw, 44px)" }}>{slide.title}</h1>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", maxWidth: "900px" }}>
              {[slide.left, slide.right].map((col, ci) => (
                <div key={ci} style={{ ...cardStyle, borderColor: ci === 0 ? BRAND.borderHover : BRAND.border }}>
                  <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "14px", color: ci === 0 ? BRAND.accent : BRAND.textMuted }}>{col.heading}</div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                    {col.items.map((item, ii) => (
                      <li key={ii} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: ci === 0 ? BRAND.text : BRAND.textMuted, lineHeight: 1.5 }}>
                        {ci === 0 ? <CheckCircle size={16} color={BRAND.accent} style={{ marginTop: "3px", flexShrink: 0 }} /> : <span style={{ color: BRAND.textFaint, flexShrink: 0 }}>--</span>}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case "demo":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 80px" }}>
            <div style={labelStyle}>{slide.label}</div>
            <h1 style={{ ...h1Style, fontSize: "clamp(32px, 4.5vw, 56px)" }}>{slide.title}</h1>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "700px", width: "100%", textAlign: "left" }}>
              {slide.steps.map((step, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: BRAND.accent, color: BRAND.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: "14px", flexShrink: 0 }}>{i + 1}</div>
                  <span style={{ fontSize: "16px", lineHeight: 1.5 }}>{step}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "32px", padding: "16px 32px", background: "rgba(232,145,58,0.1)", border: `2px solid ${BRAND.accent}`, borderRadius: "14px", fontSize: "16px", fontWeight: 600, color: BRAND.accent }}>{slide.callout}</div>
          </div>
        );
      case "checklist":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
            <div style={labelStyle}>{slide.label}</div>
            <h1 style={{ ...h1Style, fontSize: "clamp(28px, 3.5vw, 44px)" }}>{slide.title}</h1>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", maxWidth: "900px" }}>
              {slide.items.map((item, i) => (
                <div key={i} style={{ ...cardStyle, display: "flex", flexDirection: "column", gap: "4px" }}>
                  <code style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", color: BRAND.accent }}>{item.cmd}</code>
                  <span style={{ fontSize: "13px", color: BRAND.textMuted }}>{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "cta":
        return (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
            <div style={labelStyle}>{slide.label}</div>
            <h1 style={{ ...h1Style, fontSize: "clamp(32px, 4vw, 48px)" }}>{slide.title}</h1>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "700px" }}>
              {slide.items.map((item, i) => (
                <div key={i} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: "16px" }}>
                  <ArrowRight size={20} color={BRAND.accent} style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "16px" }}>{item.text}</div>
                    <div style={{ fontSize: "13px", color: BRAND.textMuted, marginTop: "4px" }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "24px", display: "flex", gap: "24px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint }}>
              {Object.entries(slide.links).map(([k, v]) => <span key={k}>{v}</span>)}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={base} tabIndex={0} onKeyDown={handleKey}>
      {renderSlide()}
      {current > 0 && <button style={navBtn(-1)} onClick={() => nav(-1)} aria-label="Previous"><ChevronLeft size={22} /></button>}
      {current < total - 1 && <button style={navBtn(1)} onClick={() => nav(1)} aria-label="Next"><ChevronRight size={22} /></button>}
      <div style={counter}>{current + 1} / {total}</div>
    </div>
  );
}
