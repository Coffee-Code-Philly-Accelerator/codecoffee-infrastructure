import { useState } from "react";
import { Terminal, Code2, Rocket, GitBranch, FileCode, Globe, ChevronLeft, ChevronRight, Zap, Coffee, Star, CheckCircle, ArrowRight, Users, Clock } from "lucide-react";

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
    title: "Claude Code\nZero to Hero",
    subtitle: "Build a complete full-stack app in 2 hours without writing a single line of code manually",
    footer: "The Turkish Brew | 1444 N 7th St, Philadelphia",
    icon: Terminal,
  },
  {
    type: "agenda",
    label: "TONIGHT'S AGENDA",
    title: "What We'll Build Together",
    items: [
      { time: "0:00 - 0:30", text: "Intro + Installation + First Commands", icon: Terminal },
      { time: "0:30 - 0:50", text: "Your First Project: CLI App in 5 Minutes", icon: Code2 },
      { time: "0:50 - 1:15", text: "Multi-File Full-Stack App", icon: FileCode },
      { time: "1:15 - 1:35", text: "Git Integration + Custom Instructions", icon: GitBranch },
      { time: "1:35 - 1:55", text: "LIVE DEMO: Portfolio Site in 15 Min", icon: Rocket },
      { time: "1:55 - 2:30", text: "Q&A + Networking + Turkish Coffee", icon: Coffee },
    ],
  },
  {
    type: "stat",
    label: "THE REALITY CHECK",
    title: "AI Coding Has Changed Everything",
    stats: [
      { number: "10x", label: "Faster prototyping vs manual coding" },
      { number: "90%", label: "Less boilerplate you write yourself" },
      { number: "$0", label: "Cost of your first deployed app tonight" },
      { number: "2hrs", label: "From zero to deployed full-stack app" },
    ],
    footnote: "Source: Anthropic developer surveys, 2025-2026",
  },
  {
    type: "content",
    label: "STEP 1",
    title: "Installation in 60 Seconds",
    blocks: [
      { heading: "macOS / Linux", code: "npm install -g @anthropic-ai/claude-code" },
      { heading: "Verify Install", code: "claude --version" },
      { heading: "First Launch", code: "claude" },
      { heading: "Authenticate", text: "Sign in with your Anthropic account (Max plan or standalone). Claude Code runs in your terminal and reads/writes files directly." },
    ],
    tip: "Already have Node.js? Installation takes under 30 seconds. We'll help anyone who needs Node first.",
  },
  {
    type: "content",
    label: "STEP 2",
    title: "Your First Conversation",
    blocks: [
      { heading: "Start a Project", code: 'mkdir my-first-app && cd my-first-app && claude' },
      { heading: "Tell Claude What to Build", code: '"Create a Node.js CLI todo app with add, list, complete, and delete commands. Use a JSON file for storage."' },
      { heading: "Watch the Magic", text: "Claude reads your directory, creates files, writes code, and tests it -- all autonomously. You approve each step." },
      { heading: "Run It", code: "node index.js add \"Learn Claude Code\"" },
    ],
    tip: "Claude Code operates in your actual terminal. It reads, writes, and executes -- no copy-paste from a chat window.",
  },
  {
    type: "twoCol",
    label: "HOW IT WORKS",
    title: "Claude Code vs ChatGPT / Copilot",
    left: {
      heading: "Claude Code",
      items: [
        "Runs in YOUR terminal",
        "Reads & writes YOUR files directly",
        "Executes commands & tests",
        "Understands your full project",
        "Git commits, deploys, debugs",
        "Multi-file refactoring",
      ],
    },
    right: {
      heading: "Chat-Based AI",
      items: [
        "Runs in a browser tab",
        "You copy-paste snippets",
        "You run everything manually",
        "Sees only what you paste",
        "No file system access",
        "One file at a time",
      ],
    },
  },
  {
    type: "content",
    label: "STEP 3",
    title: "Multi-File Full-Stack App",
    blocks: [
      { heading: "The Prompt", code: '"Build a full-stack expense tracker with React frontend, Express API, and SQLite database. Include user auth, CRUD for expenses, and a dashboard with charts."' },
      { heading: "What Claude Creates", text: "15+ files: package.json, server routes, database schema, React components, auth middleware, CSS, and configuration -- all wired together and working." },
      { heading: "Iterate Naturally", code: '"Add a pie chart showing expenses by category. Make the mobile layout better. Add dark mode toggle."' },
    ],
    tip: "Claude understands relationships between files. Change a database schema and it updates the API routes AND the frontend automatically.",
  },
  {
    type: "content",
    label: "STEP 4",
    title: "Git Integration + Version Control",
    blocks: [
      { heading: "Initialize & Commit", code: '"Initialize a git repo, create a .gitignore for Node, and make an initial commit with a descriptive message."' },
      { heading: "Feature Branches", code: '"Create a feature branch called add-dark-mode, implement dark mode, and commit with a conventional commit message."' },
      { heading: "Code Review", code: '"Review the diff of my last 3 commits and suggest improvements."' },
      { heading: "Why This Matters", text: "Professional git workflow from day one. No more \"initial commit\" with 500 files. Claude writes meaningful commit messages." },
    ],
    tip: "Claude Code is the best way to learn git. It explains what each command does while running it for you.",
  },
  {
    type: "content",
    label: "STEP 5",
    title: "Custom Instructions = Superpowers",
    blocks: [
      { heading: "Create CLAUDE.md", code: '"Create a CLAUDE.md file that tells you to: use TypeScript, follow Airbnb style guide, write tests for every function, use descriptive variable names, and add JSDoc comments."' },
      { heading: "Project Memory", text: "CLAUDE.md persists across sessions. Every time you start Claude Code in this directory, it reads your preferences first." },
      { heading: "Team Standards", code: '"Update CLAUDE.md to enforce our team conventions: React functional components only, Tailwind CSS, Zustand for state management, Vitest for testing."' },
    ],
    tip: "CLAUDE.md is like pair programming with a senior dev who never forgets your team's conventions.",
  },
  {
    type: "demo",
    label: "LIVE DEMO",
    title: "Portfolio Site in 15 Minutes",
    steps: [
      "Create new project directory",
      "Prompt: \"Build a personal portfolio with Next.js, dark theme, sections for About, Projects, Blog, and Contact\"",
      "Watch Claude scaffold 20+ files",
      "Iterate: \"Add animations, make the hero section more dramatic, add a project filtering system\"",
      "Prompt: \"Set up deployment to Vercel with environment variables\"",
      "Deploy LIVE in front of everyone",
    ],
    callout: "Every attendee will follow along and leave with THEIR OWN deployed portfolio site",
  },
  {
    type: "checklist",
    label: "CHEAT SHEET",
    title: "Essential Claude Code Patterns",
    items: [
      { cmd: "claude", desc: "Start interactive mode in current directory" },
      { cmd: 'claude "do something"', desc: "One-shot command without entering interactive mode" },
      { cmd: "/init", desc: "Generate a CLAUDE.md for the current project" },
      { cmd: "/cost", desc: "Show token usage and cost for current session" },
      { cmd: "/clear", desc: "Clear conversation history (start fresh)" },
      { cmd: "/compact", desc: "Compress conversation to save context window" },
      { cmd: "Shift+Tab", desc: "Toggle between single-line and multi-line input" },
      { cmd: "#", desc: "Add a comment/note without Claude responding" },
    ],
  },
  {
    type: "twoCol",
    label: "LEVEL UP",
    title: "Beginner vs Power User",
    left: {
      heading: "Beginner Prompts",
      items: [
        "\"Make a website\"",
        "\"Fix the bug\"",
        "\"Add a button\"",
        "\"Make it look better\"",
      ],
    },
    right: {
      heading: "Power User Prompts",
      items: [
        "\"Build a Next.js app with App Router, Tailwind, and Prisma. Include auth with NextAuth.\"",
        "\"The /api/users endpoint returns 500 when email contains +. Add input sanitization and a test.\"",
        "\"Add a CTA button with hover animation that matches our brand. Use the accent color from globals.css.\"",
        "\"Redesign the dashboard using a Bento grid layout. Reference the Vercel dashboard for inspiration.\"",
      ],
    },
  },
  {
    type: "stat",
    label: "WHAT YOU'RE LEAVING WITH",
    title: "Tonight's Takeaways",
    stats: [
      { number: "1", label: "Deployed portfolio website (yours to keep)" },
      { number: "5+", label: "Claude Code patterns memorized" },
      { number: "100x", label: "Faster prototyping starting Monday" },
      { number: "3,500+", label: "Community members to build with" },
    ],
    footnote: "Plus a handout with every command, resource, and homework assignment",
  },
  {
    type: "cta",
    label: "NEXT STEPS",
    title: "Keep Building With Us",
    items: [
      { text: "Next Workshop: AI Pair Programming Night", sub: "Bring your hardest bug -- we fix it live with Claude Code" },
      { text: "Claude Code Saturdays", sub: "Every Saturday 1pm at Turkish Brew -- drop in anytime" },
      { text: "Join Our Discord", sub: "discord.gg/5Vev8Ur3HX -- 3,500+ members helping each other" },
      { text: "Founder Fridays at Pennovation", sub: "Building a startup? Co-work with other founders every Friday" },
    ],
    links: { meetup: "meetup.com/code-coffee-philly", discord: "discord.gg/5Vev8Ur3HX", web: "codephilly.com" },
  },
  {
    type: "closing",
    label: "CODE & COFFEE PHILADELPHIA",
    title: "Thank You",
    subtitle: "\"Philadelphia does more with less.\"\n-- Tony Siu, Founder",
    footer: "Your Space to Build & Brew | codephilly.com | @philly_codes",
    icon: Coffee,
  },
];

export default function ClaudeCodeZeroToHeroSlides() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  const total = slides.length;

  const nav = (dir) => setCurrent((p) => Math.max(0, Math.min(total - 1, p + dir)));

  const handleKey = (e) => {
    if (e.key === "ArrowRight" || e.key === " ") nav(1);
    if (e.key === "ArrowLeft") nav(-1);
  };

  const base = {
    width: "100vw",
    height: "100vh",
    background: BRAND.bg,
    backgroundImage: `radial-gradient(ellipse at 50% 0%, ${BRAND.accentGlow} 0%, transparent 70%)`,
    color: BRAND.text,
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    flexDirection: "column",
    outline: "none",
    overflow: "hidden",
    position: "relative",
  };

  const labelStyle = {
    fontFamily: "'Space Mono', monospace",
    fontSize: "11px",
    letterSpacing: "4px",
    textTransform: "uppercase",
    color: BRAND.accent,
    marginBottom: "16px",
  };

  const h1Style = {
    fontFamily: "'Instrument Serif', Georgia, serif",
    fontStyle: "italic",
    fontSize: "clamp(36px, 5vw, 64px)",
    lineHeight: 1.1,
    margin: "0 0 24px 0",
    fontWeight: 400,
    whiteSpace: "pre-line",
  };

  const cardStyle = {
    background: BRAND.bgCard,
    border: `1px solid ${BRAND.border}`,
    borderRadius: "14px",
    padding: "20px 24px",
  };

  const codeStyle = {
    fontFamily: "'Space Mono', monospace",
    fontSize: "14px",
    background: "rgba(232,145,58,0.08)",
    border: `1px solid ${BRAND.borderHover}`,
    borderRadius: "8px",
    padding: "12px 16px",
    color: BRAND.accent,
    wordBreak: "break-all",
  };

  const counter = {
    position: "absolute",
    bottom: "24px",
    right: "32px",
    fontFamily: "'Space Mono', monospace",
    fontSize: "13px",
    color: BRAND.textMuted,
  };

  const navBtn = (dir) => ({
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    [dir === -1 ? "left" : "right"]: "16px",
    background: "rgba(245,240,235,0.06)",
    border: `1px solid ${BRAND.border}`,
    borderRadius: "50%",
    width: "44px",
    height: "44px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: BRAND.textMuted,
    transition: "all 0.2s",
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
            <p style={{ fontSize: "20px", color: BRAND.textMuted, maxWidth: "600px", lineHeight: 1.8, whiteSpace: "pre-line" }}>{slide.subtitle}</p>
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
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: BRAND.textMuted, marginTop: "8px" }}>{s.label}</div>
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
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "14px", color: BRAND.accent, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>{b.heading}</div>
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
                  <code style={{ fontFamily: "'Space Mono', monospace", fontSize: "14px", color: BRAND.accent }}>{item.cmd}</code>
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
              {Object.entries(slide.links).map(([k, v]) => (
                <span key={k}>{v}</span>
              ))}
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
      {current > 0 && (
        <button style={navBtn(-1)} onClick={() => nav(-1)} aria-label="Previous slide">
          <ChevronLeft size={22} />
        </button>
      )}
      {current < total - 1 && (
        <button style={navBtn(1)} onClick={() => nav(1)} aria-label="Next slide">
          <ChevronRight size={22} />
        </button>
      )}
      <div style={counter}>
        {current + 1} / {total}
      </div>
    </div>
  );
}
