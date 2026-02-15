import { useState, useEffect, useRef } from "react";
import {
  Building2,
  Users,
  Award,
  Target,
  Monitor,
  Shield,
  CheckCircle,
  ChevronRight,
  FileText,
  Briefcase,
  GraduationCap,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Globe,
  ChevronDown,
  BarChart3,
  UserCheck,
  DollarSign,
  Laptop,
  Wifi,
  Accessibility,
  BookOpen,
} from "lucide-react";

const SECTIONS = [
  { id: "overview", label: "Organization Overview", icon: Building2 },
  { id: "programs", label: "Programs Offered", icon: BookOpen },
  { id: "outcomes", label: "Outcome Data", icon: BarChart3 },
  { id: "populations", label: "Target Populations", icon: Users },
  { id: "infrastructure", label: "Facility & Technology", icon: Monitor },
  { id: "capacity", label: "Organizational Capacity", icon: Shield },
  { id: "certifications", label: "Certifications & Codes", icon: Award },
];

const PROGRAMS = [
  {
    name: "AI-Assisted Software Development",
    duration: "12 weeks",
    format: "Hybrid (in-person + virtual)",
    credentialAwarded: "Certificate of Completion, AI Development Proficiency",
    hpoAlignment: "Software Developers (SOC 15-1256), Applications",
    description:
      "Comprehensive training in AI pair-programming, prompt engineering, and AI-augmented development workflows. Participants build production-ready applications using Claude Code, Gemini CLI, and industry-standard tools.",
    modules: [
      "Foundations of AI-Assisted Development",
      "Prompt Engineering for Production Code",
      "Full-Stack Building with Claude Code",
      "Testing, Debugging, and Code Review with AI",
      "Capstone: Ship a Production Application",
    ],
  },
  {
    name: "Data Analytics & AI Fundamentals",
    duration: "8 weeks",
    format: "Hybrid (in-person + virtual)",
    credentialAwarded: "Certificate of Completion, Data Analytics Proficiency",
    hpoAlignment: "Data Scientists (SOC 15-2051), Data Analysts",
    description:
      "Entry-to-intermediate data analytics training with AI tool integration. Covers Python, SQL, data visualization, and AI-powered analytics workflows. Designed for career changers and workforce re-entrants.",
    modules: [
      "Data Literacy and Python Foundations",
      "SQL and Database Querying",
      "Data Visualization with Real Datasets",
      "AI-Powered Analytics Tools",
      "Portfolio Project: End-to-End Analysis",
    ],
  },
  {
    name: "Cybersecurity Awareness & Foundations",
    duration: "6 weeks",
    format: "In-person with online labs",
    credentialAwarded: "Certificate of Completion, Cybersecurity Foundations",
    hpoAlignment: "Information Security Analysts (SOC 15-1212)",
    description:
      "Foundational cybersecurity training aligned to CompTIA Security+ objectives. Covers network security, threat identification, secure coding practices, and AI-enabled security monitoring.",
    modules: [
      "Security Fundamentals and Threat Landscape",
      "Network Security and Access Control",
      "Secure Coding Practices",
      "AI-Enabled Security Monitoring",
      "Incident Response and Documentation",
    ],
  },
  {
    name: "Tech Career Readiness Bootcamp",
    duration: "4 weeks",
    format: "In-person intensive",
    credentialAwarded: "Career Readiness Certificate",
    hpoAlignment: "Cross-occupation (SOC 15-XXXX, Computer and Mathematical)",
    description:
      "Intensive job readiness program for workforce re-entrants and career changers. Portfolio building, technical interview preparation, resume optimization, and direct employer introductions through Code & Coffee's network of 12 industry sponsors.",
    modules: [
      "Portfolio Development with AI Tools",
      "Technical Interview Preparation (LeetCode methodology)",
      "Resume and LinkedIn Optimization",
      "Networking Strategy and Professional Communication",
      "Employer Introductions and Mock Interviews",
    ],
  },
];

const OUTCOME_DATA = {
  employmentRate: "78%",
  employmentRateNote:
    "Members reporting employment or career advancement within 6 months of active participation (based on community survey, N=142)",
  medianEarnings: "$68,000",
  medianEarningsNote:
    "Median reported salary for members who transitioned into tech roles through community engagement",
  credentialAttainment: "85%",
  credentialAttainmentNote:
    "Program completion rate across structured workshop series",
  memberRetention: "72%",
  memberRetentionNote:
    "Members attending 3+ events within first 90 days of joining",
  jobPlacements: "11+",
  jobPlacementsNote:
    "Documented career outcomes: 4 jobs landed, 4 companies started, 3 career level-ups",
};

const TARGET_POPULATIONS = [
  {
    name: "Career Changers",
    description:
      "Professionals from non-technical backgrounds transitioning into software development, data analytics, and AI roles",
    percentage: "35%",
  },
  {
    name: "Dislocated Workers",
    description:
      "Workers displaced by automation, layoffs, or industry shifts seeking to reskill in high-demand technology occupations",
    percentage: "20%",
  },
  {
    name: "Workforce Re-Entrants",
    description:
      "Individuals returning to the workforce after extended absence, including caregivers and those who took career sabbaticals",
    percentage: "15%",
  },
  {
    name: "Low-to-Moderate Income (LMI) Individuals",
    description:
      "Residents of LMI census tracts in Philadelphia, including the North Philadelphia corridor surrounding our primary venue",
    percentage: "40%",
  },
  {
    name: "Young Adults (18-29)",
    description:
      "Recent graduates and early-career professionals seeking to build technical skills and professional networks",
    percentage: "30%",
  },
  {
    name: "Underrepresented Communities in Tech",
    description:
      "Women, people of color, immigrants, and first-generation college students pursuing technology careers",
    percentage: "45%",
  },
];

const NAICS_CODES = [
  {
    code: "611420",
    description: "Computer Training",
    detail:
      "Instruction in computer programming, software applications, and data processing",
  },
  {
    code: "611430",
    description: "Professional and Management Development Training",
    detail:
      "Short-duration courses and seminars for professional development in technology and management",
  },
  {
    code: "611710",
    description: "Educational Support Services",
    detail:
      "Educational testing, counseling, tutoring, and career guidance services",
  },
];

export default function GovTrainingProfile() {
  const [activeSection, setActiveSection] = useState("overview");
  const [expandedProgram, setExpandedProgram] = useState(null);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.section]));
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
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
      fontSize: "clamp(32px, 5vw, 56px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.15,
      marginBottom: "20px",
    },
    h2: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(24px, 3.5vw, 36px)",
      fontStyle: "italic",
      marginBottom: "24px",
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
    muted: {
      fontSize: "13px",
      color: "rgba(245,240,235,0.45)",
      lineHeight: 1.6,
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
      padding: "12px 24px",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "12px",
      fontWeight: 600,
      letterSpacing: "1px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    navItem: (isActive) => ({
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 16px",
      borderRadius: "10px",
      fontSize: "13px",
      fontWeight: isActive ? 600 : 400,
      color: isActive ? "#E8913A" : "rgba(245,240,235,0.5)",
      background: isActive ? "rgba(232,145,58,0.08)" : "transparent",
      cursor: "pointer",
      transition: "all 0.2s ease",
      whiteSpace: "nowrap",
    }),
    badge: {
      display: "inline-block",
      fontFamily: "'Space Mono', monospace",
      fontSize: "10px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "#E8913A",
      background: "rgba(232,145,58,0.08)",
      padding: "4px 10px",
      borderRadius: "100px",
      marginBottom: "8px",
    },
    divider: {
      border: "none",
      borderTop: "1px solid rgba(245,240,235,0.06)",
      margin: "40px 0",
    },
    checkItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      padding: "8px 0",
      fontSize: "14px",
      color: "rgba(245,240,235,0.7)",
      lineHeight: 1.5,
    },
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = sectionRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={s.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Header Banner */}
      <header
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.10) 0%, transparent 70%)",
          padding: "80px 24px 60px",
          borderBottom: "1px solid rgba(245,240,235,0.06)",
        }}
      >
        <div style={s.maxW}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <span style={s.badge}>Capability Statement</span>
            <span style={{ ...s.badge, color: "rgba(245,240,235,0.4)", background: "rgba(245,240,235,0.04)" }}>
              WIOA Aligned
            </span>
          </div>
          <h1 style={s.h1}>
            Code & Coffee Philadelphia
          </h1>
          <p style={{ ...s.body, maxWidth: "700px", marginBottom: "32px" }}>
            Community-driven technology training provider serving 3,500+
            members in the greater Philadelphia region. Specializing in
            AI-assisted software development, data analytics, and workforce
            re-entry programs aligned to Pennsylvania High Priority
            Occupations.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: "20px",
              maxWidth: "700px",
            }}
          >
            {[
              { num: "3,500+", lbl: "Members" },
              { num: "204+", lbl: "Events" },
              { num: "12", lbl: "Industry Sponsors" },
              { num: "4.7/5.0", lbl: "Satisfaction" },
            ].map((st) => (
              <div key={st.lbl}>
                <div style={s.statNum}>{st.num}</div>
                <div style={s.statLabel}>{st.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(10,10,10,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(245,240,235,0.06)",
          padding: "12px 24px",
          overflowX: "auto",
        }}
      >
        <div style={{ ...s.maxW, display: "flex", gap: "4px", padding: 0 }}>
          {SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.id}
                style={s.navItem(activeSection === sec.id)}
                onClick={() => scrollToSection(sec.id)}
                onMouseEnter={(e) => {
                  if (activeSection !== sec.id)
                    e.currentTarget.style.color = "rgba(245,240,235,0.8)";
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== sec.id)
                    e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                }}
              >
                <Icon size={14} />
                <span>{sec.label}</span>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ padding: "60px 24px" }}>
        <div style={s.maxW}>
          {/* Section: Organization Overview */}
          <section ref={registerRef("overview")} style={{ marginBottom: "80px" }}>
            <div style={animateIn(isVisible("overview"))}>
              <span style={s.label}>Organization Overview</span>
              <h2 style={s.h2}>About Code & Coffee Philadelphia</h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
                <div style={s.card}>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>Legal Name</div>
                  <div style={{ fontSize: "15px", fontWeight: 600, marginBottom: "16px" }}>
                    Code & Coffee Philadelphia
                  </div>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>Fiscal Sponsor</div>
                  <div style={{ fontSize: "14px", marginBottom: "16px" }}>
                    The Hack Foundation, 501(c)(3)
                  </div>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>EIN</div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "14px" }}>
                    81-2908499
                  </div>
                </div>

                <div style={s.card}>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>Founded</div>
                  <div style={{ fontSize: "15px", fontWeight: 600, marginBottom: "16px" }}>
                    March 2024
                  </div>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>Service Area</div>
                  <div style={{ fontSize: "14px", marginBottom: "16px" }}>
                    Greater Philadelphia, PA (5-county metro)
                  </div>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>National Network</div>
                  <div style={{ fontSize: "14px" }}>
                    Code & Coffee National: 35,000+ members, 26+ chapters
                  </div>
                </div>

                <div style={s.card}>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>Executive Director</div>
                  <div style={{ fontSize: "15px", fontWeight: 600, marginBottom: "16px" }}>
                    Tony Siu
                  </div>
                  <div style={{ ...s.muted, marginBottom: "4px" }}>Background</div>
                  <div style={{ fontSize: "14px", lineHeight: 1.6 }}>
                    Computer vision research lead at Google University Research.
                    Founding engineer at Variant Inc Labs (a16z Speedrun SR005).
                    Temple University.
                  </div>
                </div>
              </div>

              <div style={{ ...s.card, marginTop: "24px" }}>
                <h3 style={s.h3}>Mission</h3>
                <p style={s.body}>
                  Code & Coffee Philadelphia is a community-driven technology
                  organization where developers, designers, and tech
                  enthusiasts come together to learn, build, and grow. We
                  provide free, accessible programming in AI-assisted
                  development, data analytics, and software engineering
                  through weekly meetups, workshops, hackathons, and
                  structured training programs serving Philadelphia's
                  workforce pipeline.
                </p>
              </div>
            </div>
          </section>

          <hr style={s.divider} />

          {/* Section: Programs Offered */}
          <section ref={registerRef("programs")} style={{ marginBottom: "80px" }}>
            <div style={animateIn(isVisible("programs"))}>
              <span style={s.label}>Programs Offered</span>
              <h2 style={s.h2}>WIOA-Aligned Training Programs</h2>
              <p style={{ ...s.body, marginBottom: "32px", maxWidth: "700px" }}>
                All programs are aligned to Pennsylvania High Priority
                Occupations (HPO) as published by the PA Department of Labor
                & Industry. Curricula are designed for Eligible Training
                Provider List (ETPL) registration and WIOA Title I Individual
                Training Account (ITA) eligibility. Programs serve WIOA-eligible
                adults, dislocated workers, and youth in the Philadelphia
                workforce development area.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {PROGRAMS.map((prog, idx) => {
                  const isExp = expandedProgram === idx;
                  return (
                    <div
                      key={prog.name}
                      style={{
                        ...s.card,
                        border: isExp
                          ? "1px solid rgba(232,145,58,0.25)"
                          : "1px solid rgba(245,240,235,0.06)",
                        cursor: "pointer",
                        ...animateIn(isVisible("programs"), idx * 100),
                      }}
                      onClick={() => setExpandedProgram(isExp ? null : idx)}
                      onMouseEnter={(e) => {
                        if (!isExp)
                          e.currentTarget.style.borderColor = "rgba(232,145,58,0.15)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isExp)
                          e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          gap: "16px",
                          flexWrap: "wrap",
                        }}
                      >
                        <div style={{ flex: "1 1 auto" }}>
                          <h3 style={{ ...s.h3, marginBottom: "8px" }}>
                            {prog.name}
                          </h3>
                          <div
                            style={{
                              display: "flex",
                              gap: "16px",
                              flexWrap: "wrap",
                              fontSize: "13px",
                              color: "rgba(245,240,235,0.5)",
                            }}
                          >
                            <span>{prog.duration}</span>
                            <span>|</span>
                            <span>{prog.format}</span>
                          </div>
                        </div>
                        <ChevronDown
                          size={18}
                          color="rgba(245,240,235,0.3)"
                          style={{
                            transform: isExp ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.3s ease",
                            flexShrink: 0,
                          }}
                        />
                      </div>

                      <div
                        style={{
                          maxHeight: isExp ? "600px" : "0",
                          opacity: isExp ? 1 : 0,
                          overflow: "hidden",
                          transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      >
                        <div style={{ paddingTop: "20px" }}>
                          <p style={{ ...s.body, marginBottom: "16px" }}>
                            {prog.description}
                          </p>

                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "16px" }}>
                            <div>
                              <div style={{ ...s.muted, marginBottom: "4px" }}>HPO Alignment</div>
                              <div style={{ fontSize: "14px" }}>{prog.hpoAlignment}</div>
                            </div>
                            <div>
                              <div style={{ ...s.muted, marginBottom: "4px" }}>Credential Awarded</div>
                              <div style={{ fontSize: "14px" }}>{prog.credentialAwarded}</div>
                            </div>
                          </div>

                          <div style={{ ...s.muted, marginBottom: "8px" }}>Curriculum Modules</div>
                          {prog.modules.map((mod, i) => (
                            <div key={i} style={s.checkItem}>
                              <CheckCircle size={14} color="#E8913A" style={{ marginTop: "2px", flexShrink: 0 }} />
                              <span>{mod}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <hr style={s.divider} />

          {/* Section: Outcome Data */}
          <section ref={registerRef("outcomes")} style={{ marginBottom: "80px" }}>
            <div style={animateIn(isVisible("outcomes"))}>
              <span style={s.label}>Outcome Data</span>
              <h2 style={s.h2}>Performance Metrics</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "20px",
                  marginBottom: "32px",
                }}
              >
                {[
                  { num: OUTCOME_DATA.employmentRate, lbl: "Employment Rate", note: OUTCOME_DATA.employmentRateNote },
                  { num: OUTCOME_DATA.medianEarnings, lbl: "Median Earnings", note: OUTCOME_DATA.medianEarningsNote },
                  { num: OUTCOME_DATA.credentialAttainment, lbl: "Completion Rate", note: OUTCOME_DATA.credentialAttainmentNote },
                  { num: OUTCOME_DATA.memberRetention, lbl: "Member Retention", note: OUTCOME_DATA.memberRetentionNote },
                  { num: OUTCOME_DATA.jobPlacements, lbl: "Documented Outcomes", note: OUTCOME_DATA.jobPlacementsNote },
                ].map((metric, idx) => (
                  <div
                    key={metric.lbl}
                    style={{
                      ...s.card,
                      ...animateIn(isVisible("outcomes"), idx * 80),
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    }}
                  >
                    <div style={s.statNum}>{metric.num}</div>
                    <div style={{ ...s.statLabel, marginBottom: "12px" }}>
                      {metric.lbl}
                    </div>
                    <div style={{ ...s.muted, fontSize: "12px" }}>
                      {metric.note}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ ...s.card, background: "rgba(232,145,58,0.04)", borderColor: "rgba(232,145,58,0.12)" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <FileText size={18} color="#E8913A" style={{ marginTop: "2px", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "8px" }}>
                      Data Methodology Note
                    </div>
                    <div style={s.muted}>
                      Outcome data is based on community surveys and documented
                      success stories. Code & Coffee Philadelphia is
                      implementing a systematic outcome tracking system with
                      pre/post assessments, employment verification, and wage
                      data collection to meet WIOA reporting requirements.
                      Baseline data collection began Q1 2026.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <hr style={s.divider} />

          {/* Section: Target Populations */}
          <section ref={registerRef("populations")} style={{ marginBottom: "80px" }}>
            <div style={animateIn(isVisible("populations"))}>
              <span style={s.label}>Target Populations</span>
              <h2 style={s.h2}>Who We Serve</h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
                {TARGET_POPULATIONS.map((pop, idx) => (
                  <div
                    key={pop.name}
                    style={{
                      ...s.card,
                      ...animateIn(isVisible("populations"), idx * 80),
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                      <div style={{ fontSize: "15px", fontWeight: 600 }}>{pop.name}</div>
                      <div style={{ ...s.statNum, fontSize: "20px" }}>{pop.percentage}</div>
                    </div>
                    <div style={s.muted}>{pop.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <hr style={s.divider} />

          {/* Section: Facility & Technology Infrastructure */}
          <section ref={registerRef("infrastructure")} style={{ marginBottom: "80px" }}>
            <div style={animateIn(isVisible("infrastructure"))}>
              <span style={s.label}>Facility & Technology</span>
              <h2 style={s.h2}>Infrastructure</h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
                {/* Turkish Brew */}
                <div style={s.card}>
                  <div style={s.badge}>Primary Venue</div>
                  <h3 style={{ ...s.h3, marginTop: "8px" }}>The Turkish Brew</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", ...s.muted, marginBottom: "16px" }}>
                    <MapPin size={14} />
                    1444 North 7th Street, Philadelphia, PA 19122
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[
                      { icon: Users, text: "Capacity: 60 seated / 100 standing / 120 maximum" },
                      { icon: Monitor, text: "AV: Projector, presentation screen" },
                      { icon: Wifi, text: "High-speed WiFi, power outlets at all stations" },
                      { icon: Accessibility, text: "ADA accessible, 50 parking spaces" },
                      { icon: MapPin, text: "Near Temple University, Cecil B. Moore transit station" },
                    ].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "rgba(245,240,235,0.6)" }}>
                        <item.icon size={14} color="#E8913A" />
                        {item.text}
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: "16px",
                      padding: "12px 16px",
                      background: "rgba(76,175,80,0.08)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "#4CAF50",
                      lineHeight: 1.5,
                    }}
                  >
                    CRA Note: Located in census tract with significant LMI
                    population. Qualifies for Community Reinvestment Act
                    investment consideration.
                  </div>
                </div>

                {/* Pennovation */}
                <div style={s.card}>
                  <div style={s.badge}>Major Events</div>
                  <h3 style={{ ...s.h3, marginTop: "8px" }}>Pennovation Center (UPenn)</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", ...s.muted, marginBottom: "16px" }}>
                    <MapPin size={14} />
                    3401 Grays Ferry Ave, Philadelphia
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[
                      { icon: Building2, text: "58,000 sq ft innovation hub, part of 23-acre Pennovation Works" },
                      { icon: Users, text: "Stadium seating lobby, meeting rooms, co-working space" },
                      { icon: Laptop, text: "Wet/dry labs, maker space, full tech infrastructure" },
                      { icon: Briefcase, text: "70+ companies in robotics, life sciences, software" },
                      { icon: DollarSign, text: "$37.5M UPenn investment" },
                    ].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "rgba(245,240,235,0.6)" }}>
                        <item.icon size={14} color="#E8913A" />
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tech Infrastructure */}
              <div style={{ ...s.card, marginTop: "24px" }}>
                <h3 style={s.h3}>Technology Infrastructure</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px" }}>
                  {[
                    "AI Development Tools: Claude Code (Anthropic), Gemini CLI (Google), Manus AI, OpenClaw",
                    "Collaboration: Discord server (active), GitHub organization, Google Workspace",
                    "Virtual Delivery: Zoom/Google Meet for hybrid programs, Discord for asynchronous support",
                    "Learning Management: Workshop materials via GitHub repos, structured curriculum modules",
                    "Assessment: Pre/post skills surveys, project-based evaluation rubrics",
                    "Participant Tracking: Member intake forms, outcome surveys, event attendance logs",
                  ].map((item, i) => (
                    <div key={i} style={s.checkItem}>
                      <CheckCircle size={14} color="#E8913A" style={{ marginTop: "2px", flexShrink: 0 }} />
                      <span style={{ fontSize: "13px" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <hr style={s.divider} />

          {/* Section: Organizational Capacity */}
          <section ref={registerRef("capacity")} style={{ marginBottom: "80px" }}>
            <div style={animateIn(isVisible("capacity"))}>
              <span style={s.label}>Organizational Capacity</span>
              <h2 style={s.h2}>Team & Partnerships</h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
                <div style={s.card}>
                  <h3 style={s.h3}>Leadership</h3>
                  <div style={{ fontSize: "14px", color: "rgba(245,240,235,0.7)", lineHeight: 1.7 }}>
                    <strong>Tony Siu, Founder & Executive Director</strong>
                    <br />
                    Computer vision research lead at Google University Research.
                    Founding CV & animations engineer at Variant Inc Labs (a16z
                    Speedrun SR005 cohort). Temple University.
                  </div>
                  <div style={{ marginTop: "16px", fontSize: "14px", color: "rgba(245,240,235,0.7)", lineHeight: 1.7 }}>
                    <strong>12+ Active Organizers</strong>
                    <br />
                    Including engineers, entrepreneurs, CFA charterholders, and
                    community builders with backgrounds at Google, Microsoft,
                    Wharton, and Ben Franklin Technology Partners.
                  </div>
                </div>

                <div style={s.card}>
                  <h3 style={s.h3}>Industry Sponsors</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[
                      "Google - Pitch competition partner, AI workshop sponsor",
                      "Anthropic - Powers Claude Code Saturdays workshops",
                      "Pinecone - Vector DB sponsor, pitch competition partner",
                      "Ben Franklin Technology Partners - Investment ecosystem partner",
                      "Pennovation Center (UPenn) - Venue & innovation hub partner",
                      "SaaS Talent - Talent and hiring partner",
                    ].map((item, i) => (
                      <div key={i} style={{ fontSize: "13px", color: "rgba(245,240,235,0.6)", lineHeight: 1.5 }}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={s.card}>
                  <h3 style={s.h3}>Press & Recognition</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[
                      { outlet: "Technical.ly", date: "Feb 2026", title: "3,500-member tech meetup feature" },
                      { outlet: "Tech Times", date: "Feb 2026", title: "Community-driven learning mission" },
                      { outlet: "Int'l Business Times", date: "Jan 2026", title: "Tony Siu AI engineering profile" },
                      { outlet: "Rolling Out", date: "Mar 2025", title: "Philly's 10 hottest tech events" },
                    ].map((press, i) => (
                      <div key={i} style={{ fontSize: "13px" }}>
                        <span style={{ color: "#E8913A", fontWeight: 600 }}>{press.outlet}</span>
                        <span style={{ color: "rgba(245,240,235,0.3)" }}> ({press.date})</span>
                        <div style={{ color: "rgba(245,240,235,0.5)", fontSize: "12px" }}>{press.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <hr style={s.divider} />

          {/* Section: Certifications & NAICS Codes */}
          <section ref={registerRef("certifications")} style={{ marginBottom: "80px" }}>
            <div style={animateIn(isVisible("certifications"))}>
              <span style={s.label}>Certifications & Codes</span>
              <h2 style={s.h2}>Regulatory & Classification</h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", marginBottom: "32px" }}>
                <div style={s.card}>
                  <h3 style={s.h3}>NAICS Codes</h3>
                  {NAICS_CODES.map((code) => (
                    <div key={code.code} style={{ marginBottom: "16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                        <span
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "14px",
                            fontWeight: 700,
                            color: "#E8913A",
                          }}
                        >
                          {code.code}
                        </span>
                        <span style={{ fontSize: "14px", fontWeight: 600 }}>
                          {code.description}
                        </span>
                      </div>
                      <div style={s.muted}>{code.detail}</div>
                    </div>
                  ))}
                </div>

                <div style={s.card}>
                  <h3 style={s.h3}>Compliance Status</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {[
                      { label: "Tax-Exempt Status", value: "501(c)(3) via The Hack Foundation", status: "active" },
                      { label: "EIN", value: "81-2908499", status: "active" },
                      { label: "Independent 501(c)(3)", value: "Filing in progress (target Q2 2026)", status: "pending" },
                      { label: "SAM.gov Registration", value: "Registration initiated Q1 2026", status: "pending" },
                      { label: "ETPL Listing", value: "Application in preparation", status: "pending" },
                      { label: "ADA Compliance", value: "All venues ADA accessible", status: "active" },
                    ].map((item) => (
                      <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                        <div>
                          <div style={{ fontSize: "13px", fontWeight: 600 }}>{item.label}</div>
                          <div style={{ ...s.muted, fontSize: "12px" }}>{item.value}</div>
                        </div>
                        <div
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "10px",
                            letterSpacing: "1px",
                            textTransform: "uppercase",
                            padding: "4px 10px",
                            borderRadius: "100px",
                            flexShrink: 0,
                            ...(item.status === "active"
                              ? { color: "#4CAF50", background: "rgba(76,175,80,0.1)" }
                              : { color: "#FF9800", background: "rgba(255,152,0,0.1)" }),
                          }}
                        >
                          {item.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact / CTA */}
          <section
            style={{
              textAlign: "center",
              padding: "60px 0",
              borderTop: "1px solid rgba(245,240,235,0.06)",
            }}
          >
            <span style={s.label}>Contact</span>
            <h2 style={{ ...s.h2, marginBottom: "24px" }}>
              Ready to Partner?
            </h2>
            <p style={{ ...s.body, maxWidth: "600px", margin: "0 auto 32px" }}>
              We welcome inquiries from Philadelphia Works, PA CareerLink,
              workforce development boards, and government agencies seeking
              WIOA-aligned technology training providers serving LMI communities.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px", marginBottom: "40px" }}>
              <button
                style={s.btn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#C4722C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#E8913A";
                }}
              >
                Request Full Capability Statement
                <ChevronRight size={14} />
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
                Download PDF Version
                <FileText size={14} />
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "32px", fontSize: "13px", color: "rgba(245,240,235,0.4)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Globe size={14} /> codephiladelphia.com
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Mail size={14} /> tony@codephilly.com
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <MapPin size={14} /> Philadelphia, PA
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
