import { useState } from "react";
import { Bug, CheckCircle, Send, AlertTriangle } from "lucide-react";

const BRAND = {
  bg: "#0A0A0A", bgCard: "#111111", text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)", textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A", border: "rgba(245,240,235,0.06)", borderHover: "rgba(232,145,58,0.25)",
};

const initialForm = {
  firstName: "", lastName: "", email: "",
  experienceLevel: "", currentRole: "", primaryStack: "",
  hasClaudeCode: "", bringingBug: "", bugDescription: "",
  biggestChallenge: "", learningGoal: "", dietaryRestrictions: "",
  howHeard: "", agreeToPhotos: false,
};

const experienceLevels = [
  { value: "junior", label: "Junior (0-2 years professional)" },
  { value: "mid", label: "Mid-level (2-5 years)" },
  { value: "senior", label: "Senior (5-10 years)" },
  { value: "staff", label: "Staff / Lead (10+ years)" },
  { value: "student", label: "Student / Self-taught" },
];

const roles = [
  "Frontend Developer", "Backend Developer", "Full-Stack Developer",
  "Mobile Developer", "DevOps / SRE", "Data Scientist / ML Engineer",
  "Founder / CTO", "Product Manager (who codes)", "Student / Career Changer", "Other",
];

const stacks = [
  "React / Next.js", "Vue / Nuxt", "Angular", "Node.js / Express",
  "Python / Django / Flask", "Ruby on Rails", "Java / Spring",
  "Go", "Rust", ".NET / C#", "PHP / Laravel", "Mobile (React Native / Flutter / Swift)", "Other",
];

const challenges = [
  "Debugging complex issues", "Writing clean, maintainable code",
  "Code review (giving or receiving)", "Refactoring legacy codebases",
  "Testing and test coverage", "Performance optimization",
  "Security best practices", "Keeping up with AI tools",
];

const howHeardOptions = [
  "Meetup.com", "Discord", "Instagram (@philly_codes)",
  "Attended a previous workshop", "Friend / colleague", "LinkedIn", "Other",
];

export default function AIPairProgrammingSignup() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.experienceLevel) e.experienceLevel = "Required";
    if (!form.primaryStack) e.primaryStack = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const containerStyle = {
    minHeight: "100vh", background: BRAND.bg,
    backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
    color: BRAND.text, fontFamily: "'DM Sans', sans-serif",
    display: "flex", justifyContent: "center", padding: "48px 24px",
  };
  const formCard = { background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: "14px", padding: "40px", maxWidth: "640px", width: "100%" };
  const labelStyle = { fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "6px", display: "block" };
  const inputStyle = { width: "100%", padding: "12px 16px", background: "rgba(245,240,235,0.04)", border: `1px solid ${BRAND.border}`, borderRadius: "8px", color: BRAND.text, fontFamily: "'DM Sans', sans-serif", fontSize: "15px", outline: "none", boxSizing: "border-box" };
  const selectStyle = { ...inputStyle, appearance: "none", cursor: "pointer", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(245,240,235,0.55)' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center", paddingRight: "40px" };
  const errorStyle = { fontSize: "12px", color: "#F44336", marginTop: "4px" };
  const fieldGroup = { marginBottom: "20px" };
  const buttonStyle = { background: BRAND.accent, color: BRAND.bg, borderRadius: "100px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", fontSize: "14px", padding: "14px 32px", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", margin: "32px auto 0" };

  if (submitted) {
    return (
      <div style={containerStyle}>
        <div style={{ ...formCard, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
          <CheckCircle size={56} color={BRAND.accent} />
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "36px", margin: "24px 0 12px", fontWeight: 400 }}>You're In!</h2>
          <p style={{ color: BRAND.textMuted, fontSize: "16px", maxWidth: "420px", lineHeight: 1.6 }}>
            Check your email for pre-event details. If you're bringing a bug to fix live, have the repo accessible on your laptop.
          </p>
          <div style={{ marginTop: "32px", padding: "16px 24px", background: "rgba(232,145,58,0.08)", borderRadius: "14px" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "8px" }}>BEFORE THE WORKSHOP</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>1. Have Claude Code installed and working</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>2. Identify the bug or codebase you want to debug</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>3. Have the project cloned on your laptop</div>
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
          <Bug size={40} color={BRAND.accent} style={{ marginBottom: "12px" }} />
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "32px", fontWeight: 400, margin: "0 0 8px" }}>AI Pair Programming Night</h1>
          <p style={{ color: BRAND.textMuted, fontSize: "15px" }}>Bring your toughest bug -- we'll fix it with AI in real-time</p>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, marginTop: "12px" }}>Turkish Brew | 1444 N 7th St | Saturday, 1:00 PM</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fieldGroup}>
              <label style={labelStyle}>First Name *</label>
              <input style={inputStyle} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="First name" />
              {errors.firstName && <div style={errorStyle}>{errors.firstName}</div>}
            </div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Last Name *</label>
              <input style={inputStyle} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="Last name" />
              {errors.lastName && <div style={errorStyle}>{errors.lastName}</div>}
            </div>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Email *</label>
            <input style={inputStyle} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
            {errors.email && <div style={errorStyle}>{errors.email}</div>}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fieldGroup}>
              <label style={labelStyle}>Experience Level *</label>
              <select style={selectStyle} value={form.experienceLevel} onChange={(e) => set("experienceLevel", e.target.value)}>
                <option value="" disabled>Select level</option>
                {experienceLevels.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
              </select>
              {errors.experienceLevel && <div style={errorStyle}>{errors.experienceLevel}</div>}
            </div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Current Role</label>
              <select style={selectStyle} value={form.currentRole} onChange={(e) => set("currentRole", e.target.value)}>
                <option value="">Select role</option>
                {roles.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Primary Tech Stack *</label>
            <select style={selectStyle} value={form.primaryStack} onChange={(e) => set("primaryStack", e.target.value)}>
              <option value="" disabled>Select your main stack</option>
              {stacks.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.primaryStack && <div style={errorStyle}>{errors.primaryStack}</div>}
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Do You Have Claude Code?</label>
            <select style={selectStyle} value={form.hasClaudeCode} onChange={(e) => set("hasClaudeCode", e.target.value)}>
              <option value="">Select</option>
              <option value="yes_experienced">Yes, I use it regularly</option>
              <option value="yes_new">Yes, but I'm new to it</option>
              <option value="attended_zero_to_hero">I attended Zero to Hero workshop</option>
              <option value="no">No, not yet</option>
            </select>
          </div>

          <div style={{ ...cardStyle, marginBottom: "20px", borderColor: BRAND.borderHover }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <AlertTriangle size={18} color={BRAND.accent} />
              <span style={{ fontWeight: 700, fontSize: "14px", color: BRAND.accent, textTransform: "uppercase", letterSpacing: "1px" }}>Bring Your Bug</span>
            </div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Are You Bringing a Bug?</label>
              <select style={selectStyle} value={form.bringingBug} onChange={(e) => set("bringingBug", e.target.value)}>
                <option value="">Select</option>
                <option value="yes_volunteer">Yes, and I'd like it solved on stage</option>
                <option value="yes_private">Yes, but I'll work on it at my seat</option>
                <option value="no">No, I'm here to learn the techniques</option>
              </select>
            </div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Bug Description (Optional)</label>
              <textarea
                style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }}
                value={form.bugDescription}
                onChange={(e) => set("bugDescription", e.target.value)}
                placeholder="Describe your bug briefly. What's the error? What have you tried? What stack is it in? This helps us prepare."
              />
            </div>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>Biggest Coding Challenge</label>
            <select style={selectStyle} value={form.biggestChallenge} onChange={(e) => set("biggestChallenge", e.target.value)}>
              <option value="">What do you struggle with most?</option>
              {challenges.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div style={fieldGroup}>
            <label style={labelStyle}>What Do You Want to Learn?</label>
            <textarea
              style={{ ...inputStyle, minHeight: "60px", resize: "vertical" }}
              value={form.learningGoal}
              onChange={(e) => set("learningGoal", e.target.value)}
              placeholder="What specific AI pair programming skill would make the biggest difference for you?"
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fieldGroup}>
              <label style={labelStyle}>How Did You Hear?</label>
              <select style={selectStyle} value={form.howHeard} onChange={(e) => set("howHeard", e.target.value)}>
                <option value="">Select</option>
                {howHeardOptions.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
            <div style={fieldGroup}>
              <label style={labelStyle}>Dietary Needs</label>
              <input style={inputStyle} value={form.dietaryRestrictions} onChange={(e) => set("dietaryRestrictions", e.target.value)} placeholder="Allergies, etc. (menu is halal)" />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginTop: "8px" }}>
            <input type="checkbox" checked={form.agreeToPhotos} onChange={(e) => set("agreeToPhotos", e.target.checked)} style={{ marginTop: "4px", accentColor: BRAND.accent }} />
            <span style={{ fontSize: "13px", color: BRAND.textMuted, lineHeight: 1.5 }}>I consent to event photography for Code & Coffee social media. (Optional)</span>
          </div>

          <button type="submit" style={buttonStyle}><Send size={16} />Register Now</button>
          <p style={{ textAlign: "center", fontSize: "12px", color: BRAND.textFaint, marginTop: "16px" }}>Free event. 60 seats. Prerequisite: basic Claude Code familiarity (attend Zero to Hero first or install independently).</p>
        </form>
      </div>
    </div>
  );
}
