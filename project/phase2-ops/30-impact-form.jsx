import { useState, useEffect, useRef } from "react";
import {
  ClipboardCheck, Send, Check, ChevronRight, Star, User, MapPin,
  Briefcase, Code, MessageSquare, Heart, Share2, BarChart3, Award,
  ArrowRight, RotateCcw, X, CheckCircle2, AlertCircle
} from "lucide-react";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const EVENT_TYPES = [
  { value: "og-meetup", label: "The OG Code & Coffee Meetup (Saturdays @ Turkish Brew)" },
  { value: "localhost", label: "Coding on Localhost (Sundays)" },
  { value: "claude-code", label: "Claude Code Saturdays" },
  { value: "leetcode", label: "LeetCode Wednesdays" },
  { value: "paper-reading", label: "Diffusion Paper Reading Group" },
  { value: "ai-papers", label: "AI Paper Discussion Sessions" },
  { value: "debug-decaf", label: "Debug & Decaf" },
  { value: "hackerhouse", label: "HackerHouse Coding Night" },
  { value: "founder-friday", label: "Founder Friday Startup Coworking" },
  { value: "pitch-comp", label: "Philly Founder Pitch Competition" },
  { value: "demo-day", label: "Founder Demo Day" },
  { value: "data-science", label: "Statistical/Data Science Talks" },
  { value: "other", label: "Other" },
];

const FREQUENCY_OPTIONS = [
  { value: "first-time", label: "This is my first time" },
  { value: "few", label: "A few times (2-5)" },
  { value: "regular", label: "Regularly (6-15)" },
  { value: "frequent", label: "Frequently (16-30)" },
  { value: "core", label: "Core member (30+)" },
];

const REFERRAL_SOURCES = [
  { value: "meetup", label: "Meetup.com" },
  { value: "instagram", label: "Instagram (@philly_codes)" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "discord", label: "Discord" },
  { value: "friend", label: "Friend / word of mouth" },
  { value: "coworker", label: "Coworker" },
  { value: "press", label: "Press coverage (Technical.ly, Tech Times, etc.)" },
  { value: "google", label: "Google search" },
  { value: "other-community", label: "Another tech community" },
  { value: "other", label: "Other" },
];

const SKILL_OPTIONS = [
  "Python", "JavaScript / TypeScript", "React / Frontend",
  "Node.js / Backend", "Machine Learning / AI",
  "Data Science / Analytics", "Cloud / DevOps",
  "Mobile Development", "Cybersecurity",
  "System Design", "LeetCode / DSA",
  "Product Management", "UI / UX Design",
  "Entrepreneurship / Startups", "Networking / Career Skills",
  "AI Prompting / Claude / LLMs", "Public Speaking / Pitching",
  "Other",
];

const CAREER_OUTCOME_TYPES = [
  { value: "none", label: "No career change yet", color: "rgba(245,240,235,0.35)" },
  { value: "job", label: "Landed a new job", color: "#4CAF50" },
  { value: "promotion", label: "Got a promotion / raise", color: "#2196F3" },
  { value: "company", label: "Started a company", color: "#E8913A" },
  { value: "freelance", label: "Started freelancing / consulting", color: "#9C27B0" },
  { value: "skills", label: "Gained skills that helped at work", color: "#FF9800" },
  { value: "switch", label: "Switched careers into tech", color: "#00BCD4" },
  { value: "other", label: "Other", color: "rgba(245,240,235,0.5)" },
];

const NPS_LABELS = {
  0: "Not at all likely", 1: "Not at all likely", 2: "Not likely", 3: "Not likely",
  4: "Unlikely", 5: "Neutral", 6: "Neutral", 7: "Likely",
  8: "Likely", 9: "Very likely", 10: "Extremely likely",
};

const DEFAULT_FORM = {
  name: "",
  email: "",
  zipCode: "",
  referralSource: "",
  referralOther: "",
  eventsAttended: [],
  frequency: "",
  skillsGained: [],
  skillOther: "",
  careerOutcome: "none",
  outcomeDetails: "",
  companyName: "",
  jobTitle: "",
  nps: null,
  testimonial: "",
  sharePermission: "anonymous",
  additionalFeedback: "",
};

export default function ImpactForm() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [responses, setResponses] = useState([]);
  const [showDashboard, setShowDashboard] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const existing = document.querySelector(`link[href="${FONTS_LINK}"]`);
    if (!existing) {
      const link = document.createElement("link");
      link.href = FONTS_LINK;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);

  const totalSteps = 5;

  const updateField = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: null }));
  };

  const toggleArrayField = (field, value) => {
    setForm((p) => ({
      ...p,
      [field]: p[field].includes(value) ? p[field].filter((v) => v !== value) : [...p[field], value],
    }));
  };

  const validateStep = (stepNum) => {
    const newErrors = {};
    if (stepNum === 1) {
      if (!form.referralSource) newErrors.referralSource = "Please select how you heard about us";
    }
    if (stepNum === 2) {
      if (form.eventsAttended.length === 0) newErrors.eventsAttended = "Please select at least one event type";
      if (!form.frequency) newErrors.frequency = "Please select your attendance frequency";
    }
    if (stepNum === 4) {
      if (form.nps === null) newErrors.nps = "Please provide an NPS rating";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) setStep((p) => Math.min(p + 1, totalSteps));
  };

  const prevStep = () => setStep((p) => Math.max(p - 1, 1));

  const handleSubmit = () => {
    if (!validateStep(step)) return;
    setResponses((prev) => [...prev, { ...form, submittedAt: new Date().toISOString() }]);
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(DEFAULT_FORM);
    setStep(1);
    setSubmitted(false);
    setErrors({});
  };

  const s = {
    wrapper: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    header: { padding: "40px 24px 32px", maxWidth: 720, margin: "0 auto", background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)" },
    sectionLabel: { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#E8913A", marginBottom: 8 },
    h1: { fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1.15, margin: "0 0 8px" },
    sub: { color: "rgba(245,240,235,0.55)", fontSize: 15, lineHeight: 1.6, maxWidth: 600 },
    body: { maxWidth: 720, margin: "0 auto", padding: "0 24px 80px" },
    card: { background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 14, padding: 24, marginBottom: 16 },
    label: { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.55)", display: "block", marginBottom: 6 },
    required: { color: "#E8913A", marginLeft: 2 },
    input: { width: "100%", padding: "10px 14px", background: "rgba(245,240,235,0.04)", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" },
    textarea: { width: "100%", padding: "10px 14px", background: "rgba(245,240,235,0.04)", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", minHeight: 80, resize: "vertical", boxSizing: "border-box" },
    btnPrimary: { background: "#E8913A", color: "#0A0A0A", border: "none", borderRadius: 100, padding: "12px 32px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 8 },
    btnSecondary: { background: "transparent", border: "1px solid rgba(245,240,235,0.12)", color: "rgba(245,240,235,0.5)", borderRadius: 100, padding: "10px 24px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 6 },
    inputGroup: { marginBottom: 20 },
    chip: (active, color) => ({
      padding: "8px 14px", borderRadius: 100, fontSize: 13, cursor: "pointer", transition: "all 0.2s",
      background: active ? `${color || "#E8913A"}18` : "rgba(245,240,235,0.03)",
      border: `1px solid ${active ? (color || "#E8913A") : "rgba(245,240,235,0.08)"}`,
      color: active ? (color || "#E8913A") : "rgba(245,240,235,0.5)",
      fontFamily: "'DM Sans', sans-serif",
    }),
    radioOption: (active) => ({
      display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderRadius: 10,
      cursor: "pointer", transition: "all 0.2s",
      background: active ? "rgba(232,145,58,0.08)" : "rgba(245,240,235,0.02)",
      border: `1px solid ${active ? "rgba(232,145,58,0.35)" : "rgba(245,240,235,0.06)"}`,
    }),
    error: { fontSize: 12, color: "#F44336", marginTop: 4, display: "flex", alignItems: "center", gap: 4 },
    progressBar: { height: 4, background: "rgba(245,240,235,0.06)", borderRadius: 2, marginBottom: 32, overflow: "hidden" },
    progressFill: { height: "100%", background: "#E8913A", borderRadius: 2, transition: "width 0.4s ease" },
    npsButton: (selected, score) => {
      const isDetractor = score <= 6;
      const isPassive = score >= 7 && score <= 8;
      const isPromoter = score >= 9;
      const activeColor = isDetractor ? "#F44336" : isPassive ? "#FF9800" : "#4CAF50";
      return {
        width: 40, height: 40, borderRadius: 8, border: "none", cursor: "pointer",
        fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700,
        background: selected ? activeColor : "rgba(245,240,235,0.04)",
        color: selected ? "#0A0A0A" : "rgba(245,240,235,0.5)",
        transition: "all 0.2s",
        display: "flex", alignItems: "center", justifyContent: "center",
      };
    },
    stepDot: (active, completed) => ({
      width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 12, fontWeight: 700, fontFamily: "'Space Mono', monospace",
      background: completed ? "#E8913A" : active ? "rgba(232,145,58,0.15)" : "rgba(245,240,235,0.04)",
      color: completed ? "#0A0A0A" : active ? "#E8913A" : "rgba(245,240,235,0.3)",
      border: active ? "1px solid #E8913A" : "1px solid transparent",
      transition: "all 0.3s",
    }),
    stepLine: (completed) => ({
      flex: 1, height: 1,
      background: completed ? "#E8913A" : "rgba(245,240,235,0.08)",
      transition: "all 0.3s",
    }),
  };

  const renderStepIndicator = () => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((num, i) => (
        <div key={num} style={{ display: "flex", alignItems: "center", gap: 8, flex: i < totalSteps - 1 ? 1 : "none" }}>
          <div style={s.stepDot(step === num, step > num)}>
            {step > num ? <Check size={12} /> : num}
          </div>
          {i < totalSteps - 1 && <div style={s.stepLine(step > num)} />}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>ABOUT YOU</div>
      <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 20 }}>
        Tell us a bit about yourself
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Name <span style={{ fontSize: 10, color: "rgba(245,240,235,0.35)" }}>(optional)</span></label>
        <input style={s.input} value={form.name} onChange={(e) => updateField("name", e.target.value)}
          placeholder="Your name (or leave blank for anonymous)"
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Email <span style={{ fontSize: 10, color: "rgba(245,240,235,0.35)" }}>(optional, for follow-up)</span></label>
        <input style={s.input} type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)}
          placeholder="your@email.com"
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Zip Code <span style={{ fontSize: 10, color: "rgba(245,240,235,0.35)" }}>(helps us track community reach)</span></label>
        <input style={s.input} value={form.zipCode} onChange={(e) => updateField("zipCode", e.target.value)}
          placeholder="e.g., 19122" maxLength={5}
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>How did you first hear about Code & Coffee Philadelphia?<span style={s.required}>*</span></label>
        <div style={{ display: "grid", gap: 6 }}>
          {REFERRAL_SOURCES.map((src) => (
            <div key={src.value} style={s.radioOption(form.referralSource === src.value)}
              onClick={() => updateField("referralSource", src.value)}
              onMouseEnter={(e) => { if (form.referralSource !== src.value) e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)"; }}
              onMouseLeave={(e) => { if (form.referralSource !== src.value) e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)"; }}
            >
              <div style={{
                width: 16, height: 16, borderRadius: "50%", border: `2px solid ${form.referralSource === src.value ? "#E8913A" : "rgba(245,240,235,0.2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "border-color 0.2s",
              }}>
                {form.referralSource === src.value && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#E8913A" }} />}
              </div>
              <span style={{ fontSize: 14 }}>{src.label}</span>
            </div>
          ))}
        </div>
        {form.referralSource === "other" && (
          <input style={{ ...s.input, marginTop: 8 }} value={form.referralOther} onChange={(e) => updateField("referralOther", e.target.value)}
            placeholder="Please specify..."
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
        )}
        {errors.referralSource && <div style={s.error}><AlertCircle size={12} />{errors.referralSource}</div>}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>EVENT PARTICIPATION</div>
      <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 20 }}>
        Which events have you attended?
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Event types attended<span style={s.required}>*</span></label>
        <div style={{ display: "grid", gap: 6 }}>
          {EVENT_TYPES.map((evt) => {
            const active = form.eventsAttended.includes(evt.value);
            return (
              <div key={evt.value} style={s.radioOption(active)}
                onClick={() => toggleArrayField("eventsAttended", evt.value)}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.borderColor = active ? "rgba(232,145,58,0.35)" : "rgba(245,240,235,0.06)"; }}
              >
                <div style={{
                  width: 16, height: 16, borderRadius: 4, border: `2px solid ${active ? "#E8913A" : "rgba(245,240,235,0.2)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  background: active ? "#E8913A" : "transparent", transition: "all 0.2s",
                }}>
                  {active && <Check size={10} style={{ color: "#0A0A0A" }} />}
                </div>
                <span style={{ fontSize: 13 }}>{evt.label}</span>
              </div>
            );
          })}
        </div>
        {errors.eventsAttended && <div style={s.error}><AlertCircle size={12} />{errors.eventsAttended}</div>}
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>How often do you attend?<span style={s.required}>*</span></label>
        <div style={{ display: "grid", gap: 6 }}>
          {FREQUENCY_OPTIONS.map((freq) => (
            <div key={freq.value} style={s.radioOption(form.frequency === freq.value)}
              onClick={() => updateField("frequency", freq.value)}
              onMouseEnter={(e) => { if (form.frequency !== freq.value) e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)"; }}
              onMouseLeave={(e) => { if (form.frequency !== freq.value) e.currentTarget.style.borderColor = form.frequency === freq.value ? "rgba(232,145,58,0.35)" : "rgba(245,240,235,0.06)"; }}
            >
              <div style={{
                width: 16, height: 16, borderRadius: "50%", border: `2px solid ${form.frequency === freq.value ? "#E8913A" : "rgba(245,240,235,0.2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "border-color 0.2s",
              }}>
                {form.frequency === freq.value && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#E8913A" }} />}
              </div>
              <span style={{ fontSize: 14 }}>{freq.label}</span>
            </div>
          ))}
        </div>
        {errors.frequency && <div style={s.error}><AlertCircle size={12} />{errors.frequency}</div>}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>SKILLS & CAREER IMPACT</div>
      <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 20 }}>
        How has Code & Coffee helped you?
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Skills gained or improved through Code & Coffee</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {SKILL_OPTIONS.map((skill) => (
            <div key={skill} style={s.chip(form.skillsGained.includes(skill), "#E8913A")}
              onClick={() => toggleArrayField("skillsGained", skill)}
              onMouseEnter={(e) => { if (!form.skillsGained.includes(skill)) e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)"; }}
              onMouseLeave={(e) => { if (!form.skillsGained.includes(skill)) e.currentTarget.style.borderColor = "rgba(245,240,235,0.08)"; }}
            >
              {skill}
            </div>
          ))}
        </div>
        {form.skillsGained.includes("Other") && (
          <input style={{ ...s.input, marginTop: 8 }} value={form.skillOther} onChange={(e) => updateField("skillOther", e.target.value)}
            placeholder="What other skills?"
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
        )}
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Career outcome</label>
        <div style={{ display: "grid", gap: 6 }}>
          {CAREER_OUTCOME_TYPES.map((outcome) => (
            <div key={outcome.value} style={s.radioOption(form.careerOutcome === outcome.value)}
              onClick={() => updateField("careerOutcome", outcome.value)}
              onMouseEnter={(e) => { if (form.careerOutcome !== outcome.value) e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)"; }}
              onMouseLeave={(e) => { if (form.careerOutcome !== outcome.value) e.currentTarget.style.borderColor = form.careerOutcome === outcome.value ? "rgba(232,145,58,0.35)" : "rgba(245,240,235,0.06)"; }}
            >
              <div style={{
                width: 16, height: 16, borderRadius: "50%", border: `2px solid ${form.careerOutcome === outcome.value ? outcome.color : "rgba(245,240,235,0.2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                {form.careerOutcome === outcome.value && <div style={{ width: 8, height: 8, borderRadius: "50%", background: outcome.color }} />}
              </div>
              <span style={{ fontSize: 14, color: form.careerOutcome === outcome.value ? outcome.color : "rgba(245,240,235,0.7)" }}>{outcome.label}</span>
            </div>
          ))}
        </div>
      </div>

      {form.careerOutcome !== "none" && (
        <>
          <div style={s.inputGroup}>
            <label style={s.label}>Tell us more about your career outcome</label>
            <textarea style={s.textarea} value={form.outcomeDetails} onChange={(e) => updateField("outcomeDetails", e.target.value)}
              placeholder="What happened? How did Code & Coffee contribute?"
              onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
          </div>
          {(form.careerOutcome === "job" || form.careerOutcome === "promotion" || form.careerOutcome === "switch") && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={s.inputGroup}>
                <label style={s.label}>Company</label>
                <input style={s.input} value={form.companyName} onChange={(e) => updateField("companyName", e.target.value)}
                  placeholder="Company name"
                  onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
              </div>
              <div style={s.inputGroup}>
                <label style={s.label}>Job Title</label>
                <input style={s.input} value={form.jobTitle} onChange={(e) => updateField("jobTitle", e.target.value)}
                  placeholder="Your role"
                  onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderStep4 = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>NET PROMOTER SCORE</div>
      <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 8 }}>
        How likely are you to recommend Code & Coffee to a friend or colleague?
      </div>
      <div style={{ color: "rgba(245,240,235,0.45)", fontSize: 13, marginBottom: 20 }}>0 = Not at all likely, 10 = Extremely likely</div>

      <div style={s.inputGroup}>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
          {Array.from({ length: 11 }, (_, i) => i).map((score) => (
            <button key={score} style={s.npsButton(form.nps === score, score)}
              onClick={() => updateField("nps", score)}
              onMouseEnter={(e) => { if (form.nps !== score) e.currentTarget.style.background = "rgba(245,240,235,0.08)"; }}
              onMouseLeave={(e) => { if (form.nps !== score) e.currentTarget.style.background = "rgba(245,240,235,0.04)"; }}
            >
              {score}
            </button>
          ))}
        </div>
        {form.nps !== null && (
          <div style={{
            textAlign: "center", marginTop: 12, fontSize: 14, fontWeight: 600,
            color: form.nps <= 6 ? "#F44336" : form.nps <= 8 ? "#FF9800" : "#4CAF50",
          }}>
            {NPS_LABELS[form.nps]} ({form.nps <= 6 ? "Detractor" : form.nps <= 8 ? "Passive" : "Promoter"})
          </div>
        )}
        {errors.nps && <div style={{ ...s.error, justifyContent: "center" }}><AlertCircle size={12} />{errors.nps}</div>}
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>YOUR STORY</div>
      <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 20 }}>
        Share your experience (optional)
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Testimonial</label>
        <textarea style={{ ...s.textarea, minHeight: 120 }} value={form.testimonial} onChange={(e) => updateField("testimonial", e.target.value)}
          placeholder="Tell us your Code & Coffee story. How has being part of this community impacted your career, skills, or life? Your story could inspire others to join..."
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Permission to share your story</label>
        <div style={{ display: "grid", gap: 6 }}>
          {[
            { value: "named", label: "Yes, you can share with my name" },
            { value: "anonymous", label: "Yes, but keep it anonymous" },
            { value: "no", label: "No, please don't share" },
          ].map((opt) => (
            <div key={opt.value} style={s.radioOption(form.sharePermission === opt.value)}
              onClick={() => updateField("sharePermission", opt.value)}
              onMouseEnter={(e) => { if (form.sharePermission !== opt.value) e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)"; }}
              onMouseLeave={(e) => { if (form.sharePermission !== opt.value) e.currentTarget.style.borderColor = form.sharePermission === opt.value ? "rgba(232,145,58,0.35)" : "rgba(245,240,235,0.06)"; }}
            >
              <div style={{
                width: 16, height: 16, borderRadius: "50%", border: `2px solid ${form.sharePermission === opt.value ? "#E8913A" : "rgba(245,240,235,0.2)"}`,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                {form.sharePermission === opt.value && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#E8913A" }} />}
              </div>
              <span style={{ fontSize: 14 }}>{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={s.inputGroup}>
        <label style={s.label}>Anything else you'd like us to know?</label>
        <textarea style={s.textarea} value={form.additionalFeedback} onChange={(e) => updateField("additionalFeedback", e.target.value)}
          placeholder="Suggestions, ideas, feedback..."
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
      </div>
    </div>
  );

  const renderSubmitted = () => (
    <div style={{ ...s.card, textAlign: "center", padding: "48px 24px" }}>
      <div style={{
        width: 64, height: 64, borderRadius: "50%", background: "rgba(76,175,80,0.15)",
        display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px",
      }}>
        <CheckCircle2 size={32} style={{ color: "#4CAF50" }} />
      </div>
      <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, fontStyle: "italic", marginBottom: 12 }}>
        Thank you for sharing!
      </div>
      <div style={{ color: "rgba(245,240,235,0.55)", fontSize: 15, lineHeight: 1.6, maxWidth: 400, margin: "0 auto 24px" }}>
        Your feedback helps us grow Code & Coffee Philadelphia and demonstrate our impact to sponsors, partners, and the community.
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button style={s.btnPrimary} onClick={resetForm}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
        >
          <RotateCcw size={16} /> SUBMIT ANOTHER
        </button>
        {responses.length > 0 && (
          <button style={s.btnSecondary} onClick={() => setShowDashboard(true)}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)"; e.currentTarget.style.color = "#E8913A"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)"; e.currentTarget.style.color = "rgba(245,240,235,0.5)"; }}
          >
            <BarChart3 size={14} /> VIEW RESPONSES ({responses.length})
          </button>
        )}
      </div>
    </div>
  );

  const renderDashboard = () => {
    if (!showDashboard || responses.length === 0) return null;
    const npsScores = responses.filter((r) => r.nps !== null).map((r) => r.nps);
    const promoters = npsScores.filter((s) => s >= 9).length;
    const detractors = npsScores.filter((s) => s <= 6).length;
    const npsScore = npsScores.length > 0 ? Math.round(((promoters - detractors) / npsScores.length) * 100) : 0;

    const outcomeCount = responses.filter((r) => r.careerOutcome !== "none").length;
    const topSkills = SKILL_OPTIONS.map((sk) => ({ skill: sk, count: responses.filter((r) => r.skillsGained.includes(sk)).length })).filter((s) => s.count > 0).sort((a, b) => b.count - a.count);

    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", overflowY: "auto" }}>
        <div style={{ width: "100%", maxWidth: 700, background: "#111111", borderRadius: 14, padding: 24, border: "1px solid rgba(245,240,235,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={s.sectionLabel}>RESPONSE DASHBOARD</div>
            <button onClick={() => setShowDashboard(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(245,240,235,0.4)" }}><X size={18} /></button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 20 }}>
            {[
              { label: "RESPONSES", value: responses.length, color: "#E8913A" },
              { label: "NPS SCORE", value: npsScore, color: npsScore >= 50 ? "#4CAF50" : npsScore >= 0 ? "#FF9800" : "#F44336" },
              { label: "CAREER OUTCOMES", value: outcomeCount, color: "#4CAF50" },
              { label: "AVG NPS", value: npsScores.length > 0 ? (npsScores.reduce((a, b) => a + b, 0) / npsScores.length).toFixed(1) : "N/A", color: "#2196F3" },
            ].map((stat) => (
              <div key={stat.label} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 14, textAlign: "center", border: "1px solid rgba(245,240,235,0.04)" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: 9, fontFamily: "'Space Mono', monospace", letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.4)", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {topSkills.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ ...s.sectionLabel, fontSize: 10 }}>TOP SKILLS REPORTED</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                {topSkills.slice(0, 10).map((sk) => (
                  <div key={sk.skill} style={{
                    padding: "4px 10px", borderRadius: 100, fontSize: 11,
                    background: "rgba(232,145,58,0.1)", border: "1px solid rgba(232,145,58,0.2)", color: "#E8913A",
                  }}>
                    {sk.skill} ({sk.count})
                  </div>
                ))}
              </div>
            </div>
          )}

          {responses.filter((r) => r.testimonial).length > 0 && (
            <div>
              <div style={{ ...s.sectionLabel, fontSize: 10 }}>TESTIMONIALS</div>
              {responses.filter((r) => r.testimonial).map((r, i) => (
                <div key={i} style={{ padding: "12px 16px", borderRadius: 10, background: "rgba(245,240,235,0.02)", border: "1px solid rgba(245,240,235,0.04)", marginTop: 8 }}>
                  <div style={{ fontSize: 13, color: "rgba(245,240,235,0.7)", lineHeight: 1.6, fontStyle: "italic" }}>"{r.testimonial}"</div>
                  <div style={{ fontSize: 11, color: "rgba(245,240,235,0.35)", marginTop: 6 }}>
                    -- {r.sharePermission === "named" && r.name ? r.name : "Anonymous"} | NPS: {r.nps}/10
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderNavigation = () => (
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, flexWrap: "wrap", gap: 12 }}>
      <div>
        {step > 1 && (
          <button style={s.btnSecondary} onClick={prevStep}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)"; e.currentTarget.style.color = "#E8913A"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)"; e.currentTarget.style.color = "rgba(245,240,235,0.5)"; }}
          >
            BACK
          </button>
        )}
      </div>
      <div>
        {step < totalSteps ? (
          <button style={s.btnPrimary} onClick={nextStep}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
          >
            NEXT <ArrowRight size={16} />
          </button>
        ) : (
          <button style={s.btnPrimary} onClick={handleSubmit}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
          >
            <Send size={16} /> SUBMIT
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div style={s.wrapper}>
      <div style={s.header}>
        <div style={s.sectionLabel}>ARTIFACT #30 -- IMPACT DATA COLLECTION</div>
        <h1 style={s.h1}>Member Impact Survey</h1>
        <p style={s.sub}>
          Help us measure the impact of Code & Coffee Philadelphia. Your responses
          inform our grant applications, sponsor reports, and help us build a stronger community.
        </p>
        <div style={{ fontSize: 12, color: "rgba(245,240,235,0.35)", marginTop: 8 }}>
          3,500+ members | 217+ events | 4.7/5 rating (362 reviews) | 11 documented success stories
        </div>
      </div>

      <div style={s.body}>
        {!submitted ? (
          <>
            {renderStepIndicator()}
            <div style={s.progressBar}>
              <div style={{ ...s.progressFill, width: `${(step / totalSteps) * 100}%` }} />
            </div>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStep4()}
            {step === 5 && renderStep5()}
            {renderNavigation()}
          </>
        ) : (
          renderSubmitted()
        )}

        {/* Why This Matters */}
        <div style={{ ...s.card, marginTop: 32, borderColor: "rgba(232,145,58,0.12)" }}>
          <div style={s.sectionLabel}>WHY WE COLLECT THIS DATA</div>
          <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", lineHeight: 1.7 }}>
            <p style={{ margin: "0 0 8px" }}>
              Code & Coffee Philadelphia is pursuing independent 501(c)(3) status and applying for grants from organizations like Citizens Bank, the William Penn Foundation, and Google.org. Systematic outcome data transforms "we think we help people" into "we can prove we help people."
            </p>
            <p style={{ margin: "0 0 8px" }}>
              <strong style={{ color: "#E8913A" }}>For CRA bank partnerships:</strong> Your zip code helps us document service to low-to-moderate income communities, which qualifies us for $25K-$250K bank partnerships.
            </p>
            <p style={{ margin: "0 0 8px" }}>
              <strong style={{ color: "#E8913A" }}>For grant applications:</strong> Career outcomes and NPS scores demonstrate measurable impact that funders require.
            </p>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "#E8913A" }}>For the community:</strong> Your feedback directly shapes our programming. The more we know about what works, the better we can serve the 3,500+ members who make this community what it is.
            </p>
          </div>
        </div>
      </div>

      {renderDashboard()}
    </div>
  );
}
