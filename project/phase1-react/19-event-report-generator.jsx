import { useState, useEffect, useRef } from "react";
import {
  FileText,
  Calendar,
  MapPin,
  Users,
  Mic,
  Award,
  MessageSquareQuote,
  Download,
  Eye,
  Edit3,
  Plus,
  X,
  Copy,
  Check,
  Clock,
  Sparkles,
} from "lucide-react";

const EVENT_TYPES = [
  "The OG Code & Coffee Meetup",
  "Claude Code Saturdays",
  "Coding on Localhost",
  "LeetCode Wednesdays",
  "AI Paper Discussion",
  "Diffusion Paper Reading Group",
  "Debug & Decaf",
  "HackerHouse Coding Night",
  "Founder Friday Startup Coworking",
  "Philly Founder Pitch Competition",
  "Founder Demo Day",
  "Statistical/Data Science Talk",
  "Custom Event",
];

const VENUES = [
  "The Turkish Brew, 1444 N 7th St, Philadelphia",
  "Pennovation Center, 3401 Grays Ferry Ave, Philadelphia",
  "Localhost Game Lounge, 401 N Broad St, Philadelphia",
  "Char & Stave Cafe, Ardmore, PA",
  "Foundry PHL",
  "Proscia HQ, Philadelphia",
  "Discord (Virtual)",
  "Custom Venue",
];

const SPONSOR_OPTIONS = [
  "Google",
  "Anthropic",
  "Pinecone",
  "Ben Franklin Technology Partners",
  "Pennovation Center (UPenn)",
  "The Turkish Brew",
  "Ionos",
  "Pilot.com",
  "SaaS Talent",
  "One Six One Ventures",
  "Brio",
  "Long View Partners",
];

const DEFAULT_FORM = {
  eventName: "",
  eventType: "",
  date: "",
  startTime: "13:00",
  endTime: "16:00",
  venue: "",
  customVenue: "",
  attendance: "",
  rsvps: "",
  newMembers: "",
  sponsors: [],
  speakers: [{ name: "", title: "", topic: "" }],
  outcomes: "",
  highlights: "",
  challenges: "",
  quotes: [{ text: "", author: "", role: "" }],
  photos: "",
  nextSteps: "",
  socialReach: "",
};

export default function EventReportGenerator() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [activeView, setActiveView] = useState("form");
  const [exported, setExported] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);
  const previewRef = useRef(null);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const addSpeaker = () =>
    setForm((prev) => ({
      ...prev,
      speakers: [...prev.speakers, { name: "", title: "", topic: "" }],
    }));

  const removeSpeaker = (i) =>
    setForm((prev) => ({
      ...prev,
      speakers: prev.speakers.filter((_, idx) => idx !== i),
    }));

  const updateSpeaker = (i, field, value) =>
    setForm((prev) => ({
      ...prev,
      speakers: prev.speakers.map((s, idx) => (idx === i ? { ...s, [field]: value } : s)),
    }));

  const addQuote = () =>
    setForm((prev) => ({
      ...prev,
      quotes: [...prev.quotes, { text: "", author: "", role: "" }],
    }));

  const removeQuote = (i) =>
    setForm((prev) => ({
      ...prev,
      quotes: prev.quotes.filter((_, idx) => idx !== i),
    }));

  const updateQuote = (i, field, value) =>
    setForm((prev) => ({
      ...prev,
      quotes: prev.quotes.map((q, idx) => (idx === i ? { ...q, [field]: value } : q)),
    }));

  const toggleSponsor = (name) =>
    setForm((prev) => ({
      ...prev,
      sponsors: prev.sponsors.includes(name)
        ? prev.sponsors.filter((s) => s !== name)
        : [...prev.sponsors, name],
    }));

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  const copyReport = () => {
    if (previewRef.current) {
      const text = previewRef.current.innerText;
      navigator.clipboard?.writeText(text);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2000);
    }
  };

  const loadSample = () => setForm({
    eventName: "Saturday Code & Coffee",
    eventType: "The OG Code & Coffee Meetup",
    date: "2026-02-08",
    startTime: "13:00",
    endTime: "16:00",
    venue: "The Turkish Brew, 1444 N 7th St, Philadelphia",
    customVenue: "",
    attendance: "72",
    rsvps: "95",
    newMembers: "14",
    sponsors: ["Anthropic", "The Turkish Brew"],
    speakers: [{ name: "Tony Siu", title: "Founder, Code & Coffee", topic: "Building with Claude Code" }],
    outcomes: "3 new connections between founders and engineers. 2 attendees started collaborating on an open-source project. 1 member received a warm intro to a hiring manager.",
    highlights: "Highest Saturday attendance in 3 weeks. Great energy around the AI coding demos. Turkish Brew provided complimentary coffee for first-time attendees.",
    challenges: "Ran out of power strips -- need to bring 2 extra next week. Audio was hard to hear during the demo for people in the back.",
    quotes: [{ text: "This is the only place in Philly where I can sit down with my laptop and actually build with other people who get it.", author: "Drew Garraway", role: "Attendee" }],
    photos: "",
    nextSteps: "Follow up with 3 attendees interested in co-organizing. Post event photos to Instagram. Send thank-you to Turkish Brew.",
    socialReach: "LinkedIn post: 1,240 impressions, 47 engagements. Instagram story: 320 views.",
  });

  const venueName = form.venue === "Custom Venue" ? form.customVenue : form.venue;
  const hasContent = form.eventName || form.eventType || form.date;

  const st = {
    page: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    section: { maxWidth: 1200, margin: "0 auto", padding: "0 24px" },
    label: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: 16,
      display: "block",
    },
    h2: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(28px, 4vw, 44px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.15,
      margin: "0 0 12px",
    },
    card: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      padding: 24,
      transition: "all 0.3s ease",
    },
    input: {
      width: "100%",
      background: "rgba(245,240,235,0.04)",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 10,
      padding: "12px 16px",
      color: "#F5F0EB",
      fontSize: 14,
      fontFamily: "'DM Sans', sans-serif",
      outline: "none",
      transition: "border-color 0.3s ease",
      boxSizing: "border-box",
    },
    fieldLabel: {
      fontSize: 12,
      fontWeight: 600,
      color: "rgba(245,240,235,0.5)",
      textTransform: "uppercase",
      letterSpacing: 1,
      marginBottom: 6,
      display: "block",
    },
    primaryBtn: {
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: 100,
      padding: "14px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
    },
    secondaryBtn: {
      background: "transparent",
      border: "1px solid rgba(245,240,235,0.12)",
      borderRadius: 100,
      padding: "10px 20px",
      color: "rgba(245,240,235,0.5)",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
    },
    sponsorChip: (active) => ({
      padding: "8px 14px",
      borderRadius: 100,
      border: `1px solid ${active ? "#E8913A" : "rgba(245,240,235,0.08)"}`,
      background: active ? "rgba(232,145,58,0.1)" : "transparent",
      color: active ? "#E8913A" : "rgba(245,240,235,0.4)",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.2s ease",
    }),
    viewTab: (active) => ({
      padding: "10px 20px",
      borderRadius: 100,
      background: active ? "#E8913A" : "transparent",
      color: active ? "#0A0A0A" : "rgba(245,240,235,0.5)",
      border: active ? "none" : "1px solid rgba(245,240,235,0.08)",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      gap: 6,
    }),
  };

  const FormSection = ({ icon: Icon, title, children }) => (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "rgba(232,145,58,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={16} color="#E8913A" />
        </div>
        <h3
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 20,
            fontWeight: 400,
            margin: 0,
          }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );

  const Field = ({ label, children }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={st.fieldLabel}>{label}</label>
      {children}
    </div>
  );

  return (
    <div style={st.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <div
        style={{
          padding: "80px 24px 40px",
          maxWidth: 1200,
          margin: "0 auto",
          textAlign: "center",
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)",
        }}
      >
        <span style={st.label}>OPERATIONS TOOL</span>
        <h1
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.1,
            margin: "0 0 16px",
          }}
        >
          Event Report Generator
        </h1>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.7,
            color: "rgba(245,240,235,0.55)",
            maxWidth: 600,
            margin: "0 auto 32px",
          }}
        >
          Generate branded event reports for sponsors, stakeholders, and grant documentation.
          Fill in the details and watch your report build in real time. Every field feeds the
          preview -- export as PDF or copy the text to share.
        </p>
        <button
          onClick={loadSample}
          style={{
            background: "transparent",
            border: "1px solid rgba(245,240,235,0.12)",
            borderRadius: 100,
            padding: "10px 20px",
            color: "rgba(245,240,235,0.5)",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s ease",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#E8913A";
            e.currentTarget.style.color = "#E8913A";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
            e.currentTarget.style.color = "rgba(245,240,235,0.5)";
          }}
        >
          <Sparkles size={14} /> Try a Sample Report
        </button>
      </div>

      {/* View Toggle */}
      <div style={{ ...st.section, display: "flex", justifyContent: "center", gap: 8, marginBottom: 32 }}>
        <button
          style={st.viewTab(activeView === "form")}
          onClick={() => setActiveView("form")}
        >
          <Edit3 size={14} /> Edit
        </button>
        <button
          style={st.viewTab(activeView === "preview")}
          onClick={() => setActiveView("preview")}
        >
          <Eye size={14} /> Preview
        </button>
        <button
          style={st.viewTab(activeView === "split")}
          onClick={() => setActiveView("split")}
        >
          <Sparkles size={14} /> Split View
        </button>
      </div>

      {/* Main Content */}
      <div
        style={{
          ...st.section,
          display: "grid",
          gridTemplateColumns:
            activeView === "split"
              ? "1fr 1fr"
              : "1fr",
          gap: 24,
          paddingBottom: 80,
        }}
      >
        {/* Form Panel */}
        {(activeView === "form" || activeView === "split") && (
          <div>
            <div style={st.card}>
              <FormSection icon={Calendar} title="Event Details">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <Field label="Event Name">
                    <input
                      style={st.input}
                      value={form.eventName}
                      onChange={(e) => update("eventName", e.target.value)}
                      placeholder="Saturday Code & Coffee"
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                  <Field label="Event Type">
                    <select
                      style={{ ...st.input, cursor: "pointer", appearance: "none" }}
                      value={form.eventType}
                      onChange={(e) => update("eventType", e.target.value)}
                    >
                      <option value="" style={{ background: "#111111" }}>
                        Select type...
                      </option>
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t} style={{ background: "#111111" }}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                  <Field label="Date">
                    <input
                      type="date"
                      style={st.input}
                      value={form.date}
                      onChange={(e) => update("date", e.target.value)}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                  <Field label="Start Time">
                    <input
                      type="time"
                      style={st.input}
                      value={form.startTime}
                      onChange={(e) => update("startTime", e.target.value)}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                  <Field label="End Time">
                    <input
                      type="time"
                      style={st.input}
                      value={form.endTime}
                      onChange={(e) => update("endTime", e.target.value)}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                </div>
                <Field label="Venue">
                  <select
                    style={{ ...st.input, cursor: "pointer", appearance: "none" }}
                    value={form.venue}
                    onChange={(e) => update("venue", e.target.value)}
                  >
                    <option value="" style={{ background: "#111111" }}>
                      Select venue...
                    </option>
                    {VENUES.map((v) => (
                      <option key={v} value={v} style={{ background: "#111111" }}>
                        {v}
                      </option>
                    ))}
                  </select>
                </Field>
                {form.venue === "Custom Venue" && (
                  <Field label="Custom Venue Name & Address">
                    <input
                      style={st.input}
                      value={form.customVenue}
                      onChange={(e) => update("customVenue", e.target.value)}
                      placeholder="Venue Name, Address"
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                )}
              </FormSection>

              <FormSection icon={Users} title="Attendance">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                  <Field label="Actual Attendance">
                    <input
                      type="number"
                      style={st.input}
                      value={form.attendance}
                      onChange={(e) => update("attendance", e.target.value)}
                      placeholder="65"
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                  <Field label="RSVPs">
                    <input
                      type="number"
                      style={st.input}
                      value={form.rsvps}
                      onChange={(e) => update("rsvps", e.target.value)}
                      placeholder="90"
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                  <Field label="New Members">
                    <input
                      type="number"
                      style={st.input}
                      value={form.newMembers}
                      onChange={(e) => update("newMembers", e.target.value)}
                      placeholder="12"
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                </div>
              </FormSection>

              <FormSection icon={Award} title="Sponsors">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {SPONSOR_OPTIONS.map((name) => (
                    <button
                      key={name}
                      style={st.sponsorChip(form.sponsors.includes(name))}
                      onClick={() => toggleSponsor(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </FormSection>

              <FormSection icon={Mic} title="Speakers">
                {form.speakers.map((speaker, i) => (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 1fr auto",
                      gap: 8,
                      marginBottom: 8,
                      alignItems: "end",
                    }}
                  >
                    <Field label={i === 0 ? "Name" : ""}>
                      <input
                        style={st.input}
                        value={speaker.name}
                        onChange={(e) => updateSpeaker(i, "name", e.target.value)}
                        placeholder="Speaker name"
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                    </Field>
                    <Field label={i === 0 ? "Title" : ""}>
                      <input
                        style={st.input}
                        value={speaker.title}
                        onChange={(e) => updateSpeaker(i, "title", e.target.value)}
                        placeholder="Title/Company"
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                    </Field>
                    <Field label={i === 0 ? "Topic" : ""}>
                      <input
                        style={st.input}
                        value={speaker.topic}
                        onChange={(e) => updateSpeaker(i, "topic", e.target.value)}
                        placeholder="Topic"
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                    </Field>
                    {form.speakers.length > 1 && (
                      <button
                        onClick={() => removeSpeaker(i)}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          padding: 8,
                          marginBottom: 14,
                        }}
                      >
                        <X size={14} color="rgba(245,240,235,0.3)" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  style={st.secondaryBtn}
                  onClick={addSpeaker}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#E8913A";
                    e.currentTarget.style.color = "#E8913A";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                    e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                  }}
                >
                  <Plus size={14} /> Add Speaker
                </button>
              </FormSection>

              <FormSection icon={MessageSquareQuote} title="Quotes & Testimonials">
                {form.quotes.map((quote, i) => (
                  <div key={i} style={{ marginBottom: 12 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, marginBottom: 6 }}>
                      <textarea
                        style={{ ...st.input, minHeight: 60, resize: "vertical" }}
                        value={quote.text}
                        onChange={(e) => updateQuote(i, "text", e.target.value)}
                        placeholder="What they said..."
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                      {form.quotes.length > 1 && (
                        <button
                          onClick={() => removeQuote(i)}
                          style={{ background: "none", border: "none", cursor: "pointer", padding: 8, alignSelf: "start" }}
                        >
                          <X size={14} color="rgba(245,240,235,0.3)" />
                        </button>
                      )}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      <input
                        style={st.input}
                        value={quote.author}
                        onChange={(e) => updateQuote(i, "author", e.target.value)}
                        placeholder="Author name"
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                      <input
                        style={st.input}
                        value={quote.role}
                        onChange={(e) => updateQuote(i, "role", e.target.value)}
                        placeholder="Role (e.g., Attendee, Speaker)"
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                    </div>
                  </div>
                ))}
                <button
                  style={st.secondaryBtn}
                  onClick={addQuote}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#E8913A";
                    e.currentTarget.style.color = "#E8913A";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                    e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                  }}
                >
                  <Plus size={14} /> Add Quote
                </button>
              </FormSection>

              <FormSection icon={FileText} title="Outcomes & Notes">
                <Field label="Key Outcomes">
                  <textarea
                    style={{ ...st.input, minHeight: 80, resize: "vertical" }}
                    value={form.outcomes}
                    onChange={(e) => update("outcomes", e.target.value)}
                    placeholder="Connections made, projects started, skills taught, jobs discussed..."
                    onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                  />
                </Field>
                <Field label="Highlights">
                  <textarea
                    style={{ ...st.input, minHeight: 60, resize: "vertical" }}
                    value={form.highlights}
                    onChange={(e) => update("highlights", e.target.value)}
                    placeholder="Best moments, unexpected wins, notable discussions..."
                    onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                  />
                </Field>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <Field label="Challenges / Improvements">
                    <textarea
                      style={{ ...st.input, minHeight: 60, resize: "vertical" }}
                      value={form.challenges}
                      onChange={(e) => update("challenges", e.target.value)}
                      placeholder="What could be better next time?"
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                  <Field label="Next Steps">
                    <textarea
                      style={{ ...st.input, minHeight: 60, resize: "vertical" }}
                      value={form.nextSteps}
                      onChange={(e) => update("nextSteps", e.target.value)}
                      placeholder="Follow-ups, action items..."
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </Field>
                </div>
                <Field label="Social Media Reach (optional)">
                  <input
                    style={st.input}
                    value={form.socialReach}
                    onChange={(e) => update("socialReach", e.target.value)}
                    placeholder="e.g., 1,200 impressions on LinkedIn"
                    onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                  />
                </Field>
              </FormSection>
            </div>
          </div>
        )}

        {/* Preview Panel */}
        {(activeView === "preview" || activeView === "split") && (
          <div>
            <div
              style={{
                position: activeView === "split" ? "sticky" : "static",
                top: 24,
              }}
            >
              {/* Export buttons */}
              <div style={{ display: "flex", gap: 8, marginBottom: 16, justifyContent: "flex-end", flexWrap: "wrap" }}>
                <button
                  style={st.secondaryBtn}
                  onClick={copyReport}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#E8913A";
                    e.currentTarget.style.color = "#E8913A";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                    e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                  }}
                >
                  {copiedReport ? <Check size={14} /> : <Copy size={14} />}
                  {copiedReport ? "Copied" : "Copy Text"}
                </button>
                <button
                  style={st.primaryBtn}
                  onClick={handleExport}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {exported ? <Check size={14} /> : <Download size={14} />}
                  {exported ? "Exported" : "Export PDF"}
                </button>
              </div>

              {/* Branded Report Preview */}
              <div
                ref={previewRef}
                style={{
                  background: "#111111",
                  border: "1px solid rgba(245,240,235,0.06)",
                  borderRadius: 14,
                  overflow: "hidden",
                }}
              >
                {/* Report Header */}
                <div
                  style={{
                    background: "linear-gradient(135deg, rgba(232,145,58,0.15) 0%, rgba(232,145,58,0.03) 100%)",
                    padding: "40px 32px 32px",
                    borderBottom: "1px solid rgba(245,240,235,0.06)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      letterSpacing: 3,
                      textTransform: "uppercase",
                      color: "#E8913A",
                      marginBottom: 12,
                    }}
                  >
                    CODE & COFFEE PHILADELPHIA -- EVENT REPORT
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Instrument Serif', Georgia, serif",
                      fontSize: "clamp(24px, 3vw, 36px)",
                      fontWeight: 400,
                      fontStyle: "italic",
                      margin: "0 0 12px",
                    }}
                  >
                    {form.eventName || "Event Name"}
                  </h2>
                  <div style={{ display: "flex", gap: 20, flexWrap: "wrap", fontSize: 13, color: "rgba(245,240,235,0.6)" }}>
                    {form.date && (
                      <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <Calendar size={13} color="#E8913A" />
                        {new Date(form.date + "T00:00:00").toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    )}
                    {(form.startTime || form.endTime) && (
                      <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <Clock size={13} color="#E8913A" />
                        {form.startTime} - {form.endTime}
                      </span>
                    )}
                    {venueName && (
                      <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <MapPin size={13} color="#E8913A" />
                        {venueName}
                      </span>
                    )}
                  </div>
                  {form.eventType && (
                    <span
                      style={{
                        display: "inline-block",
                        marginTop: 12,
                        padding: "4px 12px",
                        borderRadius: 100,
                        background: "rgba(232,145,58,0.15)",
                        color: "#E8913A",
                        fontSize: 11,
                        fontFamily: "'Space Mono', monospace",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}
                    >
                      {form.eventType}
                    </span>
                  )}
                </div>

                {/* Stats Row */}
                {(form.attendance || form.rsvps || form.newMembers) && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
                      gap: 0,
                      borderBottom: "1px solid rgba(245,240,235,0.06)",
                    }}
                  >
                    {[
                      { n: form.attendance, l: "Attended" },
                      { n: form.rsvps, l: "RSVPs" },
                      { n: form.newMembers, l: "New Members" },
                      {
                        n: form.attendance && form.rsvps ? `${Math.round((parseInt(form.attendance) / parseInt(form.rsvps)) * 100)}%` : null,
                        l: "Show Rate",
                      },
                    ]
                      .filter((s) => s.n)
                      .map((stat, i) => (
                        <div
                          key={i}
                          style={{
                            textAlign: "center",
                            padding: "20px 16px",
                            borderRight: "1px solid rgba(245,240,235,0.04)",
                          }}
                        >
                          <div
                            style={{
                              fontFamily: "'Space Mono', monospace",
                              fontSize: 24,
                              fontWeight: 700,
                              color: "#E8913A",
                            }}
                          >
                            {stat.n}
                          </div>
                          <div
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              fontSize: 10,
                              fontWeight: 600,
                              textTransform: "uppercase",
                              color: "rgba(245,240,235,0.45)",
                              letterSpacing: 1,
                              marginTop: 4,
                            }}
                          >
                            {stat.l}
                          </div>
                        </div>
                      ))}
                  </div>
                )}

                <div style={{ padding: "24px 32px" }}>
                  {/* Sponsors */}
                  {form.sponsors.length > 0 && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        EVENT SPONSORS
                      </div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {form.sponsors.map((s) => (
                          <span
                            key={s}
                            style={{
                              padding: "6px 12px",
                              borderRadius: 8,
                              background: "rgba(245,240,235,0.04)",
                              border: "1px solid rgba(245,240,235,0.06)",
                              fontSize: 12,
                              color: "rgba(245,240,235,0.7)",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Speakers */}
                  {form.speakers.some((s) => s.name) && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        SPEAKERS
                      </div>
                      {form.speakers
                        .filter((s) => s.name)
                        .map((speaker, i) => (
                          <div key={i} style={{ marginBottom: 8 }}>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>{speaker.name}</span>
                            {speaker.title && (
                              <span style={{ fontSize: 13, color: "rgba(245,240,235,0.5)" }}>
                                {" "}
                                -- {speaker.title}
                              </span>
                            )}
                            {speaker.topic && (
                              <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", marginTop: 2 }}>
                                Topic: {speaker.topic}
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  )}

                  {/* Outcomes */}
                  {form.outcomes && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        KEY OUTCOMES
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.7)", margin: 0 }}>
                        {form.outcomes}
                      </p>
                    </div>
                  )}

                  {/* Highlights */}
                  {form.highlights && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        HIGHLIGHTS
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.7)", margin: 0 }}>
                        {form.highlights}
                      </p>
                    </div>
                  )}

                  {/* Quotes */}
                  {form.quotes.some((q) => q.text) && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        TESTIMONIALS
                      </div>
                      {form.quotes
                        .filter((q) => q.text)
                        .map((quote, i) => (
                          <div
                            key={i}
                            style={{
                              borderLeft: "2px solid #E8913A",
                              paddingLeft: 16,
                              marginBottom: 16,
                            }}
                          >
                            <p
                              style={{
                                fontStyle: "italic",
                                fontSize: 14,
                                lineHeight: 1.7,
                                color: "rgba(245,240,235,0.65)",
                                margin: "0 0 6px",
                              }}
                            >
                              "{quote.text}"
                            </p>
                            {quote.author && (
                              <div style={{ fontSize: 12, color: "rgba(245,240,235,0.45)" }}>
                                -- {quote.author}
                                {quote.role && `, ${quote.role}`}
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  )}

                  {/* Challenges */}
                  {form.challenges && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        AREAS FOR IMPROVEMENT
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.7)", margin: 0 }}>
                        {form.challenges}
                      </p>
                    </div>
                  )}

                  {/* Next Steps */}
                  {form.nextSteps && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        NEXT STEPS
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.7)", margin: 0 }}>
                        {form.nextSteps}
                      </p>
                    </div>
                  )}

                  {/* Social Reach */}
                  {form.socialReach && (
                    <div style={{ marginBottom: 24 }}>
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          letterSpacing: 3,
                          textTransform: "uppercase",
                          color: "#E8913A",
                          marginBottom: 10,
                        }}
                      >
                        SOCIAL MEDIA REACH
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.7)", margin: 0 }}>
                        {form.socialReach}
                      </p>
                    </div>
                  )}

                  {!hasContent && (
                    <div style={{ textAlign: "center", padding: "60px 24px", color: "rgba(245,240,235,0.25)" }}>
                      <FileText size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
                      <p style={{ fontSize: 15 }}>Start filling in the form to see your report build here.</p>
                      <p style={{ fontSize: 12 }}>The preview updates in real time as you type.</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div
                  style={{
                    padding: "16px 32px",
                    borderTop: "1px solid rgba(245,240,235,0.06)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: 11,
                    color: "rgba(245,240,235,0.25)",
                  }}
                >
                  <span>Code & Coffee Philadelphia -- codephilly.com</span>
                  <span>
                    Generated{" "}
                    {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        ::placeholder { color: rgba(245,240,235,0.25); }
        select option { background: #111111; color: #F5F0EB; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: rgba(232,145,58,0.3); border-radius: 3px; }
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator {
          filter: invert(0.5);
        }
      `}</style>
    </div>
  );
}
