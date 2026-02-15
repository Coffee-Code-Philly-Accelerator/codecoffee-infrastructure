import { useState, useEffect, useRef } from "react";
import {
  ClipboardCheck, BarChart3, Calendar, Database, FileText, Users,
  ChevronRight, ChevronDown, CheckCircle2, Clock, Target, TrendingUp,
  ArrowRight, Layers, Award, BookOpen, Briefcase, GraduationCap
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
  accentGlow: "rgba(232,145,58,0.08)",
  border: "rgba(245,240,235,0.06)",
  borderHover: "rgba(232,145,58,0.25)",
  success: "#4CAF50",
  warning: "#FF9800",
  error: "#F44336",
};

const COLLECTION_POINTS = [
  {
    id: "intake",
    label: "Intake",
    timing: "First Attendance",
    icon: Users,
    color: "#4FC3F7",
    description: "Baseline data collection at first event or program enrollment",
    dataCollected: [
      "Full name, email, phone, zip code",
      "Current employment status (employed FT/PT, unemployed, underemployed, student)",
      "Current occupation and employer (if applicable)",
      "Annual household income range (for LMI documentation)",
      "Highest education level completed",
      "Race/ethnicity (voluntary, for PHL Tech Hub and diversity reporting)",
      "Current technical skills self-assessment (1-5 scale across 8 domains)",
      "Career goals (new job, promotion, career change, start company, upskill)",
      "How they heard about Code & Coffee",
      "Consent for outcome tracking and anonymized reporting",
    ],
    method: "Digital form (Google Form) at check-in; tablet or QR code at venue",
    frequency: "Once per participant",
    responsible: "Event host / check-in volunteer",
  },
  {
    id: "midProgram",
    label: "Mid-Program",
    timing: "4 Weeks / Session 4",
    icon: BookOpen,
    color: "#E8913A",
    description: "Progress check at midpoint of structured programs or after 4 regular event attendances",
    dataCollected: [
      "Events attended to date (auto-tracked via check-in system)",
      "Skills self-assessment update (same 8-domain rubric as intake)",
      "Projects started or completed",
      "Connections made (mentors, collaborators, employers)",
      "Satisfaction score (1-10) for programming quality",
      "Barriers encountered (transportation, childcare, time, technology access)",
      "Interest in advanced programs or workshops",
      "Preliminary employment changes (interviews, offers, new role)",
    ],
    method: "Digital survey emailed to active participants; 5-minute completion time",
    frequency: "Once per program cycle or after 4th attendance",
    responsible: "Program coordinator",
  },
  {
    id: "completion",
    label: "Completion",
    timing: "Program End / 8 Weeks",
    icon: Award,
    color: "#4CAF50",
    description: "Full post-program assessment for structured workshops; 8-week milestone for recurring attendees",
    dataCollected: [
      "Final skills self-assessment (same 8-domain rubric for pre/post comparison)",
      "Technical skills assessment (project-based evaluation by mentor or instructor)",
      "Program completion certificate issued (Y/N)",
      "Employment status change since intake",
      "New job title and employer (if changed)",
      "Salary/wage change (range-based for privacy)",
      "Companies started or projects launched",
      "Net Promoter Score (NPS)",
      "Qualitative feedback (open-ended: most valuable aspect, improvement suggestions)",
      "Permission for testimonial and case study use",
      "Willingness to serve as mentor for future participants",
    ],
    method: "Comprehensive digital survey + optional 15-minute exit interview",
    frequency: "Once per program completion or every 8 weeks for regular attendees",
    responsible: "Program coordinator + lead instructor",
  },
  {
    id: "followUp90",
    label: "90-Day Follow-Up",
    timing: "+90 Days Post-Completion",
    icon: Briefcase,
    color: "#AB47BC",
    description: "Short-term outcome verification to measure sustained career impact",
    dataCollected: [
      "Current employment status",
      "Current job title and employer",
      "Current salary/wage range",
      "Job changes since program completion (new job, promotion, raise)",
      "Skills being used in current role from C&C training",
      "Ongoing engagement with Code & Coffee community (events attended)",
      "Additional training or education pursued",
      "Referrals made to Code & Coffee",
    ],
    method: "Email survey (3-5 minutes) with phone follow-up for non-responders",
    frequency: "Once, 90 days after completion",
    responsible: "Outcomes tracking coordinator",
  },
  {
    id: "followUp180",
    label: "6-Month Follow-Up",
    timing: "+180 Days Post-Completion",
    icon: TrendingUp,
    color: "#FF7043",
    description: "Long-term outcome measurement for grant reporting and WIOA compliance",
    dataCollected: [
      "Current employment status and stability",
      "Wage progression since completion",
      "Career advancement (promotions, new certifications, role changes)",
      "Industry certifications obtained",
      "Companies started and their status",
      "Continued community engagement",
      "Overall program impact assessment (1-10)",
      "Long-form testimonial (optional)",
    ],
    method: "Email survey with phone/text follow-up; incentive ($25 gift card) for completion",
    frequency: "Once, 180 days after completion",
    responsible: "Outcomes tracking coordinator",
  },
];

const METRICS = [
  {
    category: "Activity Metrics",
    icon: BarChart3,
    items: [
      { name: "Total events held", target: "200+/year", source: "Event management system", frequency: "Monthly" },
      { name: "Unique attendees", target: "1,500+/year", source: "Check-in system", frequency: "Monthly" },
      { name: "Repeat attendance rate", target: ">40%", source: "Check-in system", frequency: "Quarterly" },
      { name: "New member acquisition", target: "100+/month", source: "Meetup + check-in", frequency: "Monthly" },
      { name: "Event satisfaction (avg)", target: ">4.5/5.0", source: "Post-event surveys", frequency: "Per event" },
    ],
  },
  {
    category: "Demographic Metrics",
    icon: Users,
    items: [
      { name: "LMI participants (%)", target: ">50%", source: "Intake form (income + zip)", frequency: "Quarterly" },
      { name: "Participants of color (%)", target: "Report actual", source: "Intake form (voluntary)", frequency: "Quarterly" },
      { name: "Women and non-binary (%)", target: "Report actual", source: "Intake form (voluntary)", frequency: "Quarterly" },
      { name: "Unemployed at intake (%)", target: "Report actual", source: "Intake form", frequency: "Quarterly" },
      { name: "Zip code distribution", target: "Map to LMI tracts", source: "Intake form", frequency: "Quarterly" },
    ],
  },
  {
    category: "Skills Outcomes",
    icon: GraduationCap,
    items: [
      { name: "Pre/post skills gain (avg)", target: ">1.5 points", source: "8-domain self-assessment", frequency: "Per cohort" },
      { name: "Technical assessment pass rate", target: ">75%", source: "Project-based evaluation", frequency: "Per cohort" },
      { name: "Completion certificates issued", target: "50+/year", source: "Program records", frequency: "Quarterly" },
      { name: "Industry certifications facilitated", target: "20+/year", source: "Participant reporting", frequency: "Semi-annually" },
      { name: "Projects completed", target: "100+/year", source: "Event/program records", frequency: "Quarterly" },
    ],
  },
  {
    category: "Employment Outcomes",
    icon: Briefcase,
    items: [
      { name: "Job placement rate (90-day)", target: ">60%", source: "90-day follow-up survey", frequency: "Rolling" },
      { name: "Job retention rate (180-day)", target: ">80%", source: "180-day follow-up survey", frequency: "Rolling" },
      { name: "Median wage at placement", target: ">$50,000", source: "Follow-up surveys", frequency: "Semi-annually" },
      { name: "Wage gain (median)", target: ">$10,000", source: "Intake vs. follow-up comparison", frequency: "Semi-annually" },
      { name: "Companies started", target: "10+/year", source: "Follow-up surveys", frequency: "Annually" },
    ],
  },
  {
    category: "Community Impact",
    icon: Target,
    items: [
      { name: "Net Promoter Score", target: ">70", source: "Completion survey", frequency: "Quarterly" },
      { name: "Mentor matches made", target: "50+/year", source: "Program records", frequency: "Quarterly" },
      { name: "Employer partnerships", target: "10+", source: "Partnership tracking", frequency: "Quarterly" },
      { name: "Volunteer hours contributed", target: "2,000+/year", source: "Organizer tracking", frequency: "Monthly" },
      { name: "Press mentions", target: "8+/year", source: "Media monitoring", frequency: "Quarterly" },
    ],
  },
];

const REPORTING_SCHEDULE = [
  { report: "Monthly Metrics Brief", audience: "Internal team, sponsors", content: "Activity metrics, attendance trends, new member counts", format: "1-page dashboard email", deadline: "5th of each month" },
  { report: "Quarterly Impact Report", audience: "Sponsors, banks, board", content: "Full metrics suite, demographic data, outcomes, success stories", format: "10-page PDF + dashboard", deadline: "15th of Jan/Apr/Jul/Oct" },
  { report: "Semi-Annual Outcomes Report", audience: "Funders, grant compliance", content: "Employment outcomes, wage data, certification counts, WIOA metrics", format: "Formal report + data tables", deadline: "July 15 and January 15" },
  { report: "Annual Impact Report", audience: "All stakeholders, public", content: "Year in review, full outcomes, financials, stories, next-year goals", format: "Designed PDF + web version", deadline: "February 15 (for prior year)" },
  { report: "CRA Compliance Report", audience: "Bank CRA officers", content: "LMI participant data, tract-level outcomes, economic impact", format: "Bank-specific template", deadline: "Per bank agreement (typically quarterly)" },
  { report: "WIOA/ETPL Performance Report", audience: "Philadelphia Works, PA L&I", content: "Completion rates, credential attainment, employment rates, median earnings", format: "CWDS system entry + PDF backup", deadline: "Per reporting period (state-defined)" },
];

const SKILLS_DOMAINS = [
  "Programming fundamentals",
  "Web development (frontend/backend)",
  "AI / Machine Learning",
  "Data analysis / visualization",
  "Cloud computing / DevOps",
  "Cybersecurity basics",
  "Professional communication",
  "Job search / interview readiness",
];

export default function EvaluationFramework() {
  const [activeSection, setActiveSection] = useState("overview");
  const [expandedPoint, setExpandedPoint] = useState(null);
  const [expandedMetric, setExpandedMetric] = useState(null);

  const sections = [
    { id: "overview", label: "Overview", icon: ClipboardCheck },
    { id: "collection", label: "Data Collection", icon: Database },
    { id: "metrics", label: "Metrics", icon: BarChart3 },
    { id: "assessment", label: "Pre/Post Assessment", icon: Target },
    { id: "reporting", label: "Reporting", icon: FileText },
    { id: "management", label: "Data Management", icon: Layers },
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'DM Sans', sans-serif" }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, marginBottom: 12 }}>
            GRANT READINESS ARTIFACT #57
          </p>
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, fontStyle: "italic", margin: 0, lineHeight: 1.2 }}>
            Program Evaluation Framework
          </h1>
          <p style={{ color: C.textMuted, maxWidth: 680, margin: "12px auto 0", fontSize: 15, lineHeight: 1.6 }}>
            How Code & Coffee Philadelphia measures, tracks, and reports program outcomes. This framework demonstrates evaluation rigor to funders, CRA bank partners, and government agencies.
          </p>
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 28, flexWrap: "wrap" }}>
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 16px",
                borderRadius: 100,
                border: activeSection === s.id ? `2px solid ${C.accent}` : `1px solid ${C.border}`,
                background: activeSection === s.id ? "rgba(232,145,58,0.12)" : "transparent",
                color: activeSection === s.id ? C.accent : C.textMuted,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <s.icon size={14} />
              <span style={{ display: "inline" }}>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Section */}
        {activeSection === "overview" && (
          <div style={{ display: "grid", gap: 20 }}>
            {/* Evaluation Philosophy */}
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Evaluation Philosophy
              </h2>
              <p style={{ fontSize: 15, color: C.textMuted, lineHeight: 1.7, margin: "0 0 16px 0" }}>
                Code & Coffee Philadelphia employs a participant-centered, continuous improvement evaluation model. Our framework is designed to satisfy the reporting requirements of CRA bank partners, WIOA/ETPL compliance, foundation grants, and corporate sponsors while keeping data collection non-burdensome for participants.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                {[
                  { title: "Pre/Post Assessment", desc: "8-domain skills rubric administered at intake and completion to measure quantifiable gains" },
                  { title: "Longitudinal Tracking", desc: "5 data collection points from intake through 6-month follow-up for sustained outcome measurement" },
                  { title: "Mixed Methods", desc: "Quantitative metrics (scores, wages, rates) combined with qualitative data (testimonials, case studies)" },
                  { title: "Disaggregated Reporting", desc: "All data reported by demographics, LMI status, and program type for equity analysis" },
                ].map((item, i) => (
                  <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16, border: `1px solid ${C.border}` }}>
                    <h4 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 6px 0", color: C.accent }}>{item.title}</h4>
                    <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Data Flow Diagram */}
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 20px 0" }}>
                Evaluation Data Flow
              </h3>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, overflowX: "auto", padding: "10px 0" }}>
                {COLLECTION_POINTS.map((point, i) => (
                  <div key={point.id} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                    <div style={{ textAlign: "center", minWidth: 100 }}>
                      <div style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: `${point.color}20`,
                        border: `2px solid ${point.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 6px",
                      }}>
                        <point.icon size={20} color={point.color} />
                      </div>
                      <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 700, color: point.color, margin: 0 }}>{point.label}</p>
                      <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.textFaint, margin: "2px 0 0 0" }}>{point.timing}</p>
                    </div>
                    {i < COLLECTION_POINTS.length - 1 && (
                      <ArrowRight size={16} color={C.textFaint} style={{ margin: "0 4px", flexShrink: 0 }} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Alignment with Funders */}
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Funder Alignment Matrix
              </h3>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 600 }}>
                  <thead>
                    <tr style={{ borderBottom: `2px solid ${C.accent}` }}>
                      {["Funder Type", "Required Metrics", "Reporting Frequency", "Our Data Source"].map(h => (
                        <th key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, padding: "8px 10px", textAlign: "left" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { funder: "CRA Bank Partners", metrics: "LMI participant count, employment outcomes, tract-level data", freq: "Quarterly", source: "Intake form + 90-day follow-up" },
                      { funder: "WIOA / ETPL", metrics: "Completion rate, credential attainment, employment rate, median earnings", freq: "Per reporting period", source: "Completion survey + 180-day follow-up" },
                      { funder: "Foundation Grants", metrics: "Demographics, skills gains, job placements, wage changes, NPS", freq: "Semi-annually or annually", source: "Full evaluation pipeline" },
                      { funder: "Corporate Sponsors", metrics: "Event attendance, member growth, engagement rates, brand exposure", freq: "Monthly or quarterly", source: "Check-in system + Meetup data" },
                      { funder: "PHL Tech Hub", metrics: "Demographic diversity, employer partnerships, placement data", freq: "Per grant period", source: "Intake + completion + employer records" },
                      { funder: "DCED NAP", metrics: "LMI participants served, job training hours, employment outcomes", freq: "Annually", source: "Full evaluation pipeline + LMI map" },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                        <td style={{ padding: 10, fontWeight: 600, whiteSpace: "nowrap" }}>{row.funder}</td>
                        <td style={{ padding: 10, color: C.textMuted }}>{row.metrics}</td>
                        <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.accent }}>{row.freq}</td>
                        <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted }}>{row.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Benchmark Comparison */}
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Evaluation Benchmarks vs. Comparable Organizations
              </h3>
              <p style={{ fontSize: 13, color: C.textFaint, margin: "0 0 16px 0", fontStyle: "italic" }}>
                Our evaluation framework is designed to reach the rigor of established workforce nonprofits. Here is where C&C aims to stand relative to benchmarks.
              </p>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 600 }}>
                  <thead>
                    <tr style={{ borderBottom: `2px solid ${C.accent}` }}>
                      {["Metric", "Per Scholas", "Resilient Coders", "LaunchCode", "C&C Target (Year 2)"].map(h => (
                        <th key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, padding: "8px 10px", textAlign: "left" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { metric: "Job Placement Rate", ps: "87%", rc: "94%", lc: "75%", cc: ">60%" },
                      { metric: "Outcome Tracking Level", ps: "RCT-level", rc: "Detailed", lc: "Detailed", cc: "Pre/post + follow-up" },
                      { metric: "Post-Program Salary", ps: "$48K", rc: "$98K", lc: "$55K", cc: ">$50K" },
                      { metric: "Completion Rate", ps: "87%", rc: "~80%", lc: "~70%", cc: ">75%" },
                      { metric: "Data Collection Points", ps: "5+", rc: "4+", lc: "4+", cc: "5" },
                      { metric: "Follow-up Duration", ps: "12 months", rc: "6 months", lc: "6 months", cc: "6 months" },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                        <td style={{ padding: 10, fontWeight: 600 }}>{row.metric}</td>
                        <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted }}>{row.ps}</td>
                        <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted }}>{row.rc}</td>
                        <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted }}>{row.lc}</td>
                        <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, color: C.accent }}>{row.cc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Data Collection Section */}
        {activeSection === "collection" && (
          <div style={{ display: "grid", gap: 16 }}>
            {COLLECTION_POINTS.map((point) => {
              const isExpanded = expandedPoint === point.id;
              return (
                <div key={point.id} style={{ background: C.bgCard, border: `1px solid ${isExpanded ? C.borderHover : C.border}`, borderRadius: 14, overflow: "hidden", transition: "border 0.2s" }}>
                  <div
                    style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }}
                    onClick={() => setExpandedPoint(isExpanded ? null : point.id)}
                  >
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: `${point.color}15`,
                      border: `1px solid ${point.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <point.icon size={22} color={point.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: 0 }}>{point.label}</h3>
                        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: point.color, background: `${point.color}15`, padding: "3px 10px", borderRadius: 100 }}>
                          {point.timing}
                        </span>
                      </div>
                      <p style={{ fontSize: 13, color: C.textMuted, margin: "4px 0 0 0" }}>{point.description}</p>
                    </div>
                    {isExpanded ? <ChevronDown size={20} color={C.accent} /> : <ChevronRight size={20} color={C.textMuted} />}
                  </div>
                  {isExpanded && (
                    <div style={{ padding: "0 24px 24px", animation: "fadeIn 0.3s ease" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                        <div>
                          <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.accent, margin: "0 0 10px 0" }}>
                            DATA COLLECTED
                          </h4>
                          <div style={{ display: "grid", gap: 6 }}>
                            {point.dataCollected.map((item, i) => (
                              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                                <CheckCircle2 size={14} color={point.color} style={{ marginTop: 2, flexShrink: 0 }} />
                                <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: C.accent, margin: "0 0 10px 0" }}>
                            METHODOLOGY
                          </h4>
                          <div style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                            <div style={{ marginBottom: 12 }}>
                              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: "0 0 4px 0" }}>COLLECTION METHOD</p>
                              <p style={{ fontSize: 13, color: C.textMuted, margin: 0 }}>{point.method}</p>
                            </div>
                            <div style={{ marginBottom: 12 }}>
                              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: "0 0 4px 0" }}>FREQUENCY</p>
                              <p style={{ fontSize: 13, color: C.textMuted, margin: 0 }}>{point.frequency}</p>
                            </div>
                            <div>
                              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: "0 0 4px 0" }}>RESPONSIBLE PARTY</p>
                              <p style={{ fontSize: 13, color: C.textMuted, margin: 0 }}>{point.responsible}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Metrics Section */}
        {activeSection === "metrics" && (
          <div style={{ display: "grid", gap: 16 }}>
            {METRICS.map((category, catIdx) => {
              const isExpanded = expandedMetric === catIdx;
              return (
                <div key={catIdx} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden" }}>
                  <div
                    style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}
                    onClick={() => setExpandedMetric(isExpanded ? null : catIdx)}
                  >
                    <category.icon size={22} color={C.accent} />
                    <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: 0, flex: 1 }}>
                      {category.category}
                    </h3>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted }}>{category.items.length} metrics</span>
                    {isExpanded ? <ChevronDown size={20} color={C.accent} /> : <ChevronRight size={20} color={C.textMuted} />}
                  </div>
                  {isExpanded && (
                    <div style={{ padding: "0 24px 24px", overflowX: "auto" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 550 }}>
                        <thead>
                          <tr style={{ borderBottom: `1px solid ${C.accent}` }}>
                            {["Metric", "Target", "Data Source", "Frequency"].map(h => (
                              <th key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, padding: "8px 10px", textAlign: "left" }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {category.items.map((item, i) => (
                            <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                              <td style={{ padding: 10, fontWeight: 500 }}>{item.name}</td>
                              <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.accent, fontWeight: 700 }}>{item.target}</td>
                              <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted }}>{item.source}</td>
                              <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint }}>{item.frequency}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Pre/Post Assessment Section */}
        {activeSection === "assessment" && (
          <div style={{ display: "grid", gap: 20 }}>
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontWeight: 400, fontStyle: "italic", margin: "0 0 12px 0" }}>
                8-Domain Skills Assessment Rubric
              </h2>
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.6, margin: "0 0 20px 0" }}>
                Every participant completes a self-assessment at intake (pre) and again at completion (post). Scores range from 1 (no knowledge) to 5 (professional proficiency). The average gain across all domains is the primary skills outcome metric reported to funders.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
                {SKILLS_DOMAINS.map((domain, i) => (
                  <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16, border: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <h4 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>
                        <span style={{ color: C.accent, fontFamily: "'Space Mono', monospace", marginRight: 8 }}>D{i + 1}</span>
                        {domain}
                      </h4>
                    </div>
                    {/* Rating scale visualization */}
                    <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                      {[1, 2, 3, 4, 5].map(n => (
                        <div key={n} style={{ flex: 1, textAlign: "center" }}>
                          <div style={{
                            height: 6,
                            borderRadius: 3,
                            background: n <= 2 ? "rgba(244,67,54,0.3)" : n <= 3 ? "rgba(255,152,0,0.3)" : n <= 4 ? "rgba(232,145,58,0.3)" : "rgba(76,175,80,0.3)",
                          }} />
                          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.textFaint }}>{n}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.textFaint }}>No knowledge</span>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.textFaint }}>Professional</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Assessment Methodology */}
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Assessment Methodology
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
                {[
                  {
                    title: "Self-Assessment (Quantitative)",
                    items: [
                      "Administered digitally at intake and completion",
                      "Identical 8-domain, 5-point Likert scale",
                      "Takes approximately 3 minutes to complete",
                      "Scores are averaged per domain and overall",
                      "Pre/post delta is the primary outcome metric",
                    ],
                  },
                  {
                    title: "Project-Based Evaluation (Qualitative)",
                    items: [
                      "Assessed by lead instructor or assigned mentor",
                      "Rubric: code quality, problem-solving, documentation, collaboration",
                      "Applied to structured workshop completions only",
                      "Portfolio of completed projects serves as evidence",
                      "Triangulates with self-assessment for validity",
                    ],
                  },
                  {
                    title: "Statistical Analysis",
                    items: [
                      "Paired t-test on pre/post scores (per domain and overall)",
                      "Effect size calculation (Cohen's d) for grant reporting",
                      "Disaggregated by demographics and LMI status",
                      "Minimum sample size: 30 per cohort for statistical power",
                      "Results reported with 95% confidence intervals",
                    ],
                  },
                ].map((block, i) => (
                  <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                    <h4 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 10px 0", color: C.accent }}>{block.title}</h4>
                    {block.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                        <CheckCircle2 size={12} color={C.accent} style={{ marginTop: 3, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Reporting Section */}
        {activeSection === "reporting" && (
          <div style={{ display: "grid", gap: 20 }}>
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, overflowX: "auto" }}>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Reporting Schedule
              </h2>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 700 }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${C.accent}` }}>
                    {["Report", "Audience", "Content", "Format", "Deadline"].map(h => (
                      <th key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, padding: "8px 10px", textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REPORTING_SCHEDULE.map((row, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                      <td style={{ padding: 10, fontWeight: 600, whiteSpace: "nowrap" }}>{row.report}</td>
                      <td style={{ padding: 10, color: C.textMuted, fontSize: 12 }}>{row.audience}</td>
                      <td style={{ padding: 10, color: C.textMuted, fontSize: 12 }}>{row.content}</td>
                      <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint }}>{row.format}</td>
                      <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.accent, whiteSpace: "nowrap" }}>{row.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Sample Outcome Reporting */}
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Sample Quarterly Outcomes Summary
              </h3>
              <p style={{ fontSize: 13, color: C.textFaint, margin: "0 0 16px 0", fontStyle: "italic" }}>
                Illustrative format for quarterly funder reports. Actual data will populate once evaluation system is operational.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
                {[
                  { label: "Unique Participants", value: "---", target: "375+/qtr" },
                  { label: "Events Held", value: "---", target: "50+/qtr" },
                  { label: "LMI Participants", value: "---%", target: ">50%" },
                  { label: "Avg Skills Gain", value: "--- pts", target: ">1.5" },
                  { label: "Completion Rate", value: "---%", target: ">75%" },
                  { label: "Job Placements", value: "---", target: "15+/qtr" },
                  { label: "Median Wage Gain", value: "$---", target: ">$10K" },
                  { label: "NPS Score", value: "---", target: ">70" },
                ].map((item, i) => (
                  <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: C.textFaint }}>{item.value}</div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, marginTop: 4 }}>{item.label}</div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.accent, marginTop: 4 }}>Target: {item.target}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Data Management Section */}
        {activeSection === "management" && (
          <div style={{ display: "grid", gap: 20 }}>
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Data Management Infrastructure
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                {[
                  {
                    title: "Data Collection Tools",
                    items: [
                      "Google Forms for intake and surveys (free, HIPAA-compatible with Workspace)",
                      "Airtable or Google Sheets database for participant records",
                      "QR code check-in system at all events",
                      "Meetup.com API integration for attendance data",
                      "Automated email sequences for follow-up surveys (Mailchimp or SendGrid)",
                    ],
                  },
                  {
                    title: "Data Storage & Security",
                    items: [
                      "All PII stored in encrypted Google Workspace (SOC 2 compliant)",
                      "Access restricted to program coordinator and executive director",
                      "Participant consent obtained at intake (opt-in for tracking)",
                      "Data retention: 7 years (matching federal grant requirements)",
                      "Anonymized datasets for external reporting",
                    ],
                  },
                  {
                    title: "Privacy & Compliance",
                    items: [
                      "Written data privacy policy provided to all participants",
                      "FERPA-compliant if partnering with educational institutions",
                      "Income data collected in ranges (not exact amounts) for privacy",
                      "Race/ethnicity data is voluntary; reported in aggregate only",
                      "Right to withdraw from tracking at any time without program impact",
                    ],
                  },
                  {
                    title: "Quality Assurance",
                    items: [
                      "Monthly data audits for completeness and accuracy",
                      "Response rate targets: Intake 90%, Mid 70%, Completion 80%, 90-day 60%, 180-day 50%",
                      "Non-response bias analysis for follow-up surveys",
                      "Annual evaluation framework review and refinement",
                      "Third-party evaluation audit (when budget allows, Year 2+)",
                    ],
                  },
                ].map((block, i) => (
                  <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16, border: `1px solid ${C.border}` }}>
                    <h4 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 10px 0", color: C.accent }}>{block.title}</h4>
                    {block.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                        <CheckCircle2 size={12} color={C.success} style={{ marginTop: 3, flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation Timeline */}
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
                Evaluation System Rollout
              </h3>
              <div style={{ display: "grid", gap: 12 }}>
                {[
                  { phase: "Phase 1 (Month 1)", title: "Foundation", items: "Deploy intake form at all events. Begin collecting demographics and baseline skills. Set up Airtable database.", status: "Immediate" },
                  { phase: "Phase 2 (Month 2-3)", title: "Mid-Program & Completion", items: "Launch mid-program and completion surveys. Begin pre/post skills analysis. First internal metrics report.", status: "Near-term" },
                  { phase: "Phase 3 (Month 4-6)", title: "Follow-Up & Reporting", items: "Deploy 90-day follow-up system. Produce first quarterly impact report. Refine collection tools based on learnings.", status: "Q2 2026" },
                  { phase: "Phase 4 (Month 7-12)", title: "Full Pipeline", items: "180-day follow-up active. Full annual report. Statistical analysis capabilities. CRA and WIOA-ready reporting.", status: "Q3-Q4 2026" },
                ].map((phase, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: 12, background: "rgba(245,240,235,0.02)", borderRadius: 10 }}>
                    <div style={{ width: 56, textAlign: "center", flexShrink: 0 }}>
                      <Clock size={20} color={C.accent} />
                      <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.accent, margin: "4px 0 0 0" }}>{phase.status}</p>
                    </div>
                    <div>
                      <h4 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 2px 0" }}>
                        <span style={{ color: C.accent }}>{phase.phase}:</span> {phase.title}
                      </h4>
                      <p style={{ fontSize: 13, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>{phase.items}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${C.border}`, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: 0, lineHeight: 1.8 }}>
            Code & Coffee Philadelphia | Artifact #57 - Program Evaluation Framework
            <br />
            Designed to meet CRA, WIOA/ETPL, foundation, and corporate sponsor reporting requirements
            <br />
            Prepared February 2026 | Fiscally sponsored by The Hack Foundation (EIN 81-2908499)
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