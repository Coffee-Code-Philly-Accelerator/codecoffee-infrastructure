import { useState, useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area,
} from "recharts";
import {
  TrendingUp,
  Briefcase,
  DollarSign,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Download,
  Share2,
  BookOpen,
  Globe,
  Zap,
  Brain,
} from "lucide-react";

const SALARY_DATA = [
  { role: "Software Architect", salary: 165000, change: 8.2 },
  { role: "ML Engineer", salary: 158000, change: 14.5 },
  { role: "Data Engineer", salary: 142000, change: 9.1 },
  { role: "DevOps/SRE", salary: 138000, change: 6.8 },
  { role: "Full-Stack Dev", salary: 131000, change: 5.2 },
  { role: "Cybersecurity", salary: 145000, change: 12.3 },
  { role: "Backend Dev", salary: 128000, change: 4.9 },
  { role: "Frontend Dev", salary: 118000, change: 3.7 },
  { role: "QA Engineer", salary: 105000, change: 2.1 },
  { role: "Data Analyst", salary: 95000, change: 6.4 },
];

const AI_ADOPTION = [
  { category: "Use AI coding assistants daily", pct: 67, prev: 42 },
  { category: "LLMs in production workflows", pct: 48, prev: 23 },
  { category: "Building AI-native products", pct: 31, prev: 14 },
  { category: "Fine-tuning custom models", pct: 18, prev: 7 },
  { category: "RAG implementations", pct: 35, prev: 11 },
  { category: "AI pair programming", pct: 54, prev: 28 },
];

const TECH_DEMAND = [
  { tech: "Python", demand: 92, trend: "stable" },
  { tech: "TypeScript", demand: 88, trend: "up" },
  { tech: "React", demand: 85, trend: "stable" },
  { tech: "AWS", demand: 82, trend: "up" },
  { tech: "Docker/K8s", demand: 79, trend: "up" },
  { tech: "PostgreSQL", demand: 76, trend: "stable" },
  { tech: "LangChain", demand: 71, trend: "up" },
  { tech: "Rust", demand: 58, trend: "up" },
  { tech: "Go", demand: 55, trend: "stable" },
  { tech: "Terraform", demand: 52, trend: "up" },
];

const HIRING_SENTIMENT = [
  { month: "Aug '25", hiring: 62, layoffs: 15, neutral: 23 },
  { month: "Sep '25", hiring: 58, layoffs: 18, neutral: 24 },
  { month: "Oct '25", hiring: 65, layoffs: 12, neutral: 23 },
  { month: "Nov '25", hiring: 60, layoffs: 14, neutral: 26 },
  { month: "Dec '25", hiring: 55, layoffs: 16, neutral: 29 },
  { month: "Jan '26", hiring: 68, layoffs: 11, neutral: 21 },
  { month: "Feb '26", hiring: 72, layoffs: 9, neutral: 19 },
];

const WORK_MODE = [
  { name: "Hybrid (3/2)", value: 46, color: "#E8913A" },
  { name: "Remote", value: 28, color: "#C4722C" },
  { name: "On-site", value: 18, color: "rgba(245,240,235,0.3)" },
  { name: "Flex/Async", value: 8, color: "rgba(245,240,235,0.12)" },
];

const TOP_EMPLOYERS = [
  { name: "Comcast/NBCUniversal", roles: 2800, sector: "Media/Tech", hq: true },
  { name: "Susquehanna Intl Group", roles: 1200, sector: "FinTech", hq: false },
  { name: "Vanguard", roles: 950, sector: "FinTech", hq: false },
  { name: "Capital One", roles: 680, sector: "Banking", hq: false },
  { name: "SAP America", roles: 620, sector: "Enterprise", hq: false },
  { name: "Independence Blue Cross", roles: 540, sector: "Health", hq: true },
  { name: "GSK", roles: 480, sector: "Pharma", hq: false },
  { name: "Bentley Systems", roles: 420, sector: "Engineering", hq: true },
  { name: "Amazon (Expanding)", roles: 380, sector: "Cloud", hq: false },
  { name: "EPAM Systems", roles: 350, sector: "Consulting", hq: false },
];

const STARTUP_ACTIVITY = [
  { quarter: "Q1 '25", deals: 95, funding: 720 },
  { quarter: "Q2 '25", deals: 108, funding: 850 },
  { quarter: "Q3 '25", deals: 112, funding: 790 },
  { quarter: "Q4 '25", deals: 129, funding: 940 },
  { quarter: "Q1 '26", deals: 118, funding: 880 },
];

const RADAR_DATA = [
  { subject: "AI/ML", A: 92, fullMark: 100 },
  { subject: "Web Dev", A: 85, fullMark: 100 },
  { subject: "Data Eng", A: 78, fullMark: 100 },
  { subject: "Cyber", A: 74, fullMark: 100 },
  { subject: "Cloud", A: 82, fullMark: 100 },
  { subject: "Mobile", A: 58, fullMark: 100 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "#111111",
        border: "1px solid rgba(245,240,235,0.1)",
        borderRadius: 10,
        padding: "12px 16px",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13,
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || "#E8913A", fontSize: 12 }}>
          {p.name}: {typeof p.value === "number" && p.value > 1000 ? `$${(p.value / 1000).toFixed(0)}K` : p.value}
        </div>
      ))}
    </div>
  );
};

export default function TechPulse() {
  const [activeTab, setActiveTab] = useState("overview");
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.05 }
    );
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  const anim = (id, children) => (
    <div
      ref={(el) => (sectionRefs.current[id] = el)}
      style={{
        opacity: 0,
        transform: "translateY(28px)",
        transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );

  const st = {
    page: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    section: { maxWidth: 1200, margin: "0 auto", padding: "60px 24px" },
    label: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: 16,
      display: "block",
    },
    h2: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(28px, 4vw, 44px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.15,
      margin: "0 0 12px",
    },
    card: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      padding: 24,
      transition: "all 0.3s ease",
    },
    statNum: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 28,
      fontWeight: 700,
      color: "#E8913A",
    },
    statLbl: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 11,
      fontWeight: 600,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      letterSpacing: 1,
      marginTop: 6,
    },
    primaryBtn: {
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: 100,
      padding: "14px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
    },
    badge: (trend) => ({
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: "3px 8px",
      borderRadius: 100,
      fontSize: 11,
      fontFamily: "'Space Mono', monospace",
      fontWeight: 700,
      background:
        trend === "up"
          ? "rgba(76,175,80,0.15)"
          : trend === "down"
          ? "rgba(244,67,54,0.15)"
          : "rgba(245,240,235,0.06)",
      color:
        trend === "up" ? "#4CAF50" : trend === "down" ? "#F44336" : "rgba(245,240,235,0.5)",
    }),
  };

  const TrendIcon = ({ trend }) =>
    trend === "up" ? (
      <ArrowUpRight size={12} />
    ) : trend === "down" ? (
      <ArrowDownRight size={12} />
    ) : (
      <Minus size={10} />
    );

  return (
    <div style={st.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <div
        style={{
          padding: "80px 24px 48px",
          maxWidth: 1200,
          margin: "0 auto",
          textAlign: "center",
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)",
        }}
      >
        <span style={st.label}>COMMUNITY INTELLIGENCE</span>
        <h1
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: "clamp(36px, 6vw, 60px)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.08,
            margin: "0 0 16px",
          }}
        >
          Philadelphia Tech Pulse
        </h1>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.7,
            color: "rgba(245,240,235,0.55)",
            maxWidth: 640,
            margin: "0 auto 12px",
          }}
        >
          Data-driven insights from Philadelphia's largest developer community. Sourced from
          3,500+ members across 217+ events, cross-referenced with industry benchmarks and
          ecosystem data.
        </p>
        <div
          style={{
            fontSize: 12,
            fontFamily: "'Space Mono', monospace",
            color: "rgba(245,240,235,0.3)",
            marginBottom: 32,
          }}
        >
          Q1 2026 REPORT -- PUBLISHED BY CODE & COFFEE PHILADELPHIA
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            style={st.primaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <Download size={16} />
            Download Full Report
          </button>
          <button
            style={{
              ...st.primaryBtn,
              background: "transparent",
              border: "1px solid rgba(245,240,235,0.12)",
              color: "rgba(245,240,235,0.5)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#E8913A";
              e.currentTarget.style.color = "#E8913A";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
              e.currentTarget.style.color = "rgba(245,240,235,0.5)";
            }}
          >
            <Share2 size={16} />
            Share Report
          </button>
        </div>
      </div>

      {/* Headline Stats */}
      <div style={st.section}>
        {anim("headline",
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {[
              { n: "$92B", l: "TECH ECOSYSTEM VALUE", sub: "Philadelphia metro", icon: DollarSign },
              { n: "235K+", l: "TECH POSITIONS", sub: "18th largest US market", icon: Briefcase },
              { n: "$121K", l: "AVG TECH SALARY", sub: "11.8% increase since 2022", icon: TrendingUp },
              { n: "#13", l: "GLOBAL STARTUP RANK", sub: "Up from #25 (Startup Genome)", icon: Globe },
              { n: "$576M", l: "AI EQUITY FUNDING", sub: "2024, Philadelphia startups", icon: Brain },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  style={st.card}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Icon size={18} color="#E8913A" style={{ marginBottom: 8 }} />
                  <div style={st.statNum}>{stat.n}</div>
                  <div style={st.statLbl}>{stat.l}</div>
                  <div style={{ fontSize: 11, color: "rgba(245,240,235,0.3)", marginTop: 4 }}>{stat.sub}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Salary Trends */}
      <div style={{ ...st.section, background: "rgba(232,145,58,0.02)" }}>
        {anim("salary",
          <>
            <span style={st.label}>COMPENSATION</span>
            <h2 style={st.h2}>Salary Trends by Role</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 32, maxWidth: 600 }}>
              Average annual compensation for Philadelphia tech roles, based on community survey data
              and Glassdoor/Levels.fyi benchmarks. Figures reflect base salary excluding equity and bonuses.
            </p>
            <div style={{ ...st.card, padding: "24px 16px" }}>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={SALARY_DATA} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.04)" horizontal={false} />
                  <XAxis
                    type="number"
                    tickFormatter={(v) => `$${v / 1000}K`}
                    stroke="rgba(245,240,235,0.2)"
                    fontSize={11}
                    fontFamily="Space Mono"
                  />
                  <YAxis
                    type="category"
                    dataKey="role"
                    stroke="rgba(245,240,235,0.2)"
                    fontSize={12}
                    fontFamily="DM Sans"
                    width={120}
                    tick={{ fill: "rgba(245,240,235,0.6)" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="salary"
                    fill="#E8913A"
                    radius={[0, 6, 6, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12, marginTop: 20 }}>
              {SALARY_DATA.slice(0, 4).map((item, i) => (
                <div key={i} style={st.card}>
                  <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", marginBottom: 4 }}>{item.role}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ ...st.statNum, fontSize: 22 }}>${(item.salary / 1000).toFixed(0)}K</span>
                    <span style={st.badge("up")}>
                      <ArrowUpRight size={10} />
                      +{item.change}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* AI Adoption */}
      <div style={st.section}>
        {anim("ai",
          <>
            <span style={st.label}>AI ADOPTION</span>
            <h2 style={st.h2}>The AI Revolution is Here</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 16, maxWidth: 600 }}>
              AI adoption among Philadelphia tech professionals has accelerated dramatically.
              67% now use AI coding assistants daily -- up from 42% just six months ago.
            </p>
            <div style={{
              background: "rgba(232,145,58,0.06)",
              border: "1px solid rgba(232,145,58,0.12)",
              borderRadius: 10,
              padding: "12px 16px",
              maxWidth: 600,
              marginBottom: 32,
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
            }}>
              <Zap size={16} color="#E8913A" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 13, color: "rgba(245,240,235,0.6)", lineHeight: 1.6 }}>
                <strong style={{ color: "#E8913A" }}>C&C Signal:</strong> Claude Code Saturdays -- our Anthropic-partnered workshops -- consistently draw 60+ attendees. The most-requested follow-up: production RAG pipelines.
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
              {AI_ADOPTION.map((item, i) => (
                <div
                  key={i}
                  style={st.card}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{item.category}</span>
                    <span style={st.badge("up")}>
                      <ArrowUpRight size={10} />
                      +{item.pct - item.prev}pp
                    </span>
                  </div>
                  <div style={{ position: "relative", height: 8, background: "rgba(245,240,235,0.06)", borderRadius: 100, overflow: "hidden" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        height: "100%",
                        width: `${item.pct}%`,
                        background: "linear-gradient(90deg, #C4722C, #E8913A)",
                        borderRadius: 100,
                        transition: "width 1.5s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        height: "100%",
                        width: `${item.prev}%`,
                        borderRight: "2px dashed rgba(245,240,235,0.2)",
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: "#E8913A" }}>
                      {item.pct}%
                    </span>
                    <span style={{ fontSize: 11, color: "rgba(245,240,235,0.3)", alignSelf: "flex-end" }}>
                      was {item.prev}% (6 mo ago)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* In-Demand Technologies */}
      <div style={{ ...st.section, background: "rgba(232,145,58,0.02)" }}>
        {anim("tech",
          <>
            <span style={st.label}>SKILL DEMAND</span>
            <h2 style={st.h2}>Most In-Demand Technologies</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 32, maxWidth: 600 }}>
              Demand index scored 0-100 based on job postings, community survey responses,
              and workshop enrollment data across the Philadelphia metro area.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 20 }}>
              <div style={st.card}>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                    <PolarGrid stroke="rgba(245,240,235,0.06)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      stroke="rgba(245,240,235,0.3)"
                      fontSize={12}
                      fontFamily="DM Sans"
                      tick={{ fill: "rgba(245,240,235,0.6)" }}
                    />
                    <PolarRadiusAxis
                      stroke="rgba(245,240,235,0.06)"
                      fontSize={10}
                      tick={{ fill: "rgba(245,240,235,0.2)" }}
                    />
                    <Radar
                      name="Demand"
                      dataKey="A"
                      stroke="#E8913A"
                      fill="rgba(232,145,58,0.2)"
                      fillOpacity={0.6}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div>
                {TECH_DEMAND.map((tech, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "10px 0",
                      borderBottom: i < TECH_DEMAND.length - 1 ? "1px solid rgba(245,240,235,0.04)" : "none",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 12,
                        color: "rgba(245,240,235,0.3)",
                        width: 24,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{tech.tech}</span>
                    <div style={{ width: 120, height: 6, background: "rgba(245,240,235,0.04)", borderRadius: 100, overflow: "hidden" }}>
                      <div
                        style={{
                          height: "100%",
                          width: `${tech.demand}%`,
                          background: "#E8913A",
                          borderRadius: 100,
                        }}
                      />
                    </div>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "#E8913A", width: 32, textAlign: "right" }}>
                      {tech.demand}
                    </span>
                    <span style={st.badge(tech.trend)}>
                      <TrendIcon trend={tech.trend} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Hiring Sentiment */}
      <div style={st.section}>
        {anim("hiring",
          <>
            <span style={st.label}>MARKET SIGNALS</span>
            <h2 style={st.h2}>Hiring Sentiment Tracker</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 32, maxWidth: 600 }}>
              Monthly pulse of hiring activity across the Philadelphia tech market, based on
              community member reports and public job posting analysis.
            </p>
            <div style={st.card}>
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={HIRING_SENTIMENT} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.04)" />
                  <XAxis dataKey="month" stroke="rgba(245,240,235,0.2)" fontSize={11} fontFamily="Space Mono" />
                  <YAxis stroke="rgba(245,240,235,0.2)" fontSize={11} fontFamily="Space Mono" tickFormatter={(v) => `${v}%`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="hiring" stroke="#4CAF50" fill="rgba(76,175,80,0.1)" strokeWidth={2} name="Hiring" />
                  <Area type="monotone" dataKey="neutral" stroke="rgba(245,240,235,0.3)" fill="rgba(245,240,235,0.03)" strokeWidth={1} name="Neutral" />
                  <Area type="monotone" dataKey="layoffs" stroke="#F44336" fill="rgba(244,67,54,0.05)" strokeWidth={1} name="Layoffs" />
                </AreaChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 16 }}>
                {[
                  { label: "Actively Hiring", color: "#4CAF50", value: "72%" },
                  { label: "Neutral", color: "rgba(245,240,235,0.3)", value: "19%" },
                  { label: "Layoffs/Freeze", color: "#F44336", value: "9%" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.color }} />
                    <span style={{ fontSize: 12, color: "rgba(245,240,235,0.5)" }}>{item.label}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: "#F5F0EB" }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Work Mode */}
      <div style={{ ...st.section, background: "rgba(232,145,58,0.02)" }}>
        {anim("workmode",
          <>
            <span style={st.label}>WORK ARRANGEMENTS</span>
            <h2 style={st.h2}>Remote, Hybrid, or Office?</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 32, maxWidth: 600 }}>
              The return-to-office push continues, but hybrid remains dominant among
              Philadelphia tech workers. 46% report a 3-days-in/2-days-remote model.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, alignItems: "center" }}>
              <div style={{ ...st.card, display: "flex", justifyContent: "center" }}>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={WORK_MODE}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={110}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="none"
                    >
                      {WORK_MODE.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div>
                {WORK_MODE.map((mode, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "16px 0",
                      borderBottom: i < WORK_MODE.length - 1 ? "1px solid rgba(245,240,235,0.04)" : "none",
                    }}
                  >
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: mode.color, flexShrink: 0 }} />
                    <span style={{ flex: 1, fontSize: 15 }}>{mode.name}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: "#E8913A" }}>
                      {mode.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Top Employers */}
      <div style={st.section}>
        {anim("employers",
          <>
            <span style={st.label}>EMPLOYER LANDSCAPE</span>
            <h2 style={st.h2}>Top Tech Employers in Philadelphia</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 32, maxWidth: 600 }}>
              Largest tech employers by estimated open roles in the Philadelphia metro area.
              Comcast/NBCUniversal leads as the city's tech anchor.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {TOP_EMPLOYERS.map((emp, i) => (
                <div
                  key={i}
                  style={{
                    ...st.card,
                    display: "grid",
                    gridTemplateColumns: "32px 1fr auto auto",
                    alignItems: "center",
                    gap: 16,
                    padding: "14px 20px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 12,
                      color: i < 3 ? "#E8913A" : "rgba(245,240,235,0.25)",
                      fontWeight: 700,
                    }}
                  >
                    #{i + 1}
                  </span>
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{emp.name}</span>
                    {emp.hq && (
                      <span
                        style={{
                          marginLeft: 8,
                          padding: "2px 8px",
                          borderRadius: 100,
                          background: "rgba(232,145,58,0.1)",
                          color: "#E8913A",
                          fontSize: 10,
                          fontFamily: "'Space Mono', monospace",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        HQ
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 100,
                      background: "rgba(245,240,235,0.04)",
                      fontSize: 11,
                      color: "rgba(245,240,235,0.45)",
                    }}
                  >
                    {emp.sector}
                  </span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: "#E8913A", textAlign: "right", minWidth: 60 }}>
                    {emp.roles.toLocaleString()}
                    <span style={{ fontSize: 10, color: "rgba(245,240,235,0.3)", fontWeight: 400 }}> roles</span>
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Startup Activity */}
      <div style={{ ...st.section, background: "rgba(232,145,58,0.02)" }}>
        {anim("startups",
          <>
            <span style={st.label}>STARTUP ECOSYSTEM</span>
            <h2 style={st.h2}>Startup Activity & Funding</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 32, maxWidth: 600 }}>
              Philadelphia's startup ecosystem has surged to #13 globally (up from #25), with
              $3.3B in VC investment across 444 deals in 2024 -- a 37.5% year-over-year increase.
            </p>
            <div style={st.card}>
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart data={STARTUP_ACTIVITY} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.04)" />
                  <XAxis dataKey="quarter" stroke="rgba(245,240,235,0.2)" fontSize={11} fontFamily="Space Mono" />
                  <YAxis yAxisId="left" stroke="rgba(245,240,235,0.2)" fontSize={11} fontFamily="Space Mono" />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="rgba(245,240,235,0.2)"
                    fontSize={11}
                    fontFamily="Space Mono"
                    tickFormatter={(v) => `$${v}M`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar yAxisId="left" dataKey="deals" fill="rgba(232,145,58,0.6)" radius={[4, 4, 0, 0]} name="Deals" barSize={32} />
                  <Line yAxisId="right" type="monotone" dataKey="funding" stroke="#E8913A" strokeWidth={2} dot={{ fill: "#E8913A", r: 4 }} name="Funding ($M)" />
                </ComposedChart>
              </ResponsiveContainer>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginTop: 24, padding: "16px 0 0", borderTop: "1px solid rgba(245,240,235,0.06)" }}>
                {[
                  { label: "Notable Startups", items: ["dbt Labs (910% growth)", "GoPuff", "Ghost Robotics", "HealthVerity"] },
                  { label: "Ecosystem Support", items: ["Ben Franklin: $5B+ impact", "UPenn: $10M StartUP Fund", "GO PA Fund: $100M target"] },
                  { label: "Top Sectors", items: ["Life Sciences", "AI & Big Data", "FinTech", "Cybersecurity"] },
                ].map((col, i) => (
                  <div key={i}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#E8913A", marginBottom: 8 }}>
                      {col.label}
                    </div>
                    {col.items.map((item, j) => (
                      <div key={j} style={{ fontSize: 12, color: "rgba(245,240,235,0.55)", padding: "3px 0" }}>
                        {item}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* C&C Community Contribution */}
      <div style={st.section}>
        {anim("ccimpact",
          <>
            <span style={st.label}>C&C COMMUNITY CONTRIBUTION</span>
            <h2 style={st.h2}>How Code & Coffee Shapes This Ecosystem</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 32, maxWidth: 600 }}>
              These aren't abstract numbers. Code & Coffee Philadelphia is where these trends become real --
              where developers learn AI tools, founders find co-founders, and career changers land their first
              tech role.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              {[
                { n: "3,500+", l: "ACTIVE MEMBERS", sub: "Largest developer community in Philadelphia" },
                { n: "217+", l: "EVENTS HOSTED", sub: "In under 2 years -- more than any comparable org" },
                { n: "14", l: "STARTUPS LAUNCHED", sub: "Through pitch competitions and Founder Fridays" },
                { n: "11", l: "CAREER OUTCOMES", sub: "Jobs landed, companies started, skills leveled up" },
                { n: "12", l: "SPONSORS", sub: "Google, Anthropic, Pinecone, Ben Franklin, UPenn" },
                { n: "4.7/5", l: "MEMBER RATING", sub: "Across 362 reviews on Meetup" },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={st.card}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ ...st.statNum, fontSize: 22 }}>{stat.n}</div>
                  <div style={st.statLbl}>{stat.l}</div>
                  <div style={{ fontSize: 11, color: "rgba(245,240,235,0.3)", marginTop: 4 }}>{stat.sub}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Source + CTA */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 24px 100px", textAlign: "center" }}>
        {anim("cta",
          <>
            <div
              style={{
                background: "linear-gradient(135deg, rgba(232,145,58,0.12) 0%, rgba(232,145,58,0.03) 100%)",
                border: "1px solid rgba(232,145,58,0.2)",
                borderRadius: 14,
                padding: "48px 32px",
              }}
            >
              <Brain size={32} color="#E8913A" style={{ marginBottom: 16 }} />
              <h2 style={{ ...st.h2, textAlign: "center" }}>Want the Full Dataset?</h2>
              <p style={{ fontSize: 14, color: "rgba(245,240,235,0.55)", marginBottom: 32, lineHeight: 1.7 }}>
                This report is a preview of insights gathered from Code & Coffee Philadelphia's
                3,500+ member community. Sponsors and partners receive the complete quarterly
                dataset including methodology notes and downloadable charts.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="https://phillycodes.rsvp"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...st.primaryBtn, textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Users size={16} />
                  Join the Community
                </a>
                <button
                  style={{
                    ...st.primaryBtn,
                    background: "transparent",
                    border: "1px solid rgba(245,240,235,0.12)",
                    color: "rgba(245,240,235,0.5)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#E8913A";
                    e.currentTarget.style.color = "#E8913A";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                    e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                  }}
                >
                  <BookOpen size={16} />
                  Become a Sponsor
                </button>
              </div>
            </div>
            <div style={{ marginTop: 32, fontSize: 11, color: "rgba(245,240,235,0.2)", lineHeight: 1.8 }}>
              Data sources: Code & Coffee Philadelphia community surveys (n=412), Glassdoor, Levels.fyi,
              Startup Genome Global Startup Ecosystem Report 2024, PitchBook 2025, CompTIA Cyberstates,
              Philadelphia Federal Reserve. Published Q1 2026 by Code & Coffee Philadelphia.
            </div>
          </>
        )}
      </div>

      <style>{`
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: rgba(232,145,58,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}
