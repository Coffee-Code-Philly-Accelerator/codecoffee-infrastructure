import { useState, useEffect, useRef } from "react";
import {
  FileText, Copy, Check, Building2, GraduationCap, Landmark, Users2,
  ChevronRight, ChevronDown, Edit3, Eye, Download, Sparkles, RefreshCw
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

const RELATIONSHIP_TYPES = [
  {
    id: "employer",
    label: "Employer Partner",
    icon: Building2,
    color: "#4FC3F7",
    description: "Technology companies, startups, and enterprises that hire from or collaborate with our community",
    template: {
      subject: "Letter of Support for Code & Coffee Philadelphia",
      opening: (name, org) => `Dear Grant Review Committee,

I am writing on behalf of ${org} to express our strong support for Code & Coffee Philadelphia's grant application. As an employer partner, we have witnessed firsthand the quality of talent and community impact that Code & Coffee delivers.`,
      body: (name, org, program, details) => `${org} has been engaged with Code & Coffee Philadelphia through ${program || "our hiring and talent development partnership"}. ${details || `Our organization has directly benefited from the technical community that Code & Coffee has built in Philadelphia, connecting us with skilled developers, data scientists, and AI practitioners who are prepared to contribute from day one.`}

The Philadelphia tech ecosystem faces a persistent talent gap, particularly in AI, machine learning, and modern software development. Code & Coffee addresses this gap through its unique community-first model: weekly hands-on coding sessions, AI workshops powered by partnerships with Google and Anthropic, and startup pitch competitions that connect emerging talent with industry opportunities.

What distinguishes Code & Coffee from traditional workforce development programs is the organic, self-sustaining community it has built. With over 3,500 members and 200+ events in under two years, the organization has demonstrated exceptional capacity to attract, engage, and develop technical talent. Their programs are free to attend, removing financial barriers for participants from low- and moderate-income backgrounds.

As an employer partner, we ${program ? `specifically value ${program} because it` : "value Code & Coffee because the community"} provides a pipeline of motivated, technically skilled individuals who have already demonstrated their commitment to continuous learning and professional growth.`,
      closing: (name, org) => `${org} fully endorses Code & Coffee Philadelphia's application and is committed to continuing our partnership. We believe this funding will enable the organization to scale its proven model and serve more Philadelphia residents seeking careers in technology.

We welcome the opportunity to discuss our partnership further.

Sincerely,

${name}
${org}`,
    },
  },
  {
    id: "university",
    label: "University / Educational",
    icon: GraduationCap,
    color: "#AB47BC",
    description: "Universities, colleges, and educational institutions that partner on programming and research",
    template: {
      subject: "Letter of Support for Code & Coffee Philadelphia",
      opening: (name, org) => `Dear Grant Review Committee,

On behalf of ${org}, I am pleased to provide this letter of support for Code & Coffee Philadelphia's grant application. Our institution recognizes Code & Coffee as a valuable community partner that complements and extends our educational mission.`,
      body: (name, org, program, details) => `${org} has partnered with Code & Coffee Philadelphia through ${program || "community programming, student engagement, and shared facility usage"}. ${details || `Our collaboration has enriched the learning experiences available to students and community members alike, providing hands-on, industry-connected technical education that complements traditional academic curricula.`}

Code & Coffee Philadelphia operates at the intersection of education and industry in a way that few organizations achieve. Their programming -- including weekly coding sessions, AI-powered workshops with Anthropic's Claude and Google's tools, and startup pitch competitions -- provides experiential learning opportunities that our students and recent graduates actively seek.

The organization's presence in Philadelphia's educational landscape is significant. With over 3,500 community members and venues near Temple University and the University of Pennsylvania (Pennovation Center), Code & Coffee serves as a bridge between academic preparation and career entry. Their community-first, AI-forward approach addresses the growing demand for practical AI and software development skills that employers require.

${program ? `Our specific collaboration on ${program} has demonstrated` : "Our partnership has demonstrated"} that community-based technical learning, when combined with institutional resources, produces outcomes that neither sector could achieve alone. Code & Coffee's participants gain access to peer networks, mentorship, and project-based learning that accelerates their professional development.`,
      closing: (name, org) => `${org} endorses Code & Coffee Philadelphia's application and views this funding as an investment in Philadelphia's technical talent pipeline. We are committed to deepening our partnership and supporting the organization's growth.

Sincerely,

${name}
${org}`,
    },
  },
  {
    id: "government",
    label: "Government Agency",
    icon: Landmark,
    color: "#4CAF50",
    description: "City, state, or federal government agencies and workforce development boards",
    template: {
      subject: "Letter of Support for Code & Coffee Philadelphia",
      opening: (name, org) => `Dear Grant Review Committee,

I am writing to express the support of ${org} for Code & Coffee Philadelphia's grant application. Our agency recognizes the critical role that community-based technology organizations play in advancing workforce development and economic opportunity in Philadelphia.`,
      body: (name, org, program, details) => `${org} has engaged with Code & Coffee Philadelphia through ${program || "workforce development coordination, program alignment, and community outreach"}. ${details || `Code & Coffee's mission to provide free, accessible technology education and community building aligns directly with Philadelphia's goals for inclusive economic growth and tech workforce development.`}

Philadelphia is positioning itself as one of the most diverse and inclusive tech hubs in the nation. Code & Coffee Philadelphia contributes directly to this vision through its community of 3,500+ members, its AI-forward programming in partnership with leading technology companies (Google, Anthropic), and its commitment to serving participants from all backgrounds without financial barriers.

The organization operates primarily in low- and moderate-income census tracts in North Philadelphia and Southwest Philadelphia, ensuring that technology education reaches communities that have historically been underrepresented in the tech workforce. Their model of weekly, in-person community engagement demonstrates a sustainable approach to building the tech talent pipeline that our city needs.

Code & Coffee's track record of 200+ events, documented career outcomes for participants, and active partnership with Philadelphia's startup ecosystem (including pitch competitions at UPenn's Pennovation Center with judges from Ben Franklin Technology Partners and Wharton) positions the organization as a credible workforce development partner.`,
      closing: (name, org) => `${org} supports Code & Coffee Philadelphia's application and believes this investment will advance our shared goals of inclusive economic opportunity and tech workforce development in the Philadelphia region.

Sincerely,

${name}
${org}`,
    },
  },
  {
    id: "community",
    label: "Community Organization",
    icon: Users2,
    color: "#FF7043",
    description: "Nonprofits, community groups, tech meetups, and civic organizations",
    template: {
      subject: "Letter of Support for Code & Coffee Philadelphia",
      opening: (name, org) => `Dear Grant Review Committee,

I am writing on behalf of ${org} to express our enthusiastic support for Code & Coffee Philadelphia's grant application. As a fellow community organization in the Philadelphia ecosystem, we have seen the transformative impact that Code & Coffee has on individuals and on the broader tech community.`,
      body: (name, org, program, details) => `${org} has collaborated with Code & Coffee Philadelphia through ${program || "community events, member referrals, and ecosystem building"}. ${details || `Our organizations share a commitment to making technology accessible and building community in Philadelphia, and Code & Coffee has become an essential part of the network that supports tech professionals, aspiring developers, and entrepreneurs in our city.`}

What sets Code & Coffee apart is the depth and authenticity of the community they have built. In under two years, the organization has grown to over 3,500 members, hosted more than 200 events, and maintained a 4.7-star satisfaction rating. This is not a passive membership -- these are people who show up weekly, code alongside each other, share knowledge, and help one another advance their careers.

The organization's programming is remarkably diverse: from weekly coding sessions at The Turkish Brew to AI workshops, LeetCode challenge nights, paper reading groups, startup coworking at Pennovation Center, and pitch competitions with institutional judges. No other community organization in Philadelphia offers this breadth of technical programming at zero cost.

${program ? `Our collaboration on ${program} has shown us that Code & Coffee` : "We have observed that Code & Coffee"} fills a unique gap in Philadelphia's ecosystem -- providing the informal, consistent, community-driven space for technical learning and connection that formal programs and bootcamps cannot replicate.`,
      closing: (name, org) => `${org} wholeheartedly endorses Code & Coffee Philadelphia's application. This funding will enable an organization that has already demonstrated extraordinary community impact to reach even more Philadelphians and strengthen our city's technology ecosystem.

Sincerely,

${name}
${org}`,
    },
  },
];

const PRESET_PARTNERS = [
  { name: "Nolan Makatche", org: "Pennovation Center (UPenn)", type: "university", program: "Founder Friday coworking and startup pitch competitions", title: "Community Programming Partner" },
  { name: "Matthew Yilmaz", org: "The Turkish Brew", type: "community", program: "weekly venue partnership hosting 50+ events per year", title: "Event Manager" },
  { name: "", org: "Ben Franklin Technology Partners", type: "employer", program: "startup pitch competition judging and ecosystem support", title: "" },
  { name: "", org: "Philadelphia Works", type: "government", program: "workforce development alignment and ETPL pathway coordination", title: "" },
  { name: "", org: "Anthropic", type: "employer", program: "Claude Code Saturdays hands-on AI development workshops", title: "" },
  { name: "", org: "Community College of Philadelphia", type: "university", program: "curriculum alignment and student referral pipeline", title: "" },
];

export default function SupportLettersBuilder() {
  const [activeType, setActiveType] = useState(null);
  const [partnerName, setPartnerName] = useState("");
  const [partnerOrg, setPartnerOrg] = useState("");
  const [partnerTitle, setPartnerTitle] = useState("");
  const [specificProgram, setSpecificProgram] = useState("");
  const [customDetails, setCustomDetails] = useState("");
  const [targetGrant, setTargetGrant] = useState("");
  const [mode, setMode] = useState("edit");
  const [copied, setCopied] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const letterRef = useRef(null);

  const currentType = RELATIONSHIP_TYPES.find(t => t.id === activeType);

  const handlePresetSelect = (preset) => {
    setSelectedPreset(preset);
    setPartnerName(preset.name);
    setPartnerOrg(preset.org);
    setPartnerTitle(preset.title);
    setSpecificProgram(preset.program);
    setActiveType(preset.type);
    setCustomDetails("");
    setMode("edit");
  };

  const handleReset = () => {
    setPartnerName("");
    setPartnerOrg("");
    setPartnerTitle("");
    setSpecificProgram("");
    setCustomDetails("");
    setTargetGrant("");
    setActiveType(null);
    setSelectedPreset(null);
    setMode("edit");
    setCopied(false);
  };

  const generateLetter = () => {
    if (!currentType) return "";
    const t = currentType.template;
    const name = partnerName || "[Partner Contact Name]";
    const org = partnerOrg || "[Partner Organization]";
    const program = specificProgram || "";
    const details = customDetails || "";

    let letter = "";
    if (targetGrant) {
      letter += `RE: Letter of Support for Code & Coffee Philadelphia - ${targetGrant}\n\n`;
    }
    letter += `Date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}\n\n`;
    letter += t.opening(name, org) + "\n\n";
    letter += t.body(name, org, program, details) + "\n\n";

    const titleLine = partnerTitle ? `\n${partnerTitle}` : "\n[Title]";
    letter += t.closing(name, org).replace(
      `\n${org}`,
      `${titleLine}\n${org}`
    );

    return letter;
  };

  const handleCopy = async () => {
    const text = generateLetter();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 8,
    border: `1px solid ${C.border}`,
    background: "rgba(245,240,235,0.03)",
    color: C.text,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    outline: "none",
    transition: "border 0.2s",
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'DM Sans', sans-serif" }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, marginBottom: 12 }}>
            GRANT READINESS ARTIFACT #58
          </p>
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, fontStyle: "italic", margin: 0, lineHeight: 1.2 }}>
            Letters of Support Builder
          </h1>
          <p style={{ color: C.textMuted, maxWidth: 640, margin: "12px auto 0", fontSize: 15, lineHeight: 1.6 }}>
            Generate customized letters of support for grant applications. Select a partner type, fill in details, and get a polished letter ready for partner signature.
          </p>
        </div>

        {/* Quick Start: Preset Partners */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
            <div>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
                QUICK START
              </p>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: 0 }}>
                Pre-Built Partner Templates
              </h3>
            </div>
            {(activeType || partnerName) && (
              <button onClick={handleReset} style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "6px 14px", borderRadius: 100, border: `1px solid ${C.border}`,
                background: "transparent", color: C.textMuted, fontSize: 12,
                fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
              }}>
                <RefreshCw size={12} /> Reset
              </button>
            )}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
            {PRESET_PARTNERS.map((preset, i) => {
              const typeInfo = RELATIONSHIP_TYPES.find(t => t.id === preset.type);
              const isSelected = selectedPreset?.org === preset.org;
              return (
                <button
                  key={i}
                  onClick={() => handlePresetSelect(preset)}
                  style={{
                    textAlign: "left",
                    padding: 14,
                    borderRadius: 10,
                    border: `1px solid ${isSelected ? C.accent : C.border}`,
                    background: isSelected ? "rgba(232,145,58,0.08)" : "rgba(245,240,235,0.02)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    {typeInfo && <typeInfo.icon size={14} color={typeInfo.color} />}
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: typeInfo?.color || C.accent, textTransform: "uppercase", letterSpacing: 1 }}>
                      {typeInfo?.label}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 2px 0", color: C.text }}>{preset.org}</p>
                  {preset.name && <p style={{ fontSize: 12, color: C.textMuted, margin: 0 }}>{preset.name}</p>}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
          {/* Step 1: Relationship Type */}
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 12px 0" }}>
              STEP 1: RELATIONSHIP TYPE
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              {RELATIONSHIP_TYPES.map(type => {
                const isActive = activeType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => setActiveType(type.id)}
                    style={{
                      textAlign: "left",
                      padding: 16,
                      borderRadius: 10,
                      border: `2px solid ${isActive ? type.color : C.border}`,
                      background: isActive ? `${type.color}10` : "transparent",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <type.icon size={20} color={isActive ? type.color : C.textMuted} />
                      <span style={{ fontSize: 14, fontWeight: 600, color: isActive ? type.color : C.text }}>{type.label}</span>
                    </div>
                    <p style={{ fontSize: 12, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>{type.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Partner Details */}
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 12px 0" }}>
              STEP 2: PARTNER DETAILS
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: C.textMuted }}>Contact Name *</label>
                <input
                  value={partnerName}
                  onChange={e => setPartnerName(e.target.value)}
                  placeholder="e.g., Sarah Johnson"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: C.textMuted }}>Organization *</label>
                <input
                  value={partnerOrg}
                  onChange={e => setPartnerOrg(e.target.value)}
                  placeholder="e.g., Comcast NBCUniversal"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: C.textMuted }}>Title / Role</label>
                <input
                  value={partnerTitle}
                  onChange={e => setPartnerTitle(e.target.value)}
                  placeholder="e.g., VP of Community Development"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: C.textMuted }}>Target Grant (optional)</label>
                <input
                  value={targetGrant}
                  onChange={e => setTargetGrant(e.target.value)}
                  placeholder="e.g., William Penn Foundation Workforce Training"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>
            </div>
          </div>

          {/* Step 3: Customization */}
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 12px 0" }}>
              STEP 3: CUSTOMIZE
            </p>
            <div style={{ display: "grid", gap: 16 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: C.textMuted }}>
                  Specific Program or Partnership (how this partner engages with C&C)
                </label>
                <input
                  value={specificProgram}
                  onChange={e => setSpecificProgram(e.target.value)}
                  placeholder="e.g., Claude Code Saturday workshops, hiring pipeline, venue hosting"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: C.textMuted }}>
                  Custom Details (optional -- will replace default body paragraph if provided)
                </label>
                <textarea
                  value={customDetails}
                  onChange={e => setCustomDetails(e.target.value)}
                  placeholder="Add any specific details about the partnership, outcomes, or unique value..."
                  rows={4}
                  style={{ ...inputStyle, resize: "vertical", minHeight: 80 }}
                  onFocus={e => e.target.style.borderColor = C.accent}
                  onBlur={e => e.target.style.borderColor = C.border}
                />
              </div>
            </div>
          </div>

          {/* Letter Preview / Output */}
          {activeType && (
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden" }}>
              <div style={{ padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.border}`, flexWrap: "wrap", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: 0 }}>
                    GENERATED LETTER
                  </p>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button
                      onClick={() => setMode("edit")}
                      style={{
                        display: "flex", alignItems: "center", gap: 4,
                        padding: "4px 10px", borderRadius: 6,
                        border: `1px solid ${mode === "edit" ? C.accent : C.border}`,
                        background: mode === "edit" ? "rgba(232,145,58,0.1)" : "transparent",
                        color: mode === "edit" ? C.accent : C.textMuted,
                        fontSize: 11, fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
                      }}
                    >
                      <Edit3 size={12} /> Edit
                    </button>
                    <button
                      onClick={() => setMode("preview")}
                      style={{
                        display: "flex", alignItems: "center", gap: 4,
                        padding: "4px 10px", borderRadius: 6,
                        border: `1px solid ${mode === "preview" ? C.accent : C.border}`,
                        background: mode === "preview" ? "rgba(232,145,58,0.1)" : "transparent",
                        color: mode === "preview" ? C.accent : C.textMuted,
                        fontSize: 11, fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
                      }}
                    >
                      <Eye size={12} /> Preview
                    </button>
                  </div>
                </div>
                <button
                  onClick={handleCopy}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 20px",
                    borderRadius: 100,
                    border: "none",
                    background: copied ? C.success : C.accent,
                    color: C.bg,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "COPIED" : "COPY LETTER"}
                </button>
              </div>

              <div ref={letterRef} style={{ padding: 24 }}>
                {mode === "preview" ? (
                  <div style={{
                    background: "#FAFAFA",
                    color: "#1a1a1a",
                    borderRadius: 8,
                    padding: "40px 48px",
                    fontFamily: "Georgia, serif",
                    fontSize: 14,
                    lineHeight: 1.8,
                    maxWidth: 700,
                    margin: "0 auto",
                    whiteSpace: "pre-wrap",
                  }}>
                    {generateLetter()}
                  </div>
                ) : (
                  <div style={{
                    background: "rgba(245,240,235,0.02)",
                    borderRadius: 8,
                    padding: 24,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    lineHeight: 1.8,
                    color: C.textMuted,
                    whiteSpace: "pre-wrap",
                    maxHeight: 600,
                    overflowY: "auto",
                  }}>
                    {generateLetter()}
                  </div>
                )}
                {/* Word count and letter stats */}
                <div style={{ padding: "0 0 0 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                  <div style={{ display: "flex", gap: 16 }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>
                      {generateLetter().split(/\s+/).filter(Boolean).length} words
                    </span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>
                      {generateLetter().length} characters
                    </span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: generateLetter().split(/\s+/).filter(Boolean).length > 250 && generateLetter().split(/\s+/).filter(Boolean).length < 500 ? C.success : C.warning }}>
                      {generateLetter().split(/\s+/).filter(Boolean).length >= 250 && generateLetter().split(/\s+/).filter(Boolean).length <= 500 ? "Optimal length" : generateLetter().split(/\s+/).filter(Boolean).length < 250 ? "Consider adding more detail" : "Consider trimming"}
                    </span>
                  </div>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>
                    Recommended: 250-500 words for letters of support
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Usage Guide */}
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
              GUIDE
            </p>
            <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
              How to Use Letters of Support
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
              {[
                {
                  step: "1",
                  title: "Generate the Letter",
                  items: [
                    "Select partner type and fill in details",
                    "Customize the specific program and details",
                    "Use Preview mode to see final formatting",
                    "Copy the letter text to your clipboard",
                  ],
                },
                {
                  step: "2",
                  title: "Send to Partner",
                  items: [
                    "Paste into a document (Word or Google Docs)",
                    "Add partner's letterhead or organization logo",
                    "Email to partner contact with signature request",
                    "Request signed PDF or wet signature",
                  ],
                },
                {
                  step: "3",
                  title: "Include in Application",
                  items: [
                    "Attach signed letters as PDF appendices",
                    "Most grants request 3-5 letters of support",
                    "Mix partner types (employer + university + government)",
                    "Reference letters in your narrative when relevant",
                  ],
                },
                {
                  step: "4",
                  title: "Best Practices",
                  items: [
                    "Send draft to partner 2+ weeks before deadline",
                    "Offer to write the letter for them (this tool does that)",
                    "Follow up if unsigned within 5 business days",
                    "Thank partners regardless of grant outcome",
                  ],
                },
              ].map((block, i) => (
                <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: "50%",
                      background: "rgba(232,145,58,0.15)", border: `1px solid ${C.accent}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: C.accent,
                    }}>
                      {block.step}
                    </div>
                    <h4 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{block.title}</h4>
                  </div>
                  {block.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 4 }}>
                      <ChevronRight size={12} color={C.accent} style={{ marginTop: 4, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Letters per Grant */}
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, overflowX: "auto" }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: C.accent, margin: "0 0 4px 0" }}>
              GRANT-SPECIFIC RECOMMENDATIONS
            </p>
            <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
              Recommended Letters by Grant Application
            </h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 600 }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${C.accent}` }}>
                  {["Grant", "Letters Needed", "Recommended Partners", "Priority"].map(h => (
                    <th key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: C.textMuted, padding: "8px 10px", textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { grant: "Citizens Bank Workforce", count: "2-3", partners: "Employer (tech company), University (Temple/CCP), Community org", priority: "HIGH" },
                  { grant: "PHL Most Diverse Tech Hub", count: "3-5", partners: "Employer x2, Government (Phila Works), University, Community org", priority: "HIGH" },
                  { grant: "William Penn Foundation", count: "4-6", partners: "Employer x2, University, Government, Community org, Comparable nonprofit", priority: "HIGH" },
                  { grant: "DCED NAP", count: "2-3", partners: "Bank CRA officer, Government (city), Community org in LMI area", priority: "MEDIUM" },
                  { grant: "NSF ExLENT", count: "3-5", partners: "University (required PI), Employer x2, Government agency", priority: "MEDIUM" },
                  { grant: "TD Bank Capacity Building", count: "1-2", partners: "Community org, Employer (showing community impact)", priority: "LOW" },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
                    <td style={{ padding: 10, fontWeight: 600, whiteSpace: "nowrap" }}>{row.grant}</td>
                    <td style={{ padding: 10, fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.accent }}>{row.count}</td>
                    <td style={{ padding: 10, color: C.textMuted }}>{row.partners}</td>
                    <td style={{ padding: 10 }}>
                      <span style={{
                        fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 700,
                        color: row.priority === "HIGH" ? C.accent : row.priority === "MEDIUM" ? C.warning : C.textMuted,
                        background: row.priority === "HIGH" ? "rgba(232,145,58,0.1)" : row.priority === "MEDIUM" ? "rgba(255,152,0,0.1)" : "rgba(245,240,235,0.05)",
                        padding: "3px 8px", borderRadius: 4,
                      }}>
                        {row.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${C.border}`, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: 0, lineHeight: 1.8 }}>
            Code & Coffee Philadelphia | Artifact #58 - Letters of Support Builder
            <br />
            4 relationship templates: Employer, University, Government, Community Organization
            <br />
            Prepared February 2026 | Fiscally sponsored by The Hack Foundation (EIN 81-2908499)
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        input:focus, textarea:focus { border-color: #E8913A !important; }
        ::placeholder { color: rgba(245,240,235,0.25); }
      `}</style>
    </div>
  );
}