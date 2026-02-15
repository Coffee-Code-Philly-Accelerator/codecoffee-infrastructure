import { useState, useEffect, useRef } from "react";
import {
  Rocket, Copy, Check, ChevronDown, ChevronRight, Calendar, Users, DollarSign,
  Clock, MapPin, Mail, MessageSquare, BarChart3, Instagram, Linkedin, Star,
  FileText, Send, Sparkles, ArrowRight, X, CheckCircle2, Megaphone
} from "lucide-react";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const VENUES = [
  { name: "The Turkish Brew", address: "1444 North 7th Street, Philadelphia, PA 19122", capacity: 100, hire: 175 },
  { name: "Pennovation Center", address: "3401 Grays Ferry Ave, Philadelphia", capacity: 200, hire: 500 },
  { name: "Localhost / Nerd Street", address: "401 N Broad St, Philadelphia", capacity: 80, hire: 200 },
  { name: "Virtual (Discord/Zoom)", address: "Online", capacity: 500, hire: 0 },
  { name: "Custom Venue", address: "", capacity: 50, hire: 0 },
];

const TOPIC_PRESETS = [
  { label: "Claude Code: Zero to Hero", duration: "3h", price: 0, tags: ["AI", "Anthropic", "Coding"] },
  { label: "AI-Powered Team Productivity", duration: "4h", price: 2000, tags: ["AI", "Corporate", "Productivity"] },
  { label: "LeetCode Deep Dive", duration: "2h", price: 0, tags: ["Algorithms", "Interview Prep"] },
  { label: "Machine Learning System Design", duration: "3h", price: 0, tags: ["ML", "Architecture"] },
  { label: "Intro to Vector Databases (Pinecone)", duration: "2h", price: 0, tags: ["AI", "Databases", "Pinecone"] },
  { label: "Full-Stack AI App Workshop", duration: "6h", price: 5000, tags: ["AI", "Full-Stack", "Corporate"] },
  { label: "Google Cloud & Gemini CLI Workshop", duration: "3h", price: 0, tags: ["AI", "Google", "Cloud"] },
  { label: "Founder Pitch Prep", duration: "2h", price: 0, tags: ["Startups", "Pitching"] },
  { label: "Custom Topic", duration: "2h", price: 0, tags: [] },
];

const DEFAULT_FORM = {
  topic: "",
  customTopic: "",
  instructor: "Tony Siu",
  coInstructors: "",
  duration: "2h",
  capacity: 50,
  price: 0,
  venueIdx: 0,
  customVenue: "",
  date: "",
  time: "13:00",
  description: "",
  targetAudience: "All levels welcome",
  prerequisites: "Laptop with internet access",
};

function generateMeetupDescription(f, venue) {
  const topicName = f.topic === "Custom Topic" ? f.customTopic : f.topic;
  const priceStr = f.price > 0 ? `$${f.price}` : "FREE";
  return `${topicName} | Code & Coffee Philadelphia

${priceStr} | ${f.duration} workshop | ${f.capacity} spots

Your Space to Build & Brew

Join us for a hands-on ${topicName} workshop led by ${f.instructor}${f.coInstructors ? ` with ${f.coInstructors}` : ""}.

WHAT YOU'LL LEARN:
${f.description || `- Deep dive into ${topicName}\n- Hands-on coding exercises\n- Real-world applications\n- Q&A with experienced practitioners`}

WHO SHOULD ATTEND:
${f.targetAudience}

PREREQUISITES:
${f.prerequisites}

VENUE:
${venue.name}
${venue.address}

SCHEDULE:
${f.time ? new Date("2026-01-01T" + f.time).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "1:00 PM"} - Doors open, networking & coffee
${f.time ? (() => { const d = new Date("2026-01-01T" + f.time); d.setMinutes(d.getMinutes() + 15); return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); })() : "1:15 PM"} - Workshop begins
End - Wrap-up & networking

Code & Coffee Philadelphia is where developers, designers, and tech enthusiasts come together to learn, build, and grow.

3,500+ members | 217+ events | 4.7 rating

RSVP: phillycodes.rsvp
Discord: discord.gg/5Vev8Ur3HX
Instagram: @philly_codes

Fiscally sponsored by The Hack Foundation (501(c)(3), EIN 81-2908499)`;
}

function generateInstagramCaption(f) {
  const topicName = f.topic === "Custom Topic" ? f.customTopic : f.topic;
  const priceStr = f.price > 0 ? `$${f.price}` : "FREE";
  const dateStr = f.date ? new Date(f.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "[DATE]";
  return `${topicName} Workshop ${priceStr}

${dateStr} | ${f.duration} | ${f.capacity} spots

Come build with us. ${f.instructor} is leading a hands-on workshop on ${topicName.toLowerCase()}.

Whether you're just starting or leveling up, this is your space to learn by doing.

RSVP link in bio.

#CodeAndCoffee #PhillyTech #CodeCoffeePhilly #Philadelphia #TechCommunity #Workshop #BuildAndBrew`;
}

function generateLinkedInPost(f) {
  const topicName = f.topic === "Custom Topic" ? f.customTopic : f.topic;
  const priceStr = f.price > 0 ? `$${f.price}` : "Free";
  const dateStr = f.date ? new Date(f.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "[DATE]";
  return `New Workshop: ${topicName}

${dateStr} | ${f.duration} | ${priceStr}

Code & Coffee Philadelphia is hosting a hands-on ${topicName} workshop led by ${f.instructor}.

We've grown to 3,500+ members and 217+ events because we believe in one thing: builders learn best by building together.

This workshop is for ${f.targetAudience.toLowerCase()}.

${f.capacity} spots available. RSVP at phillycodes.rsvp

Code & Coffee Philadelphia -- Your Space to Build & Brew

#PhillyTech #CodeAndCoffee #Workshop #TechCommunity #Philadelphia`;
}

function generatePreEventEmail(f, venue) {
  const topicName = f.topic === "Custom Topic" ? f.customTopic : f.topic;
  const dateStr = f.date ? new Date(f.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "[DATE]";
  const timeStr = f.time ? new Date("2026-01-01T" + f.time).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "1:00 PM";
  return `Subject: You're in! ${topicName} Workshop -- ${dateStr}

Hey there,

You're confirmed for the ${topicName} workshop with Code & Coffee Philadelphia.

DETAILS:
Date: ${dateStr}
Time: ${timeStr}
Location: ${venue.name}, ${venue.address}
Duration: ${f.duration}
Instructor: ${f.instructor}${f.coInstructors ? ` + ${f.coInstructors}` : ""}

WHAT TO BRING:
${f.prerequisites}

BEFORE THE WORKSHOP:
- Join our Discord: discord.gg/5Vev8Ur3HX
- Follow us on Instagram: @philly_codes
- Check the #workshops channel for any pre-work

See you there. Come ready to build.

-- Code & Coffee Philadelphia
Your Space to Build & Brew
codephilly.com`;
}

function generatePostEventEmail(f) {
  const topicName = f.topic === "Custom Topic" ? f.customTopic : f.topic;
  return `Subject: Thanks for building with us! ${topicName} Recap

Hey there,

Thanks for joining the ${topicName} workshop. We hope you walked away with new skills and new connections.

A FEW THINGS:

1. FEEDBACK: We'd love to hear how it went. Fill out our quick survey: [SURVEY LINK]

2. KEEP BUILDING: Join us every Saturday at The Turkish Brew for our weekly Code & Coffee meetup. 1pm. Bring your laptop.

3. STAY CONNECTED:
   - Discord: discord.gg/5Vev8Ur3HX
   - Instagram: @philly_codes
   - LinkedIn: Code & Coffee Philadelphia
   - Substack: @codecoffeephilly

4. SHARE YOUR STORY: If this workshop helped you land a job, level up a skill, or start a project, we want to hear about it. Reply to this email.

Code & Coffee Philadelphia has helped members land jobs at top startups, start companies, and level up their careers. You're part of a 3,500+ member community that does more with less.

See you at the next one.

-- Code & Coffee Philadelphia
Your Space to Build & Brew
codephilly.com`;
}

function generateFeedbackSurvey(f) {
  const topicName = f.topic === "Custom Topic" ? f.customTopic : f.topic;
  return `FEEDBACK SURVEY: ${topicName} Workshop

1. Overall, how would you rate this workshop? (1-5 stars)

2. How relevant was the content to your current work or goals?
   [ ] Very relevant  [ ] Somewhat relevant  [ ] Not relevant

3. How would you rate the instructor(s)?
   [ ] Excellent  [ ] Good  [ ] Fair  [ ] Poor

4. What was the most valuable thing you learned?
   [Open text]

5. What could be improved?
   [Open text]

6. How likely are you to recommend Code & Coffee to a friend or colleague? (0-10)

7. What workshop topics would you like to see next?
   [Open text]

8. Would you attend a paid workshop on a similar topic?
   [ ] Yes, up to $25  [ ] Yes, up to $50  [ ] Yes, up to $100+  [ ] No

9. How did you hear about this workshop?
   [ ] Meetup  [ ] Instagram  [ ] LinkedIn  [ ] Discord  [ ] Friend  [ ] Other

10. Can we use your feedback in our marketing? (with attribution)
    [ ] Yes, with my name  [ ] Yes, anonymously  [ ] No`;
}

function generateRevenueProjection(f, venue) {
  const ticketRevenue = f.price * Math.floor(f.capacity * 0.8);
  const venueCost = venue.hire;
  const materialsCost = Math.ceil(f.capacity * 0.8) * 5;
  const marketingCost = 50;
  const totalExpenses = venueCost + materialsCost + marketingCost;
  const netRevenue = ticketRevenue - totalExpenses;
  return {
    ticketRevenue,
    estimatedAttendees: Math.floor(f.capacity * 0.8),
    venueCost,
    materialsCost,
    marketingCost,
    totalExpenses,
    netRevenue,
    breakEven: ticketRevenue > 0 ? Math.ceil(totalExpenses / f.price) : "N/A (free event)",
  };
}

export default function WorkshopLauncher() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [activeSection, setActiveSection] = useState(null);
  const [copiedSection, setCopiedSection] = useState(null);
  const [step, setStep] = useState(1);
  const [showPresets, setShowPresets] = useState(false);
  const presetRef = useRef(null);

  useEffect(() => {
    const existingLink = document.querySelector(`link[href="${FONTS_LINK}"]`);
    if (!existingLink) {
      const link = document.createElement("link");
      link.href = FONTS_LINK;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    function handleClick(e) {
      if (presetRef.current && !presetRef.current.contains(e.target)) {
        setShowPresets(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const venue = VENUES[form.venueIdx] || VENUES[0];
  const topicName = form.topic === "Custom Topic" ? form.customTopic : form.topic;
  const isFormValid = topicName && form.instructor && form.duration;

  const handleCopy = (text, section) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const selectPreset = (preset) => {
    setForm((p) => ({
      ...p,
      topic: preset.label,
      duration: preset.duration,
      price: preset.price,
    }));
    setShowPresets(false);
  };

  const updateField = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
  };

  const outputs = isFormValid
    ? {
        meetup: generateMeetupDescription(form, venue),
        instagram: generateInstagramCaption(form),
        linkedin: generateLinkedInPost(form),
        preEmail: generatePreEventEmail(form, venue),
        postEmail: generatePostEventEmail(form),
        survey: generateFeedbackSurvey(form),
        projection: generateRevenueProjection(form, venue),
      }
    : null;

  const outputSections = [
    { key: "meetup", label: "MEETUP EVENT DESCRIPTION", icon: Calendar, color: "#E8913A" },
    { key: "instagram", label: "INSTAGRAM CAPTION", icon: Instagram, color: "#E1306C" },
    { key: "linkedin", label: "LINKEDIN POST", icon: Linkedin, color: "#0A66C2" },
    { key: "preEmail", label: "PRE-EVENT EMAIL", icon: Mail, color: "#4CAF50" },
    { key: "postEmail", label: "POST-EVENT EMAIL", icon: Send, color: "#FF9800" },
    { key: "survey", label: "FEEDBACK SURVEY", icon: Star, color: "#9C27B0" },
  ];

  const styles = {
    wrapper: {
      minHeight: "100vh",
      background: "#0A0A0A",
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
    },
    header: {
      padding: "40px 24px 32px",
      maxWidth: 960,
      margin: "0 auto",
      background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)",
    },
    sectionLabel: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: 8,
    },
    h1: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(28px, 5vw, 42px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.15,
      margin: "0 0 8px",
    },
    subtitle: {
      color: "rgba(245,240,235,0.55)",
      fontSize: 15,
      lineHeight: 1.6,
      maxWidth: 600,
    },
    body: {
      maxWidth: 960,
      margin: "0 auto",
      padding: "0 24px 80px",
    },
    card: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      padding: "24px",
      marginBottom: 16,
    },
    inputGroup: {
      marginBottom: 16,
    },
    label: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      letterSpacing: 2,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      display: "block",
      marginBottom: 6,
    },
    input: {
      width: "100%",
      padding: "10px 14px",
      background: "rgba(245,240,235,0.04)",
      border: "1px solid rgba(245,240,235,0.1)",
      borderRadius: 8,
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 14,
      outline: "none",
      transition: "border-color 0.2s",
      boxSizing: "border-box",
    },
    select: {
      width: "100%",
      padding: "10px 14px",
      background: "rgba(245,240,235,0.04)",
      border: "1px solid rgba(245,240,235,0.1)",
      borderRadius: 8,
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 14,
      outline: "none",
      appearance: "none",
      cursor: "pointer",
      boxSizing: "border-box",
    },
    textarea: {
      width: "100%",
      padding: "10px 14px",
      background: "rgba(245,240,235,0.04)",
      border: "1px solid rgba(245,240,235,0.1)",
      borderRadius: 8,
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 14,
      outline: "none",
      minHeight: 80,
      resize: "vertical",
      boxSizing: "border-box",
    },
    btnPrimary: {
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: 100,
      padding: "12px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
    },
    btnSecondary: {
      background: "transparent",
      border: "1px solid rgba(245,240,235,0.12)",
      color: "rgba(245,240,235,0.5)",
      borderRadius: 100,
      padding: "10px 24px",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: 1,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.2s",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
    },
    grid2: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: 16,
    },
    presetChip: {
      padding: "8px 16px",
      background: "rgba(232,145,58,0.08)",
      border: "1px solid rgba(232,145,58,0.2)",
      borderRadius: 100,
      color: "#E8913A",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 13,
      cursor: "pointer",
      transition: "all 0.2s",
      whiteSpace: "nowrap",
    },
    outputCard: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      marginBottom: 12,
      overflow: "hidden",
      transition: "border-color 0.2s",
    },
    outputHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "14px 20px",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    outputContent: {
      padding: "0 20px 20px",
      whiteSpace: "pre-wrap",
      fontSize: 13,
      lineHeight: 1.7,
      color: "rgba(245,240,235,0.75)",
      fontFamily: "'DM Sans', sans-serif",
    },
    stepIndicator: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 32,
    },
    stepDot: (active, completed) => ({
      width: 32,
      height: 32,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 13,
      fontWeight: 700,
      fontFamily: "'Space Mono', monospace",
      background: completed ? "#E8913A" : active ? "rgba(232,145,58,0.15)" : "rgba(245,240,235,0.04)",
      color: completed ? "#0A0A0A" : active ? "#E8913A" : "rgba(245,240,235,0.3)",
      border: active ? "1px solid #E8913A" : "1px solid transparent",
      transition: "all 0.3s",
    }),
    stepLine: (completed) => ({
      flex: 1,
      height: 1,
      background: completed ? "#E8913A" : "rgba(245,240,235,0.08)",
      transition: "all 0.3s",
    }),
    projRow: {
      display: "flex",
      justifyContent: "space-between",
      padding: "8px 0",
      borderBottom: "1px solid rgba(245,240,235,0.04)",
      fontSize: 14,
    },
    projLabel: {
      color: "rgba(245,240,235,0.55)",
    },
    projValue: {
      fontFamily: "'Space Mono', monospace",
      fontWeight: 700,
    },
  };

  const renderStepIndicator = () => (
    <div style={styles.stepIndicator}>
      {[1, 2, 3].map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, flex: i < 2 ? 1 : "none" }}>
          <div
            style={styles.stepDot(step === s, step > s)}
            onClick={() => (s < step || isFormValid) && setStep(s)}
          >
            {step > s ? <Check size={14} /> : s}
          </div>
          {i < 2 && <div style={styles.stepLine(step > s)} />}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div style={styles.card}>
      <div style={styles.sectionLabel}>WORKSHOP DETAILS</div>
      <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 20 }}>
        Configure your workshop
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Topic</label>
        <div style={{ position: "relative" }} ref={presetRef}>
          <div
            style={{ ...styles.input, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}
            onClick={() => setShowPresets(!showPresets)}
          >
            <span style={{ opacity: form.topic ? 1 : 0.4 }}>{form.topic || "Select a topic or choose a preset..."}</span>
            <ChevronDown size={16} style={{ opacity: 0.4 }} />
          </div>
          {showPresets && (
            <div style={{
              position: "absolute", top: "100%", left: 0, right: 0, zIndex: 100,
              background: "#1A1A1A", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 10,
              marginTop: 4, padding: 8, maxHeight: 300, overflowY: "auto",
            }}>
              {TOPIC_PRESETS.map((p) => (
                <div
                  key={p.label}
                  onClick={() => selectPreset(p)}
                  style={{
                    padding: "10px 14px", borderRadius: 8, cursor: "pointer",
                    transition: "background 0.15s", display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(232,145,58,0.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <span style={{ fontSize: 14 }}>{p.label}</span>
                  <span style={{ fontSize: 11, color: "rgba(245,240,235,0.35)", fontFamily: "'Space Mono', monospace" }}>
                    {p.duration} {p.price > 0 ? `/ $${p.price}` : "/ FREE"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {form.topic === "Custom Topic" && (
        <div style={styles.inputGroup}>
          <label style={styles.label}>Custom Topic Name</label>
          <input
            style={styles.input}
            value={form.customTopic}
            onChange={(e) => updateField("customTopic", e.target.value)}
            placeholder="Enter your workshop topic..."
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
          />
        </div>
      )}

      <div style={styles.grid2}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Lead Instructor</label>
          <input
            style={styles.input}
            value={form.instructor}
            onChange={(e) => updateField("instructor", e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Co-Instructors (optional)</label>
          <input
            style={styles.input}
            value={form.coInstructors}
            onChange={(e) => updateField("coInstructors", e.target.value)}
            placeholder="e.g., Eve, Vish"
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
          />
        </div>
      </div>

      <div style={styles.grid2}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Duration</label>
          <select style={styles.select} value={form.duration} onChange={(e) => updateField("duration", e.target.value)}>
            {["1h", "1.5h", "2h", "3h", "4h", "6h", "Full Day"].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Price ($)</label>
          <input
            style={styles.input}
            type="number"
            min={0}
            value={form.price}
            onChange={(e) => updateField("price", Math.max(0, Number(e.target.value)))}
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
          />
        </div>
      </div>

      <div style={styles.grid2}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Capacity</label>
          <input
            style={styles.input}
            type="number"
            min={1}
            value={form.capacity}
            onChange={(e) => updateField("capacity", Math.max(1, Number(e.target.value)))}
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Venue</label>
          <select
            style={styles.select}
            value={form.venueIdx}
            onChange={(e) => {
              const idx = Number(e.target.value);
              updateField("venueIdx", idx);
              if (VENUES[idx]) updateField("capacity", Math.min(form.capacity, VENUES[idx].capacity));
            }}
          >
            {VENUES.map((v, i) => (
              <option key={v.name} value={i}>{v.name} (cap: {v.capacity})</option>
            ))}
          </select>
        </div>
      </div>

      <div style={styles.grid2}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Date</label>
          <input
            style={styles.input}
            type="date"
            value={form.date}
            onChange={(e) => updateField("date", e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Start Time</label>
          <input
            style={styles.input}
            type="time"
            value={form.time}
            onChange={(e) => updateField("time", e.target.value)}
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
          />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
        <button
          style={{ ...styles.btnPrimary, opacity: topicName ? 1 : 0.4, pointerEvents: topicName ? "auto" : "none" }}
          onClick={() => setStep(2)}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
        >
          NEXT: DETAILS <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div style={styles.card}>
      <div style={styles.sectionLabel}>CONTENT DETAILS</div>
      <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", marginBottom: 20 }}>
        Describe the workshop
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Workshop Description / Learning Objectives</label>
        <textarea
          style={styles.textarea}
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder={"- Deep dive into the topic\n- Hands-on coding exercises\n- Real-world applications\n- Q&A session"}
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Target Audience</label>
        <input
          style={styles.input}
          value={form.targetAudience}
          onChange={(e) => updateField("targetAudience", e.target.value)}
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Prerequisites</label>
        <input
          style={styles.input}
          value={form.prerequisites}
          onChange={(e) => updateField("prerequisites", e.target.value)}
          onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, flexWrap: "wrap", gap: 12 }}>
        <button style={styles.btnSecondary} onClick={() => setStep(1)}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)"; e.currentTarget.style.color = "#E8913A"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)"; e.currentTarget.style.color = "rgba(245,240,235,0.5)"; }}
        >
          BACK
        </button>
        <button
          style={styles.btnPrimary}
          onClick={() => setStep(3)}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
        >
          GENERATE ALL CONTENT <Sparkles size={16} />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => {
    if (!outputs) return null;
    const proj = outputs.projection;
    return (
      <div>
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={styles.sectionLabel}>GENERATED CONTENT</div>
              <div style={{ fontSize: 20, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic" }}>
                {topicName}
              </div>
              <div style={{ color: "rgba(245,240,235,0.45)", fontSize: 13, marginTop: 4 }}>
                {form.instructor} | {form.duration} | {form.price > 0 ? `$${form.price}` : "Free"} | {venue.name}
              </div>
            </div>
            <button style={styles.btnSecondary} onClick={() => setStep(1)}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)"; e.currentTarget.style.color = "#E8913A"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)"; e.currentTarget.style.color = "rgba(245,240,235,0.5)"; }}
            >
              EDIT CONFIG
            </button>
          </div>
        </div>

        {outputSections.map((sec) => {
          const isOpen = activeSection === sec.key;
          const Icon = sec.icon;
          return (
            <div
              key={sec.key}
              style={{
                ...styles.outputCard,
                borderColor: isOpen ? "rgba(232,145,58,0.25)" : "rgba(245,240,235,0.06)",
              }}
            >
              <div
                style={styles.outputHeader}
                onClick={() => setActiveSection(isOpen ? null : sec.key)}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(245,240,235,0.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon size={18} style={{ color: sec.color }} />
                  <span style={{ ...styles.sectionLabel, marginBottom: 0, color: sec.color }}>{sec.label}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    style={{
                      background: "none", border: "none", cursor: "pointer", padding: 4,
                      color: copiedSection === sec.key ? "#4CAF50" : "rgba(245,240,235,0.3)",
                      transition: "color 0.2s",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(outputs[sec.key], sec.key);
                    }}
                  >
                    {copiedSection === sec.key ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                  {isOpen ? <ChevronDown size={16} style={{ color: "rgba(245,240,235,0.3)" }} /> :
                    <ChevronRight size={16} style={{ color: "rgba(245,240,235,0.3)" }} />}
                </div>
              </div>
              {isOpen && (
                <div style={styles.outputContent}>
                  {outputs[sec.key]}
                </div>
              )}
            </div>
          );
        })}

        {/* Revenue Projection Card */}
        <div style={{ ...styles.card, borderColor: "rgba(232,145,58,0.15)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <BarChart3 size={18} style={{ color: "#E8913A" }} />
            <span style={styles.sectionLabel}>REVENUE & EXPENSE PROJECTION</span>
          </div>

          <div style={styles.grid2}>
            <div>
              <div style={{ ...styles.projRow, borderBottom: "none" }}>
                <span style={{ ...styles.sectionLabel, color: "#4CAF50", marginBottom: 0 }}>REVENUE</span>
                <span />
              </div>
              <div style={styles.projRow}>
                <span style={styles.projLabel}>Ticket Revenue ({proj.estimatedAttendees} attendees x ${form.price})</span>
                <span style={{ ...styles.projValue, color: "#4CAF50" }}>${proj.ticketRevenue.toLocaleString()}</span>
              </div>
            </div>
            <div>
              <div style={{ ...styles.projRow, borderBottom: "none" }}>
                <span style={{ ...styles.sectionLabel, color: "#F44336", marginBottom: 0 }}>EXPENSES</span>
                <span />
              </div>
              <div style={styles.projRow}>
                <span style={styles.projLabel}>Venue Hire</span>
                <span style={{ ...styles.projValue, color: "#F44336" }}>${proj.venueCost.toLocaleString()}</span>
              </div>
              <div style={styles.projRow}>
                <span style={styles.projLabel}>Materials & Supplies</span>
                <span style={{ ...styles.projValue, color: "#F44336" }}>${proj.materialsCost.toLocaleString()}</span>
              </div>
              <div style={styles.projRow}>
                <span style={styles.projLabel}>Marketing</span>
                <span style={{ ...styles.projValue, color: "#F44336" }}>${proj.marketingCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div style={{
            marginTop: 16, padding: "16px 20px", borderRadius: 10,
            background: proj.netRevenue >= 0 ? "rgba(76,175,80,0.08)" : "rgba(244,67,54,0.08)",
            border: `1px solid ${proj.netRevenue >= 0 ? "rgba(76,175,80,0.2)" : "rgba(244,67,54,0.2)"}`,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>Net Revenue</span>
            <span style={{
              fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700,
              color: proj.netRevenue >= 0 ? "#4CAF50" : "#F44336",
            }}>
              {proj.netRevenue >= 0 ? "+" : ""}${proj.netRevenue.toLocaleString()}
            </span>
          </div>
          {typeof proj.breakEven === "number" && (
            <div style={{ marginTop: 12, fontSize: 13, color: "rgba(245,240,235,0.45)", textAlign: "center" }}>
              Break-even at {proj.breakEven} attendees (at ${form.price}/ticket)
            </div>
          )}
          {form.price === 0 && (
            <div style={{ marginTop: 12, fontSize: 13, color: "#E8913A", textAlign: "center" }}>
              Free event -- consider sponsor underwriting to cover the ${proj.totalExpenses} in expenses
            </div>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
          <button
            style={styles.btnPrimary}
            onClick={() => {
              const allText = outputSections.map((s) => `=== ${s.label} ===\n\n${outputs[s.key]}`).join("\n\n\n");
              const projText = `\n\n=== REVENUE PROJECTION ===\n\nTicket Revenue: $${proj.ticketRevenue}\nVenue: $${proj.venueCost}\nMaterials: $${proj.materialsCost}\nMarketing: $${proj.marketingCost}\nNet: $${proj.netRevenue}`;
              handleCopy(allText + projText, "all");
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
          >
            {copiedSection === "all" ? <><Check size={16} /> COPIED ALL</> : <><Copy size={16} /> COPY ALL CONTENT</>}
          </button>
          <button
            style={styles.btnSecondary}
            onClick={() => { setForm(DEFAULT_FORM); setStep(1); setActiveSection(null); }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.4)"; e.currentTarget.style.color = "#E8913A"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)"; e.currentTarget.style.color = "rgba(245,240,235,0.5)"; }}
          >
            NEW WORKSHOP
          </button>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <div style={styles.sectionLabel}>ARTIFACT #26 -- WORKSHOP LAUNCHER</div>
        <h1 style={styles.h1}>Workshop Launch Template</h1>
        <p style={styles.subtitle}>
          Configure a workshop, generate Meetup descriptions, social posts, emails, feedback surveys,
          and revenue projections -- all branded for Code & Coffee Philadelphia.
        </p>
      </div>

      <div style={styles.body}>
        {renderStepIndicator()}
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </div>
    </div>
  );
}
