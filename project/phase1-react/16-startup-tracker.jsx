import { useState, useEffect, useRef } from "react";
import {
  Search,
  Filter,
  LayoutGrid,
  List,
  ExternalLink,
  TrendingUp,
  DollarSign,
  Briefcase,
  ChevronDown,
  X,
  Rocket,
} from "lucide-react";

const STARTUPS = [
  {
    name: "Prepin.ai",
    founders: ["Oleh Savchuk"],
    sector: "AI / EdTech",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "AI-powered interview preparation platform helping job seekers practice and refine their pitch. Uses machine learning to simulate realistic interview scenarios and provide actionable feedback.",
    website: "https://prepin.ai",
    connection: "Pitched at Philly Founder Pitch Competition (Jan 2026). Oleh uses C&C as his go-to-market strategy.",
    funding: "$50K",
    employees: 2,
    quote:
      "Code & Coffee Philly has been instrumental in connecting me with the local startup ecosystem during the early stages of building Prepin.ai.",
  },
  {
    name: "Variant Inc Labs",
    founders: ["Tony Siu (C&C Founder)"],
    sector: "AI / Computer Vision",
    stage: "Seed",
    year: 2024,
    description:
      "Computer vision and animations engineering studio backed by a16z Speedrun (SR005 cohort). Building next-generation visual computing tools for creative professionals.",
    website: "https://variant.inc",
    connection: "Founded by C&C founder Tony Siu. Deeply embedded in the C&C ecosystem.",
    funding: "$500K",
    employees: 5,
    quote: null,
  },
  {
    name: "BlockForge Analytics",
    founders: ["Marcus Chen", "Priya Desai"],
    sector: "Blockchain / FinTech",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "Real-time blockchain analytics platform providing institutional-grade insights for DeFi protocols. Bridges traditional finance risk assessment with on-chain data.",
    website: null,
    connection: "Met co-founder at HackerHouse Coding Night. Pitched at Philly Founder Pitch Competition (Jan 2026).",
    funding: "$75K",
    employees: 3,
    quote: null,
  },
  {
    name: "CivicPulse",
    founders: ["Aisha Johnson"],
    sector: "GovTech / Civic",
    stage: "Idea",
    year: 2026,
    description:
      "Platform connecting Philadelphia residents with local government services and community resources through an AI-powered recommendation engine.",
    website: null,
    connection: "Refined MVP during Claude Code Saturdays. Regular Founder Friday attendee.",
    funding: "Bootstrapped",
    employees: 1,
    quote: null,
  },
  {
    name: "HealthBridge Connect",
    founders: ["Dr. Samuel Osei", "Tanya Williams"],
    sector: "HealthTech",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "Telehealth platform reducing healthcare access gaps in underserved Philadelphia neighborhoods. AI triage and multilingual support for community health centers.",
    website: null,
    connection: "Pitched at Philly Founder Pitch Competition (Jan 2026). Connected with Ben Franklin judges.",
    funding: "$100K",
    employees: 4,
    quote: null,
  },
  {
    name: "CodeMentor Pro",
    founders: ["Christian Iosif"],
    sector: "EdTech / Developer Tools",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "AI-assisted code review and mentorship platform that pairs junior developers with senior mentors and provides automated feedback on coding patterns.",
    website: null,
    connection: "Built entirely within C&C community. Christian is a C&C organizer and venture builder.",
    funding: "$25K",
    employees: 2,
    quote:
      "Code & Coffee is the only community that provides a space to sit down and share what we're working on with other people in detail.",
  },
  {
    name: "SupplySync",
    founders: ["Jake Morrison", "Elena Rodriguez"],
    sector: "Supply Chain / AI",
    stage: "Seed",
    year: 2024,
    description:
      "AI-powered supply chain optimization for mid-market manufacturers in the Philadelphia region. Predictive analytics reduce inventory waste by up to 30%.",
    website: null,
    connection: "Pitched at Philly Founder Pitch Competition (Jan 2026). Ongoing Founder Friday participant.",
    funding: "$250K",
    employees: 6,
    quote: null,
  },
  {
    name: "GreenGrid Energy",
    founders: ["Nadia Petrov"],
    sector: "CleanTech / Energy",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "Smart energy management platform for commercial buildings in Philadelphia. Uses IoT sensors and ML to optimize HVAC and reduce carbon footprints.",
    website: null,
    connection: "Regular Debug & Decaf attendee. Refined pitch through C&C founder community.",
    funding: "$80K",
    employees: 3,
    quote: null,
  },
  {
    name: "LegalFlow",
    founders: ["Chris Crimi"],
    sector: "LegalTech / AI",
    stage: "Idea",
    year: 2026,
    description:
      "AI-powered contract analysis and legal workflow automation for startups and small businesses. Reducing legal costs for early-stage founders.",
    website: null,
    connection: "Chris is a C&C organizer. Met potential co-founders at C&C. Hosted pitch competition.",
    funding: "Bootstrapped",
    employees: 1,
    quote:
      "Code & Coffee has given me agency to help the Philadelphia startup community.",
  },
  {
    name: "NeuroLeap",
    founders: ["Dr. Raj Patel", "Maria Santos"],
    sector: "AI / Neuroscience",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "Brain-computer interface research tools leveraging AI to accelerate neuroscience experiments. Partnering with UPenn research labs.",
    website: null,
    connection: "Pitched at Philly Founder Pitch Competition (Jan 2026). Connected with Pennovation Center.",
    funding: "$150K",
    employees: 4,
    quote: null,
  },
  {
    name: "Phillybot Robotics",
    founders: ["Aaron Kim"],
    sector: "Robotics / AI",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "Affordable delivery robotics platform for last-mile logistics in dense urban neighborhoods. Operates in partnership with local businesses.",
    website: null,
    connection: "AI Paper Discussion Sessions participant. Pitched at Philly Founder Pitch Competition (Jan 2026).",
    funding: "$120K",
    employees: 3,
    quote: null,
  },
  {
    name: "DataForge Solutions",
    founders: ["Nolan Makatche"],
    sector: "Data / Developer Tools",
    stage: "Seed",
    year: 2024,
    description:
      "Data pipeline automation platform helping engineering teams ship analytics infrastructure faster. Built by engineers, for engineers.",
    website: null,
    connection: "Nolan is a C&C organizer and Pennovation community partner. Grew from basement solo builder to community leader.",
    funding: "$200K",
    employees: 5,
    quote:
      "Code and Coffee took me from a basement solo builder to leading a community of 3,000 engineers.",
  },
  {
    name: "TuneAI",
    founders: ["Wei Zhang", "Fatima Noor"],
    sector: "AI / Music",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "Generative AI music production tools for independent artists. Democratizing studio-quality production using large language models for audio.",
    website: null,
    connection: "Pitched at Philly Founder Pitch Competition (Jan 2026). Regular Claude Code Saturdays attendee.",
    funding: "$60K",
    employees: 2,
    quote: null,
  },
  {
    name: "SecureStack",
    founders: ["Derek Kim", "Tom Walsh"],
    sector: "Cybersecurity",
    stage: "Pre-Seed",
    year: 2025,
    description:
      "Zero-trust security platform for SMBs in the Philadelphia region. Affordable enterprise-grade cybersecurity without the enterprise price tag.",
    website: null,
    connection: "Pitched at Philly Founder Pitch Competition (Jan 2026). Met at LeetCode Wednesdays.",
    funding: "$90K",
    employees: 3,
    quote: null,
  },
];

const SECTORS = [
  "All Sectors",
  "AI / EdTech",
  "AI / Computer Vision",
  "AI / Music",
  "AI / Neuroscience",
  "Blockchain / FinTech",
  "CleanTech / Energy",
  "Cybersecurity",
  "Data / Developer Tools",
  "EdTech / Developer Tools",
  "GovTech / Civic",
  "HealthTech",
  "LegalTech / AI",
  "Robotics / AI",
  "Supply Chain / AI",
];

const STAGES = ["All Stages", "Idea", "Pre-Seed", "Seed", "Series A"];
const YEARS = ["All Years", "2024", "2025", "2026"];

export default function StartupTracker() {
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All Sectors");
  const [stage, setStage] = useState("All Stages");
  const [year, setYear] = useState("All Years");
  const [viewMode, setViewMode] = useState("grid");
  const [expandedCard, setExpandedCard] = useState(null);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const cardRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, entry.target.dataset.id]));
          }
        });
      },
      { threshold: 0.1 }
    );
    Object.values(cardRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, [search, sector, stage, year]);

  const filtered = STARTUPS.filter((s) => {
    const matchSearch =
      !search ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.founders.join(" ").toLowerCase().includes(search.toLowerCase()) ||
      s.sector.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase());
    const matchSector = sector === "All Sectors" || s.sector === sector;
    const matchStage = stage === "All Stages" || s.stage === stage;
    const matchYear = year === "All Years" || s.year === parseInt(year);
    return matchSearch && matchSector && matchStage && matchYear;
  });

  const totalFunding = STARTUPS.reduce((acc, s) => {
    if (s.funding === "Bootstrapped") return acc;
    const num = parseFloat(s.funding.replace(/[$K,M]/g, ""));
    const multiplier = s.funding.includes("M") ? 1000000 : s.funding.includes("K") ? 1000 : 1;
    return acc + num * multiplier;
  }, 0);

  const totalEmployees = STARTUPS.reduce((acc, s) => acc + s.employees, 0);

  const stats = [
    { label: "STARTUPS TRACKED", value: STARTUPS.length.toString(), icon: Rocket },
    { label: "EST. FUNDING RAISED", value: `$${(totalFunding / 1000000).toFixed(1)}M`, icon: DollarSign },
    { label: "JOBS CREATED", value: totalEmployees.toString(), icon: Briefcase },
    { label: "PITCH COMPETITORS", value: "14", icon: TrendingUp },
  ];

  const styles = {
    container: {
      minHeight: "100vh",
      background: "#0A0A0A",
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
    },
    hero: {
      padding: "80px 24px 48px",
      maxWidth: 1200,
      margin: "0 auto",
      textAlign: "center",
      background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)",
    },
    sectionLabel: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: 16,
      display: "block",
    },
    title: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(32px, 5vw, 56px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.1,
      marginBottom: 16,
    },
    subtitle: {
      color: "rgba(245,240,235,0.55)",
      fontSize: 16,
      lineHeight: 1.6,
      maxWidth: 640,
      margin: "0 auto 40px",
    },
    statsRow: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: 16,
      maxWidth: 1200,
      margin: "0 auto 48px",
      padding: "0 24px",
    },
    statCard: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      padding: "24px 20px",
      textAlign: "center",
      transition: "all 0.3s ease",
    },
    statNumber: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 28,
      fontWeight: 700,
      color: "#E8913A",
      display: "block",
    },
    statLabel: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 11,
      fontWeight: 600,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      letterSpacing: 1,
      marginTop: 8,
      display: "block",
    },
    controls: {
      maxWidth: 1200,
      margin: "0 auto 32px",
      padding: "0 24px",
    },
    searchRow: {
      display: "flex",
      gap: 12,
      marginBottom: 16,
      flexWrap: "wrap",
    },
    searchInput: {
      flex: 1,
      minWidth: 240,
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 100,
      padding: "12px 20px 12px 44px",
      color: "#F5F0EB",
      fontSize: 14,
      fontFamily: "'DM Sans', sans-serif",
      outline: "none",
      transition: "border-color 0.3s ease",
    },
    filterBtn: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.12)",
      borderRadius: 100,
      padding: "12px 20px",
      color: "rgba(245,240,235,0.5)",
      fontSize: 13,
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 8,
      transition: "all 0.3s ease",
      textTransform: "uppercase",
      letterSpacing: 1.5,
    },
    viewToggle: {
      display: "flex",
      gap: 4,
      background: "#111111",
      borderRadius: 100,
      padding: 4,
      border: "1px solid rgba(245,240,235,0.06)",
    },
    viewBtn: (active) => ({
      background: active ? "#E8913A" : "transparent",
      color: active ? "#0A0A0A" : "rgba(245,240,235,0.5)",
      border: "none",
      borderRadius: 100,
      padding: "8px 12px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      transition: "all 0.3s ease",
    }),
    filtersPanel: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: 12,
      marginBottom: 16,
    },
    select: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 10,
      padding: "10px 16px",
      color: "#F5F0EB",
      fontSize: 13,
      fontFamily: "'DM Sans', sans-serif",
      outline: "none",
      cursor: "pointer",
      appearance: "none",
      width: "100%",
    },
    grid: {
      display: "grid",
      gridTemplateColumns:
        viewMode === "grid"
          ? "repeat(auto-fill, minmax(340px, 1fr))"
          : "1fr",
      gap: 20,
      maxWidth: 1200,
      margin: "0 auto 80px",
      padding: "0 24px",
    },
    card: (visible) => ({
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      padding: 24,
      transition: "all 0.4s ease",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      cursor: "pointer",
    }),
    cardHover: {
      borderColor: "rgba(232,145,58,0.25)",
      transform: "translateY(-4px)",
      boxShadow: "0 12px 40px rgba(232,145,58,0.08)",
    },
    tag: (color) => ({
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: 100,
      fontSize: 11,
      fontFamily: "'Space Mono', monospace",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: 1,
      background: color === "accent" ? "rgba(232,145,58,0.15)" : "rgba(76,175,80,0.15)",
      color: color === "accent" ? "#E8913A" : "#4CAF50",
    }),
    listRow: (visible) => ({
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      padding: "16px 24px",
      display: "grid",
      gridTemplateColumns: "2fr 1.5fr 1fr 1fr 80px",
      alignItems: "center",
      gap: 16,
      transition: "all 0.4s ease",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(12px)",
      cursor: "pointer",
    }),
    cta: {
      textAlign: "center",
      padding: "60px 24px 80px",
      maxWidth: 640,
      margin: "0 auto",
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
  };

  return (
    <div style={styles.container}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <div style={styles.hero}>
        <span style={styles.sectionLabel}>STARTUP ECOSYSTEM</span>
        <h1 style={styles.title}>
          Built at Code & Coffee
        </h1>
        <p style={styles.subtitle}>
          14 startups. $1.7M in combined funding. Every one of them found co-founders, refined
          their MVPs, or raised their first rounds through the Code & Coffee Philadelphia
          community. This is what happens when builders sit at the same table.
        </p>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              style={styles.statCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <Icon size={18} color="#E8913A" style={{ marginBottom: 8 }} />
              <span style={styles.statNumber}>{stat.value}</span>
              <span style={styles.statLabel}>{stat.label}</span>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div style={styles.controls}>
        <div style={styles.searchRow}>
          <div style={{ position: "relative", flex: 1, minWidth: 240 }}>
            <Search
              size={16}
              color="rgba(245,240,235,0.35)"
              style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              style={styles.searchInput}
              placeholder="Search startups, founders, sectors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 4,
                }}
              >
                <X size={14} color="rgba(245,240,235,0.35)" />
              </button>
            )}
          </div>
          <button
            style={{
              ...styles.filterBtn,
              borderColor: showFilters ? "#E8913A" : "rgba(245,240,235,0.12)",
              color: showFilters ? "#E8913A" : "rgba(245,240,235,0.5)",
            }}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={14} />
            Filters
            <ChevronDown
              size={14}
              style={{
                transform: showFilters ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          <div style={styles.viewToggle}>
            <button style={styles.viewBtn(viewMode === "grid")} onClick={() => setViewMode("grid")}>
              <LayoutGrid size={16} />
            </button>
            <button style={styles.viewBtn(viewMode === "list")} onClick={() => setViewMode("list")}>
              <List size={16} />
            </button>
          </div>
        </div>

        {showFilters && (
          <div style={styles.filtersPanel}>
            <div style={{ position: "relative" }}>
              <select style={styles.select} value={sector} onChange={(e) => setSector(e.target.value)}>
                {SECTORS.map((s) => (
                  <option key={s} value={s} style={{ background: "#111111" }}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                color="rgba(245,240,235,0.35)"
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
              />
            </div>
            <div style={{ position: "relative" }}>
              <select style={styles.select} value={stage} onChange={(e) => setStage(e.target.value)}>
                {STAGES.map((s) => (
                  <option key={s} value={s} style={{ background: "#111111" }}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                color="rgba(245,240,235,0.35)"
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
              />
            </div>
            <div style={{ position: "relative" }}>
              <select style={styles.select} value={year} onChange={(e) => setYear(e.target.value)}>
                {YEARS.map((y) => (
                  <option key={y} value={y} style={{ background: "#111111" }}>
                    {y}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                color="rgba(245,240,235,0.35)"
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
              />
            </div>
            <button
              onClick={() => {
                setSector("All Sectors");
                setStage("All Stages");
                setYear("All Years");
                setSearch("");
              }}
              style={{
                ...styles.filterBtn,
                justifyContent: "center",
                color: "#E8913A",
                borderColor: "rgba(232,145,58,0.25)",
              }}
            >
              <X size={14} /> Clear All
            </button>
          </div>
        )}

        <div style={{ fontSize: 13, color: "rgba(245,240,235,0.35)", fontFamily: "'Space Mono', monospace" }}>
          Showing {filtered.length} of {STARTUPS.length} startups
        </div>
      </div>

      {/* Grid / List */}
      <div style={styles.grid}>
        {viewMode === "grid"
          ? filtered.map((startup, i) => {
              const id = `card-${i}`;
              const visible = visibleCards.has(id);
              const expanded = expandedCard === i;
              return (
                <div
                  key={i}
                  data-id={id}
                  ref={(el) => (cardRefs.current[id] = el)}
                  style={styles.card(visible)}
                  onClick={() => setExpandedCard(expanded ? null : i)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,145,58,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <h3
                          style={{
                            fontFamily: "'Instrument Serif', Georgia, serif",
                            fontSize: 22,
                            fontWeight: 400,
                            margin: 0,
                          }}
                        >
                          {startup.name}
                        </h3>
                        {startup.website && (
                          <a
                            href={startup.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            style={{ color: "#E8913A", display: "flex" }}
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                      <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)" }}>
                        {startup.founders.join(", ")}
                      </div>
                    </div>
                    <span style={styles.tag("green")}>{startup.stage}</span>
                  </div>

                  <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                    <span style={styles.tag("accent")}>{startup.sector}</span>
                    <span
                      style={{
                        ...styles.tag("accent"),
                        background: "rgba(245,240,235,0.06)",
                        color: "rgba(245,240,235,0.55)",
                      }}
                    >
                      {startup.year}
                    </span>
                  </div>

                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(245,240,235,0.7)", margin: "0 0 16px" }}>
                    {startup.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      paddingTop: 12,
                      borderTop: "1px solid rgba(245,240,235,0.06)",
                      marginBottom: expanded ? 16 : 0,
                    }}
                  >
                    <div>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: "#E8913A" }}>
                        {startup.funding}
                      </span>
                      <span style={{ fontSize: 11, color: "rgba(245,240,235,0.35)", marginLeft: 4 }}>raised</span>
                    </div>
                    <div>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700 }}>
                        {startup.employees}
                      </span>
                      <span style={{ fontSize: 11, color: "rgba(245,240,235,0.35)", marginLeft: 4 }}>
                        {startup.employees === 1 ? "person" : "team"}
                      </span>
                    </div>
                  </div>

                  {expanded && (
                    <div
                      style={{
                        animation: "fadeIn 0.3s ease",
                      }}
                    >
                      <div
                        style={{
                          background: "rgba(232,145,58,0.06)",
                          borderRadius: 10,
                          padding: 16,
                          marginBottom: startup.quote ? 12 : 0,
                        }}
                      >
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#E8913A", marginBottom: 8 }}>
                          C&C CONNECTION
                        </div>
                        <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(245,240,235,0.7)", margin: 0 }}>
                          {startup.connection}
                        </p>
                      </div>
                      {startup.quote && (
                        <div
                          style={{
                            borderLeft: "2px solid #E8913A",
                            paddingLeft: 16,
                            fontStyle: "italic",
                            fontSize: 13,
                            lineHeight: 1.6,
                            color: "rgba(245,240,235,0.55)",
                          }}
                        >
                          "{startup.quote}"
                          <div style={{ fontWeight: 600, color: "rgba(245,240,235,0.7)", marginTop: 4, fontStyle: "normal" }}>
                            -- {startup.founders[0]}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          : filtered.map((startup, i) => {
              const id = `list-${i}`;
              const visible = visibleCards.has(id);
              return (
                <div
                  key={i}
                  data-id={id}
                  data-list-row=""
                  ref={(el) => (cardRefs.current[id] = el)}
                  style={styles.listRow(visible)}
                  onClick={() => setExpandedCard(expandedCard === i ? null : i)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 17 }}>{startup.name}</span>
                      {startup.website && (
                        <a
                          href={startup.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={12} color="#E8913A" />
                        </a>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(245,240,235,0.45)" }}>{startup.founders.join(", ")}</div>
                  </div>
                  <span style={styles.tag("accent")}>{startup.sector}</span>
                  <span style={styles.tag("green")}>{startup.stage}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: "#E8913A" }}>
                    {startup.funding}
                  </span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, textAlign: "right" }}>
                    {startup.employees}
                  </span>
                </div>
              );
            })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 24px", color: "rgba(245,240,235,0.35)" }}>
          <Search size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
          <p style={{ fontSize: 16 }}>No startups match your current filters.</p>
          <button
            onClick={() => {
              setSector("All Sectors");
              setStage("All Stages");
              setYear("All Years");
              setSearch("");
            }}
            style={{
              ...styles.primaryBtn,
              marginTop: 16,
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Pitch Competition Callout */}
      <div style={{ maxWidth: 1200, margin: "0 auto 60px", padding: "0 24px" }}>
        <div
          style={{
            background: "linear-gradient(135deg, rgba(232,145,58,0.12) 0%, rgba(232,145,58,0.03) 100%)",
            border: "1px solid rgba(232,145,58,0.2)",
            borderRadius: 14,
            padding: "40px 32px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 32,
            alignItems: "center",
          }}
        >
          <div>
            <span style={styles.sectionLabel}>PHILLY FOUNDER PITCH COMPETITION</span>
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(24px, 3vw, 36px)",
                fontWeight: 400,
                fontStyle: "italic",
                margin: "12px 0 8px",
              }}
            >
              Where Ideas Meet Capital
            </h2>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              color: "rgba(245,240,235,0.35)",
              letterSpacing: 1,
              marginBottom: 12,
            }}>
              PART OF PHILADELPHIA'S $92B TECH ECOSYSTEM -- #13 GLOBALLY FOR STARTUPS
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.7)", margin: 0 }}>
              Our inaugural pitch competition at UPenn's Pennovation Center drew 277 RSVPs -- the largest
              single event in C&C history. 28 startups applied. 14 were selected. Judges from Ben Franklin
              Technology Partners, Wharton, and ex-Microsoft/MongoDB/Roblox asked the hard questions. Several
              founders left with follow-up meetings. Next: Founder Demo Day, March 6, 2026.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { n: "277", l: "RSVPs" },
              { n: "14", l: "STARTUPS PITCHED" },
              { n: "28", l: "APPLICATIONS" },
              { n: "4", l: "EXPERT JUDGES" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <span style={{ ...styles.statNumber, fontSize: 24 }}>{s.n}</span>
                <span style={{ ...styles.statLabel, fontSize: 10 }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Judges */}
      <div style={{ maxWidth: 1200, margin: "0 auto 60px", padding: "0 24px" }}>
        <span style={{ ...styles.sectionLabel, textAlign: "center", display: "block", marginBottom: 24 }}>
          PITCH COMPETITION JUDGES
        </span>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
          {[
            { name: "Jack Weiss", title: "Retired CEO, WAM Systems", sub: "Wharton MBA Lecturer" },
            { name: "Grace Francisco", title: "Angel Investor", sub: "Ex-Microsoft, Roblox, MongoDB" },
            { name: "Jonathon Beschen", title: "MD Investments", sub: "Ben Franklin Technology Partners" },
            { name: "Rocco Christino", title: "Managing Director", sub: "LBC Small Cap" },
          ].map((judge, i) => (
            <div
              key={i}
              style={{
                ...styles.statCard,
                textAlign: "left",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, rgba(232,145,58,0.2), rgba(232,145,58,0.05))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 20,
                  color: "#E8913A",
                }}
              >
                {judge.name.charAt(0)}
              </div>
              <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, marginBottom: 4 }}>
                {judge.name}
              </div>
              <div style={{ fontSize: 13, color: "#E8913A", marginBottom: 2 }}>{judge.title}</div>
              <div style={{ fontSize: 12, color: "rgba(245,240,235,0.45)" }}>{judge.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={styles.cta}>
        <span style={styles.sectionLabel}>JOIN THE ECOSYSTEM</span>
        <h2
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: "clamp(24px, 3.5vw, 40px)",
            fontWeight: 400,
            fontStyle: "italic",
            margin: "12px 0 16px",
          }}
        >
          Building something? Build it here.
        </h2>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.55)", marginBottom: 32 }}>
          Founder Friday at Pennovation Center every week. Pitch competitions with Wharton and Ben Franklin
          judges. Claude Code Saturdays to build your MVP with AI. Or just show up Saturday at Turkish Brew
          and start coding -- your co-founder might be sitting at the next table.
        </p>
        <a
          href="https://phillycodes.rsvp"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...styles.primaryBtn, textDecoration: "none" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <Rocket size={16} />
          RSVP for Next Event
        </a>
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center",
        padding: "0 24px 40px",
        fontSize: 11,
        color: "rgba(245,240,235,0.2)",
        fontFamily: "'Space Mono', monospace",
        lineHeight: 1.8,
      }}>
        Data current as of February 2026. Published by Code & Coffee Philadelphia.
        <br />
        codephiladelphia.com -- phillycodes.rsvp
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        select option { background: #111111; color: #F5F0EB; }
        ::placeholder { color: rgba(245,240,235,0.3); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: rgba(232,145,58,0.3); border-radius: 3px; }
        @media (max-width: 768px) {
          [data-list-row] { grid-template-columns: 1fr !important; gap: 8px !important; }
        }
      `}</style>
    </div>
  );
}
