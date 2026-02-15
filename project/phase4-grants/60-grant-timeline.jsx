import { useState, useEffect, useRef } from "react";
import {
  Calendar, ChevronLeft, ChevronRight, Clock, DollarSign, Target,
  AlertCircle, CheckCircle2, Search, Filter, ExternalLink, Info,
  TrendingUp, Award, Building2, Landmark, Zap
} from "lucide-react";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const C = {
  bg: "#0A0A0A",
  bgCard: "#111111",
  text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)",
  textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A",
  accentDark: "#C4722C",
  border: "rgba(245,240,235,0.06)",
  borderHover: "rgba(232,145,58,0.25)",
  success: "#4CAF50",
  warning: "#FF9800",
  error: "#F44336",
};

const STATUS_COLORS = {
  researching: { color: "#90CAF9", bg: "rgba(144,202,249,0.12)", label: "Researching" },
  preparing: { color: "#E8913A", bg: "rgba(232,145,58,0.12)", label: "Preparing" },
  submitted: { color: "#CE93D8", bg: "rgba(206,147,216,0.12)", label: "Submitted" },
  awarded: { color: "#4CAF50", bg: "rgba(76,175,80,0.12)", label: "Awarded" },
  rejected: { color: "#F44336", bg: "rgba(244,67,54,0.12)", label: "Rejected" },
};

const GRANTS = [
  {
    id: "verizon",
    name: "Verizon Community Grants",
    source: "Verizon Foundation",
    amount: "Up to $25,000",
    amountNum: 25000,
    probability: "40%",
    status: "researching",
    category: "Corporate",
    icon: Zap,
    prerequisites: ["Program documentation", "Contact local community relations manager"],
    deadline: null,
    deadlineLabel: "Rolling",
    prepStart: "2026-02-15",
    prepEnd: "2026-04-30",
    submitWindow: "2026-05-01",
    decisionDate: "2026-07-01",
    phases: [
      { label: "Research & Contact", start: "2026-02-15", end: "2026-03-15", type: "researching" },
      { label: "Prepare Application", start: "2026-03-15", end: "2026-04-30", type: "preparing" },
      { label: "Submit", start: "2026-05-01", end: "2026-05-15", type: "submitted" },
      { label: "Decision (est.)", start: "2026-06-15", end: "2026-07-15", type: "researching" },
    ],
    notes: "Relationship-based. Contact Verizon Philadelphia community relations manager first. Skill Forward program alignment. Low application complexity.",
    url: "verizon.com/about/responsibility/grant-requirements",
    tier: "Apply Now",
  },
  {
    id: "td-bank",
    name: "TD Bank Capacity Building",
    source: "TD Charitable Foundation",
    amount: "$5,000 - $50,000",
    amountNum: 50000,
    probability: "35%",
    status: "researching",
    category: "CRA / Bank",
    icon: Building2,
    prerequisites: ["501(c)(3) status (verify if fiscal sponsorship accepted)", "Budget under $2M"],
    deadline: "2026-05-15",
    deadlineLabel: "Bi-monthly review (TBD 2026)",
    prepStart: "2026-03-01",
    prepEnd: "2026-05-01",
    submitWindow: "2026-05-15",
    decisionDate: "2026-07-15",
    phases: [
      { label: "Research Eligibility", start: "2026-03-01", end: "2026-03-31", type: "researching" },
      { label: "Prepare Application", start: "2026-04-01", end: "2026-05-01", type: "preparing" },
      { label: "Submit (est. deadline)", start: "2026-05-01", end: "2026-05-15", type: "submitted" },
      { label: "Decision (est.)", start: "2026-06-15", end: "2026-07-15", type: "researching" },
    ],
    notes: "75% directed toward orgs with leaders of color. Budget must be under $2M. Verify fiscal sponsorship acceptance with TD directly.",
    url: "td.com/us/en/about-us/funding-opportunities",
    tier: "Apply After 501(c)(3)",
  },
  {
    id: "phl-tech-hub",
    name: "PHL Most Diverse Tech Hub",
    source: "City of Philadelphia, Dept of Commerce",
    amount: "$100,000 - $125,000",
    amountNum: 125000,
    probability: "30%",
    status: "researching",
    category: "Government",
    icon: Landmark,
    prerequisites: ["501(c)(3) status", "Demographic data on participants", "Employer partnerships"],
    deadline: null,
    deadlineLabel: "RFP-based (watch for next cycle)",
    prepStart: "2026-03-01",
    prepEnd: "2026-06-30",
    submitWindow: "2026-07-01",
    decisionDate: "2026-09-30",
    phases: [
      { label: "Monitor for RFP", start: "2026-03-01", end: "2026-05-31", type: "researching" },
      { label: "Prepare Proposal", start: "2026-06-01", end: "2026-07-31", type: "preparing" },
      { label: "Submit (est.)", start: "2026-08-01", end: "2026-08-15", type: "submitted" },
      { label: "Decision (est.)", start: "2026-09-15", end: "2026-10-15", type: "researching" },
    ],
    notes: "Single most relevant city grant for C&C. Previous awardees: Coded By Kids, Campus Philly, Venture for America. Contact: Talent.Development@phila.gov. Tech Talent Pipeline Development category.",
    url: "phila.gov/documents/request-for-proposals-phl-most-diverse-tech-hub",
    tier: "Apply After 501(c)(3)",
  },
  {
    id: "citizens-bank",
    name: "Citizens Bank Workforce Dev",
    source: "Citizens Charitable Foundation",
    amount: "$10,000 - $100,000+",
    amountNum: 100000,
    probability: "25%",
    status: "researching",
    category: "CRA / Bank",
    icon: Building2,
    prerequisites: ["Established 501(c)(3)", "Workforce development program documentation"],
    deadline: "2026-06-01",
    deadlineLabel: "June 1, 2026 (for Sept decisions)",
    prepStart: "2026-03-15",
    prepEnd: "2026-05-25",
    submitWindow: "2026-06-01",
    decisionDate: "2026-09-01",
    phases: [
      { label: "Research & Prep", start: "2026-03-15", end: "2026-04-30", type: "researching" },
      { label: "Write Application", start: "2026-05-01", end: "2026-05-25", type: "preparing" },
      { label: "Submit by June 1", start: "2026-05-25", end: "2026-06-01", type: "submitted" },
      { label: "Decision (September)", start: "2026-08-01", end: "2026-09-01", type: "researching" },
    ],
    notes: "$20M commitment over 3 years (2026-2028). Clear deadlines: June 1 and December 1. Requires 'established 501(c)(3).' Focus: Workforce Development and Financial Empowerment.",
    url: "citizensbank.com/about-us/community/corporate-giving",
    tier: "Apply After 501(c)(3)",
  },
  {
    id: "dced-nap",
    name: "DCED NAP Tax Credits",
    source: "PA DCED, Center for Community Services",
    amount: "Tax credit-based ($100K = $20-45K cost to donor)",
    amountNum: 100000,
    probability: "25%",
    status: "researching",
    category: "State",
    icon: Landmark,
    prerequisites: ["501(c)(3) status", "LMI service area documentation", "Job training program"],
    deadline: "2026-05-30",
    deadlineLabel: "March-May 2026 window (estimated)",
    prepStart: "2026-02-15",
    prepEnd: "2026-05-15",
    submitWindow: "2026-05-30",
    decisionDate: "2026-08-01",
    phases: [
      { label: "Program Design for NAP", start: "2026-02-15", end: "2026-03-31", type: "researching" },
      { label: "Prepare NAP Application", start: "2026-04-01", end: "2026-05-15", type: "preparing" },
      { label: "Submit (May deadline)", start: "2026-05-15", end: "2026-05-30", type: "submitted" },
      { label: "Decision (est.)", start: "2026-07-01", end: "2026-08-01", type: "researching" },
    ],
    notes: "Powerful double benefit: bank donors get CRA credit AND 55-80% PA tax credits. A $100K contribution costs a bank only $20K-$45K after credits. Job training category in LMI area. Turkish Brew location qualifies geographically.",
    url: "dced.pa.gov/programs/neighborhood-assistance-program-nap",
    tier: "Apply After 501(c)(3)",
  },
  {
    id: "nsf-exlent",
    name: "NSF ExLENT",
    source: "NSF Technology, Innovation and Partnerships",
    amount: "Up to $1M+",
    amountNum: 1000000,
    probability: "15%",
    status: "researching",
    category: "Federal",
    icon: Award,
    prerequisites: ["Cross-sector partnerships", "Research partner (Temple/UPenn/CCP)", "Formal curriculum", "SAM.gov"],
    deadline: null,
    deadlineLabel: "Watch for next solicitation (NSF 25-511 successor)",
    prepStart: "2026-04-01",
    prepEnd: "2026-10-31",
    submitWindow: "2026-11-01",
    decisionDate: "2027-04-01",
    phases: [
      { label: "Build Partnerships", start: "2026-04-01", end: "2026-07-31", type: "researching" },
      { label: "Draft Full Proposal", start: "2026-08-01", end: "2026-10-31", type: "preparing" },
      { label: "Submit (est.)", start: "2026-11-01", end: "2026-11-30", type: "submitted" },
      { label: "NSF Review (est.)", start: "2027-01-01", end: "2027-04-01", type: "researching" },
    ],
    notes: "Nonprofits CAN be lead PI. ~$38M annual pool, 46 teams funded in 2025. Focus: AI, cybersecurity, data science. Need cross-sector partnerships with employer + educational institution. Stretch goal but transformative.",
    url: "nsf.gov/funding/opportunities/exlent",
    tier: "Full Infrastructure",
  },
  {
    id: "william-penn",
    name: "William Penn Foundation",
    source: "William Penn Foundation + Coalition",
    amount: "$100,000 - $500,000+",
    amountNum: 500000,
    probability: "10-25%",
    status: "researching",
    category: "Foundation",
    icon: Award,
    prerequisites: ["Independent 501(c)(3)", "Audited financials", "Formal programs", "Outcome data", "Employer partnerships"],
    deadline: null,
    deadlineLabel: "RFP-based (monitor phennd.org schedule)",
    prepStart: "2026-06-01",
    prepEnd: "2026-12-31",
    submitWindow: "2027-01-15",
    decisionDate: "2027-06-01",
    phases: [
      { label: "Relationship Building", start: "2026-06-01", end: "2026-09-30", type: "researching" },
      { label: "LOI + Full Proposal", start: "2026-10-01", end: "2026-12-31", type: "preparing" },
      { label: "Submit (est.)", start: "2027-01-01", end: "2027-01-31", type: "submitted" },
      { label: "Review & Decision", start: "2027-03-01", end: "2027-06-01", type: "researching" },
    ],
    notes: "Philadelphia's premier foundation. Recent $8.35M award to 19 nonprofits. 'Enterprise digital solutions' is priority sector. Per Scholas already has multi-year grant -- C&C must differentiate. Build toward this over 12-18 months.",
    url: "williampennfoundation.org/funding/funding-opportunities",
    tier: "Full Infrastructure",
  },
  {
    id: "comcast",
    name: "Comcast Local Impact Grants",
    source: "NBCUniversal Foundation",
    amount: "Portion of $2.5M nationally",
    amountNum: 50000,
    probability: "20%",
    status: "researching",
    category: "Corporate",
    icon: Building2,
    prerequisites: ["501(c)(3)", "Relationship with Comcast community affairs", "Differentiation from Per Scholas"],
    deadline: null,
    deadlineLabel: "Annual cycle (watch for 2026)",
    prepStart: "2026-04-01",
    prepEnd: "2026-08-31",
    submitWindow: "2026-09-01",
    decisionDate: "2026-12-01",
    phases: [
      { label: "Build Comcast Relationship", start: "2026-04-01", end: "2026-06-30", type: "researching" },
      { label: "Prepare Application", start: "2026-07-01", end: "2026-08-31", type: "preparing" },
      { label: "Submit (est.)", start: "2026-09-01", end: "2026-09-30", type: "submitted" },
      { label: "Decision (est.)", start: "2026-11-01", end: "2026-12-01", type: "researching" },
    ],
    notes: "Comcast HQ in Philadelphia, which helps. 8th consecutive year in 2025. Separate from Project UP ($1B commitment). Key: differentiate from Per Scholas (already a Comcast partner). C&C's community model + AI focus is the differentiator.",
    url: "corporate.comcast.com",
    tier: "Apply After 501(c)(3)",
  },
  {
    id: "google-org",
    name: "Google.org AI Opportunity Fund",
    source: "Google.org",
    amount: "Portion of $75M initiative",
    amountNum: 200000,
    probability: "10%",
    status: "researching",
    category: "Corporate",
    icon: Zap,
    prerequisites: ["Capacity for AI training at scale", "Formal program documentation", "Outcome tracking"],
    deadline: null,
    deadlineLabel: "Rolling / RFP-based (watch for next cycle)",
    prepStart: "2026-06-01",
    prepEnd: "2027-02-28",
    submitWindow: "2027-03-01",
    decisionDate: "2027-06-01",
    phases: [
      { label: "Build AI Training Capacity", start: "2026-06-01", end: "2026-10-31", type: "researching" },
      { label: "Prepare Proposal", start: "2026-11-01", end: "2027-02-28", type: "preparing" },
      { label: "Submit (est.)", start: "2027-03-01", end: "2027-03-31", type: "submitted" },
      { label: "Decision (est.)", start: "2027-05-01", end: "2027-06-30", type: "researching" },
    ],
    notes: "$75M initiative for AI skills in underserved communities. C&C already has Google as sponsor (relationship asset). Need to demonstrate capacity for AI training delivery at scale (not just meetups). Per Scholas has Google 'Founder's Circle' 10+ year relationship.",
    url: "google.org",
    tier: "Full Infrastructure",
  },
  {
    id: "knight-kecc",
    name: "Knight KECC Fellowship",
    source: "Knight Foundation / 8 80 Cities",
    amount: "$5,000 + $500 tech grant",
    amountNum: 5500,
    probability: "15%",
    status: "researching",
    category: "Foundation",
    icon: Award,
    prerequisites: ["Individual applicant age 18-35", "Philadelphia resident", "Tech-community project idea"],
    deadline: null,
    deadlineLabel: "Annual cycle (next: ~June 2026)",
    prepStart: "2026-03-01",
    prepEnd: "2026-05-31",
    submitWindow: "2026-06-01",
    decisionDate: "2026-08-01",
    phases: [
      { label: "Identify Applicant + Project", start: "2026-03-01", end: "2026-04-15", type: "researching" },
      { label: "Prepare Application", start: "2026-04-15", end: "2026-05-31", type: "preparing" },
      { label: "Submit (est.)", start: "2026-06-01", end: "2026-06-30", type: "submitted" },
      { label: "Decision (est.)", start: "2026-07-15", end: "2026-08-15", type: "researching" },
    ],
    notes: "Individual fellowship, not org grant. A C&C organizer age 18-35 would apply with a tech-community project idea. Small funding but provides national network access and Knight Foundation visibility. Philadelphia is eligible as a Knight community.",
    url: "knightfoundation.org/apply",
    tier: "Apply Now",
  },
];

const MONTHS = [
  "Feb 2026", "Mar 2026", "Apr 2026", "May 2026", "Jun 2026",
  "Jul 2026", "Aug 2026", "Sep 2026", "Oct 2026", "Nov 2026",
  "Dec 2026", "Jan 2027", "Feb 2027", "Mar 2027", "Apr 2027",
  "May 2027", "Jun 2027",
];

const MONTH_STARTS = MONTHS.map((m, i) => {
  const [mon, year] = m.split(" ");
  const monthMap = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  return new Date(parseInt(year), monthMap[mon], 1);
});

function dateToPosition(dateStr) {
  const d = new Date(dateStr);
  const startDate = MONTH_STARTS[0];
  const endDate = new Date(MONTH_STARTS[MONTH_STARTS.length - 1]);
  endDate.setMonth(endDate.getMonth() + 1);
  const totalMs = endDate - startDate;
  const elapsed = d - startDate;
  return Math.max(0, Math.min(100, (elapsed / totalMs) * 100));
}

export default function GrantTimeline() {
  const [selectedGrant, setSelectedGrant] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [grants, setGrants] = useState(GRANTS);
  const timelineRef = useRef(null);

  const updateStatus = (grantId, newStatus) => {
    setGrants(prev => prev.map(g => g.id === grantId ? { ...g, status: newStatus } : g));
  };

  const filtered = grants.filter(g => {
    if (statusFilter !== "all" && g.status !== statusFilter) return false;
    if (tierFilter !== "all" && g.tier !== tierFilter) return false;
    return true;
  });

  const totalPotential = grants.reduce((s, g) => s + g.amountNum, 0);
  const todayPosition = dateToPosition(new Date().toISOString().split("T")[0]);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'DM Sans', sans-serif" }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, marginBottom: 12 }}>
            GRANT READINESS ARTIFACT #60
          </p>
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, fontStyle: "italic", margin: 0, lineHeight: 1.2 }}>
            Grant Application Timeline
          </h1>
          <p style={{ color: C.textMuted, maxWidth: 640, margin: "12px auto 0", fontSize: 15, lineHeight: 1.6 }}>
            Interactive timeline of Code & Coffee Philadelphia's top 10 identified grant opportunities. Track preparation, deadlines, and decisions across a 17-month horizon.
          </p>
        </div>

        {/* Summary Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Total Grants Tracked", value: grants.length, icon: Target },
            { label: "Total Potential", value: `$${(totalPotential / 1000).toFixed(0)}K+`, icon: DollarSign },
            { label: "Avg Probability", value: `${(grants.reduce((s, g) => s + parseInt(g.probability), 0) / grants.length).toFixed(0)}%`, icon: TrendingUp },
            { label: "Next Deadline", value: (() => { const withDeadlines = grants.filter(g => g.deadline).sort((a,b) => a.deadline.localeCompare(b.deadline)); return withDeadlines.length > 0 ? withDeadlines[0].deadline.substring(5).replace("-","/") : "TBD"; })(), icon: Calendar },
            { label: "Expected Value", value: `$${Math.round(grants.reduce((s, g) => s + g.amountNum * parseInt(g.probability) / 100, 0) / 1000)}K`, icon: Award },
          ].map((stat, i) => (
            <div key={i} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "14px 12px", textAlign: "center" }}>
              <stat.icon size={16} color={C.accent} style={{ marginBottom: 4 }} />
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: C.text }}>{stat.value}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, marginTop: 2 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <Filter size={14} color={C.textMuted} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textMuted, marginRight: 8 }}>STATUS:</span>
          {["all", "researching", "preparing", "submitted", "awarded", "rejected"].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              style={{
                padding: "4px 12px", borderRadius: 100, fontSize: 11,
                border: statusFilter === s ? `1px solid ${s === "all" ? C.accent : STATUS_COLORS[s]?.color || C.accent}` : `1px solid ${C.border}`,
                background: statusFilter === s ? (s === "all" ? "rgba(232,145,58,0.12)" : STATUS_COLORS[s]?.bg || "transparent") : "transparent",
                color: statusFilter === s ? (s === "all" ? C.accent : STATUS_COLORS[s]?.color || C.accent) : C.textMuted,
                fontFamily: "'DM Sans', sans-serif", fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
              }}
            >
              {s === "all" ? `All (${grants.length})` : STATUS_COLORS[s]?.label || s}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textMuted, marginLeft: 22, marginRight: 8 }}>TIER:</span>
          {["all", "Apply Now", "Apply After 501(c)(3)", "Full Infrastructure"].map(t => (
            <button
              key={t}
              onClick={() => setTierFilter(t)}
              style={{
                padding: "4px 12px", borderRadius: 100, fontSize: 11,
                border: tierFilter === t ? `1px solid ${C.accent}` : `1px solid ${C.border}`,
                background: tierFilter === t ? "rgba(232,145,58,0.12)" : "transparent",
                color: tierFilter === t ? C.accent : C.textMuted,
                fontFamily: "'DM Sans', sans-serif", fontWeight: 600, cursor: "pointer",
              }}
            >
              {t === "all" ? "All Tiers" : t}
            </button>
          ))}
        </div>

        {/* Gantt Chart */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px 0", marginBottom: 24, overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 24px", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
            <div>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: 0 }}>
                Application Gantt Chart
              </h3>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.textFaint, margin: "4px 0 0 0" }}>
                Scroll horizontally to view full 17-month timeline. Click any row for details.
              </p>
            </div>
            {/* Legend */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {Object.entries(STATUS_COLORS).map(([key, val]) => (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 12, height: 6, borderRadius: 3, background: val.color }} />
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.textMuted }}>{val.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div ref={timelineRef} style={{ minWidth: 900, padding: "0 24px" }}>
            {/* Month Headers */}
            <div style={{ display: "flex", marginBottom: 8, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
              <div style={{ width: 200, flexShrink: 0 }} />
              <div style={{ flex: 1, display: "flex", position: "relative" }}>
                {MONTHS.map((m, i) => (
                  <div key={i} style={{
                    flex: 1,
                    textAlign: "center",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 9,
                    color: C.textFaint,
                    letterSpacing: 1,
                    borderLeft: `1px solid ${C.border}`,
                    padding: "4px 0",
                  }}>
                    {m.split(" ")[0].substring(0, 3)}
                    {m.includes("Jan") && <span style={{ color: C.textFaint }}> '27</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Grant Rows */}
            {filtered.map((grant, gi) => {
              const isSelected = selectedGrant?.id === grant.id;
              return (
                <div
                  key={grant.id}
                  onClick={() => setSelectedGrant(isSelected ? null : grant)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "6px 0",
                    borderBottom: `1px solid ${C.border}`,
                    cursor: "pointer",
                    background: isSelected ? "rgba(232,145,58,0.04)" : "transparent",
                    transition: "background 0.2s",
                  }}
                >
                  {/* Grant Name */}
                  <div style={{ width: 200, flexShrink: 0, paddingRight: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: STATUS_COLORS[grant.status].color,
                        flexShrink: 0,
                      }} />
                      <span style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {grant.name}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 2, marginLeft: 14 }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.accent }}>{grant.amount}</span>
                    </div>
                  </div>

                  {/* Timeline Bar */}
                  <div style={{ flex: 1, position: "relative", height: 28 }}>
                    {/* Month grid lines */}
                    {MONTHS.map((_, i) => (
                      <div key={i} style={{
                        position: "absolute",
                        left: `${(i / MONTHS.length) * 100}%`,
                        top: 0, bottom: 0,
                        borderLeft: `1px solid ${C.border}`,
                      }} />
                    ))}

                    {/* Today marker */}
                    <div style={{
                      position: "absolute",
                      left: `${todayPosition}%`,
                      top: -2, bottom: -2,
                      width: 2,
                      background: C.error,
                      zIndex: 2,
                      opacity: 0.5,
                    }} />

                    {/* Phase bars */}
                    {grant.phases.map((phase, pi) => {
                      const startPct = dateToPosition(phase.start);
                      const endPct = dateToPosition(phase.end);
                      const widthPct = Math.max(endPct - startPct, 1.5);
                      return (
                        <div
                          key={pi}
                          title={`${phase.label}: ${phase.start} to ${phase.end}`}
                          style={{
                            position: "absolute",
                            left: `${startPct}%`,
                            width: `${widthPct}%`,
                            top: 6,
                            height: 16,
                            borderRadius: 4,
                            background: STATUS_COLORS[phase.type]?.color || C.accent,
                            opacity: 0.75,
                            transition: "opacity 0.2s",
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Today indicator label */}
            <div style={{ display: "flex", marginTop: 8 }}>
              <div style={{ width: 200, flexShrink: 0 }} />
              <div style={{ flex: 1, position: "relative" }}>
                <div style={{ position: "absolute", left: `${todayPosition}%`, transform: "translateX(-50%)" }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.error, fontWeight: 700 }}>TODAY</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Grant Detail */}
        {selectedGrant && (
          <div style={{
            background: C.bgCard,
            border: `1px solid ${C.borderHover}`,
            borderRadius: 14,
            padding: 24,
            marginBottom: 24,
            animation: "fadeIn 0.3s ease",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
              <div>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
                  GRANT DETAILS
                </p>
                <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontWeight: 400, fontStyle: "italic", margin: "0 0 4px 0" }}>
                  {selectedGrant.name}
                </h3>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.textMuted, margin: 0 }}>{selectedGrant.source}</p>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {/* Status Selector */}
                <select
                  value={selectedGrant.status}
                  onChange={(e) => {
                    updateStatus(selectedGrant.id, e.target.value);
                    setSelectedGrant(prev => ({ ...prev, status: e.target.value }));
                  }}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 8,
                    border: `1px solid ${STATUS_COLORS[selectedGrant.status].color}40`,
                    background: STATUS_COLORS[selectedGrant.status].bg,
                    color: STATUS_COLORS[selectedGrant.status].color,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: "pointer",
                    outline: "none",
                  }}
                >
                  {Object.entries(STATUS_COLORS).map(([key, val]) => (
                    <option key={key} value={key} style={{ background: C.bg, color: C.text }}>{val.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 16 }}>
              {[
                { label: "Amount", value: selectedGrant.amount, color: C.accent },
                { label: "Probability", value: selectedGrant.probability, color: C.warning },
                { label: "Deadline", value: selectedGrant.deadlineLabel, color: selectedGrant.deadline ? C.error : C.textMuted },
                { label: "Category", value: selectedGrant.category, color: C.text },
                { label: "Tier", value: selectedGrant.tier, color: selectedGrant.tier === "Apply Now" ? C.success : C.accent },
              ].map((item, i) => (
                <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: item.color, wordBreak: "break-word" }}>{item.value}</div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: C.textFaint, marginTop: 4 }}>{item.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {/* Prerequisites */}
              <div style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.accent, margin: "0 0 10px 0" }}>
                  PREREQUISITES
                </h4>
                {selectedGrant.prerequisites.map((p, pi) => (
                  <div key={pi} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                    <AlertCircle size={14} color={C.warning} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{p}</span>
                  </div>
                ))}
              </div>

              {/* Phases */}
              <div style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.accent, margin: "0 0 10px 0" }}>
                  TIMELINE PHASES
                </h4>
                {selectedGrant.phases.map((phase, pi) => (
                  <div key={pi} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: STATUS_COLORS[phase.type]?.color || C.accent, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{phase.label}</span>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, marginLeft: 8 }}>
                        {phase.start} to {phase.end}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div style={{ marginTop: 12, padding: 12, background: "rgba(232,145,58,0.04)", borderRadius: 8, border: `1px solid ${C.borderHover}`, display: "flex", gap: 10 }}>
              <Info size={16} color={C.accent} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <p style={{ fontSize: 13, color: C.textMuted, margin: "0 0 6px 0", lineHeight: 1.6 }}>{selectedGrant.notes}</p>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.accent }}>{selectedGrant.url}</span>
              </div>
            </div>
          </div>
        )}

        {/* Grant Cards Grid */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, marginBottom: 24 }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
            READINESS TIERS
          </p>
          <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
            Grant Pipeline by Readiness
          </h3>
          <div style={{ display: "grid", gap: 20 }}>
            {["Apply Now", "Apply After 501(c)(3)", "Full Infrastructure"].map(tier => {
              const tierGrants = grants.filter(g => g.tier === tier);
              const tierColor = tier === "Apply Now" ? C.success : tier === "Apply After 501(c)(3)" ? C.warning : C.accent;
              return (
                <div key={tier}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 4, height: 20, borderRadius: 2, background: tierColor }} />
                    <h4 style={{ fontSize: 15, fontWeight: 600, margin: 0, color: tierColor }}>{tier}</h4>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>
                      ({tierGrants.length} grants | ${tierGrants.reduce((s, g) => s + g.amountNum, 0).toLocaleString()} potential)
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
                    {tierGrants.map(grant => {
                      const statusConf = STATUS_COLORS[grant.status];
                      return (
                        <div
                          key={grant.id}
                          onClick={() => setSelectedGrant(selectedGrant?.id === grant.id ? null : grant)}
                          style={{
                            background: selectedGrant?.id === grant.id ? "rgba(232,145,58,0.06)" : "rgba(245,240,235,0.02)",
                            borderRadius: 10,
                            padding: 14,
                            border: `1px solid ${selectedGrant?.id === grant.id ? C.borderHover : C.border}`,
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                            <h5 style={{ fontSize: 14, fontWeight: 600, margin: 0, lineHeight: 1.3 }}>{grant.name}</h5>
                            <span style={{
                              fontFamily: "'Space Mono', monospace", fontSize: 9, fontWeight: 700,
                              color: statusConf.color, background: statusConf.bg,
                              padding: "2px 8px", borderRadius: 4, flexShrink: 0, marginLeft: 8,
                            }}>
                              {statusConf.label}
                            </span>
                          </div>
                          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, margin: "0 0 4px 0" }}>{grant.source}</p>
                          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: C.accent }}>{grant.amount}</span>
                            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>P: {grant.probability}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Dates Summary */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, overflowX: "auto" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
            KEY DATES
          </p>
          <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
            Upcoming Deadlines & Decision Dates
          </h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 600 }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.accent}` }}>
                {["Date", "Grant", "Event", "Status"].map(h => (
                  <th key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, padding: "8px 10px", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { date: "Mar 2026", grant: "DCED NAP", event: "Application window opens", type: "preparing" },
                { date: "Mar-May 2026", grant: "Verizon", event: "Contact community relations + prepare application", type: "preparing" },
                { date: "May 2026", grant: "Knight KECC", event: "Identify applicant, prepare individual fellowship", type: "preparing" },
                { date: "May 30, 2026", grant: "DCED NAP", event: "Application deadline (estimated)", type: "submitted" },
                { date: "Jun 1, 2026", grant: "Citizens Bank", event: "Application deadline (for September decisions)", type: "submitted" },
                { date: "Jun-Aug 2026", grant: "PHL Tech Hub", event: "Monitor for RFP release", type: "researching" },
                { date: "Sep 2026", grant: "Citizens Bank", event: "Decision expected", type: "researching" },
                { date: "Sep-Oct 2026", grant: "Comcast", event: "Submit application (estimated annual cycle)", type: "submitted" },
                { date: "Nov 2026", grant: "NSF ExLENT", event: "Submit proposal (estimated next cycle)", type: "submitted" },
                { date: "Jan 2027", grant: "William Penn", event: "LOI + full proposal (estimated)", type: "submitted" },
                { date: "Mar 2027", grant: "Google.org", event: "Submit proposal (estimated)", type: "submitted" },
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: C.accent, whiteSpace: "nowrap" }}>{row.date}</td>
                  <td style={{ padding: 10, fontWeight: 600, whiteSpace: "nowrap" }}>{row.grant}</td>
                  <td style={{ padding: 10, color: C.textMuted }}>{row.event}</td>
                  <td style={{ padding: 10 }}>
                    <span style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 9, fontWeight: 700,
                      color: STATUS_COLORS[row.type]?.color,
                      background: STATUS_COLORS[row.type]?.bg,
                      padding: "2px 8px", borderRadius: 4,
                    }}>
                      {STATUS_COLORS[row.type]?.label}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${C.border}`, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: 0, lineHeight: 1.8 }}>
            Code & Coffee Philadelphia | Artifact #60 - Grant Application Timeline
            <br />
            10 grants tracked: Verizon, TD Bank, PHL Tech Hub, Citizens Bank, DCED NAP, NSF ExLENT, William Penn, Comcast, Google.org, Knight KECC
            <br />
            Prepared February 2026 | Verify all deadlines at source URLs before acting | Status is editable via dropdown
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        select option { background: #0A0A0A; color: #F5F0EB; }
      `}</style>
    </div>
  );
}