import { useState } from "react";
import { Rocket, Lightbulb, Code2, FileText, TrendingUp, ChevronLeft, ChevronRight, Coffee, Zap, CheckCircle, ArrowRight, Users, DollarSign, Globe, Search, Layers, Target } from "lucide-react";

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
    title: "Build Your Startup\nMVP in One Night",
    subtitle: "Walk out with a working prototype, not just a pitch deck",
    footer: "The Turkish Brew | 1444 N 7th St, Philadelphia",
    icon: Rocket,
  },
  {
    type: "agenda",
    label: "TONIGHT'S BUILD SPRINT",
    title: "From Idea to MVP in 2.5 Hours",
    items: [
      { time: "0:00 - 0:20", text: "Rapid Idea Validation with Manus AI", icon: Search },
      { time: "0:20 - 0:40", text: "Business Plan in 20 Minutes (Claude Cowork)", icon: FileText },
      { time: "0:40 - 1:30", text: "Build Your MVP with Claude Code", icon: Code2 },
      { time: "1:30 - 1:50", text: "Polish, Deploy, and Get Feedback", icon: Globe },
      { time: "1:50 - 2:10", text: "Mini Pitch: 60-Second Demos", icon: Target },
      { time: "2:10 - 2:30", text: "Networking + Next Steps + Turkish Coffee", icon: Coffee },
    ],
  },
  {
    type: "stat",
    label: "WHY TONIGHT MATTERS",
    title: "The Old Way is Dead",
    stats: [
      { number: "$15K", label: "Average cost of hiring a dev for an MVP" },
      { number: "3mo", label: "Typical timeline from idea to prototype" },
      { number: "$0", label: "What your MVP costs tonight" },
      { number: "2.5hr", label: "Time from idea to clickable prototype" },
    ],
    footnote: "Philly's $92B tech ecosystem has never been more accessible. Build first, fundraise second.",
  },
  {
    type: "content",
    label: "PHASE 1",
    title: "Validate Your Idea in 20 Minutes",
    blocks: [
      { heading: "Manus AI: Your Research Assistant", text: "Manus AI is an autonomous research agent. Give it your startup idea and it returns: market size, competitor analysis, target customer profiles, and pricing benchmarks -- all in minutes." },
      { heading: "The Validation Prompt", code: '"Research the market for [your idea]. Find: total addressable market, top 5 competitors and their pricing, target customer demographics, and 3 underserved niches. Format as a one-page market brief."' },
      { heading: "Reality Check", text: "If Manus finds 10+ funded competitors, that's GOOD -- it proves the market exists. Your job is finding the underserved niche." },
    ],
    tip: "Don't skip validation. The #1 reason startups fail is building something nobody wants. 20 minutes of research saves months of wasted building.",
  },
  {
    type: "content",
    label: "PHASE 2",
    title: "Business Plan in 20 Minutes",
    blocks: [
      { heading: "Claude Cowork: Non-Code AI", text: "Claude Cowork automates desktop tasks: presentations, spreadsheets, documents. Perfect for the business side of your startup." },
      { heading: "One-Page Business Plan", code: '"Create a one-page business plan for [idea] with: problem statement, solution, target market (from our Manus research), revenue model, key metrics to track, and 90-day launch roadmap. Format as a clean document."' },
      { heading: "Financial Model", code: '"Create a simple financial projection spreadsheet for [idea]: monthly costs, revenue assumptions at 100/500/1000 customers, break-even analysis, and 12-month runway calculation."' },
    ],
    tip: "A one-page business plan beats a 40-page business plan. Investors spend 3 minutes on your deck. Make those 3 minutes count.",
  },
  {
    type: "twoCol",
    label: "THE 3-TOOL STACK",
    title: "Your AI Startup Toolkit",
    left: {
      heading: "Tonight's Stack",
      items: [
        "Manus AI -- Market research + validation",
        "Claude Cowork -- Business docs + financial models",
        "Claude Code -- Build the actual product",
        "Vercel / Netlify -- Deploy for free",
        "Your brain -- The idea and vision",
      ],
    },
    right: {
      heading: "What This Replaces",
      items: [
        "$3K-5K for market research consultant",
        "$2K-5K for business plan writer",
        "$5K-20K for MVP development",
        "$500-1K for hosting setup",
        "3-6 months of your time",
      ],
    },
  },
  {
    type: "content",
    label: "PHASE 3",
    title: "Build Your MVP with Claude Code",
    blocks: [
      { heading: "The MVP Prompt Template", code: '"Build a [type of app] for [target users] that solves [problem]. Core features: [feature 1], [feature 2], [feature 3]. Use Next.js, Tailwind CSS, and [database]. Include: landing page with email capture, core feature demo, and responsive mobile design. Keep it simple -- this is an MVP."' },
      { heading: "What \"MVP\" Actually Means", text: "Minimum VIABLE Product. Not minimum features. Your MVP must be good enough that a real user would pay for it or sign up for it. Focus on ONE core workflow that works perfectly." },
      { heading: "Iterate Fast", code: '"The signup flow is confusing. Simplify it to just email + password. Add a progress indicator. Show a demo dashboard immediately after signup so users see value in 10 seconds."' },
    ],
    tip: "Build the smallest thing that proves your hypothesis. If your startup idea is a marketplace, your MVP might be just a landing page with email capture + a manually curated list.",
  },
  {
    type: "demo",
    label: "LIVE BUILD",
    title: "Watch an MVP Come to Life",
    steps: [
      "Validate with Manus AI: \"SaaS for freelancers to track invoices and expenses\"",
      "Business plan with Claude Cowork: one-page plan + simple financial model",
      "Build with Claude Code: Next.js app with dashboard, invoice creator, expense tracker",
      "Polish: responsive design, onboarding flow, sample data",
      "Deploy to Vercel: live URL in under 2 minutes",
      "60-second pitch: problem, solution, demo, ask",
    ],
    callout: "Every founder leaves tonight with a clickable MVP + business plan + market research",
  },
  {
    type: "content",
    label: "PHASE 4",
    title: "Deploy and Get Your First Users",
    blocks: [
      { heading: "Deploy in 2 Minutes", code: '"Set up this project for Vercel deployment. Optimize for production: minimize bundle size, add meta tags for SEO, create an OG image, and set up analytics."' },
      { heading: "Landing Page Conversion", code: '"Add a waitlist section to the landing page. Include: a compelling headline, 3 key benefits, social proof section (placeholder testimonials), and an email capture form that stores emails in the database."' },
      { heading: "Share It Tonight", text: "Post your URL in the Code & Coffee Discord. Share it on LinkedIn. Text it to 3 people who might be your target customer. Get feedback before you go to sleep tonight." },
    ],
    tip: "Your MVP doesn't need to be perfect. It needs to be LIVE. A deployed ugly app beats a beautiful mockup every time.",
  },
  {
    type: "content",
    label: "PHASE 5",
    title: "The 60-Second Pitch Format",
    blocks: [
      { heading: "Line 1: The Problem (10 sec)", text: "\"[Target users] waste [X hours/dollars] every [time period] on [problem].\"" },
      { heading: "Line 2: The Solution (10 sec)", text: "\"[Product name] is a [category] that [solves the problem] by [key mechanism].\"" },
      { heading: "Line 3: Live Demo (25 sec)", text: "Open your laptop. Show the app working. Walk through the core user flow." },
      { heading: "Line 4: Traction / Ask (15 sec)", text: "\"We launched tonight. We're looking for [beta users / co-founder / feedback]. Find me after.\"" },
    ],
    tip: "Practice your pitch 3 times before you present. The best pitches feel conversational, not memorized.",
  },
  {
    type: "stat",
    label: "PHILLY STARTUP ECOSYSTEM",
    title: "You're Building in the Right City",
    stats: [
      { number: "$92B", label: "Philadelphia tech ecosystem value" },
      { number: "$576M", label: "AI startup equity funding (2024)" },
      { number: "#13", label: "Global startup ecosystem ranking" },
      { number: "Top 10", label: "VC market nationally (PitchBook)" },
    ],
    footnote: "Ben Franklin Tech Partners has supported 2,000+ companies with $5B+ economic impact",
  },
  {
    type: "twoCol",
    label: "COMMUNITY PROOF",
    title: "Founders Who Built Here",
    left: {
      heading: "Oleh Savchuk",
      items: [
        "\"C&C has been instrumental in connecting me with the local startup ecosystem\"",
        "Used C&C events as go-to-market strategy for Prepin.ai",
        "Pitch competitions gave real opportunities to test ideas",
        "\"It's become part of my go-to-market strategy as a solo founder\"",
      ],
    },
    right: {
      heading: "Chris Crimi",
      items: [
        "\"At my first meetup, I was inspired by passionate, knowledgeable people\"",
        "Went from solo building in apartment to meeting co-founders",
        "Now helps organize pitch competitions",
        "\"Code & Coffee has given me agency to help the startup community\"",
      ],
    },
  },
  {
    type: "cta",
    label: "WHAT'S NEXT FOR YOUR MVP",
    title: "Keep Building After Tonight",
    items: [
      { text: "Founder Friday at Pennovation Center", sub: "Every Friday 10am-6pm -- co-work with other founders at UPenn's 58,000 sq ft innovation hub" },
      { text: "Philly Founder Pitch Competition", sub: "277 RSVPs at our last one. Judges from Wharton, Ben Franklin, and VC firms." },
      { text: "Saturday Meetups at Turkish Brew", sub: "Every Saturday 1pm -- get feedback on your MVP from 3,500+ developers" },
      { text: "Next Workshop: OpenClaw AI Agent", sub: "Set up a free, self-hosted AI agent for personal productivity" },
    ],
    links: { meetup: "meetup.com/code-coffee-philly", discord: "discord.gg/5Vev8Ur3HX", web: "codephilly.com" },
  },
  {
    type: "closing",
    label: "CODE & COFFEE PHILADELPHIA",
    title: "Now Go Build",
    subtitle: "\"Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less.\"\n-- Tony Siu, Founder",
    footer: "Your Space to Build & Brew | codephilly.com | @philly_codes",
    icon: Rocket,
  },
];

export default function StartupMVPSlides() {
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
      case "title": return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 64px" }}>
          <div style={labelStyle}>{slide.label}</div>
          {Icon && <Icon size={56} color={BRAND.accent} style={{ marginBottom: "24px" }} />}
          <h1 style={h1Style}>{slide.title}</h1>
          <p style={{ fontSize: "20px", color: BRAND.textMuted, maxWidth: "700px", lineHeight: 1.6 }}>{slide.subtitle}</p>
          <div style={{ marginTop: "40px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, letterSpacing: "2px" }}>{slide.footer}</div>
        </div>
      );
      case "closing": return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 64px" }}>
          <div style={labelStyle}>{slide.label}</div>
          {Icon && <Icon size={56} color={BRAND.accent} style={{ marginBottom: "24px" }} />}
          <h1 style={{ ...h1Style, fontSize: "clamp(48px, 6vw, 80px)" }}>{slide.title}</h1>
          <p style={{ fontSize: "18px", color: BRAND.textMuted, maxWidth: "600px", lineHeight: 1.8, whiteSpace: "pre-line", fontStyle: "italic" }}>{slide.subtitle}</p>
          <div style={{ marginTop: "40px", fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, letterSpacing: "2px" }}>{slide.footer}</div>
        </div>
      );
      case "agenda": return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
          <div style={labelStyle}>{slide.label}</div>
          <h1 style={{ ...h1Style, fontSize: "clamp(32px, 4vw, 48px)" }}>{slide.title}</h1>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "800px" }}>
            {slide.items.map((item, i) => { const II = item.icon; return (
              <div key={i} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: "16px" }}>
                <II size={22} color={BRAND.accent} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", color: BRAND.accent, minWidth: "120px" }}>{item.time}</span>
                <span style={{ fontSize: "16px" }}>{item.text}</span>
              </div>
            ); })}
          </div>
        </div>
      );
      case "stat": return (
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
      case "content": return (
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
          {slide.tip && <div style={{ marginTop: "16px", padding: "12px 20px", background: "rgba(232,145,58,0.06)", borderLeft: `3px solid ${BRAND.accent}`, borderRadius: "0 8px 8px 0", fontSize: "14px", color: BRAND.textMuted, maxWidth: "850px" }}><strong style={{ color: BRAND.accent }}>TIP: </strong>{slide.tip}</div>}
        </div>
      );
      case "twoCol": return (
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
      case "demo": return (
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
      case "cta": return (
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
