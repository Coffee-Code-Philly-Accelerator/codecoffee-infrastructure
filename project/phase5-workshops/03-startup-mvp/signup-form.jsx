import { useState } from "react";
import { Rocket, CheckCircle, Send } from "lucide-react";

const BRAND = {
  bg: "#0A0A0A", bgCard: "#111111", text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)", textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A", border: "rgba(245,240,235,0.06)", borderHover: "rgba(232,145,58,0.25)",
};

const initialForm = {
  firstName: "", lastName: "", email: "",
  role: "", stage: "", hasIdea: "",
  startupIdea: "", targetCustomer: "", technicalLevel: "",
  hasClaudeCode: "", cofounderInterest: "", pitchCompInterest: "",
  biggestBlocker: "", dietaryRestrictions: "", howHeard: "", agreeToPhotos: false,
};

const roles = [
  "Technical Founder (can code)", "Non-Technical Founder (can't code yet)",
  "Developer looking to start something", "Designer / Product person",
  "Business / Marketing background", "Student with a startup idea", "Curious -- exploring entrepreneurship",
];

const stages = [
  "Just an idea -- nothing built yet",
  "Have a pitch deck or business plan",
  "Have some code / wireframes",
  "Have a prototype but need to improve it",
  "Have launched but need to iterate",
  "No idea yet -- coming to brainstorm",
];

const technicalLevels = [
  { value: "none", label: "Non-technical (never coded)" },
  { value: "beginner", label: "Beginner (learning to code)" },
  { value: "intermediate", label: "Intermediate (can build basic apps)" },
  { value: "advanced", label: "Advanced (build production software)" },
  { value: "expert", label: "Expert (10+ years, architecture level)" },
];

const blockers = [
  "I don't know how to code my idea",
  "I can code but it takes too long",
  "I don't know if my idea is viable",
  "I need a co-founder / team",
  "I need funding to start",
  "I don't know where to start",
  "I've started but lost momentum",
];

const howHeardOptions = [
  "Meetup.com", "Discord", "Instagram (@philly_codes)",
  "Previous workshop", "Pitch competition", "Founder Friday",
  "Friend / colleague", "LinkedIn", "Other",
];

export default function StartupMVPSignup() {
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
    if (!form.role) e.role = "Required";
    if (!form.stage) e.stage = "Required";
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
          <p style={{ color: BRAND.textMuted, fontSize: "16px", maxWidth: "420px", lineHeight: 1.6 }}>
            Check your email for pre-event instructions. Start thinking about your startup idea -- you're building it Saturday night.
          </p>
          <div style={{ marginTop: "32px", padding: "16px 24px", background: "rgba(232,145,58,0.08)", borderRadius: "14px" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: BRAND.accent, marginBottom: "8px" }}>PREPARE FOR LAUNCH</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>1. Clarify your startup idea in one sentence</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>2. Identify your target customer</div>
            <div style={{ fontSize: "14px", color: BRAND.textMuted }}>3. Install Claude Code (npm i -g @anthropic-ai/claude-code)</div>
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
          <Rocket size={40} color={BRAND.accent} style={{ marginBottom: "12px" }} />
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontSize: "32px", fontWeight: 400, margin: "0 0 8px" }}>Build Your Startup MVP</h1>
          <p style={{ color: BRAND.textMuted, fontSize: "15px" }}>Walk out with a working prototype, not just a pitch deck</p>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "12px", color: BRAND.textFaint, marginTop: "12px" }}>Turkish Brew | 1444 N 7th St | Saturday, 1:00 PM</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fg}><label style={labelStyle}>First Name *</label><input style={inputStyle} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="First name" />{errors.firstName && <div style={errorStyle}>{errors.firstName}</div>}</div>
            <div style={fg}><label style={labelStyle}>Last Name *</label><input style={inputStyle} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="Last name" />{errors.lastName && <div style={errorStyle}>{errors.lastName}</div>}</div>
          </div>

          <div style={fg}><label style={labelStyle}>Email *</label><input style={inputStyle} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />{errors.email && <div style={errorStyle}>{errors.email}</div>}</div>

          <div style={fg}>
            <label style={labelStyle}>Your Role *</label>
            <select style={selectStyle} value={form.role} onChange={(e) => set("role", e.target.value)}>
              <option value="" disabled>How do you identify?</option>
              {roles.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            {errors.role && <div style={errorStyle}>{errors.role}</div>}
          </div>

          <div style={fg}>
            <label style={labelStyle}>Current Stage *</label>
            <select style={selectStyle} value={form.stage} onChange={(e) => set("stage", e.target.value)}>
              <option value="" disabled>Where are you at?</option>
              {stages.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.stage && <div style={errorStyle}>{errors.stage}</div>}
          </div>

          <div style={fg}>
            <label style={labelStyle}>Technical Level</label>
            <select style={selectStyle} value={form.technicalLevel} onChange={(e) => set("technicalLevel", e.target.value)}>
              <option value="">Select</option>
              {technicalLevels.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>

          <div style={fg}>
            <label style={labelStyle}>Your Startup Idea</label>
            <textarea style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }} value={form.startupIdea} onChange={(e) => set("startupIdea", e.target.value)} placeholder="Describe your idea in 1-2 sentences. If you don't have one yet, describe the problem space you're interested in." />
          </div>

          <div style={fg}>
            <label style={labelStyle}>Target Customer</label>
            <input style={inputStyle} value={form.targetCustomer} onChange={(e) => set("targetCustomer", e.target.value)} placeholder="Who would pay for this? (e.g., 'freelance designers', 'small restaurant owners')" />
          </div>

          <div style={fg}>
            <label style={labelStyle}>Biggest Blocker</label>
            <select style={selectStyle} value={form.biggestBlocker} onChange={(e) => set("biggestBlocker", e.target.value)}>
              <option value="">What's stopping you?</option>
              {blockers.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fg}>
              <label style={labelStyle}>Looking for Co-Founder?</label>
              <select style={selectStyle} value={form.cofounderInterest} onChange={(e) => set("cofounderInterest", e.target.value)}>
                <option value="">Select</option>
                <option value="yes_technical">Yes, need a technical co-founder</option>
                <option value="yes_business">Yes, need a business co-founder</option>
                <option value="open">Open to meeting potential co-founders</option>
                <option value="no">No, flying solo or have a team</option>
              </select>
            </div>
            <div style={fg}>
              <label style={labelStyle}>Pitch Competition?</label>
              <select style={selectStyle} value={form.pitchCompInterest} onChange={(e) => set("pitchCompInterest", e.target.value)}>
                <option value="">Select</option>
                <option value="yes">Yes, interested in pitching</option>
                <option value="maybe">Maybe, need to learn more</option>
                <option value="no">No, not right now</option>
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={fg}>
              <label style={labelStyle}>How Did You Hear?</label>
              <select style={selectStyle} value={form.howHeard} onChange={(e) => set("howHeard", e.target.value)}>
                <option value="">Select</option>
                {howHeardOptions.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
            <div style={fg}>
              <label style={labelStyle}>Dietary Needs</label>
              <input style={inputStyle} value={form.dietaryRestrictions} onChange={(e) => set("dietaryRestrictions", e.target.value)} placeholder="Menu is 100% halal" />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginTop: "8px" }}>
            <input type="checkbox" checked={form.agreeToPhotos} onChange={(e) => set("agreeToPhotos", e.target.checked)} style={{ marginTop: "4px", accentColor: BRAND.accent }} />
            <span style={{ fontSize: "13px", color: BRAND.textMuted, lineHeight: 1.5 }}>I consent to event photography for Code & Coffee social media. (Optional)</span>
          </div>

          <button type="submit" style={buttonStyle}><Send size={16} />Register for MVP Night</button>
          <p style={{ textAlign: "center", fontSize: "12px", color: BRAND.textFaint, marginTop: "16px" }}>Free. 60 seats. Both technical and non-technical founders welcome.</p>
        </form>
      </div>
    </div>
  );
}
