import { useState } from "react";
import { Bot, CheckCircle, Send } from "lucide-react";

const BRAND = {
  bg: "#0A0A0A", bgCard: "#111111", text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)", textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A", border: "rgba(245,240,235,0.06)", borderHover: "rgba(232,145,58,0.25)",
};

const initialForm = {
  firstName: "", lastName: "", email: "",
  technicalLevel: "", primaryOS: "", hasPython: "",
  messagingPlatform: "", automationGoal: "", privacyConcerns: "",
  currentAITools: "", selfHostExperience: "",
  dietaryRestrictions: "", howHeard: "", agreeToPhotos: false,
};

const technicalLevels = [
  { value: "beginner", label: "Beginner (some coding experience)" },
  { value: "intermediate", label: "Intermediate (comfortable with terminal)" },
  { value: "advanced", label: "Advanced (DevOps / sysadmin experience)" },
  { value: "non_technical", label: "Non-technical (willing to learn)" },
];

const platforms = [
  "Telegram (personal)", "Discord", "Slack (work)", "Email",
  "WhatsApp (via API)", "Multiple platforms", "Not sure yet",
];

const automationGoals = [
  "Morning briefings (calendar + weather + tasks)",
  "Message triage and auto-responses",
  "Task and reminder management",
  "GitHub / code notifications",
  "News and research digests",
  "Meeting preparation and summaries",
  "Expense and receipt tracking",
  "General personal assistant",
];

const currentTools = [
  "ChatGPT / Claude (web)", "Siri / Google Assistant / Alexa",
  "IFTTT / Zapier", "Custom scripts / bots",
  "None -- first AI agent", "Other",
];

const howHeardOptions = [
  "Meetup.com", "Discord", "Instagram (@philly_codes)",
  "Previous workshop", "Friend / colleague", "LinkedIn", "Other",
];

export default function OpenClawSignup() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (field, value) => { setForm((p) => ({ ...p, [field]: value })); if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined })); };
  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.technicalLevel) e.technicalLevel = "Required";
    if (!form.primaryOS) e.primaryOS = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = (e) => { e.preventDefault(); if (validate()) setSubmitted(true); };

  const containerStyle = { minHeight: "100vh", background: BRAND.bg, backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`, color: BRAND.text, fontFamily: "'DM Sans', sans-serif", display: "flex", justifyContent: "center", padding: "48px 24px" };
  const formCard = { background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: "14px", padding: "40px", maxWidth: "640px", width: "100%" };
  const labelStyle = { fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "6px", display: "block" };
  const inputStyle = { width: "100%", padding: "12px 16px", background: "rgba(245,240,235,0.04)", border: `1px solid ${BRAND.border}`, borderRadius: "8px", color: BRAND.text, fontFamily: "'DM Sans', sans-serif", fontSize: "15px", outline: "none", boxSizing: "border-box" };
  const selectStyle = { ...inputStyle, appearance: "none", cursor: "pointer", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(245,240,235,0.55)' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center", paddingRight: "40px" };
  const errorStyle = { fontSize: "12px", color: "#F44336", marginTop: "4px" };
  const fg = { marginBottom: "20px" };
  const buttonStyle = { background: BRAND.accent, color: BRAND.bg, borderRadius: "100px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", fontSize: "14px", padding: "14px 32px", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", margin: "32px auto 0" };

  if (submitted) {
    return (
      <div style={containerStyle}>
        <div style={{ ...formCard, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
          <CheckCircle size={56} color={BRAND.accent} />
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "36px", margin: "24px 0 12px", fontWeight: 400 }}>You're Registered!</h2>
          <p style={{ color: BRAND.textMuted, fontSize: "16px", maxWidth: "420px", lineHeight: 1.6 }}>Check your email for setup instructions. Install Python before the workshop to save time.</p>
          <div style={{ marginTop: "32px", padding: "16px 24px", background: "rgba(232,145,58,0.08)", borderRadius: "14px" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "8px" }}>PRE-WORKSHOP SETUP</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>1. Install Python 3.10+ (python.org)</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>2. Install Git (git-scm.com)</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>3. Create a Telegram account (for bot setup)</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>4. Bring laptop + charger</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={formCard}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "12px" }}>CODE & COFFEE PHILADELPHIA</div>
          <Bot size={40} color={BRAND.accent} style={{ marginBottom: "12px" }} />
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "32px", fontWeight: 400, margin: "0 0 8px" }}>OpenClaw: Your Personal AI Agent</h1>
          <p style={{ color: BRAND.textMuted, fontSize: "15px" }}>Free, self-hosted AI agent for calendar, messages, and task automation</p>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, marginTop: "12px" }}>Turkish Brew | 1444 N 7th St | Saturday, 1:00 PM</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fg}><label style={labelStyle}>First Name *</label><input style={inputStyle} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="First name" />{errors.firstName && <div style={errorStyle}>{errors.firstName}</div>}</div>
            <div style={fg}><label style={labelStyle}>Last Name *</label><input style={inputStyle} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="Last name" />{errors.lastName && <div style={errorStyle}>{errors.lastName}</div>}</div>
          </div>

          <div style={fg}><label style={labelStyle}>Email *</label><input style={inputStyle} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />{errors.email && <div style={errorStyle}>{errors.email}</div>}</div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fg}><label style={labelStyle}>Technical Level *</label><select style={selectStyle} value={form.technicalLevel} onChange={(e) => set("technicalLevel", e.target.value)}><option value="" disabled>Select</option>{technicalLevels.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select>{errors.technicalLevel && <div style={errorStyle}>{errors.technicalLevel}</div>}</div>
            <div style={fg}><label style={labelStyle}>Operating System *</label><select style={selectStyle} value={form.primaryOS} onChange={(e) => set("primaryOS", e.target.value)}><option value="" disabled>Select</option><option value="macos">macOS</option><option value="windows">Windows</option><option value="linux">Linux</option></select>{errors.primaryOS && <div style={errorStyle}>{errors.primaryOS}</div>}</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fg}><label style={labelStyle}>Python Installed?</label><select style={selectStyle} value={form.hasPython} onChange={(e) => set("hasPython", e.target.value)}><option value="">Select</option><option value="yes">Yes (3.10+)</option><option value="older">Yes (older version)</option><option value="no">No</option><option value="unsure">Not sure</option></select></div>
            <div style={fg}><label style={labelStyle}>Self-Hosting Experience</label><select style={selectStyle} value={form.selfHostExperience} onChange={(e) => set("selfHostExperience", e.target.value)}><option value="">Select</option><option value="experienced">Experienced (run my own servers)</option><option value="some">Some (Docker, Raspberry Pi, etc.)</option><option value="none">None (first time)</option></select></div>
          </div>

          <div style={fg}><label style={labelStyle}>Primary Messaging Platform</label><select style={selectStyle} value={form.messagingPlatform} onChange={(e) => set("messagingPlatform", e.target.value)}><option value="">Which platform to connect first?</option>{platforms.map((p) => <option key={p} value={p}>{p}</option>)}</select></div>

          <div style={fg}><label style={labelStyle}>Automation Goal</label><select style={selectStyle} value={form.automationGoal} onChange={(e) => set("automationGoal", e.target.value)}><option value="">What do you want your agent to do?</option>{automationGoals.map((g) => <option key={g} value={g}>{g}</option>)}</select></div>

          <div style={fg}><label style={labelStyle}>Current AI Tools</label><select style={selectStyle} value={form.currentAITools} onChange={(e) => set("currentAITools", e.target.value)}><option value="">What do you use now?</option>{currentTools.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>

          <div style={fg}><label style={labelStyle}>Privacy Concerns</label><textarea style={{ ...inputStyle, minHeight: "60px", resize: "vertical" }} value={form.privacyConcerns} onChange={(e) => set("privacyConcerns", e.target.value)} placeholder="Any specific privacy concerns? Data handling questions? We'll address them during the security segment." /></div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fg}><label style={labelStyle}>How Did You Hear?</label><select style={selectStyle} value={form.howHeard} onChange={(e) => set("howHeard", e.target.value)}><option value="">Select</option>{howHeardOptions.map((h) => <option key={h} value={h}>{h}</option>)}</select></div>
            <div style={fg}><label style={labelStyle}>Dietary Needs</label><input style={inputStyle} value={form.dietaryRestrictions} onChange={(e) => set("dietaryRestrictions", e.target.value)} placeholder="Menu is 100% halal" /></div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginTop: "8px" }}>
            <input type="checkbox" checked={form.agreeToPhotos} onChange={(e) => set("agreeToPhotos", e.target.checked)} style={{ marginTop: "4px", accentColor: BRAND.accent }} />
            <span style={{ fontSize: "13px", color: BRAND.textMuted, lineHeight: 1.5 }}>I consent to event photography. (Optional)</span>
          </div>

          <button type="submit" style={buttonStyle}><Send size={16} />Register for Workshop</button>
          <p style={{ textAlign: "center", fontSize: "12px", color: BRAND.textFaint, marginTop: "16px" }}>Free. 60 seats. Basic terminal familiarity recommended but not required.</p>
        </form>
      </div>
    </div>
  );
}
