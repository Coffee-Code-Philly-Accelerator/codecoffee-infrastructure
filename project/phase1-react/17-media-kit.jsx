import { useState, useEffect, useRef } from "react";
import {
  Download,
  Mail,
  ExternalLink,
  Copy,
  Check,
  Camera,
  Users,
  Globe,
  FileText,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const PRESS_MENTIONS = [
  {
    outlet: "Technical.ly",
    date: "February 12, 2026",
    headline: "Tony Siu shares how he built Code and Coffee Philadelphia into a 3,500-member tech meetup",
    url: "#",
    tier: "Feature Story",
  },
  {
    outlet: "Tech Times",
    date: "February 12, 2026",
    headline: "Code & Coffee Philadelphia's Mission: Revive Community-Driven Learning and Strengthen the City's Tech Culture",
    url: "#",
    tier: "Feature Story",
  },
  {
    outlet: "International Business Times",
    date: "January 29, 2026",
    headline: "Tony Siu: AI engineering visionary and community builder reshaping Philadelphia's tech landscape",
    url: "#",
    tier: "Profile",
  },
  {
    outlet: "Technical.ly",
    date: "September 2025",
    headline: "10 tech meetup groups in Philadelphia",
    url: "#",
    tier: "Listicle",
  },
  {
    outlet: "Rolling Out",
    date: "March 2025",
    headline: "Philly's 10 hottest tech events you can't miss in 2025",
    url: "#",
    tier: "Listicle",
  },
];

const LEADERSHIP = [
  {
    name: "Tony Siu",
    role: "Founder",
    bio: "Tony left Hong Kong during the 2019 political unrest, taught himself to code through coffee shop meetups in Taiwan, and led computer vision research at Google University Research before moving to Philadelphia via Temple University. He founded Code & Coffee Philadelphia in 2024 and currently serves as founding CV & animations engineer at Variant Inc Labs (a16z Speedrun SR005 cohort). Tony built a 3,500+ member tech community without a high school diploma -- after overcoming debilitating spine issues as a teenager. His story is proof that passion and persistence outweigh credentials.",
    highlight: "Ex-Google Research, a16z Speedrun, Self-taught engineer",
    quote: "Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less.",
  },
  {
    name: "Nolan Makatche",
    role: "Community Programming Lead",
    bio: "Pennovation Center community partner who went from solo basement builder to leading programming for 3,000+ engineers. Nolan manages the Code & Coffee relationship with UPenn's Pennovation Center and coordinates Founder Friday Startup Coworking and the Philly Founder Pitch Competition.",
    highlight: "Pennovation Center Partner, Founder Events Lead",
    quote: "Code and Coffee took me from a basement solo builder to leading a community of 3,000 engineers.",
  },
  {
    name: "Derek Meegan",
    role: "Co-Organizer",
    bio: "Career transformation story: joined Code & Coffee, became a co-organizer, hosted virtual events, and parlayed the experience into a role at one of the fastest-growing startups in San Francisco. Derek helps run community events and mentors new members on career development.",
    highlight: "Now at top SF startup, Career transformation advocate",
    quote: "Code and Coffee Philadelphia is responsible for transforming my career.",
  },
  {
    name: "Chris Crimi",
    role: "Co-Organizer, Pitch Competition Lead",
    bio: "Former solopreneur who found his community at Code & Coffee. Chris helped launch the inaugural Philly Founder Pitch Competition at Pennovation Center and brings a CFA background to the organization's financial strategy and sponsor relationships.",
    highlight: "CFA, Pitch Competition Architect, Finance Lead",
    quote: "Code & Coffee has given me agency to help the Philadelphia startup community.",
  },
];

const BRAND_COLORS = [
  { name: "Obsidian Black", hex: "#0A0A0A", usage: "Primary background" },
  { name: "Warm Ivory", hex: "#F5F0EB", usage: "Primary text" },
  { name: "Ember Orange", hex: "#E8913A", usage: "Primary accent, CTAs" },
  { name: "Deep Ember", hex: "#C4722C", usage: "Hover states" },
  { name: "Card Dark", hex: "#111111", usage: "Card backgrounds" },
];

export default function MediaKit() {
  const [copiedColor, setCopiedColor] = useState(null);
  const [formData, setFormData] = useState({ name: "", outlet: "", email: "", type: "interview", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.08 }
    );
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  const copyColor = (hex) => {
    navigator.clipboard?.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  const animatedSection = (id, children) => (
    <div
      ref={(el) => (sectionRefs.current[id] = el)}
      style={{
        opacity: 0,
        transform: "translateY(32px)",
        transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );

  const s = {
    page: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    section: { maxWidth: 1200, margin: "0 auto", padding: "60px 24px" },
    sectionLabel: {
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
      margin: "0 0 20px",
    },
    card: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      padding: 24,
      transition: "all 0.3s ease",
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
      padding: "12px 24px",
      color: "rgba(245,240,235,0.5)",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      fontSize: 13,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
    },
    statNumber: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 28,
      fontWeight: 700,
      color: "#E8913A",
      display: "block",
    },
    statLabel: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 11,
      fontWeight: 600,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      letterSpacing: 1,
      marginTop: 6,
      display: "block",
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
  };

  return (
    <div style={s.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <div
        style={{
          padding: "100px 24px 60px",
          maxWidth: 1200,
          margin: "0 auto",
          textAlign: "center",
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)",
        }}
      >
        <span style={s.sectionLabel}>PRESS & MEDIA KIT</span>
        <h1
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: "clamp(36px, 6vw, 64px)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.08,
            margin: "0 0 20px",
          }}
        >
          Code & Coffee Philadelphia
        </h1>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.7,
            color: "rgba(245,240,235,0.6)",
            maxWidth: 680,
            margin: "0 auto 40px",
          }}
        >
          Philadelphia's fastest-growing tech community. 3,500+ members. 217+ events.
          Backed by Google, Anthropic, and UPenn. This kit has everything you need to
          cover our story.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            style={s.primaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <Download size={16} />
            Download Full Kit
          </button>
          <button
            style={s.secondaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
              e.currentTarget.style.color = "#E8913A";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
              e.currentTarget.style.color = "rgba(245,240,235,0.5)";
            }}
          >
            <Mail size={16} />
            Media Inquiry
          </button>
        </div>
      </div>

      {/* Quick Nav */}
      <div style={{ ...s.section, paddingTop: 0, paddingBottom: 40 }}>
        <div
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            paddingBottom: 8,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {["Overview", "Key Stats", "Leadership", "Photos", "Press", "Brand Assets", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              style={{
                padding: "8px 16px",
                borderRadius: 100,
                border: "1px solid rgba(245,240,235,0.08)",
                color: "rgba(245,240,235,0.5)",
                textDecoration: "none",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 1,
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#E8913A";
                e.currentTarget.style.color = "#E8913A";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(245,240,235,0.08)";
                e.currentTarget.style.color = "rgba(245,240,235,0.5)";
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* Overview */}
      <div id="overview" style={s.section}>
        {animatedSection("overview",
          <>
            <span style={s.sectionLabel}>ABOUT THE ORGANIZATION</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
              <div>
                <h2 style={s.h2}>Where Philadelphia Builds</h2>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: "rgba(245,240,235,0.7)", margin: "0 0 20px" }}>
                  Code & Coffee Philadelphia is the city's largest community-driven tech organization, founded in
                  2024 by Tony Siu. What started as Saturday morning code sessions at a Turkish coffee shop has
                  grown into a 3,500+ member ecosystem with 12+ recurring event formats every week -- from AI
                  workshops powered by Anthropic to startup pitch competitions at UPenn's $37.5 million Pennovation
                  Center. We grew faster than any comparable tech community in Philadelphia history.
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: "rgba(245,240,235,0.7)", margin: "0 0 20px" }}>
                  We operate as the connective tissue of Philadelphia's tech scene: developers meet their co-founders
                  here, career changers land their first jobs, and solo builders find their community. With 217+
                  events and a 4.7-star rating across 362 reviews, our programming spans technical workshops (Claude
                  Code Saturdays, LeetCode Wednesdays), research groups (AI Paper Discussions, Diffusion Reading
                  Group), and entrepreneurship (Founder Friday, Pitch Competitions).
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 24 }}>
                  {["Community-Driven", "AI-Forward", "Startup-Integrated", "Free & Accessible"].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 100,
                        background: "rgba(232,145,58,0.1)",
                        color: "#E8913A",
                        fontSize: 11,
                        fontFamily: "'Space Mono', monospace",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ ...s.card, marginBottom: 16 }}>
                  <span style={{ ...s.sectionLabel, fontSize: 10, marginBottom: 12 }}>QUICK FACTS</span>
                  {[
                    { label: "Founded", value: "2024 by Tony Siu" },
                    { label: "Legal Status", value: "501(c)(3) via The Hack Foundation" },
                    { label: "EIN", value: "81-2908499" },
                    { label: "Home Venue", value: "The Turkish Brew, N. 7th St" },
                    { label: "Major Venue", value: "Pennovation Center (UPenn)" },
                    { label: "Event Frequency", value: "12+ formats weekly/monthly" },
                    { label: "National Network", value: "40+ cities, 35,000+ members" },
                    { label: "Tagline", value: '"Your Space to Build & Brew"' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "10px 0",
                        borderBottom: i < 7 ? "1px solid rgba(245,240,235,0.04)" : "none",
                      }}
                    >
                      <span style={{ fontSize: 13, color: "rgba(245,240,235,0.45)" }}>{item.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, textAlign: "right" }}>{item.value}</span>
                    </div>
                  ))}
                </div>
                <div style={{ ...s.card }}>
                  <span style={{ ...s.sectionLabel, fontSize: 10, marginBottom: 12 }}>KEY SPONSORS</span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Google", "Anthropic", "Pinecone", "Ben Franklin Tech Partners", "Pennovation (UPenn)", "The Turkish Brew"].map(
                      (sponsor) => (
                        <span
                          key={sponsor}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 8,
                            background: "rgba(245,240,235,0.04)",
                            border: "1px solid rgba(245,240,235,0.06)",
                            fontSize: 12,
                            color: "rgba(245,240,235,0.7)",
                          }}
                        >
                          {sponsor}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Key Stats */}
      <div id="key-stats" style={{ ...s.section, background: "rgba(232,145,58,0.02)" }}>
        {animatedSection("stats",
          <>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <span style={s.sectionLabel}>BY THE NUMBERS</span>
              <h2 style={{ ...s.h2, textAlign: "center" }}>Key Statistics</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
              {[
                { n: "3,500+", l: "COMMUNITY MEMBERS", sub: "Meetup platform" },
                { n: "217+", l: "EVENTS HOSTED", sub: "In under 2 years" },
                { n: "4.7/5.0", l: "MEMBER RATING", sub: "362 reviews" },
                { n: "12+", l: "EVENT FORMATS", sub: "Weekly/monthly" },
                { n: "12", l: "SPONSORS", sub: "Including Google & Anthropic" },
                { n: "5", l: "PRESS FEATURES", sub: "In 12 months" },
                { n: "11", l: "DOCUMENTED OUTCOMES", sub: "Jobs, companies, skills" },
                { n: "277", l: "PITCH COMP RSVPS", sub: "Largest single event" },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{ ...s.card, textAlign: "center" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <span style={s.statNumber}>{stat.n}</span>
                  <span style={s.statLabel}>{stat.l}</span>
                  <span style={{ fontSize: 11, color: "rgba(245,240,235,0.3)", display: "block", marginTop: 4 }}>
                    {stat.sub}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Leadership */}
      <div id="leadership" style={s.section}>
        {animatedSection("leadership",
          <>
            <span style={s.sectionLabel}>LEADERSHIP</span>
            <h2 style={s.h2}>Meet the Team</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
              {LEADERSHIP.map((person, i) => (
                <div
                  key={i}
                  style={s.card}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, rgba(232,145,58,0.25), rgba(232,145,58,0.05))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "'Instrument Serif', Georgia, serif",
                        fontSize: 28,
                        color: "#E8913A",
                        flexShrink: 0,
                      }}
                    >
                      {person.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Instrument Serif', Georgia, serif",
                          fontSize: 22,
                          fontWeight: 400,
                          margin: 0,
                        }}
                      >
                        {person.name}
                      </h3>
                      <div style={{ fontSize: 13, color: "#E8913A", marginTop: 2 }}>{person.role}</div>
                      <div style={{ fontSize: 11, color: "rgba(245,240,235,0.4)", marginTop: 2 }}>{person.highlight}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,235,0.65)", margin: "0 0 16px" }}>
                    {person.bio}
                  </p>
                  <div
                    style={{
                      borderLeft: "2px solid #E8913A",
                      paddingLeft: 16,
                      fontStyle: "italic",
                      fontSize: 13,
                      lineHeight: 1.6,
                      color: "rgba(245,240,235,0.5)",
                    }}
                  >
                    "{person.quote}"
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Photo Gallery */}
      <div id="photos" style={{ ...s.section, background: "rgba(232,145,58,0.02)" }}>
        {animatedSection("photos",
          <>
            <span style={s.sectionLabel}>PHOTO GALLERY</span>
            <h2 style={s.h2}>Visual Assets</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.55)", marginBottom: 32 }}>
              High-resolution photos available for editorial use. Contact us for additional imagery.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {[
                { label: "Saturday Meetup at Turkish Brew", desc: "Weekly community coding session, 60+ attendees" },
                { label: "Pitch Competition at Pennovation", desc: "277 RSVPs, 14 startups, January 2026" },
                { label: "Claude Code Saturday Workshop", desc: "Hands-on AI coding with Anthropic partnership" },
                { label: "Founder Friday Coworking", desc: "All-day startup coworking at Pennovation Center" },
                { label: "Community Group Photo", desc: "100+ members at special event" },
                { label: "Tony Siu Speaking", desc: "Founder headshot and speaking engagements" },
              ].map((photo, i) => (
                <div
                  key={i}
                  style={{
                    ...s.card,
                    padding: 0,
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div
                    style={{
                      height: 180,
                      background: `linear-gradient(135deg, rgba(232,145,58,${0.06 + i * 0.02}), rgba(17,17,17,0.9))`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Camera size={32} color="rgba(232,145,58,0.3)" />
                  </div>
                  <div style={{ padding: "16px 20px" }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{photo.label}</div>
                    <div style={{ fontSize: 12, color: "rgba(245,240,235,0.45)" }}>{photo.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 32 }}>
              <button
                style={s.secondaryBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#E8913A";
                  e.currentTarget.style.color = "#E8913A";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                  e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                }}
              >
                <Download size={14} />
                Download All Photos (ZIP)
              </button>
            </div>
          </>
        )}
      </div>

      {/* Press Mentions */}
      <div id="press" style={s.section}>
        {animatedSection("press",
          <>
            <span style={s.sectionLabel}>PRESS COVERAGE</span>
            <h2 style={s.h2}>In the News</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {PRESS_MENTIONS.map((article, i) => (
                <a
                  key={i}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...s.card,
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    alignItems: "center",
                    gap: 16,
                    textDecoration: "none",
                    color: "inherit",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                      <span
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#E8913A",
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        {article.outlet}
                      </span>
                      <span style={{ fontSize: 12, color: "rgba(245,240,235,0.3)" }}>{article.date}</span>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: 100,
                          background: "rgba(245,240,235,0.04)",
                          fontSize: 10,
                          color: "rgba(245,240,235,0.4)",
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        {article.tier}
                      </span>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.5 }}>{article.headline}</div>
                  </div>
                  <ArrowUpRight size={18} color="rgba(245,240,235,0.25)" />
                </a>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Brand Assets */}
      <div id="brand-assets" style={{ ...s.section, background: "rgba(232,145,58,0.02)" }}>
        {animatedSection("brand",
          <>
            <span style={s.sectionLabel}>BRAND ASSETS</span>
            <h2 style={s.h2}>Brand Guidelines</h2>

            {/* Colors */}
            <div style={{ marginBottom: 48 }}>
              <h3
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 22,
                  fontWeight: 400,
                  marginBottom: 20,
                }}
              >
                Color Palette
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
                {BRAND_COLORS.map((color) => (
                  <div
                    key={color.hex}
                    style={{ ...s.card, cursor: "pointer", padding: 0, overflow: "hidden" }}
                    onClick={() => copyColor(color.hex)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    }}
                  >
                    <div
                      style={{
                        height: 80,
                        background: color.hex,
                        border: color.hex === "#0A0A0A" ? "1px solid rgba(245,240,235,0.1)" : "none",
                        borderBottom: "none",
                      }}
                    />
                    <div style={{ padding: "14px 16px" }}>
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{color.name}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "rgba(245,240,235,0.45)" }}>
                          {color.hex}
                        </span>
                        {copiedColor === color.hex ? (
                          <Check size={14} color="#4CAF50" />
                        ) : (
                          <Copy size={14} color="rgba(245,240,235,0.25)" />
                        )}
                      </div>
                      <div style={{ fontSize: 11, color: "rgba(245,240,235,0.3)", marginTop: 4 }}>{color.usage}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div style={{ marginBottom: 48 }}>
              <h3
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 22,
                  fontWeight: 400,
                  marginBottom: 20,
                }}
              >
                Typography
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                {[
                  {
                    name: "Instrument Serif",
                    usage: "Headlines & display text",
                    sample: "Your Space to Build & Brew",
                    font: "'Instrument Serif', Georgia, serif",
                    style: "italic",
                    size: 32,
                  },
                  {
                    name: "DM Sans",
                    usage: "Body text & UI elements",
                    sample: "Where developers, designers, and tech enthusiasts come together.",
                    font: "'DM Sans', sans-serif",
                    style: "normal",
                    size: 16,
                  },
                  {
                    name: "Space Mono",
                    usage: "Labels, stats & code",
                    sample: "3,500+ MEMBERS // 204+ EVENTS",
                    font: "'Space Mono', monospace",
                    style: "normal",
                    size: 14,
                  },
                ].map((type, i) => (
                  <div key={i} style={s.card}>
                    <span style={{ ...s.sectionLabel, fontSize: 10, marginBottom: 8 }}>{type.usage}</span>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>{type.name}</div>
                    <div
                      style={{
                        fontFamily: type.font,
                        fontSize: type.size,
                        fontStyle: type.style,
                        color: "rgba(245,240,235,0.8)",
                        lineHeight: 1.4,
                      }}
                    >
                      {type.sample}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Logo */}
            <div>
              <h3
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 22,
                  fontWeight: 400,
                  marginBottom: 20,
                }}
              >
                Logo & Marks
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
                {[
                  { label: "Primary Logo (Dark BG)", bg: "#0A0A0A", border: true },
                  { label: "Primary Logo (Light BG)", bg: "#F5F0EB", border: false },
                  { label: "Icon Mark", bg: "#111111", border: true },
                ].map((variant, i) => (
                  <div
                    key={i}
                    style={{
                      ...s.card,
                      padding: 0,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: 140,
                        background: variant.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: variant.border ? "1px solid rgba(245,240,235,0.08)" : "none",
                        borderRadius: "13px 13px 0 0",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Instrument Serif', Georgia, serif",
                          fontSize: 20,
                          fontStyle: "italic",
                          color: variant.bg === "#F5F0EB" ? "#0A0A0A" : "#F5F0EB",
                        }}
                      >
                        Code & Coffee
                      </span>
                    </div>
                    <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13 }}>{variant.label}</span>
                      <Download size={14} color="rgba(245,240,235,0.35)" style={{ cursor: "pointer" }} />
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  ...s.card,
                  marginTop: 16,
                  padding: "20px 24px",
                }}
              >
                <span style={{ ...s.sectionLabel, fontSize: 10, marginBottom: 8 }}>USAGE GUIDELINES</span>
                <ul style={{ fontSize: 13, lineHeight: 2, color: "rgba(245,240,235,0.6)", paddingLeft: 16, margin: 0 }}>
                  <li>Always maintain clear space around the logo equal to the height of the "C" letterform</li>
                  <li>Never stretch, rotate, or alter logo proportions</li>
                  <li>Use the dark background version on backgrounds darker than #333333</li>
                  <li>Minimum display size: 120px wide for digital, 1 inch for print</li>
                  <li>When referencing: "Code & Coffee Philadelphia" (full) or "C&C Philly" (abbreviated)</li>
                </ul>
              </div>

              {/* Boilerplate */}
              <div
                style={{
                  ...s.card,
                  marginTop: 16,
                  padding: "20px 24px",
                }}
              >
                <span style={{ ...s.sectionLabel, fontSize: 10, marginBottom: 8 }}>PRESS BOILERPLATE (COPY & PASTE)</span>
                <p style={{ fontSize: 13, lineHeight: 1.8, color: "rgba(245,240,235,0.65)", margin: "0 0 12px" }}>
                  Code & Coffee Philadelphia is the city's largest community-driven tech organization, with 3,500+ members,
                  217+ events, and a 4.7-star member rating. Founded in 2024 by Tony Siu, the community runs 12+ weekly and
                  monthly programming formats -- from AI workshops with Anthropic to startup pitch competitions at UPenn's
                  Pennovation Center. Backed by Google, Anthropic, Pinecone, and Ben Franklin Technology Partners, Code & Coffee
                  is the largest chapter in the national Code & Coffee network (40+ cities, 35,000+ members). The community
                  operates as a 501(c)(3) through The Hack Foundation and is pursuing independent nonprofit status. For more
                  information, visit codephiladelphia.com.
                </p>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText("Code & Coffee Philadelphia is the city's largest community-driven tech organization, with 3,500+ members, 217+ events, and a 4.7-star member rating. Founded in 2024 by Tony Siu, the community runs 12+ weekly and monthly programming formats -- from AI workshops with Anthropic to startup pitch competitions at UPenn's Pennovation Center. Backed by Google, Anthropic, Pinecone, and Ben Franklin Technology Partners, Code & Coffee is the largest chapter in the national Code & Coffee network (40+ cities, 35,000+ members). The community operates as a 501(c)(3) through The Hack Foundation and is pursuing independent nonprofit status. For more information, visit codephiladelphia.com.");
                  }}
                  style={{
                    ...s.secondaryBtn,
                    padding: "8px 16px",
                    fontSize: 11,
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
                  <Copy size={12} /> Copy Boilerplate
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Media Inquiry Form */}
      <div id="contact" style={s.section}>
        {animatedSection("contact",
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 40 }}>
              <div>
                <span style={s.sectionLabel}>MEDIA INQUIRIES</span>
                <h2 style={s.h2}>Get in Touch</h2>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(245,240,235,0.6)", marginBottom: 32 }}>
                  We welcome interview requests, partnership inquiries, and story ideas. Our team typically
                  responds within 24 hours.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { icon: Mail, label: "press@codephilly.com", sub: "Media inquiries" },
                    { icon: Globe, label: "codephiladelphia.com", sub: "Official website" },
                    { icon: MapPin, label: "Philadelphia, PA", sub: "The Turkish Brew, 1444 N. 7th St" },
                    { icon: Users, label: "@philly_codes", sub: "Instagram" },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            background: "rgba(232,145,58,0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={18} color="#E8913A" />
                        </div>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                          <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)" }}>{item.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={s.card}>
                <form onSubmit={handleSubmit}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                    <div>
                      <label style={{ fontSize: 11, color: "rgba(245,240,235,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, display: "block" }}>
                        Your Name
                      </label>
                      <input
                        style={s.input}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Jane Smith"
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: 11, color: "rgba(245,240,235,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, display: "block" }}>
                        Outlet / Organization
                      </label>
                      <input
                        style={s.input}
                        value={formData.outlet}
                        onChange={(e) => setFormData({ ...formData, outlet: e.target.value })}
                        placeholder="Technical.ly"
                        onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                      />
                    </div>
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontSize: 11, color: "rgba(245,240,235,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, display: "block" }}>
                      Email
                    </label>
                    <input
                      type="email"
                      style={s.input}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@publication.com"
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontSize: 11, color: "rgba(245,240,235,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, display: "block" }}>
                      Inquiry Type
                    </label>
                    <select
                      style={{ ...s.input, cursor: "pointer", appearance: "none" }}
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="interview" style={{ background: "#111111" }}>Interview Request</option>
                      <option value="feature" style={{ background: "#111111" }}>Feature Story</option>
                      <option value="podcast" style={{ background: "#111111" }}>Podcast Guest</option>
                      <option value="partnership" style={{ background: "#111111" }}>Media Partnership</option>
                      <option value="assets" style={{ background: "#111111" }}>Photo/Asset Request</option>
                      <option value="other" style={{ background: "#111111" }}>Other</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ fontSize: 11, color: "rgba(245,240,235,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, display: "block" }}>
                      Message
                    </label>
                    <textarea
                      style={{ ...s.input, minHeight: 100, resize: "vertical" }}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your story angle or request..."
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{ ...s.primaryBtn, width: "100%", justifyContent: "center" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {formSubmitted ? (
                      <>
                        <Check size={16} /> Sent Successfully
                      </>
                    ) : (
                      <>
                        <Mail size={16} /> Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Download Kit */}
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
          padding: "60px 24px 100px",
          textAlign: "center",
        }}
      >
        {animatedSection("download",
          <div
            style={{
              background: "linear-gradient(135deg, rgba(232,145,58,0.12) 0%, rgba(232,145,58,0.03) 100%)",
              border: "1px solid rgba(232,145,58,0.2)",
              borderRadius: 14,
              padding: "48px 32px",
            }}
          >
            <FileText size={32} color="#E8913A" style={{ marginBottom: 16 }} />
            <h2 style={{ ...s.h2, textAlign: "center" }}>Download the Complete Kit</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.55)", marginBottom: 32, lineHeight: 1.7 }}>
              Includes: organization overview, fact sheet, leadership bios, brand guidelines,
              high-resolution logos (SVG, PNG), photo gallery, and boilerplate text.
            </p>
            <button
              style={s.primaryBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <Download size={16} />
              Download Media Kit (ZIP)
            </button>
            <div style={{ fontSize: 11, color: "rgba(245,240,235,0.3)", marginTop: 16 }}>
              Last updated February 2026 -- PDF + assets, ~12MB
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
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
