import { useState } from "react";
import { Bot, Download, MessageSquare, Shield, Settings, Plug, ChevronLeft, ChevronRight, Coffee, Zap, CheckCircle, ArrowRight, Server, Lock, Clock, Cpu, Workflow } from "lucide-react";

const BRAND = {
  bg: "#0A0A0A", bgCard: "#111111", text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)", textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A", accentDark: "#C4722C", accentGlow: "rgba(232,145,58,0.08)",
  border: "rgba(245,240,235,0.06)", borderHover: "rgba(232,145,58,0.25)",
};

const slides = [
  {
    type: "title",
    label: "CODE & COFFEE PHILADELPHIA",
    title: "OpenClaw: Your\nPersonal AI Agent",
    subtitle: "Set up a free, self-hosted AI agent that manages your calendar, messages, and tasks",
    footer: "The Turkish Brew | 1444 N 7th St, Philadelphia",
    icon: Bot,
  },
  {
    type: "agenda",
    label: "TONIGHT'S BUILD",
    title: "From Zero to Running Agent",
    items: [
      { time: "0:00 - 0:20", text: "What Is OpenClaw + Why Self-Host?", icon: Bot },
      { time: "0:20 - 0:45", text: "Installation + First Agent Setup", icon: Download },
      { time: "0:45 - 1:10", text: "Connect Messaging Platforms", icon: MessageSquare },
      { time: "1:10 - 1:35", text: "Custom Skills + Automations", icon: Settings },
      { time: "1:35 - 1:55", text: "Security + Privacy Best Practices", icon: Shield },
      { time: "1:55 - 2:30", text: "Q&A + Customization Help + Turkish Coffee", icon: Coffee },
    ],
  },
  {
    type: "stat",
    label: "THE COST COMPARISON",
    title: "Why Build Your Own AI Agent?",
    stats: [
      { number: "$0", label: "OpenClaw (self-hosted, forever free)" },
      { number: "$20", label: "ChatGPT Plus (per month, limited)" },
      { number: "$200", label: "Enterprise AI assistants (per month)" },
      { number: "100%", label: "Your data stays on YOUR machine" },
    ],
    footnote: "OpenClaw is open-source. You own it. You control it. No subscriptions. No data harvesting.",
  },
  {
    type: "content",
    label: "WHAT IS OPENCLAW",
    title: "An AI Agent You Actually Own",
    blocks: [
      { heading: "Not a Chatbot", text: "OpenClaw is an autonomous agent framework. It doesn't just answer questions -- it takes actions. It reads your messages, checks your calendar, creates tasks, sends responses, and manages workflows. All running on your own hardware." },
      { heading: "Open Source", text: "The entire codebase is public. You can inspect every line, modify anything, and contribute back. No black boxes, no hidden data collection, no surprise pricing changes." },
      { heading: "Platform Connections", text: "Connect OpenClaw to Telegram, Discord, Slack, email, calendar APIs, and more. It becomes the unified brain across all your communication channels." },
      { heading: "Custom Skills", text: "Write custom skills in Python or JavaScript. Want your agent to check stock prices? Summarize your email inbox? Track your GitHub notifications? Build it as a skill." },
    ],
  },
  {
    type: "content",
    label: "STEP 1",
    title: "Installation (15 minutes)",
    blocks: [
      { heading: "Prerequisites", code: "Python 3.10+ and pip (or Docker)" },
      { heading: "Clone the Repository", code: "git clone https://github.com/openclaw/openclaw.git\ncd openclaw" },
      { heading: "Install Dependencies", code: "pip install -r requirements.txt" },
      { heading: "Configure", code: "cp .env.example .env\n# Edit .env with your API keys and preferences" },
      { heading: "Launch", code: "python main.py\n# Your agent is now running locally" },
    ],
    tip: "Docker alternative: docker compose up -d -- one command, fully containerized, includes all dependencies.",
  },
  {
    type: "content",
    label: "STEP 2",
    title: "Connect Your Platforms",
    blocks: [
      { heading: "Telegram", code: "# In .env:\nTELEGRAM_BOT_TOKEN=your_bot_token\n# Get from @BotFather on Telegram" },
      { heading: "Discord", code: "# In .env:\nDISCORD_BOT_TOKEN=your_bot_token\n# Create at discord.com/developers" },
      { heading: "Slack", code: "# In .env:\nSLACK_BOT_TOKEN=xoxb-your-token\n# Create at api.slack.com/apps" },
      { heading: "Calendar (Google)", code: "# In .env:\nGOOGLE_CALENDAR_CREDENTIALS=path/to/credentials.json\n# From Google Cloud Console" },
    ],
    tip: "Start with ONE platform. Get it working perfectly, then add others. Telegram is the easiest to set up (under 5 minutes with @BotFather).",
  },
  {
    type: "twoCol",
    label: "WHAT IT CAN DO",
    title: "OpenClaw vs Commercial Alternatives",
    left: {
      heading: "OpenClaw (Free, Self-Hosted)",
      items: [
        "Runs on your machine -- data never leaves",
        "Unlimited messages and interactions",
        "Fully customizable skills and behaviors",
        "Connect to any platform via API",
        "No monthly subscription ever",
        "Community-driven development",
      ],
    },
    right: {
      heading: "Commercial AI Assistants",
      items: [
        "Data processed on company servers",
        "Usage limits and throttling",
        "Pre-built features only",
        "Limited platform integrations",
        "$20-200+ per month",
        "Features change without notice",
      ],
    },
  },
  {
    type: "content",
    label: "STEP 3",
    title: "Build Custom Skills",
    blocks: [
      { heading: "What's a Skill?", text: "A skill is a Python or JavaScript function that your agent can call. When someone messages your agent with a relevant request, it routes to the right skill and executes it." },
      { heading: "Example: Weather Skill", code: "# skills/weather.py\nasync def get_weather(city: str) -> str:\n    \"\"\"Get current weather for a city\"\"\"\n    response = await fetch_weather_api(city)\n    return f\"Weather in {city}: {response['temp']}F, {response['condition']}\"" },
      { heading: "Example: Daily Briefing", code: "# skills/briefing.py\nasync def daily_briefing() -> str:\n    \"\"\"Generate a morning briefing\"\"\"\n    calendar = await get_today_events()\n    weather = await get_weather(\"Philadelphia\")\n    tasks = await get_pending_tasks()\n    return format_briefing(calendar, weather, tasks)" },
    ],
    tip: "Start with simple skills (weather, reminders, quick lookups). Each skill is just a function. If you can write a function, you can build a skill.",
  },
  {
    type: "demo",
    label: "LIVE DEMO",
    title: "Your Agent in Action",
    steps: [
      "Install OpenClaw from scratch (clone + install + configure)",
      "Connect to Telegram: create bot, get token, link to OpenClaw",
      "Send first message: \"What can you do?\" -- agent responds",
      "Add weather skill: agent now answers weather questions",
      "Add daily briefing: schedule a morning summary at 8 AM",
      "Everyone sets up THEIR OWN agent on their laptop",
    ],
    callout: "Every attendee leaves with a running OpenClaw instance connected to at least one platform",
  },
  {
    type: "content",
    label: "SECURITY",
    title: "Lock Down Your Agent",
    blocks: [
      { heading: "API Key Management", text: "Never hardcode API keys. Use .env files, add .env to .gitignore, and rotate keys regularly. OpenClaw's default config handles this correctly -- don't override it." },
      { heading: "Network Security", text: "Run behind a firewall. If exposing to the internet (for webhooks), use HTTPS with proper certificates. Consider Cloudflare Tunnel for secure exposure without port forwarding." },
      { heading: "Permission Scoping", text: "Give your agent the minimum permissions needed. A Telegram bot doesn't need admin access. A calendar reader doesn't need write access. Principle of least privilege." },
      { heading: "Data at Rest", text: "OpenClaw stores conversation history locally. Encrypt your disk. Use strong passwords. If running on a VPS, choose a reputable provider with disk encryption." },
    ],
    tip: "Self-hosting means YOU are responsible for security. The tradeoff for privacy and control is that you must handle patching, backups, and access control yourself.",
  },
  {
    type: "checklist",
    label: "SKILL IDEAS",
    title: "Skills to Build This Week",
    items: [
      { cmd: "Morning Briefing", desc: "Calendar + weather + tasks + news summary at 8 AM" },
      { cmd: "GitHub Watcher", desc: "Notify you of new issues, PRs, and mentions" },
      { cmd: "Expense Logger", desc: "Text your agent a receipt photo, it logs the expense" },
      { cmd: "Meeting Prep", desc: "Summarize attendees' LinkedIn profiles before meetings" },
      { cmd: "Code Reviewer", desc: "Pipe git diffs to your agent for quick reviews" },
      { cmd: "Standup Writer", desc: "Auto-generate daily standup from your git commits" },
      { cmd: "News Digest", desc: "Curated tech news summary delivered to Telegram" },
      { cmd: "Reminder System", desc: "Natural language reminders: 'remind me to call John at 3pm'" },
    ],
  },
  {
    type: "stat",
    label: "WHAT YOU'RE LEAVING WITH",
    title: "Tonight's Deliverables",
    stats: [
      { number: "1", label: "Running OpenClaw instance on your machine" },
      { number: "1+", label: "Connected messaging platform" },
      { number: "2+", label: "Custom skills installed and working" },
      { number: "$0", label: "Monthly cost (forever)" },
    ],
    footnote: "Plus the handout with setup instructions, skill templates, and security checklist",
  },
  {
    type: "cta",
    label: "NEXT STEPS",
    title: "Extend Your Agent",
    items: [
      { text: "Next Workshop: Claude Cowork Automation", sub: "Automate spreadsheets, presentations, and file management" },
      { text: "Saturday Meetups at Turkish Brew", sub: "Every Saturday 1pm -- bring your agent questions" },
      { text: "Discord: #ai-tools Channel", sub: "discord.gg/5Vev8Ur3HX -- share your custom skills" },
      { text: "OpenClaw GitHub Community", sub: "Contribute skills back to the open-source project" },
    ],
    links: { meetup: "meetup.com/code-coffee-philly", discord: "discord.gg/5Vev8Ur3HX", web: "codephilly.com" },
  },
  {
    type: "closing",
    label: "CODE & COFFEE PHILADELPHIA",
    title: "Thank You",
    subtitle: "\"AI training, job hunting help, and entrepreneurial funding resources are something the current tech scene is missing.\"\n-- Jason Cox, Community Member",
    footer: "Your Space to Build & Brew | codephilly.com | @philly_codes",
    icon: Coffee,
  },
];

export default function OpenClawSlides() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;
  const slide = slides[current];
  const nav = (dir) => setCurrent((p) => Math.max(0, Math.min(total - 1, p + dir)));
  const handleKey = (e) => { if (e.key === "ArrowRight" || e.key === " ") nav(1); if (e.key === "ArrowLeft") nav(-1); };

  const base = { width: "100vw", height: "100vh", background: BRAND.bg, backgroundImage: `radial-gradient(ellipse at 50% 0%, ${BRAND.accentGlow} 0%, transparent 70%)`, color: BRAND.text, fontFamily: "'DM Sans', sans-serif", display: "flex", flexDirection: "column", outline: "none", overflow: "hidden", position: "relative" };
  const labelStyle = { fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "16px" };
  const h1Style = { fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.1, margin: "0 0 24px 0", fontWeight: 400, whiteSpace: "pre-line" };
  const cardStyle = { background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: "14px", padding: "20px 24px" };
  const codeStyle = { fontFamily: "'Space Mono', monospace", fontSize: "13px", background: "rgba(232,145,58,0.08)", border: `1px solid ${BRAND.borderHover}`, borderRadius: "8px", padding: "12px 16px", color: BRAND.accent, wordBreak: "break-all", whiteSpace: "pre-wrap" };
  const counter = { position: "absolute", bottom: "24px", right: "32px", fontFamily: "'Space Mono', monospace", fontSize: "13px", color: BRAND.textMuted };
  const navBtn = (dir) => ({ position: "absolute", top: "50%", transform: "translateY(-50%)", [dir === -1 ? "left" : "right"]: "16px", background: "rgba(245,240,235,0.06)", border: `1px solid ${BRAND.border}`, borderRadius: "50%", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: BRAND.textMuted });

  const renderSlide = () => {
    const Icon = slide.icon;
    switch (slide.type) {
      case "title": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 64px" }}><div style={labelStyle}>{slide.label}</div>{Icon && <Icon size={56} color={BRAND.accent} style={{ marginBottom: "24px" }} />}<h1 style={h1Style}>{slide.title}</h1><p style={{ fontSize: "20px", color: BRAND.textMuted, maxWidth: "700px", lineHeight: 1.6 }}>{slide.subtitle}</p><div style={{ marginTop: "40px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, letterSpacing: "2px" }}>{slide.footer}</div></div>);
      case "closing": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 64px" }}><div style={labelStyle}>{slide.label}</div>{Icon && <Icon size={56} color={BRAND.accent} style={{ marginBottom: "24px" }} />}<h1 style={{ ...h1Style, fontSize: "clamp(48px, 6vw, 80px)" }}>{slide.title}</h1><p style={{ fontSize: "18px", color: BRAND.textMuted, maxWidth: "600px", lineHeight: 1.8, whiteSpace: "pre-line", fontStyle: "italic" }}>{slide.subtitle}</p><div style={{ marginTop: "40px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, letterSpacing: "2px" }}>{slide.footer}</div></div>);
      case "agenda": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}><div style={labelStyle}>{slide.label}</div><h1 style={{ ...h1Style, fontSize: "clamp(32px, 4vw, 48px)" }}>{slide.title}</h1><div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "800px" }}>{slide.items.map((item, i) => { const II = item.icon; return (<div key={i} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: "16px" }}><II size={22} color={BRAND.accent} /><span style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", color: BRAND.accent, minWidth: "120px" }}>{item.time}</span><span style={{ fontSize: "16px" }}>{item.text}</span></div>); })}</div></div>);
      case "stat": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 80px" }}><div style={labelStyle}>{slide.label}</div><h1 style={{ ...h1Style, fontSize: "clamp(32px, 4vw, 48px)" }}>{slide.title}</h1><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px", maxWidth: "900px", width: "100%", marginTop: "16px" }}>{slide.stats.map((s, i) => (<div key={i} style={{ ...cardStyle, textAlign: "center" }}><div style={{ fontFamily: "'Space Mono', monospace", fontSize: "42px", fontWeight: 700, color: BRAND.accent }}>{s.number}</div><div style={{ fontSize: "14px", color: BRAND.textMuted, marginTop: "8px" }}>{s.label}</div></div>))}</div>{slide.footnote && <div style={{ marginTop: "24px", fontSize: "12px", color: BRAND.textFaint }}>{slide.footnote}</div>}</div>);
      case "content": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}><div style={labelStyle}>{slide.label}</div><h1 style={{ ...h1Style, fontSize: "clamp(28px, 3.5vw, 44px)" }}>{slide.title}</h1><div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "850px" }}>{slide.blocks.map((b, i) => (<div key={i} style={cardStyle}><div style={{ fontWeight: 700, fontSize: "14px", color: BRAND.accent, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>{b.heading}</div>{b.code && <div style={codeStyle}>{b.code}</div>}{b.text && <div style={{ fontSize: "15px", color: BRAND.textMuted, lineHeight: 1.6 }}>{b.text}</div>}</div>))}</div>{slide.tip && <div style={{ marginTop: "16px", padding: "12px 20px", background: "rgba(232,145,58,0.06)", borderLeft: `3px solid ${BRAND.accent}`, borderRadius: "0 8px 8px 0", fontSize: "14px", color: BRAND.textMuted, maxWidth: "850px" }}><strong style={{ color: BRAND.accent }}>TIP: </strong>{slide.tip}</div>}</div>);
      case "twoCol": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}><div style={labelStyle}>{slide.label}</div><h1 style={{ ...h1Style, fontSize: "clamp(28px, 3.5vw, 44px)" }}>{slide.title}</h1><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", maxWidth: "900px" }}>{[slide.left, slide.right].map((col, ci) => (<div key={ci} style={{ ...cardStyle, borderColor: ci === 0 ? BRAND.borderHover : BRAND.border }}><div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "14px", color: ci === 0 ? BRAND.accent : BRAND.textMuted }}>{col.heading}</div><ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>{col.items.map((item, ii) => (<li key={ii} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: ci === 0 ? BRAND.text : BRAND.textMuted, lineHeight: 1.5 }}>{ci === 0 ? <CheckCircle size={16} color={BRAND.accent} style={{ marginTop: "3px", flexShrink: 0 }} /> : <span style={{ color: BRAND.textFaint, flexShrink: 0 }}>--</span>}{item}</li>))}</ul></div>))}</div></div>);
      case "demo": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 80px" }}><div style={labelStyle}>{slide.label}</div><h1 style={{ ...h1Style, fontSize: "clamp(32px, 4.5vw, 56px)" }}>{slide.title}</h1><div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "700px", width: "100%", textAlign: "left" }}>{slide.steps.map((step, i) => (<div key={i} style={{ display: "flex", alignItems: "center", gap: "16px" }}><div style={{ width: "32px", height: "32px", borderRadius: "50%", background: BRAND.accent, color: BRAND.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: "14px", flexShrink: 0 }}>{i + 1}</div><span style={{ fontSize: "16px", lineHeight: 1.5 }}>{step}</span></div>))}</div><div style={{ marginTop: "32px", padding: "16px 32px", background: "rgba(232,145,58,0.1)", border: `2px solid ${BRAND.accent}`, borderRadius: "14px", fontSize: "16px", fontWeight: 600, color: BRAND.accent }}>{slide.callout}</div></div>);
      case "checklist": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}><div style={labelStyle}>{slide.label}</div><h1 style={{ ...h1Style, fontSize: "clamp(28px, 3.5vw, 44px)" }}>{slide.title}</h1><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", maxWidth: "900px" }}>{slide.items.map((item, i) => (<div key={i} style={{ ...cardStyle, display: "flex", flexDirection: "column", gap: "4px" }}><code style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", color: BRAND.accent }}>{item.cmd}</code><span style={{ fontSize: "13px", color: BRAND.textMuted }}>{item.desc}</span></div>))}</div></div>);
      case "cta": return (<div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}><div style={labelStyle}>{slide.label}</div><h1 style={{ ...h1Style, fontSize: "clamp(32px, 4vw, 48px)" }}>{slide.title}</h1><div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "700px" }}>{slide.items.map((item, i) => (<div key={i} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: "16px" }}><ArrowRight size={20} color={BRAND.accent} style={{ flexShrink: 0 }} /><div><div style={{ fontWeight: 600, fontSize: "16px" }}>{item.text}</div><div style={{ fontSize: "13px", color: BRAND.textMuted, marginTop: "4px" }}>{item.sub}</div></div></div>))}</div><div style={{ marginTop: "24px", display: "flex", gap: "24px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint }}>{Object.entries(slide.links).map(([k, v]) => <span key={k}>{v}</span>)}</div></div>);
      default: return null;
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
