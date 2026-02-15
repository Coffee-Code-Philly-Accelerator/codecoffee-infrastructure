import { useState, useEffect, useRef } from "react";
import {
  FileText, Copy, Check, ChevronDown, Building2, GraduationCap, Landmark,
  Globe, Handshake, ArrowRight, Sparkles, Eye, Edit3, Download, X,
  Users, Calendar, TrendingUp, Award, MapPin, Star, DollarSign
} from "lucide-react";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const PARTNER_TYPES = [
  { value: "corporate", label: "Corporate Sponsor", icon: Building2, color: "#E8913A" },
  { value: "venue", label: "Venue Partner", icon: MapPin, color: "#4CAF50" },
  { value: "university", label: "University / Academic", icon: GraduationCap, color: "#2196F3" },
  { value: "government", label: "Government / Agency", icon: Landmark, color: "#9C27B0" },
];

const TIER_OPTIONS = {
  corporate: [
    { value: "platinum", label: "Platinum", price: "$10,000/quarter", annual: "$40,000/year", benefits: [
      "Premier logo placement on all event materials & website", "Named sponsorship of flagship events (Pitch Competition, Demo Day)",
      "Dedicated talent pipeline access via Talent Matchboard", "Quarterly impact report with ROI metrics",
      "Speaking opportunities at all major events", "5 reserved seats at every event", "Dedicated social media features (monthly)",
      "CRA-qualifying partnership documentation (for banks)",
    ]},
    { value: "gold", label: "Gold", price: "$5,000/quarter", annual: "$20,000/year", benefits: [
      "Logo placement on event materials & website", "Co-sponsorship of select events",
      "Talent pipeline access via Talent Matchboard", "Quarterly impact report",
      "2 reserved seats at every event", "Social media features (quarterly)",
    ]},
    { value: "silver", label: "Silver", price: "$2,500/quarter", annual: "$10,000/year", benefits: [
      "Logo on website sponsor section", "Event mention in descriptions",
      "Talent Matchboard listing", "Semi-annual impact report", "1 reserved seat at events",
    ]},
    { value: "community", label: "Community", price: "$1,000/quarter", annual: "$4,000/year", benefits: [
      "Logo on website", "Mention in newsletter", "Community event access",
    ]},
  ],
  venue: [
    { value: "primary", label: "Primary Venue", price: "In-kind + revenue share", annual: "Ongoing", benefits: [
      "Weekly recurring event hosting", "Brand co-promotion across all channels",
      "Revenue from event fees and food/beverage sales", "Featured venue partner on website and Meetup",
      "Access to 3,500+ member community", "CRA-qualifying community investment documentation",
    ]},
    { value: "event", label: "Event Venue", price: "Per-event basis", annual: "As needed", benefits: [
      "Special event hosting (pitch competitions, demo days, hackathons)",
      "Event-specific co-promotion", "Food/beverage revenue from events",
      "Featured on event materials",
    ]},
  ],
  university: [
    { value: "strategic", label: "Strategic Partner", price: "Mutual benefit", annual: "Annual MOU", benefits: [
      "Joint programming and workshops", "Student pipeline access",
      "Research collaboration opportunities", "Venue access for C&C events",
      "Faculty guest speaker exchange", "Joint grant applications (NSF ExLENT, NSF ATE)",
      "Co-branded events and marketing",
    ]},
    { value: "program", label: "Program Partner", price: "Per-program", annual: "Per semester", benefits: [
      "Workshop delivery for students", "Mentorship matching",
      "Career fair participation", "Student organization collaboration",
    ]},
  ],
  government: [
    { value: "training", label: "Training Provider", price: "$3,000-$10,000/participant", annual: "Per contract", benefits: [
      "WIOA ITA-funded training delivery", "ETPL-listed program access",
      "Workforce development outcome tracking", "Quarterly compliance reporting",
      "LMI population service documentation",
    ]},
    { value: "community", label: "Community Partner", price: "Grant-funded", annual: "Per grant cycle", benefits: [
      "Community-based tech training delivery", "Demographic data collection and reporting",
      "CRA-qualifying programming documentation", "Economic impact reporting",
    ]},
  ],
};

const ORG_DATA = {
  name: "Code & Coffee Philadelphia",
  tagline: "Your Space to Build & Brew",
  mission: "Where developers, designers, and tech enthusiasts come together to learn, build, and grow",
  founded: "2024",
  founder: "Tony Siu",
  founderBio: "Ex-Google University Research, a16z Speedrun cohort (Variant Inc Labs), published AI researcher",
  legal: "Fiscally sponsored by The Hack Foundation (501(c)(3), EIN 81-2908499)",
  website: "codephilly.com",
  meetup: "meetup.com/code-coffee-philly",
  members: "3,500+",
  events: "217+",
  rating: "4.7/5 (362 reviews)",
  organizers: 12,
  eventFormats: "12+",
  sponsors: ["Google", "Anthropic", "Pinecone", "Ben Franklin Technology Partners", "Pennovation Center (UPenn)", "The Turkish Brew", "Ionos", "Pilot.com", "SaaS Talent", "One Six One Ventures", "Brio", "Long View Partners"],
  press: ["Technical.ly", "Tech Times", "International Business Times", "Rolling Out"],
  successStories: { jobs: 4, companies: 4, leveledUp: 3 },
  venues: ["The Turkish Brew (primary, 100 capacity)", "Pennovation Center (major events, 58,000 sq ft)"],
  ecosystem: "$92 billion Philadelphia tech ecosystem",
  positioning: "Community-First, AI-Forward, Startup-Integrated",
};

const DEFAULT_FORM = {
  partnerName: "",
  contactName: "",
  contactTitle: "",
  partnerType: "corporate",
  tier: "",
  interests: [],
  customTerms: "",
  partnerDescription: "",
};

function generateProposal(form) {
  const tierData = TIER_OPTIONS[form.partnerType]?.find((t) => t.value === form.tier);
  const typeLabel = PARTNER_TYPES.find((t) => t.value === form.partnerType)?.label || "Partner";
  const dateStr = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  const interestsText = form.interests.length > 0
    ? form.interests.map((i) => `  - ${i}`).join("\n")
    : "  - Community engagement and brand visibility\n  - Talent pipeline access\n  - Impact reporting and documentation";

  const benefitsText = tierData
    ? tierData.benefits.map((b) => `  - ${b}`).join("\n")
    : "  - Benefits to be determined based on partnership structure";

  const investmentText = tierData
    ? `${tierData.price} (${tierData.annual})`
    : "To be discussed";

  return `
PARTNERSHIP PROPOSAL
Code & Coffee Philadelphia
${dateStr}

CONFIDENTIAL

---

Dear ${form.contactName || "[Contact Name]"},
${form.contactTitle ? `${form.contactTitle}` : ""}
${form.partnerName || "[Partner Organization]"}

Thank you for your interest in partnering with Code & Coffee Philadelphia. We are excited to explore how a ${typeLabel} partnership can create mutual value for both our organizations.


ABOUT CODE & COFFEE PHILADELPHIA

Code & Coffee Philadelphia is ${ORG_DATA.mission.toLowerCase()}. Founded in ${ORG_DATA.founded} by ${ORG_DATA.founder} (${ORG_DATA.founderBio}), we have grown to become one of Philadelphia's most active and fastest-growing tech communities.

KEY METRICS:
  - ${ORG_DATA.members} Meetup members
  - ${ORG_DATA.events} events hosted
  - ${ORG_DATA.rating} community satisfaction rating
  - ${ORG_DATA.eventFormats} recurring event formats per week/month
  - ${ORG_DATA.organizers} volunteer organizers
  - ${ORG_DATA.successStories.jobs} members landed tech jobs through the community
  - ${ORG_DATA.successStories.companies} members started companies
  - ${ORG_DATA.successStories.leveledUp} members leveled up their careers

CURRENT SPONSORS:
  ${ORG_DATA.sponsors.join(", ")}

PRESS COVERAGE:
  Featured in ${ORG_DATA.press.join(", ")}

VENUES:
  ${ORG_DATA.venues.join("\n  ")}

POSITIONING:
  ${ORG_DATA.positioning}

  Code & Coffee is the only organization in Philadelphia's ${ORG_DATA.ecosystem} that combines community-driven developer engagement, AI-forward programming (partnerships with Anthropic and Google), and startup ecosystem integration (pitch competitions at Pennovation Center with Ben Franklin Technology Partners judges).


WHY PARTNER WITH US

${form.partnerDescription ? `We understand that ${form.partnerName || "your organization"} ${form.partnerDescription}\n\n` : ""}Our community represents a highly engaged, technically skilled audience in one of America's fastest-growing tech ecosystems:

  - Philadelphia tech ecosystem: $92 billion value
  - 235,000+ tech positions in the region
  - $121,187 average tech salary
  - #13 globally for startup ecosystems (up 12 spots, Startup Genome 2024)
  - $576 million in AI startup equity funding (2024)


YOUR AREAS OF INTEREST:

${interestsText}


PROPOSED PARTNERSHIP: ${tierData?.label?.toUpperCase() || "CUSTOM"} ${typeLabel.toUpperCase()}

Investment: ${investmentText}

PARTNERSHIP BENEFITS:

${benefitsText}

${form.customTerms ? `\nCUSTOM TERMS:\n\n${form.customTerms}\n` : ""}

IMPACT & REPORTING

As a partner, you will receive:
  - Quarterly impact reports with community metrics
  - Event attendance and engagement data
  - Success stories and testimonials from community members
  - Brand visibility metrics (impressions, clicks, engagement)
  - CRA-qualifying documentation (where applicable)

Our community has produced documented outcomes including members landing jobs at top startups, founding venture-backed companies, and leveling up their technical careers.


NEXT STEPS

1. Schedule a call to discuss partnership details
2. Tour one of our events (Saturdays at The Turkish Brew or monthly at Pennovation Center)
3. Finalize partnership agreement and timeline
4. Launch co-branded programming

We look forward to building something meaningful together.

Sincerely,

Tony Siu
Founder, Code & Coffee Philadelphia
${ORG_DATA.website}
${ORG_DATA.legal}


---
"${ORG_DATA.tagline}"
${ORG_DATA.website} | @philly_codes | ${ORG_DATA.meetup}
`.trim();
}

const INTEREST_OPTIONS = {
  corporate: [
    "Brand visibility to 3,500+ developers",
    "Talent pipeline & recruiting",
    "Product/API adoption & developer relations",
    "CRA-qualifying community investment",
    "Employee engagement & volunteer hours",
    "Workshop sponsorship & co-branding",
    "Thought leadership positioning",
    "Startup ecosystem access",
  ],
  venue: [
    "Regular event foot traffic",
    "Food & beverage revenue from events",
    "Community brand association",
    "CRA-qualifying community space",
    "Cross-promotion to tech audience",
    "Corporate event referrals",
  ],
  university: [
    "Student career development pipeline",
    "Joint research opportunities",
    "Faculty speaker exchange",
    "Joint grant applications (NSF, DOL)",
    "Community-based learning programs",
    "Industry mentorship matching",
  ],
  government: [
    "Workforce development outcomes",
    "LMI population service documentation",
    "CRA compliance reporting",
    "WIOA-aligned training delivery",
    "Economic impact metrics",
    "Digital equity programming",
  ],
};

export default function ProposalGenerator() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [preview, setPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const typeRef = useRef(null);

  useEffect(() => {
    const existing = document.querySelector(`link[href="${FONTS_LINK}"]`);
    if (!existing) {
      const link = document.createElement("link");
      link.href = FONTS_LINK;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    function handle(e) {
      if (typeRef.current && !typeRef.current.contains(e.target)) setShowTypeMenu(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const updateField = (field, value) => setForm((p) => ({ ...p, [field]: value }));
  const toggleInterest = (interest) => {
    setForm((p) => ({
      ...p,
      interests: p.interests.includes(interest)
        ? p.interests.filter((i) => i !== interest)
        : [...p.interests, interest],
    }));
  };

  const currentType = PARTNER_TYPES.find((t) => t.value === form.partnerType);
  const tiers = TIER_OPTIONS[form.partnerType] || [];
  const selectedTier = tiers.find((t) => t.value === form.tier);
  const interests = INTEREST_OPTIONS[form.partnerType] || [];
  const proposalText = generateProposal(form);

  const handleCopy = () => {
    navigator.clipboard.writeText(proposalText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const s = {
    wrapper: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    header: { padding: "40px 24px 32px", maxWidth: 1040, margin: "0 auto", background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)" },
    sectionLabel: { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#E8913A", marginBottom: 8 },
    h1: { fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1.15, margin: "0 0 8px" },
    sub: { color: "rgba(245,240,235,0.55)", fontSize: 15, lineHeight: 1.6, maxWidth: 600 },
    body: { maxWidth: 1040, margin: "0 auto", padding: "0 24px 80px" },
    card: { background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 14, padding: 24, marginBottom: 16 },
    label: { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.55)", display: "block", marginBottom: 6 },
    input: { width: "100%", padding: "10px 14px", background: "rgba(245,240,235,0.04)", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" },
    textarea: { width: "100%", padding: "10px 14px", background: "rgba(245,240,235,0.04)", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", minHeight: 80, resize: "vertical", boxSizing: "border-box" },
    btnPrimary: { background: "#E8913A", color: "#0A0A0A", border: "none", borderRadius: 100, padding: "12px 32px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 8 },
    btnSecondary: { background: "transparent", border: "1px solid rgba(245,240,235,0.12)", color: "rgba(245,240,235,0.5)", borderRadius: 100, padding: "10px 24px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 6 },
    grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 },
    inputGroup: { marginBottom: 16 },
    chip: (active) => ({
      padding: "6px 14px", borderRadius: 100, fontSize: 12, cursor: "pointer", transition: "all 0.2s",
      background: active ? "rgba(232,145,58,0.15)" : "rgba(245,240,235,0.03)",
      border: `1px solid ${active ? "rgba(232,145,58,0.4)" : "rgba(245,240,235,0.08)"}`,
      color: active ? "#E8913A" : "rgba(245,240,235,0.5)",
      fontFamily: "'DM Sans', sans-serif",
    }),
    tierCard: (active) => ({
      padding: "16px 20px", borderRadius: 12, cursor: "pointer", transition: "all 0.25s",
      background: active ? "rgba(232,145,58,0.08)" : "rgba(245,240,235,0.02)",
      border: `1px solid ${active ? "#E8913A" : "rgba(245,240,235,0.06)"}`,
    }),
    previewOverlay: {
      position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.85)",
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      padding: "40px 16px", overflowY: "auto",
    },
    previewPanel: {
      width: "100%", maxWidth: 720, background: "#FAFAF8", color: "#1A1A1A",
      borderRadius: 14, padding: "48px 40px", fontFamily: "'DM Sans', sans-serif",
      fontSize: 14, lineHeight: 1.8, position: "relative",
    },
  };

  const renderForm = () => (
    <>
      {/* Partner Info */}
      <div style={s.card}>
        <div style={s.sectionLabel}>PARTNER INFORMATION</div>
        <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 20 }}>
          Who is the proposal for?
        </div>
        <div style={s.grid2}>
          <div style={s.inputGroup}>
            <label style={s.label}>Partner Organization Name</label>
            <input style={s.input} value={form.partnerName} onChange={(e) => updateField("partnerName", e.target.value)}
              placeholder="e.g., Citizens Bank, Temple University..."
              onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
          </div>
          <div style={s.inputGroup}>
            <label style={s.label}>Contact Name</label>
            <input style={s.input} value={form.contactName} onChange={(e) => updateField("contactName", e.target.value)}
              placeholder="e.g., Jane Smith"
              onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
          </div>
        </div>
        <div style={s.inputGroup}>
          <label style={s.label}>Contact Title (optional)</label>
          <input style={s.input} value={form.contactTitle} onChange={(e) => updateField("contactTitle", e.target.value)}
            placeholder="e.g., VP of Community Development"
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
        </div>
        <div style={s.inputGroup}>
          <label style={s.label}>About the Partner (helps personalize the proposal)</label>
          <textarea style={s.textarea} value={form.partnerDescription} onChange={(e) => updateField("partnerDescription", e.target.value)}
            placeholder="e.g., is committed to workforce development in the Philadelphia region and has CRA obligations in LMI census tracts..."
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
        </div>
      </div>

      {/* Partner Type */}
      <div style={s.card}>
        <div style={s.sectionLabel}>PARTNERSHIP TYPE</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginTop: 12 }}>
          {PARTNER_TYPES.map((pt) => {
            const Icon = pt.icon;
            const active = form.partnerType === pt.value;
            return (
              <div
                key={pt.value}
                style={{
                  padding: "16px", borderRadius: 12, cursor: "pointer", transition: "all 0.25s",
                  background: active ? "rgba(232,145,58,0.08)" : "rgba(245,240,235,0.02)",
                  border: `1px solid ${active ? pt.color : "rgba(245,240,235,0.06)"}`,
                  textAlign: "center",
                }}
                onClick={() => { updateField("partnerType", pt.value); updateField("tier", ""); updateField("interests", []); }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)"; }}
              >
                <Icon size={24} style={{ color: active ? pt.color : "rgba(245,240,235,0.3)", marginBottom: 8, transition: "color 0.2s" }} />
                <div style={{ fontSize: 13, fontWeight: 600, color: active ? "#F5F0EB" : "rgba(245,240,235,0.5)" }}>{pt.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier Selection */}
      <div style={s.card}>
        <div style={s.sectionLabel}>PARTNERSHIP TIER</div>
        <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 16 }}>
          Select a tier for {form.partnerName || "the partner"}
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          {tiers.map((tier) => {
            const active = form.tier === tier.value;
            return (
              <div
                key={tier.value}
                style={s.tierCard(active)}
                onClick={() => updateField("tier", tier.value)}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.borderColor = active ? "#E8913A" : "rgba(245,240,235,0.06)"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 16, color: active ? "#E8913A" : "#F5F0EB" }}>{tier.label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: active ? "#E8913A" : "rgba(245,240,235,0.45)" }}>{tier.price}</span>
                </div>
                {active && (
                  <div style={{ marginTop: 8 }}>
                    {tier.benefits.map((b, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 4, fontSize: 13, color: "rgba(245,240,235,0.65)" }}>
                        <Check size={14} style={{ color: "#E8913A", flexShrink: 0, marginTop: 2 }} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interests */}
      <div style={s.card}>
        <div style={s.sectionLabel}>PARTNER INTERESTS</div>
        <div style={{ fontSize: 14, color: "rgba(245,240,235,0.55)", marginBottom: 12 }}>Select all that apply</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {interests.map((interest) => (
            <div key={interest} style={s.chip(form.interests.includes(interest))} onClick={() => toggleInterest(interest)}
              onMouseEnter={(e) => { if (!form.interests.includes(interest)) e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)"; }}
              onMouseLeave={(e) => { if (!form.interests.includes(interest)) e.currentTarget.style.borderColor = "rgba(245,240,235,0.08)"; }}
            >
              {interest}
            </div>
          ))}
        </div>
      </div>

      {/* Custom Terms */}
      <div style={s.card}>
        <div style={s.sectionLabel}>CUSTOM TERMS (OPTIONAL)</div>
        <textarea style={s.textarea} value={form.customTerms} onChange={(e) => updateField("customTerms", e.target.value)}
          placeholder="Add any specific terms, conditions, or requests for this partner..."
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button style={s.btnPrimary} onClick={() => setPreview(true)}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
        >
          <Eye size={16} /> PREVIEW PROPOSAL
        </button>
        <button style={s.btnSecondary} onClick={handleCopy}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)"; e.currentTarget.style.color = "#E8913A"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)"; e.currentTarget.style.color = "rgba(245,240,235,0.5)"; }}
        >
          {copied ? <><Check size={14} /> COPIED</> : <><Copy size={14} /> COPY TEXT</>}
        </button>
      </div>
    </>
  );

  const renderPreview = () => {
    if (!preview) return null;
    return (
      <div style={s.previewOverlay} onClick={() => setPreview(false)}>
        <div style={s.previewPanel} onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setPreview(false)}
            style={{
              position: "absolute", top: 16, right: 16, background: "none", border: "none",
              cursor: "pointer", color: "#999", padding: 4,
            }}
          >
            <X size={20} />
          </button>

          {/* Proposal Header */}
          <div style={{ borderBottom: "3px solid #E8913A", paddingBottom: 20, marginBottom: 24 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#E8913A", marginBottom: 4 }}>
              PARTNERSHIP PROPOSAL
            </div>
            <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, fontStyle: "italic", color: "#1A1A1A" }}>
              Code & Coffee Philadelphia
            </div>
            <div style={{ fontSize: 12, color: "#777", marginTop: 4 }}>
              {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} | Confidential
            </div>
          </div>

          {/* Proposal Body */}
          <div style={{ whiteSpace: "pre-wrap", fontSize: 13, lineHeight: 1.9, color: "#333" }}>
            {proposalText.split("\n").map((line, i) => {
              if (line.match(/^(ABOUT|WHY|YOUR|PROPOSED|IMPACT|NEXT|KEY|CURRENT|PRESS|VENUES|POSITIONING|CUSTOM)/)) {
                return <div key={i} style={{ fontWeight: 700, fontSize: 14, color: "#1A1A1A", marginTop: 24, marginBottom: 8, borderBottom: "1px solid #E8E8E8", paddingBottom: 4 }}>{line}</div>;
              }
              if (line.match(/^PARTNERSHIP PROPOSAL|^Code & Coffee|^CONFIDENTIAL/)) return null;
              if (line === "---") return <hr key={i} style={{ border: "none", borderTop: "1px solid #E8E8E8", margin: "20px 0" }} />;
              if (line.trim().startsWith("-")) {
                return <div key={i} style={{ paddingLeft: 16, position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "#E8913A" }}>{"\u2022"}</span>
                  {line.trim().slice(1).trim()}
                </div>;
              }
              return <div key={i}>{line}</div>;
            })}
          </div>

          {/* Footer Actions */}
          <div style={{ display: "flex", gap: 12, marginTop: 32, paddingTop: 20, borderTop: "1px solid #E8E8E8" }}>
            <button
              onClick={handleCopy}
              style={{
                ...s.btnPrimary, fontSize: 11, padding: "10px 24px",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
            >
              {copied ? <><Check size={14} /> COPIED</> : <><Copy size={14} /> COPY PROPOSAL</>}
            </button>
            <button onClick={() => setPreview(false)}
              style={{
                background: "transparent", border: "1px solid #CCC", color: "#666",
                borderRadius: 100, padding: "10px 24px", fontSize: 11, fontWeight: 600,
                letterSpacing: 1, textTransform: "uppercase", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              CLOSE PREVIEW
            </button>
          </div>
        </div>
      </div>
    );
  };

  const statCards = [
    { label: "MEMBERS", value: "3,500+", icon: Users },
    { label: "EVENTS", value: "217+", icon: Calendar },
    { label: "RATING", value: "4.7/5", icon: Star },
    { label: "SPONSORS", value: "12", icon: Handshake },
  ];

  return (
    <div style={s.wrapper}>
      <div style={s.header}>
        <div style={s.sectionLabel}>ARTIFACT #27 -- PROPOSAL GENERATOR</div>
        <h1 style={s.h1}>Partnership Proposal Generator</h1>
        <p style={s.sub}>
          Generate branded, professional partnership proposals for corporate sponsors, venues,
          universities, and government agencies. All organizational data auto-populated.
        </p>
      </div>

      <div style={s.body}>
        {/* Quick Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 24 }}>
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} style={{ ...s.card, padding: "16px", textAlign: "center", marginBottom: 0 }}>
                <Icon size={18} style={{ color: "#E8913A", marginBottom: 8 }} />
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700 }}>{stat.value}</div>
                <div style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.45)", marginTop: 4 }}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {renderForm()}
      </div>
      {renderPreview()}
    </div>
  );
}
