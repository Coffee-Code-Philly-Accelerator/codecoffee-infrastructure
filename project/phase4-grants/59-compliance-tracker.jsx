import { useState, useEffect, useRef } from "react";
import {
  CheckCircle2, Circle, Clock, AlertTriangle, ChevronDown, ChevronUp,
  FileText, Shield, Building2, Award, Landmark, DollarSign, ExternalLink,
  User, Calendar, ArrowRight, Info, Target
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

const STATUS_CONFIG = {
  complete: { label: "Complete", color: C.success, bg: "rgba(76,175,80,0.1)", icon: CheckCircle2 },
  inProgress: { label: "In Progress", color: C.warning, bg: "rgba(255,152,0,0.1)", icon: Clock },
  notStarted: { label: "Not Started", color: C.error, bg: "rgba(244,67,54,0.1)", icon: Circle },
};

const initialRegistrations = [
  {
    id: "sam",
    title: "SAM.gov Registration",
    icon: Landmark,
    category: "Federal",
    priority: "CRITICAL",
    description: "System for Award Management registration is required for all federal funding, ETPL listing, and most state grants. Free to register.",
    status: "notStarted",
    estimatedTimeline: "2-4 weeks after submission",
    targetDate: "March 31, 2026",
    cost: "$0 (free)",
    responsible: "Tony Siu / Operations Lead",
    unlocks: ["ETPL eligibility", "Federal grant applications", "Government contract eligibility", "WIOA provider pathway"],
    requiredDocuments: [
      { name: "EIN verification (Hack Club: 81-2908499 or own EIN once filed)", obtained: false },
      { name: "Organization legal name and address", obtained: true },
      { name: "Banking information for electronic funds transfer", obtained: false },
      { name: "Authorized entity administrator credentials", obtained: false },
      { name: "CAGE code (assigned automatically during SAM registration)", obtained: false },
    ],
    nextSteps: [
      "Go to sam.gov/content/entity-registration",
      "Create an individual account (login.gov required)",
      "Begin entity registration using EIN",
      "Complete entity validation (IRS cross-reference)",
      "Receive Unique Entity Identifier (UEI)",
      "Save all credentials securely",
    ],
    resources: [
      { label: "SAM.gov Registration", url: "sam.gov/content/entity-registration" },
      { label: "Registration Guide (PDF)", url: "sam.gov/content/entity-registration/get-started" },
    ],
    notes: "Can register using Hack Club's EIN (81-2908499) initially. Should re-register under C&C's own EIN once 501(c)(3) is filed. UEI replaces old DUNS number.",
  },
  {
    id: "uei",
    title: "DUNS / UEI Number",
    icon: Target,
    category: "Federal",
    priority: "CRITICAL",
    description: "Unique Entity Identifier (UEI) replaced DUNS numbers in April 2022. Assigned automatically during SAM.gov registration.",
    status: "notStarted",
    estimatedTimeline: "Obtained during SAM.gov registration",
    targetDate: "March 31, 2026",
    cost: "$0 (free, assigned via SAM.gov)",
    responsible: "Tony Siu / Operations Lead",
    unlocks: ["Required for all federal grant applications", "Required for ETPL registration", "Required for any federal reporting"],
    requiredDocuments: [
      { name: "Active SAM.gov registration", obtained: false },
      { name: "EIN (Tax Identification Number)", obtained: true },
      { name: "Organization legal business name", obtained: true },
      { name: "Physical address (not P.O. Box)", obtained: true },
    ],
    nextSteps: [
      "Complete SAM.gov registration (UEI is assigned during this process)",
      "Record UEI number in organizational records",
      "Include UEI on all federal grant applications",
      "Update organizational profiles (Grants.gov, etc.) with UEI",
    ],
    resources: [
      { label: "UEI Information", url: "sam.gov/content/duns-uei" },
      { label: "Grants.gov Applicant Resources", url: "grants.gov/applicants" },
    ],
    notes: "UEI is automatically assigned during SAM.gov registration. No separate application needed. Old DUNS numbers from Dun & Bradstreet are no longer required.",
  },
  {
    id: "etpl",
    title: "PA ETPL Listing",
    icon: Award,
    category: "State",
    priority: "HIGH",
    description: "Eligible Training Provider List registration through PA Department of Labor & Industry. Required to receive WIOA Individual Training Account (ITA) funding ($3,000-$10,000 per participant).",
    status: "notStarted",
    estimatedTimeline: "60 days (30 days LWDA + 30 days DLI review)",
    targetDate: "Q3 2026",
    cost: "$0 (free)",
    responsible: "Tony Siu / Program Director",
    unlocks: ["WIOA ITA funding ($3K-$10K per participant)", "PA CareerLink listing", "Government workforce training contracts", "Credibility with Philadelphia Works"],
    requiredDocuments: [
      { name: "SAM.gov registration / UEI number", obtained: false },
      { name: "Formalized curriculum (8-16 week structured program)", obtained: false },
      { name: "Program aligned to PA High Priority Occupations list", obtained: false },
      { name: "Documented learning outcomes and completion criteria", obtained: false },
      { name: "Historical outcome data (completion rates, employment rates)", obtained: false },
      { name: "Completion certificates/credentials", obtained: false },
      { name: "501(c)(3) determination letter (strongly preferred)", obtained: false },
    ],
    nextSteps: [
      "Develop formalized curriculum (AI/software development, 8-16 weeks)",
      "Align curriculum to PA High Priority Occupations (software developers, data analysts, cybersecurity)",
      "Create completion certificates and assessment rubrics",
      "Begin collecting baseline outcome data (2-3 cohort cycles minimum)",
      "Contact Philadelphia Works for pre-application guidance",
      "Apply through CWDS (Commonwealth Workforce Development System)",
      "Submit to Philadelphia LWDA for initial 30-day review",
    ],
    resources: [
      { label: "ETPL Registration", url: "pa.gov/services/dli/register-with-pa-careerlink" },
      { label: "PA High Priority Occupations", url: "pacareerlink.pa.gov" },
      { label: "Contact: ra-li-bwpo-ccs@pa.gov", url: "" },
    ],
    notes: "Requires structured programs (not just meetups) with documented learning outcomes. Must demonstrate outcome data. This is the gateway to WIOA per-participant revenue. Target: begin application after 2-3 structured cohort cycles provide outcome data.",
  },
  {
    id: "501c3",
    title: "Independent 501(c)(3) Filing",
    icon: Shield,
    category: "Federal",
    priority: "CRITICAL",
    description: "Independent nonprofit status is required by ~95% of funders. Currently fiscally sponsored by Hack Club Bank (The Hack Foundation, EIN 81-2908499).",
    status: "notStarted",
    estimatedTimeline: "6-12 months for IRS determination after filing",
    targetDate: "Filing by March 31, 2026; Determination by Q1 2027",
    cost: "$275 (Form 1023-EZ) or $600 (Form 1023) + PA filing fees (~$125)",
    responsible: "Tony Siu + Legal Volunteer/Pro Bono Attorney",
    unlocks: ["Foundation grants (Citizens Bank, TD Bank, William Penn, Comcast)", "Corporate giving programs", "Direct tax-deductible donations", "DCED NAP eligibility", "Full institutional credibility"],
    requiredDocuments: [
      { name: "Articles of Incorporation (PA Bureau of Corporations)", obtained: false },
      { name: "Bylaws", obtained: false },
      { name: "Conflict of Interest Policy", obtained: false },
      { name: "IRS Form 1023 or 1023-EZ", obtained: false },
      { name: "3-year financial projections", obtained: false },
      { name: "Narrative description of activities", obtained: false },
      { name: "Board of Directors list (minimum 3 members)", obtained: false },
      { name: "EIN application (Form SS-4) for new entity", obtained: false },
    ],
    nextSteps: [
      "Identify pro bono attorney (PVLA, Philadelphia VIP, or Wharton Law clinic)",
      "Draft Articles of Incorporation for PA filing",
      "Establish Board of Directors (minimum 3 independent members)",
      "Draft Bylaws and Conflict of Interest Policy",
      "File Articles with PA Bureau of Corporations",
      "Apply for new EIN (Form SS-4) for the new entity",
      "Prepare and submit IRS Form 1023 (or 1023-EZ if eligible)",
      "Maintain fiscal sponsorship during determination period",
    ],
    resources: [
      { label: "IRS Form 1023-EZ", url: "irs.gov/forms-pubs/about-form-1023-ez" },
      { label: "PA Bureau of Corporations", url: "dos.pa.gov/BusinessCharities" },
      { label: "Philadelphia VIP (pro bono legal)", url: "phillyvip.org" },
    ],
    notes: "Single biggest unlock for grant eligibility. Citizens Bank, TD Bank, William Penn Foundation, JPMorgan Chase, and DCED NAP all require independent 501(c)(3). Hack Club fiscal sponsorship covers tax-exempt status during determination period but is not C&C's own entity.",
  },
  {
    id: "bpl",
    title: "Philadelphia Business Privilege License",
    icon: Building2,
    category: "City",
    priority: "MEDIUM",
    description: "City of Philadelphia requires all entities conducting business activities (including nonprofits receiving grants) to hold a Business Privilege License (BPL) and file BIRT returns.",
    status: "notStarted",
    estimatedTimeline: "2-4 weeks",
    targetDate: "Q2 2026 (after 501(c)(3) filing)",
    cost: "$300 initial fee (may be waived for nonprofits; check current city policy)",
    responsible: "Operations Lead / Treasurer",
    unlocks: ["Required to receive City of Philadelphia grants (PHL Tech Hub)", "Good standing with City for all applications", "BIRT filing compliance"],
    requiredDocuments: [
      { name: "Federal EIN", obtained: true },
      { name: "PA entity registration (Articles of Incorporation)", obtained: false },
      { name: "Organization address in Philadelphia", obtained: true },
      { name: "Contact information for authorized representative", obtained: true },
      { name: "NAICS code determination", obtained: false },
    ],
    nextSteps: [
      "File for BPL through Philadelphia Revenue Department",
      "Register on Philadelphia Tax Center (tax-services.phila.gov)",
      "Determine if nonprofit exemption applies",
      "File annual BIRT return (even if no tax due for nonprofits)",
      "Maintain current status for city grant eligibility",
    ],
    resources: [
      { label: "Philadelphia Revenue Department", url: "phila.gov/services/payments-assistance-taxes" },
      { label: "Philadelphia Tax Center", url: "tax-services.phila.gov" },
    ],
    notes: "Required for PHL Most Diverse Tech Hub grant applications ($100K-$125K). Nonprofits may qualify for exemptions on certain city taxes but still need to register and file. Coordinate timing with 501(c)(3) filing.",
  },
  {
    id: "insurance",
    title: "General Liability Insurance",
    icon: Shield,
    category: "Operations",
    priority: "HIGH",
    description: "General liability insurance protects the organization and is required by most venues, funders, and government contracts. Standard coverage: $1M per occurrence / $2M aggregate.",
    status: "notStarted",
    estimatedTimeline: "1-2 weeks to obtain quotes and bind coverage",
    targetDate: "Q2 2026",
    cost: "$400-$800/year (nonprofit rate for community programming organization)",
    responsible: "Operations Lead / Tony Siu",
    unlocks: ["Venue rental agreements (most venues require COI)", "Government grant compliance", "Corporate sponsor requirements", "Professional credibility with funders"],
    requiredDocuments: [
      { name: "Organization legal name and structure", obtained: true },
      { name: "Description of activities and programming", obtained: true },
      { name: "Estimated annual revenue", obtained: true },
      { name: "Number of events per year", obtained: true },
      { name: "Maximum event attendance", obtained: true },
      { name: "Venue addresses for Certificate of Insurance (COI)", obtained: true },
    ],
    nextSteps: [
      "Get quotes from 3+ insurance providers (Nonprofits Insurance Alliance, Next Insurance, Hartford)",
      "Request: General Liability ($1M/$2M), Directors & Officers (D&O) coverage",
      "Consider: Cyber Liability (if handling participant PII), Event Cancellation",
      "Bind coverage and obtain Certificate of Insurance (COI)",
      "Add venues (Turkish Brew, Pennovation) as Additional Insured on COI",
      "Set up annual renewal reminder",
    ],
    resources: [
      { label: "Nonprofits Insurance Alliance", url: "insurancefornonprofits.org" },
      { label: "Next Insurance (small org)", url: "nextinsurance.com" },
    ],
    notes: "Many grant applications ask for proof of insurance. D&O coverage protects future board members. Event-specific riders may be needed for large events (pitch competitions, hackathons). Cost is tax-deductible as operating expense.",
  },
];

export default function ComplianceTracker() {
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [expandedId, setExpandedId] = useState(null);
  const [filter, setFilter] = useState("all");

  const toggleStatus = (regId) => {
    setRegistrations(prev => prev.map(r => {
      if (r.id !== regId) return r;
      const order = ["notStarted", "inProgress", "complete"];
      const nextIdx = (order.indexOf(r.status) + 1) % order.length;
      return { ...r, status: order[nextIdx] };
    }));
  };

  const toggleDocument = (regId, docIdx) => {
    setRegistrations(prev => prev.map(r => {
      if (r.id !== regId) return r;
      const docs = [...r.requiredDocuments];
      docs[docIdx] = { ...docs[docIdx], obtained: !docs[docIdx].obtained };
      return { ...r, requiredDocuments: docs };
    }));
  };

  const completedCount = registrations.filter(r => r.status === "complete").length;
  const inProgressCount = registrations.filter(r => r.status === "inProgress").length;
  const notStartedCount = registrations.filter(r => r.status === "notStarted").length;
  const totalDocs = registrations.reduce((s, r) => s + r.requiredDocuments.length, 0);
  const obtainedDocs = registrations.reduce((s, r) => s + r.requiredDocuments.filter(d => d.obtained).length, 0);
  const overallProgress = Math.round((completedCount / registrations.length) * 100);

  const filtered = filter === "all" ? registrations : registrations.filter(r => r.status === filter);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'DM Sans', sans-serif" }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, marginBottom: 12 }}>
            GRANT READINESS ARTIFACT #59
          </p>
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, fontStyle: "italic", margin: 0, lineHeight: 1.2 }}>
            Compliance Registration Tracker
          </h1>
          <p style={{ color: C.textMuted, maxWidth: 640, margin: "12px auto 0", fontSize: 15, lineHeight: 1.6 }}>
            Track progress on essential compliance registrations required for grant eligibility, government contracts, and institutional credibility. Click status badges to update progress.
          </p>
        </div>

        {/* Progress Overview */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Overall Progress", value: `${overallProgress}%`, sub: `${completedCount}/${registrations.length} complete`, color: overallProgress > 60 ? C.success : overallProgress > 30 ? C.warning : C.error },
            { label: "Complete", value: completedCount, sub: "registrations done", color: C.success },
            { label: "In Progress", value: inProgressCount, sub: "underway", color: C.warning },
            { label: "Not Started", value: notStartedCount, sub: "remaining", color: C.error },
            { label: "Documents", value: `${obtainedDocs}/${totalDocs}`, sub: "obtained", color: C.accent },
          ].map((stat, i) => (
            <div key={i} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px 14px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700, color: stat.color }}>{stat.value}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, marginTop: 4 }}>{stat.label}</div>
              <div style={{ fontSize: 11, color: C.textFaint, marginTop: 2 }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px 20px", marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, letterSpacing: 2, textTransform: "uppercase" }}>
              REGISTRATION PROGRESS
            </span>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700, color: C.accent }}>{overallProgress}%</span>
          </div>
          <div style={{ height: 8, background: "rgba(245,240,235,0.06)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${overallProgress}%`,
              background: `linear-gradient(90deg, ${C.accent}, ${C.success})`,
              borderRadius: 4,
              transition: "width 0.5s ease",
            }} />
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
            {[
              { color: C.success, label: `Complete (${completedCount})`, pct: (completedCount / registrations.length * 100).toFixed(0) },
              { color: C.warning, label: `In Progress (${inProgressCount})`, pct: (inProgressCount / registrations.length * 100).toFixed(0) },
              { color: C.error, label: `Not Started (${notStartedCount})`, pct: (notStartedCount / registrations.length * 100).toFixed(0) },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.color }} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {[
            { key: "all", label: `All (${registrations.length})` },
            { key: "notStarted", label: `Not Started (${notStartedCount})` },
            { key: "inProgress", label: `In Progress (${inProgressCount})` },
            { key: "complete", label: `Complete (${completedCount})` },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                padding: "6px 16px",
                borderRadius: 100,
                border: filter === f.key ? `2px solid ${C.accent}` : `1px solid ${C.border}`,
                background: filter === f.key ? "rgba(232,145,58,0.12)" : "transparent",
                color: filter === f.key ? C.accent : C.textMuted,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Registration Cards */}
        <div style={{ display: "grid", gap: 14 }}>
          {filtered.map((reg) => {
            const isExpanded = expandedId === reg.id;
            const statusConf = STATUS_CONFIG[reg.status];
            const StatusIcon = statusConf.icon;
            const docsObtained = reg.requiredDocuments.filter(d => d.obtained).length;
            const docsPct = Math.round((docsObtained / reg.requiredDocuments.length) * 100);

            return (
              <div key={reg.id} style={{
                background: C.bgCard,
                border: `1px solid ${isExpanded ? C.borderHover : C.border}`,
                borderRadius: 14,
                overflow: "hidden",
                transition: "border 0.2s",
              }}>
                {/* Card Header */}
                <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: "rgba(232,145,58,0.08)",
                    border: `1px solid ${C.borderHover}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <reg.icon size={22} color={C.accent} />
                  </div>

                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                      <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: 0 }}>
                        {reg.title}
                      </h3>
                      <span style={{
                        fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 1,
                        color: reg.priority === "CRITICAL" ? C.error : reg.priority === "HIGH" ? C.warning : C.textMuted,
                        background: reg.priority === "CRITICAL" ? "rgba(244,67,54,0.1)" : reg.priority === "HIGH" ? "rgba(255,152,0,0.1)" : "rgba(245,240,235,0.05)",
                        padding: "2px 8px", borderRadius: 4, fontWeight: 700,
                      }}>
                        {reg.priority}
                      </span>
                      <span style={{
                        fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 1,
                        color: C.textFaint, background: "rgba(245,240,235,0.03)",
                        padding: "2px 8px", borderRadius: 4,
                      }}>
                        {reg.category}
                      </span>
                    </div>
                    <p style={{ fontSize: 13, color: C.textMuted, margin: 0, lineHeight: 1.4 }}>{reg.description}</p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                    {/* Status Badge (clickable) */}
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleStatus(reg.id); }}
                      title="Click to cycle status"
                      style={{
                        display: "flex", alignItems: "center", gap: 6,
                        padding: "6px 14px", borderRadius: 100,
                        border: `1px solid ${statusConf.color}40`,
                        background: statusConf.bg,
                        color: statusConf.color,
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 11, fontWeight: 700,
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      <StatusIcon size={14} />
                      {statusConf.label}
                    </button>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : reg.id)}
                      style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4 }}
                    >
                      {isExpanded ? <ChevronUp size={20} color={C.accent} /> : <ChevronDown size={20} color={C.textMuted} />}
                    </button>
                  </div>
                </div>

                {/* Quick Info Bar */}
                <div style={{
                  padding: "0 24px 16px",
                  display: "flex",
                  gap: 20,
                  flexWrap: "wrap",
                }}>
                  {[
                    { icon: Clock, label: "Timeline", value: reg.estimatedTimeline },
                    { icon: Calendar, label: "Target", value: reg.targetDate },
                    { icon: DollarSign, label: "Cost", value: reg.cost },
                    { icon: User, label: "Owner", value: reg.responsible },
                  ].map((info, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <info.icon size={12} color={C.textFaint} />
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>{info.label}:</span>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textMuted }}>{info.value}</span>
                    </div>
                  ))}
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div style={{ padding: "0 24px 24px", animation: "fadeIn 0.3s ease" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                      {/* Required Documents */}
                      <div style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                          <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.accent, margin: 0 }}>
                            REQUIRED DOCUMENTS
                          </h4>
                          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: docsPct === 100 ? C.success : C.textMuted }}>
                            {docsObtained}/{reg.requiredDocuments.length}
                          </span>
                        </div>
                        <div style={{ height: 4, background: "rgba(245,240,235,0.06)", borderRadius: 2, marginBottom: 12 }}>
                          <div style={{ height: "100%", width: `${docsPct}%`, background: docsPct === 100 ? C.success : C.accent, borderRadius: 2, transition: "width 0.3s" }} />
                        </div>
                        {reg.requiredDocuments.map((doc, di) => (
                          <div
                            key={di}
                            onClick={() => toggleDocument(reg.id, di)}
                            style={{
                              display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0",
                              borderBottom: di < reg.requiredDocuments.length - 1 ? `1px solid ${C.border}` : "none",
                              cursor: "pointer",
                            }}
                          >
                            {doc.obtained
                              ? <CheckCircle2 size={16} color={C.success} style={{ marginTop: 1, flexShrink: 0 }} />
                              : <Circle size={16} color={C.textFaint} style={{ marginTop: 1, flexShrink: 0 }} />
                            }
                            <span style={{
                              fontSize: 13,
                              color: doc.obtained ? C.textMuted : C.text,
                              textDecoration: doc.obtained ? "line-through" : "none",
                              lineHeight: 1.4,
                            }}>
                              {doc.name}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Next Steps */}
                      <div style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                        <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.accent, margin: "0 0 12px 0" }}>
                          NEXT STEPS
                        </h4>
                        {reg.nextSteps.map((step, si) => (
                          <div key={si} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                            <div style={{
                              width: 20, height: 20, borderRadius: "50%",
                              background: "rgba(232,145,58,0.1)", border: `1px solid ${C.accent}40`,
                              display: "flex", alignItems: "center", justifyContent: "center",
                              fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.accent,
                              flexShrink: 0, marginTop: 1,
                            }}>
                              {si + 1}
                            </div>
                            <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{step}</span>
                          </div>
                        ))}
                      </div>

                      {/* Unlocks & Resources */}
                      <div>
                        <div style={{ background: "rgba(76,175,80,0.04)", borderRadius: 10, padding: 16, marginBottom: 12, border: `1px solid rgba(76,175,80,0.1)` }}>
                          <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.success, margin: "0 0 10px 0" }}>
                            WHAT THIS UNLOCKS
                          </h4>
                          {reg.unlocks.map((item, ui) => (
                            <div key={ui} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                              <ArrowRight size={12} color={C.success} />
                              <span style={{ fontSize: 13, color: C.textMuted }}>{item}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                          <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.accent, margin: "0 0 10px 0" }}>
                            RESOURCES
                          </h4>
                          {reg.resources.map((res, ri) => (
                            <div key={ri} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                              <ExternalLink size={12} color={C.accent} />
                              <span style={{ fontSize: 13, color: C.accent }}>{res.label}</span>
                              {res.url && <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>({res.url})</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Notes */}
                    {reg.notes && (
                      <div style={{ marginTop: 12, padding: 12, background: "rgba(232,145,58,0.04)", borderRadius: 8, border: `1px solid ${C.borderHover}`, display: "flex", gap: 10 }}>
                        <Info size={16} color={C.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                        <p style={{ fontSize: 13, color: C.textMuted, margin: 0, lineHeight: 1.6 }}>{reg.notes}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dependency Map */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, marginTop: 24 }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
            DEPENDENCY MAP
          </p>
          <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
            Registration Sequence
          </h3>
          <div style={{ display: "grid", gap: 8 }}>
            {[
              { from: "SAM.gov + UEI", to: "ETPL Listing", note: "SAM.gov registration required before ETPL application" },
              { from: "501(c)(3) Filing", to: "Foundation Grants", note: "Required by Citizens Bank, TD Bank, William Penn, DCED NAP" },
              { from: "501(c)(3) Filing", to: "Business Privilege License", note: "PA entity registration needed before city license" },
              { from: "ETPL Listing", to: "WIOA ITA Revenue", note: "$3,000-$10,000 per participant funding unlocked" },
              { from: "General Liability Insurance", to: "Venue Agreements + Grant Compliance", note: "Most venues and funders require proof of coverage" },
              { from: "All Registrations", to: "Full Grant Eligibility", note: "Complete compliance unlocks $500K-$2M+ in annual funding opportunities" },
            ].map((dep, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 12px", background: "rgba(245,240,235,0.02)", borderRadius: 8, flexWrap: "wrap" }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: C.accent, minWidth: 140 }}>{dep.from}</span>
                <ArrowRight size={14} color={C.textFaint} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 600, color: C.text, minWidth: 140 }}>{dep.to}</span>
                <span style={{ fontSize: 12, color: C.textFaint, fontStyle: "italic" }}>{dep.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Impact Summary */}
        <div style={{
          background: `linear-gradient(135deg, rgba(232,145,58,0.08) 0%, rgba(232,145,58,0.02) 100%)`,
          border: `1px solid ${C.borderHover}`,
          borderRadius: 14,
          padding: 24,
          marginTop: 24,
        }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
            REVENUE IMPACT
          </p>
          <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
            Funding Unlocked by Compliance Completion
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { registration: "501(c)(3) Status", funding: "$500K - $2M+", grants: "Citizens Bank, TD Bank, William Penn, DCED NAP, Comcast, Google.org" },
              { registration: "SAM.gov + UEI", funding: "$38K - $1M+", grants: "NSF ExLENT, DOL H-1B, all federal grants" },
              { registration: "PA ETPL Listing", funding: "$30K - $150K/yr", grants: "WIOA ITAs ($3K-$10K per participant)" },
              { registration: "Business Privilege License", funding: "$100K - $125K", grants: "PHL Most Diverse Tech Hub" },
              { registration: "General Liability Insurance", funding: "Enables all above", grants: "Required by most grant compliance terms" },
            ].map((item, i) => (
              <div key={i} style={{ background: "rgba(10,10,10,0.4)", borderRadius: 10, padding: 14 }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: C.accent, marginBottom: 4 }}>{item.registration}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 4 }}>{item.funding}</div>
                <div style={{ fontSize: 11, color: C.textFaint, lineHeight: 1.4 }}>{item.grants}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${C.border}`, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: 0, lineHeight: 1.8 }}>
            Code & Coffee Philadelphia | Artifact #59 - Compliance Registration Tracker
            <br />
            Tracking 6 critical registrations: SAM.gov, UEI, PA ETPL, 501(c)(3), Business Privilege License, General Liability Insurance
            <br />
            Prepared February 2026 | Click status badges to update progress | All data stored locally in browser state
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}