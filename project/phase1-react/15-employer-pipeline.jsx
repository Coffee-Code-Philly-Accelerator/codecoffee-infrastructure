import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  ChevronRight,
  Building2,
  Target,
  Zap,
  Award,
  TrendingUp,
  Send,
  UserCheck,
  Search,
  Handshake,
  DollarSign,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const SKILL_DATA = [
  { skill: "JavaScript / TypeScript", count: 680, pct: 78 },
  { skill: "Python", count: 590, pct: 68 },
  { skill: "React / Next.js", count: 520, pct: 60 },
  { skill: "AI / ML Engineering", count: 440, pct: 51 },
  { skill: "Node.js / Backend", count: 410, pct: 47 },
  { skill: "Data Science / Analytics", count: 350, pct: 40 },
  { skill: "Cloud / DevOps", count: 310, pct: 36 },
  { skill: "Cybersecurity", count: 180, pct: 21 },
  { skill: "Mobile Development", count: 160, pct: 18 },
  { skill: "Blockchain / Web3", count: 120, pct: 14 },
];

const EXPERIENCE_DATA = [
  { name: "Junior (0-2 yr)", value: 30, color: "#E8913A" },
  { name: "Mid-Level (3-5 yr)", value: 35, color: "#C4722C" },
  { name: "Senior (6-10 yr)", value: 22, color: "#A85D20" },
  { name: "Staff+ (10+ yr)", value: 13, color: "#8A4A18" },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Post Your Opportunity",
    description:
      "Share your role, contract, or project need with our team. We distribute it across our network of 3,500+ active developers.",
    icon: Send,
  },
  {
    num: "02",
    title: "We Distribute & Match",
    description:
      "Your opportunity reaches developers through our Meetup, Discord, LinkedIn, and in-person events. We curate matches based on skill fit and career goals.",
    icon: Search,
  },
  {
    num: "03",
    title: "Curated Introductions",
    description:
      "Receive pre-screened candidate profiles matched to your requirements. Each candidate comes with community context: their engagement, projects, and peer endorsements.",
    icon: UserCheck,
  },
  {
    num: "04",
    title: "Interview & Hire",
    description:
      "Conduct interviews with candidates who are already vetted by the community. Shorter hiring cycles, better cultural fit, stronger retention.",
    icon: Handshake,
  },
];

const PARTNERSHIP_TIERS = [
  {
    name: "Community Partner",
    price: "Free",
    priceSub: "open access",
    features: [
      "Post roles on our Talent Matchboard",
      "Access to community events for recruiting",
      "Logo on job board page",
      "Quarterly community newsletter inclusion",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Talent Partner",
    price: "$2,500",
    priceSub: "per quarter",
    features: [
      "Everything in Community Partner",
      "Priority distribution to 3,500+ members",
      "Dedicated Slack/Discord channel for your openings",
      "Attend Founder Fridays for direct sourcing",
      "Quarterly hiring pipeline report",
      "Logo on main website sponsors section",
    ],
    cta: "Partner With Us",
    highlighted: true,
  },
  {
    name: "Enterprise Pipeline",
    price: "$5,000+",
    priceSub: "per placement or retainer",
    features: [
      "Everything in Talent Partner",
      "Custom AI upskilling workshops for your team",
      "Pre-hire training programs tailored to your stack",
      "Dedicated account manager",
      "Placement guarantee (90-day replacement)",
      "CRA-qualifying partnership documentation",
      "Board-level impact reporting",
    ],
    cta: "Schedule a Call",
    highlighted: false,
  },
];

const SUCCESS_STORIES = [
  {
    name: "Derek Meegan",
    quote:
      "When I joined, I wanted to land a job in tech. Today, I work in one of the fastest growing startups in San Francisco.",
    from: "Career changer",
    to: "Fast-growing SF startup",
    tag: "Career Transformation",
  },
  {
    name: "Raphael Namberd",
    quote:
      "Competing in a hackathon with fellow members, where we placed second, ultimately helped me land a full-time job.",
    from: "Community member",
    to: "Full-time developer",
    tag: "Hackathon to Hired",
  },
  {
    name: "Ikechukwu Anude",
    quote:
      "Code & Coffee helped me get my first internship, which led to my first job and my career off the ground.",
    from: "Student",
    to: "Software professional",
    tag: "First Career Launch",
  },
  {
    name: "Tony Siu",
    quote:
      "I had opportunities to meet engineers and researchers of many different backgrounds as well as work in many VC-backed startups in SF and LA.",
    from: "International student",
    to: "VC-backed startups",
    tag: "Startup Career",
  },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      style={{
        background: "#1a1a1a",
        border: "1px solid rgba(232,145,58,0.2)",
        borderRadius: "8px",
        padding: "12px 16px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
      }}
    >
      <div style={{ fontSize: "13px", fontWeight: 600, color: "#F5F0EB", marginBottom: "4px" }}>
        {label}
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "14px", color: "#E8913A" }}>
        {payload[0].value}% of community
      </div>
    </div>
  );
};

const PieTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      style={{
        background: "#1a1a1a",
        border: "1px solid rgba(232,145,58,0.2)",
        borderRadius: "8px",
        padding: "12px 16px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
      }}
    >
      <div style={{ fontSize: "13px", fontWeight: 600, color: "#F5F0EB", marginBottom: "4px" }}>
        {payload[0].name}
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "14px", color: "#E8913A" }}>
        {payload[0].value}% of members
      </div>
    </div>
  );
};

export default function EmployerPipeline() {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [storyFading, setStoryFading] = useState(false);
  const [chartAnimated, setChartAnimated] = useState(false);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.section]));
            if (entry.target.dataset.section === "skills") {
              setChartAnimated(true);
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStoryFading(true);
      setTimeout(() => {
        setActiveStoryIdx((prev) => (prev + 1) % SUCCESS_STORIES.length);
        setStoryFading(false);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const registerRef = (id) => (el) => {
    if (el) {
      el.dataset.section = id;
      sectionRefs.current[id] = el;
    }
  };

  const isVisible = (id) => visibleSections.has(id);

  const animateIn = (visible, delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(24px)",
    transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
  });

  const s = {
    page: {
      background: "#0A0A0A",
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      minHeight: "100vh",
    },
    maxW: { maxWidth: "1100px", margin: "0 auto", padding: "0 24px" },
    label: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "11px",
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: "16px",
      display: "block",
    },
    h1: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(32px, 5vw, 60px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.1,
      marginBottom: "20px",
    },
    h2: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(24px, 3.5vw, 40px)",
      fontStyle: "italic",
      marginBottom: "16px",
    },
    h3: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "20px",
      fontStyle: "italic",
      marginBottom: "12px",
    },
    body: {
      fontSize: "15px",
      color: "rgba(245,240,235,0.7)",
      lineHeight: 1.75,
    },
    card: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: "14px",
      padding: "28px",
      transition: "all 0.3s ease",
    },
    statNum: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "28px",
      fontWeight: 700,
      color: "#E8913A",
    },
    statLabel: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      letterSpacing: "1px",
      marginTop: "4px",
    },
    btn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: "100px",
      padding: "14px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "13px",
      fontWeight: 700,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    btnSecondary: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "transparent",
      color: "rgba(245,240,235,0.5)",
      border: "1px solid rgba(245,240,235,0.12)",
      borderRadius: "100px",
      padding: "14px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "13px",
      fontWeight: 600,
      letterSpacing: "1px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
  };

  return (
    <div style={s.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <section
        ref={registerRef("hero")}
        style={{
          padding: "100px 24px 80px",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.10) 0%, transparent 70%)",
        }}
      >
        <div style={s.maxW}>
          <div style={animateIn(isVisible("hero"))}>
            <span style={s.label}>Employer Talent Pipeline</span>
            <h1 style={s.h1}>
              Access Philadelphia's Most
              <br />
              Active Developer Network
            </h1>
            <p style={{ ...s.body, maxWidth: "650px", marginBottom: "40px" }}>
              3,500+ developers. 204+ events. Direct partnerships with Google
              and Anthropic. Code & Coffee Philadelphia is where the city's
              best builders gather every week. Skip the recruiter black hole
              and hire from the community that ships.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "20px",
              maxWidth: "800px",
              ...animateIn(isVisible("hero"), 200),
            }}
          >
            {[
              { num: "3,500+", lbl: "Active Members" },
              { num: "78%", lbl: "JavaScript / TS" },
              { num: "51%", lbl: "AI / ML Skills" },
              { num: "$121K", lbl: "Avg Philly Tech Salary" },
              { num: "4.7", lbl: "Community Rating" },
            ].map((st) => (
              <div key={st.lbl}>
                <div style={s.statNum}>{st.num}</div>
                <div style={s.statLabel}>{st.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Distribution */}
      <section
        ref={registerRef("skills")}
        style={{ padding: "80px 24px" }}
      >
        <div style={s.maxW}>
          <div style={animateIn(isVisible("skills"))}>
            <span style={s.label}>Skill Distribution</span>
            <h2 style={s.h2}>What Our Members Build With</h2>
            <p style={{ ...s.body, maxWidth: "600px", marginBottom: "40px" }}>
              Based on community surveys, event participation, and project
              submissions across 204+ events.
            </p>
          </div>

          <div
            style={{
              ...s.card,
              padding: "32px 20px",
              ...animateIn(isVisible("skills"), 200),
            }}
          >
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={SKILL_DATA}
                layout="vertical"
                margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
              >
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill: "rgba(245,240,235,0.3)", fontSize: 11, fontFamily: "'Space Mono', monospace" }}
                  axisLine={{ stroke: "rgba(245,240,235,0.06)" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="skill"
                  width={160}
                  tick={{ fill: "rgba(245,240,235,0.6)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(232,145,58,0.04)" }} />
                <Bar
                  dataKey="pct"
                  fill="#E8913A"
                  radius={[0, 6, 6, 0]}
                  animationDuration={1200}
                  animationBegin={chartAnimated ? 0 : 99999}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Experience Distribution */}
      <section
        ref={registerRef("experience")}
        style={{
          padding: "40px 24px 80px",
        }}
      >
        <div style={s.maxW}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "32px",
              alignItems: "center",
            }}
          >
            <div style={animateIn(isVisible("experience"))}>
              <span style={s.label}>Experience Levels</span>
              <h2 style={s.h2}>Talent for Every Role</h2>
              <p style={s.body}>
                Our community spans the full experience spectrum, from career
                changers writing their first lines of code to staff engineers
                with 15+ years at companies like Google, Microsoft, and
                Comcast. The largest segment is mid-level professionals
                actively building and leveling up.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "24px" }}>
                {EXPERIENCE_DATA.map((level) => (
                  <div key={level.name} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "3px",
                        background: level.color,
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, fontSize: "14px" }}>{level.name}</div>
                    <div
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#E8913A",
                      }}
                    >
                      {level.value}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                ...s.card,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                ...animateIn(isVisible("experience"), 200),
              }}
            >
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={EXPERIENCE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={120}
                    paddingAngle={3}
                    dataKey="value"
                    animationDuration={1000}
                  >
                    {EXPERIENCE_DATA.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        ref={registerRef("process")}
        style={{
          padding: "80px 24px",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.04) 0%, transparent 70%)",
        }}
      >
        <div style={s.maxW}>
          <div style={{ textAlign: "center", ...animateIn(isVisible("process")) }}>
            <span style={s.label}>How It Works</span>
            <h2 style={s.h2}>From Opportunity to Hire</h2>
            <p style={{ ...s.body, maxWidth: "550px", margin: "0 auto 60px" }}>
              A streamlined pipeline that connects your opening to pre-vetted
              candidates from Philadelphia's most active developer community.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "24px",
            }}
          >
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  style={{
                    ...s.card,
                    textAlign: "center",
                    position: "relative",
                    ...animateIn(isVisible("process"), idx * 120),
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "32px",
                      fontWeight: 700,
                      color: "rgba(232,145,58,0.15)",
                      marginBottom: "16px",
                    }}
                  >
                    {step.num}
                  </div>
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background: "rgba(232,145,58,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                    }}
                  >
                    <Icon size={22} color="#E8913A" />
                  </div>
                  <h3 style={s.h3}>{step.title}</h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "rgba(245,240,235,0.55)",
                      lineHeight: 1.7,
                    }}
                  >
                    {step.description}
                  </p>

                  {idx < PROCESS_STEPS.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        right: "-16px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "rgba(232,145,58,0.2)",
                        display: "none",
                      }}
                      className="arrow-connector"
                    >
                      <ChevronRight size={20} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Placement Success Stories */}
      <section ref={registerRef("stories")} style={{ padding: "80px 24px" }}>
        <div style={s.maxW}>
          <div style={{ textAlign: "center", ...animateIn(isVisible("stories")) }}>
            <span style={s.label}>Placement Success</span>
            <h2 style={s.h2}>Members Who Found Their Next Role</h2>
          </div>

          {/* Story Carousel */}
          <div
            style={{
              ...s.card,
              background: "rgba(232,145,58,0.04)",
              borderColor: "rgba(232,145,58,0.12)",
              marginTop: "32px",
              textAlign: "center",
              padding: "40px 32px",
              minHeight: "220px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              ...animateIn(isVisible("stories"), 200),
            }}
          >
            <blockquote
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(16px, 2.5vw, 22px)",
                fontStyle: "italic",
                lineHeight: 1.7,
                color: "rgba(245,240,235,0.85)",
                margin: "0 auto 24px",
                maxWidth: "700px",
                opacity: storyFading ? 0 : 1,
                transform: storyFading ? "translateY(8px)" : "translateY(0)",
                transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              "{SUCCESS_STORIES[activeStoryIdx].quote}"
            </blockquote>
            <div
              style={{
                opacity: storyFading ? 0 : 1,
                transition: "opacity 0.3s ease 50ms",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 600 }}>
                {SUCCESS_STORIES[activeStoryIdx].name}
              </div>
              <div style={{ fontSize: "13px", color: "rgba(245,240,235,0.4)", marginTop: "4px" }}>
                {SUCCESS_STORIES[activeStoryIdx].from} &rarr;{" "}
                {SUCCESS_STORIES[activeStoryIdx].to}
              </div>
            </div>

            {/* Dots */}
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "24px" }}>
              {SUCCESS_STORIES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setStoryFading(true);
                    setTimeout(() => {
                      setActiveStoryIdx(idx);
                      setStoryFading(false);
                    }, 200);
                  }}
                  style={{
                    width: idx === activeStoryIdx ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "100px",
                    background: idx === activeStoryIdx ? "#E8913A" : "rgba(245,240,235,0.15)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Story cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              marginTop: "24px",
            }}
          >
            {SUCCESS_STORIES.map((story, idx) => (
              <div
                key={story.name}
                style={{
                  ...s.card,
                  padding: "20px",
                  cursor: "pointer",
                  border: `1px solid ${idx === activeStoryIdx ? "rgba(232,145,58,0.25)" : "rgba(245,240,235,0.06)"}`,
                  background: idx === activeStoryIdx ? "rgba(232,145,58,0.04)" : "#111111",
                  ...animateIn(isVisible("stories"), 300 + idx * 80),
                }}
                onClick={() => {
                    setStoryFading(true);
                    setTimeout(() => {
                      setActiveStoryIdx(idx);
                      setStoryFading(false);
                    }, 200);
                  }}
                onMouseEnter={(e) => {
                  if (idx !== activeStoryIdx)
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.15)";
                }}
                onMouseLeave={(e) => {
                  if (idx !== activeStoryIdx)
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                }}
              >
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "#E8913A",
                    marginBottom: "8px",
                  }}
                >
                  {story.tag}
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "4px" }}>
                  {story.name}
                </div>
                <div style={{ fontSize: "12px", color: "rgba(245,240,235,0.35)" }}>
                  {story.from} &rarr; {story.to}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section
        ref={registerRef("tiers")}
        style={{
          padding: "80px 24px",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.04) 0%, transparent 70%)",
        }}
      >
        <div style={s.maxW}>
          <div style={{ textAlign: "center", ...animateIn(isVisible("tiers")) }}>
            <span style={s.label}>Partnership Tiers</span>
            <h2 style={s.h2}>Invest in Philadelphia's Talent</h2>
            <p style={{ ...s.body, maxWidth: "550px", margin: "0 auto 48px" }}>
              From free community access to full-service enterprise pipelines,
              choose the engagement level that matches your hiring needs.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {PARTNERSHIP_TIERS.map((tier, idx) => (
              <div
                key={tier.name}
                style={{
                  ...s.card,
                  border: tier.highlighted
                    ? "1px solid rgba(232,145,58,0.3)"
                    : "1px solid rgba(245,240,235,0.06)",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: tier.highlighted ? "0 4px 32px rgba(232,145,58,0.08)" : "none",
                  ...animateIn(isVisible("tiers"), idx * 120),
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(232,145,58,0.3)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = tier.highlighted
                    ? "rgba(232,145,58,0.3)"
                    : "rgba(245,240,235,0.06)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {tier.highlighted && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "2px",
                      background: "linear-gradient(90deg, transparent, #E8913A, transparent)",
                    }}
                  />
                )}

                {tier.highlighted && (
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "10px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "#E8913A",
                      background: "rgba(232,145,58,0.08)",
                      padding: "4px 10px",
                      borderRadius: "100px",
                      display: "inline-block",
                      marginBottom: "16px",
                    }}
                  >
                    Recommended
                  </div>
                )}

                <h3 style={s.h3}>{tier.name}</h3>
                <div style={s.statNum}>{tier.price}</div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "rgba(245,240,235,0.35)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: "24px",
                  }}
                >
                  {tier.priceSub}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    marginBottom: "24px",
                  }}
                >
                  {tier.features.map((f, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        fontSize: "14px",
                        color: "rgba(245,240,235,0.6)",
                        lineHeight: 1.5,
                      }}
                    >
                      <CheckCircle
                        size={14}
                        color="#E8913A"
                        style={{ marginTop: "3px", flexShrink: 0 }}
                      />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  style={tier.highlighted ? s.btn : s.btnSecondary}
                  onMouseEnter={(e) => {
                    if (tier.highlighted) {
                      e.currentTarget.style.background = "#C4722C";
                    } else {
                      e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)";
                      e.currentTarget.style.color = "#E8913A";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (tier.highlighted) {
                      e.currentTarget.style.background = "#E8913A";
                    } else {
                      e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                      e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                    }
                  }}
                >
                  {tier.cta}
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Hire From C&C */}
      <section ref={registerRef("why")} style={{ padding: "80px 24px" }}>
        <div style={s.maxW}>
          <div style={{ textAlign: "center", ...animateIn(isVisible("why")) }}>
            <span style={s.label}>The Advantage</span>
            <h2 style={s.h2}>Why Hire From Code & Coffee</h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px",
              marginTop: "40px",
            }}
          >
            {[
              {
                icon: Target,
                title: "Pre-Vetted by Community",
                text: "Candidates who show up weekly to code, discuss AI papers, and build projects are demonstrably committed. Community endorsement is the strongest signal.",
              },
              {
                icon: Zap,
                title: "AI-Native Developers",
                text: "Our members train with Claude Code, Gemini CLI, and cutting-edge AI tools every week. They arrive AI-fluent from day one.",
              },
              {
                icon: Building2,
                title: "Philadelphia Ecosystem",
                text: "Connected to the $92 billion Philadelphia tech ecosystem. Sponsors include Google, Anthropic, Ben Franklin Technology Partners, and Pennovation Center.",
              },
              {
                icon: DollarSign,
                title: "CRA-Qualifying",
                text: "For banks: hiring from our community supports workforce development in LMI areas. Qualifies as Community Reinvestment Act activity.",
              },
              {
                icon: TrendingUp,
                title: "Faster Hiring Cycles",
                text: "Skip the recruiter black hole. Our members are active builders with visible portfolios, GitHub contributions, and community references.",
              },
              {
                icon: Award,
                title: "Diverse Talent Pool",
                text: "Career changers, international engineers, returning professionals, and self-taught builders. Diversity is built into our community DNA.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    ...s.card,
                    ...animateIn(isVisible("why"), idx * 80),
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Icon size={20} color="#E8913A" style={{ marginBottom: "12px" }} />
                  <h3 style={{ ...s.h3, fontSize: "17px" }}>{item.title}</h3>
                  <p style={{ fontSize: "14px", color: "rgba(245,240,235,0.55)", lineHeight: 1.7 }}>
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "100px 24px",
          textAlign: "center",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.08) 0%, transparent 70%)",
        }}
      >
        <div style={s.maxW}>
          <span style={s.label}>Get Started</span>
          <h2
            style={{
              ...s.h1,
              fontSize: "clamp(28px, 4vw, 48px)",
            }}
          >
            Your Next Great Hire Is
            <br />
            Already in Our Community
          </h2>
          <p style={{ ...s.body, maxWidth: "550px", margin: "0 auto 40px" }}>
            Schedule a call with our talent team. Tell us what you are
            building and we will connect you with developers who fit.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
            <button
              style={s.btn}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C4722C";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#E8913A";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              Schedule a Call
              <ArrowRight size={14} />
            </button>
            <button
              style={s.btnSecondary}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)";
                e.currentTarget.style.color = "#E8913A";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                e.currentTarget.style.color = "rgba(245,240,235,0.5)";
              }}
            >
              Post a Role for Free
              <Briefcase size={14} />
            </button>
          </div>

          <div
            style={{
              marginTop: "60px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "24px",
              fontSize: "12px",
              color: "rgba(245,240,235,0.25)",
            }}
          >
            {[
              "Google",
              "Anthropic",
              "SaaS Talent",
              "Ben Franklin Technology Partners",
              "Pennovation Center",
              "One Six One Ventures",
            ].map((name) => (
              <span
                key={name}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  fontSize: "10px",
                }}
              >
                {name}
              </span>
            ))}
          </div>

          <div
            style={{
              marginTop: "40px",
              fontSize: "12px",
              color: "rgba(245,240,235,0.2)",
              lineHeight: 1.8,
            }}
          >
            Code & Coffee Philadelphia | codephiladelphia.com |
            meetup.com/code-coffee-philly
            <br />
            Fiscally sponsored by The Hack Foundation, 501(c)(3) EIN
            81-2908499
          </div>
        </div>
      </section>
    </div>
  );
}
