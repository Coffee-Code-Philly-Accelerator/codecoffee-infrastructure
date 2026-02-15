import { useState } from "react";
import { Terminal, CheckCircle, AlertCircle, Send, User, Mail, Code2, Laptop } from "lucide-react";

const BRAND = {
  bg: "#0A0A0A",
  bgCard: "#111111",
  text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)",
  textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A",
  accentDark: "#C4722C",
  border: "rgba(245,240,235,0.06)",
  borderHover: "rgba(232,145,58,0.25)",
};

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  experienceLevel: "",
  primaryLanguage: "",
  hasNodeInstalled: "",
  hasAnthropicAccount: "",
  operatingSystem: "",
  whatToBuild: "",
  dietaryRestrictions: "",
  howHeard: "",
  agreeToPhotos: false,
};

const experienceLevels = [
  { value: "beginner", label: "Beginner (< 1 year coding)" },
  { value: "intermediate", label: "Intermediate (1-3 years)" },
  { value: "advanced", label: "Advanced (3-7 years)" },
  { value: "senior", label: "Senior (7+ years)" },
  { value: "non-technical", label: "Non-technical / Learning to code" },
];

const languages = [
  "JavaScript / TypeScript",
  "Python",
  "Java",
  "C# / .NET",
  "Go",
  "Rust",
  "Ruby",
  "PHP",
  "Swift / Kotlin",
  "Other",
  "None yet -- just starting",
];

const osSystems = ["macOS", "Windows", "Linux"];

const howHeardOptions = [
  "Meetup.com",
  "Discord",
  "Instagram (@philly_codes)",
  "Friend / word of mouth",
  "Technical.ly article",
  "Code & Coffee Saturday meetup",
  "LinkedIn",
  "Other",
];

export default function ClaudeCodeSignupForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required";
    if (!form.experienceLevel) e.experienceLevel = "Please select your experience level";
    if (!form.operatingSystem) e.operatingSystem = "Please select your operating system";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const containerStyle = {
    minHeight: "100vh",
    background: BRAND.bg,
    backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
    color: BRAND.text,
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    justifyContent: "center",
    padding: "48px 24px",
  };

  const formCard = {
    background: BRAND.bgCard,
    border: `1px solid ${BRAND.border}`,
    borderRadius: "14px",
    padding: "40px",
    maxWidth: "640px",
    width: "100%",
  };

  const labelStyle = {
    fontFamily: "'Space Mono', monospace",
    fontSize: "11px",
    letterSpacing: "4px",
    textTransform: "uppercase",
    color: BRAND.accent,
    marginBottom: "6px",
    display: "block",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(245,240,235,0.04)",
    border: `1px solid ${BRAND.border}`,
    borderRadius: "8px",
    color: BRAND.text,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  const selectStyle = {
    ...inputStyle,
    appearance: "none",
    cursor: "pointer",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(245,240,235,0.55)' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 16px center",
    paddingRight: "40px",
  };

  const errorStyle = {
    fontSize: "12px",
    color: "#F44336",
    marginTop: "4px",
  };

  const fieldGroup = { marginBottom: "20px" };

  const buttonStyle = {
    background: BRAND.accent,
    color: BRAND.bg,
    borderRadius: "100px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    fontSize: "14px",
    padding: "14px 32px",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    margin: "32px auto 0",
    transition: "opacity 0.2s",
  };

  if (submitted) {
    return (
      <div style={containerStyle}>
        <div style={{ ...formCard, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
          <CheckCircle size={56} color={BRAND.accent} />
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "36px", margin: "24px 0 12px", fontWeight: 400 }}>You're Registered!</h2>
          <p style={{ color: BRAND.textMuted, fontSize: "16px", maxWidth: "400px", lineHeight: 1.6 }}>
            Check your email for pre-event instructions including what to install before the workshop. See you at Turkish Brew!
          </p>
          <div style={{ marginTop: "32px", padding: "16px 24px", background: "rgba(232,145,58,0.08)", borderRadius: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent }}>BEFORE THE WORKSHOP</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>1. Install Node.js (nodejs.org)</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>2. Create Anthropic account (claude.ai)</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>3. Bring your laptop + charger</div>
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
          <Terminal size={40} color={BRAND.accent} style={{ marginBottom: "12px" }} />
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "32px", fontWeight: 400, margin: "0 0 8px" }}>Claude Code: Zero to Hero</h1>
          <p style={{ color: BRAND.textMuted, fontSize: "15px" }}>Build a complete full-stack app in 2 hours without writing a single line of code manually</p>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, marginTop: "12px" }}>Turkish Brew | 1444 N 7th St | Saturday, 1:00 PM</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fieldGroup}>
              <label style={labelStyle}>First Name *</label>
              <input style={inputStyle} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="Your first name" />
              {errors.firstName && <div style={errorStyle}>{errors.firstName}</div>}
            </div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Last Name *</label>
              <input style={inputStyle} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="Your last name" />
              {errors.lastName && <div style={errorStyle}>{errors.lastName}</div>}
            </div>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Email *</label>
            <input style={inputStyle} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
            {errors.email && <div style={errorStyle}>{errors.email}</div>}
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Coding Experience *</label>
            <select style={selectStyle} value={form.experienceLevel} onChange={(e) => set("experienceLevel", e.target.value)}>
              <option value="" disabled>Select your level</option>
              {experienceLevels.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
            {errors.experienceLevel && <div style={errorStyle}>{errors.experienceLevel}</div>}
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Primary Language</label>
            <select style={selectStyle} value={form.primaryLanguage} onChange={(e) => set("primaryLanguage", e.target.value)}>
              <option value="">Select your primary language</option>
              {languages.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Operating System *</label>
            <select style={selectStyle} value={form.operatingSystem} onChange={(e) => set("operatingSystem", e.target.value)}>
              <option value="" disabled>Select your OS</option>
              {osSystems.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errors.operatingSystem && <div style={errorStyle}>{errors.operatingSystem}</div>}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fieldGroup}>
              <label style={labelStyle}>Node.js Installed?</label>
              <select style={selectStyle} value={form.hasNodeInstalled} onChange={(e) => set("hasNodeInstalled", e.target.value)}>
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="unsure">Not sure</option>
              </select>
            </div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Anthropic Account?</label>
              <select style={selectStyle} value={form.hasAnthropicAccount} onChange={(e) => set("hasAnthropicAccount", e.target.value)}>
                <option value="">Select</option>
                <option value="yes_max">Yes (Max plan)</option>
                <option value="yes_pro">Yes (Pro plan)</option>
                <option value="yes_free">Yes (free tier)</option>
                <option value="no">No account yet</option>
              </select>
            </div>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>What Do You Want to Build?</label>
            <textarea
              style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }}
              value={form.whatToBuild}
              onChange={(e) => set("whatToBuild", e.target.value)}
              placeholder="A portfolio site? A side project? An MVP for your startup? Tell us what you're dreaming of building."
            />
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>How Did You Hear About Us?</label>
            <select style={selectStyle} value={form.howHeard} onChange={(e) => set("howHeard", e.target.value)}>
              <option value="">Select</option>
              {howHeardOptions.map((h) => <option key={h} value={h}>{h}</option>)}
            </select>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Dietary Restrictions</label>
            <input style={inputStyle} value={form.dietaryRestrictions} onChange={(e) => set("dietaryRestrictions", e.target.value)} placeholder="Allergies, vegetarian, halal, etc. (Turkish Brew menu is 100% halal)" />
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginTop: "8px" }}>
            <input
              type="checkbox"
              checked={form.agreeToPhotos}
              onChange={(e) => set("agreeToPhotos", e.target.checked)}
              style={{ marginTop: "4px", accentColor: BRAND.accent }}
            />
            <span style={{ fontSize: "13px", color: BRAND.textMuted, lineHeight: 1.5 }}>
              I consent to being photographed during this event. Photos may be used on Code & Coffee social media and website. (Optional)
            </span>
          </div>

          <button type="submit" style={buttonStyle}>
            <Send size={16} />
            Register for Workshop
          </button>

          <p style={{ textAlign: "center", fontSize: "12px", color: BRAND.textFaint, marginTop: "16px" }}>
            Free event. Limited to 60 seats. Your information is used only for this workshop and Code & Coffee communications.
          </p>
        </form>
      </div>
    </div>
  );
}
