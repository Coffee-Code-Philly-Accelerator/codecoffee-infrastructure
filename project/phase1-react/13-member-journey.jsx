import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Briefcase,
  Code,
  Rocket,
  RefreshCw,
  ChevronRight,
  MapPin,
  CheckCircle,
  Brain,
} from "lucide-react";

const JOURNEYS = [
  {
    id: "career-changer",
    title: "Career Changer",
    subtitle: "From curious beginner to employed developer",
    icon: Briefcase,
    color: "#E8913A",
    duration: "3-9 months",
    steps: [
      {
        label: "First Meetup",
        event: "The OG Code & Coffee Meetup",
        venue: "Turkish Brew, Saturdays 1pm",
        description:
          "Walk in with curiosity, leave with a laptop open and new connections. The Saturday meetup is the starting point for hundreds of career changers.",
        milestone: "Community entry",
      },
      {
        label: "Skill Building",
        event: "LeetCode Wednesdays + Claude Code Saturdays",
        venue: "Online & Turkish Brew",
        description:
          "Biweekly coding challenges sharpen problem-solving. Claude Code Saturdays teach AI-assisted development, the fastest path from beginner to builder.",
        milestone: "Technical foundation",
      },
      {
        label: "Build & Compete",
        event: "Hackathons & Debug Sessions",
        venue: "Various venues",
        description:
          "Compete in hackathons alongside experienced developers. Debug & Decaf sessions at Char & Stave Cafe provide late-night pair programming with mentors.",
        milestone: "Portfolio projects",
      },
      {
        label: "Job Landed",
        event: "Network + Employer Connections",
        venue: "Through community",
        description:
          "Your portfolio, skills, and network converge. SaaS Talent partnership and community referrals connect you directly to hiring teams.",
        milestone: "Employment",
      },
    ],
    successStory: {
      name: "Raphael Namberd",
      quote:
        "Through regular meetups and hackathons, I connected with developers across Philadelphia, learned by building alongside others, and pushed myself to improve my craft. One of the most impactful experiences was competing in a hackathon with fellow members, where we placed second. This opportunity ultimately helped me land a full-time job.",
      tag: "Hackathon to Hired",
    },
    stats: [
      { num: "4", label: "Jobs documented" },
      { num: "6mo", label: "Avg timeline" },
      { num: "204+", label: "Events available" },
    ],
  },
  {
    id: "junior-dev",
    title: "Junior Developer",
    subtitle: "From bootcamp grad to confident builder",
    icon: Code,
    color: "#E8913A",
    duration: "2-6 months",
    steps: [
      {
        label: "Join Community",
        event: "The OG Code & Coffee Meetup",
        venue: "Turkish Brew, Saturdays 1pm",
        description:
          "Find your people. The Saturday meetup is where junior devs discover that everyone started somewhere, and the community is here to accelerate the journey.",
        milestone: "Community entry",
      },
      {
        label: "AI Upskill",
        event: "Claude Code Saturdays",
        venue: "Turkish Brew",
        description:
          "Learn to code with AI assistance from day one. Anthropic-partnered workshops teach Claude Code, the tool that turns junior devs into 10x contributors.",
        milestone: "AI development skills",
      },
      {
        label: "Debug & Pair",
        event: "Debug & Decaf + HackerHouse Nights",
        venue: "Char & Stave Cafe, Ardmore / Foundry",
        description:
          "Late-evening debugging sessions with senior mentors. HackerHouse Coding Night at Foundry connects you to the startup ecosystem.",
        milestone: "Problem-solving confidence",
      },
      {
        label: "Level Up",
        event: "Ongoing community engagement",
        venue: "All formats",
        description:
          "Your GitHub gets greener, your pull requests get cleaner, and your network opens doors. Host events, mentor newcomers, level up your career.",
        milestone: "Career growth",
      },
    ],
    successStory: {
      name: "Jack Ciafardo",
      quote:
        "It's a great space to collaborate, stay focused, and work alongside other like-minded people -- whether you're just learning to code, building a startup idea, or simply want a productive place to work. Through Code & Coffee, I've made great connections and even had the opportunity to help host events at my workplace.",
      tag: "Community Leader",
    },
    stats: [
      { num: "12+", label: "Weekly formats" },
      { num: "3,500+", label: "Network size" },
      { num: "4.7", label: "Satisfaction" },
    ],
  },
  {
    id: "startup-founder",
    title: "Startup Founder",
    subtitle: "From solo builder to funded company",
    icon: Rocket,
    color: "#E8913A",
    duration: "3-12 months",
    steps: [
      {
        label: "Founder Fridays",
        event: "Founder Friday Startup Coworking",
        venue: "Pennovation Center, 10am-6pm",
        description:
          "All-day coworking at UPenn's $37.5M innovation hub alongside 70+ companies. Find co-founders, advisors, and your first customers.",
        milestone: "Ecosystem entry",
      },
      {
        label: "Pitch & Test",
        event: "Philly Founder Pitch Competition",
        venue: "Pennovation Center",
        description:
          "Pitch to judges from Ben Franklin Tech Partners, Wharton, Microsoft, and LBC Small Cap. 277 RSVPs at the inaugural event. Real feedback, real connections.",
        milestone: "Market validation",
      },
      {
        label: "Demo Day",
        event: "Founder Demo Day",
        venue: "Pennovation Center",
        description:
          "Showcase your product to investors, press, and the broader Philadelphia tech ecosystem. Google, Anthropic, and One Six One Ventures in the room.",
        milestone: "Investor exposure",
      },
      {
        label: "Growth",
        event: "Ongoing network + investor connections",
        venue: "Through community",
        description:
          "Leverage Ben Franklin's $5B+ economic impact network, One Six One Ventures, and the most active developer community in Philadelphia to grow.",
        milestone: "Funding & traction",
      },
    ],
    successStory: {
      name: "Oleh Savchuk",
      quote:
        "Code & Coffee Philly has been instrumental in connecting me with the local startup ecosystem during the early stages of building Prepin.ai. Events like their pitch competitions have given me real opportunities to test my ideas, get feedback from fellow entrepreneurs, and build relationships that directly impact my business development -- it's become part of my go-to-market strategy as a solo founder.",
      tag: "Startup Founder, Prepin.ai",
    },
    stats: [
      { num: "4", label: "Companies started" },
      { num: "277", label: "Pitch comp RSVPs" },
      { num: "14", label: "Startups pitched" },
    ],
  },
  {
    id: "senior-engineer",
    title: "Senior Engineer",
    subtitle: "From individual contributor to thought leader",
    icon: Brain,
    color: "#E8913A",
    duration: "Ongoing",
    steps: [
      {
        label: "Research Deep-Dives",
        event: "AI Paper Discussion Sessions",
        venue: "Discord / In-person (biweekly)",
        description:
          "Biweekly deep-dives into cutting-edge AI research papers. Diffusion models, transformer architectures, and emerging ML techniques with peers who read the papers.",
        milestone: "Intellectual community",
      },
      {
        label: "Mentoring",
        event: "Workshops, Debug & Decaf, OG Meetup",
        venue: "Multiple venues",
        description:
          "Guide career changers and junior devs through code reviews, pair programming, and career advice. Mentoring sharpens your own thinking while building the community.",
        milestone: "Community impact",
      },
      {
        label: "Thought Leadership",
        event: "Speaking, hosting, organizing",
        venue: "Turkish Brew, Pennovation, online",
        description:
          "Host events at your workplace, give talks, lead paper discussions. Position yourself as a voice in Philadelphia's $92 billion tech ecosystem.",
        milestone: "Industry visibility",
      },
      {
        label: "Ecosystem Shaping",
        event: "Ongoing leadership",
        venue: "Across community",
        description:
          "Shape the technical direction of Philadelphia's most active developer community. Connect with Google, Anthropic, and Ben Franklin leadership.",
        milestone: "Ecosystem influence",
      },
    ],
    successStory: {
      name: "Drew Garraway",
      quote:
        "Code & Coffee Philly put me in a room with people who actually know what they're talking about. As someone who came up through strategy and design, being around builders changed how I think about tradeoffs and what's worth building. The conversations are direct, opinionated, and honest -- people care about the build, not the posturing.",
      tag: "Skills Leveled Up",
    },
    stats: [
      { num: "15", label: "Active organizers" },
      { num: "12+", label: "Event formats" },
      { num: "5", label: "Press features" },
    ],
  },
  {
    id: "career-returner",
    title: "Career Returner",
    subtitle: "From extended absence to re-employment",
    icon: RefreshCw,
    color: "#E8913A",
    duration: "3-9 months",
    steps: [
      {
        label: "Reconnect",
        event: "The OG Code & Coffee Meetup",
        venue: "Turkish Brew, Saturdays 1pm",
        description:
          "After months or years away from tech, the Saturday meetup is the gentlest re-entry point. No judgment, no gatekeeping. Bring your laptop and curiosity.",
        milestone: "Community re-entry",
      },
      {
        label: "Catch Up on AI",
        event: "Claude Code Saturdays + AI Paper Sessions",
        venue: "Turkish Brew / Discord",
        description:
          "The AI landscape exploded while you were away. Structured workshops bring you up to speed on Claude Code, LLMs, and AI-assisted development in weeks, not months.",
        milestone: "AI literacy",
      },
      {
        label: "Rebuild Portfolio",
        event: "Hackathons + Coding on Localhost",
        venue: "Localhost Game Lounge / Various",
        description:
          "Build new portfolio projects alongside other developers. Sunday sessions at Localhost provide a relaxed environment to ship code and rebuild confidence.",
        milestone: "Updated portfolio",
      },
      {
        label: "Re-Employment",
        event: "Network + Career Support",
        venue: "Through community",
        description:
          "Resume reviews, mock interviews, and direct introductions to hiring managers through SaaS Talent and the Code & Coffee employer network.",
        milestone: "Back in the workforce",
      },
    ],
    successStory: {
      name: "Jason Cox",
      quote:
        "I took a 2-year sabbatical from tech due to overwork. As I'm ramping up, relearning, and this whole AI thing exploded while I was AFK, it has been extremely rewarding to be a participant here. AI training, job hunting help, and entrepreneurial funding resources are something that the current tech scene is missing.",
      tag: "15-Year Dev, Career Comeback",
    },
    stats: [
      { num: "15yr", label: "Longest returner" },
      { num: "Free", label: "All core events" },
      { num: "Weekly", label: "Support cadence" },
    ],
  },
];

export default function MemberJourneyMap() {
  const [activeJourney, setActiveJourney] = useState("career-changer");
  const [activeStep, setActiveStep] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [animatingStep, setAnimatingStep] = useState(false);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.section]));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const registerRef = (id) => (el) => {
    if (el) {
      el.dataset.section = id;
      sectionRefs.current[id] = el;
    }
  };

  const isVisible = (id) => visibleSections.has(id);

  const journey = JOURNEYS.find((j) => j.id === activeJourney);

  const handleJourneyChange = (id) => {
    setAnimatingStep(true);
    setActiveJourney(id);
    setActiveStep(0);
    setTimeout(() => setAnimatingStep(false), 100);
  };

  const handleStepChange = (idx) => {
    setAnimatingStep(true);
    setActiveStep(idx);
    setTimeout(() => setAnimatingStep(false), 100);
  };

  const animateIn = (visible, delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(24px)",
    transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
  });

  const s = {
    page: {
      background: "#0A0A0A",
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      minHeight: "100vh",
    },
    maxW: { maxWidth: "1100px", margin: "0 auto", padding: "0 24px" },
    label: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "11px",
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: "16px",
      display: "block",
    },
    h1: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(32px, 5vw, 60px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.1,
      marginBottom: "20px",
    },
    h2: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(24px, 3.5vw, 40px)",
      fontStyle: "italic",
      marginBottom: "16px",
    },
    body: {
      fontSize: "15px",
      color: "rgba(245,240,235,0.7)",
      lineHeight: 1.75,
    },
    card: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: "14px",
      padding: "28px",
      transition: "all 0.3s ease",
    },
    statNum: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "28px",
      fontWeight: 700,
      color: "#E8913A",
    },
    statLabel: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      letterSpacing: "1px",
      marginTop: "4px",
    },
    btn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: "100px",
      padding: "14px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "13px",
      fontWeight: 700,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
  };

  return (
    <div style={s.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <section
        ref={registerRef("hero")}
        style={{
          padding: "80px 24px 60px",
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.10) 0%, transparent 70%)",
          textAlign: "center",
        }}
      >
        <div style={s.maxW}>
          <div style={animateIn(isVisible("hero"))}>
            <span style={s.label}>Member Journey Map</span>
            <h1 style={s.h1}>
              Five Paths Into
              <br />
              Philadelphia's Tech Future
            </h1>
            <p style={{ ...s.body, maxWidth: "650px", margin: "0 auto" }}>
              Every member's story is different, but every path starts the same way:
              showing up on a Saturday with a laptop and curiosity. Explore the journey
              that matches where you are right now.
            </p>
          </div>
        </div>
      </section>

      {/* Journey Selector */}
      <section
        ref={registerRef("selector")}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(10,10,10,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(245,240,235,0.06)",
          padding: "0 24px",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            ...s.maxW,
            display: "flex",
            gap: "4px",
            padding: "12px 0",
          }}
        >
          {JOURNEYS.map((j) => {
            const Icon = j.icon;
            const isActive = activeJourney === j.id;
            return (
              <button
                key={j.id}
                onClick={() => handleJourneyChange(j.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  border: "none",
                  background: isActive ? "rgba(232,145,58,0.1)" : "transparent",
                  color: isActive ? "#E8913A" : "rgba(245,240,235,0.5)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  fontWeight: isActive ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = "rgba(245,240,235,0.8)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = "rgba(245,240,235,0.5)";
                }}
              >
                <Icon size={14} />
                {j.title}
              </button>
            );
          })}
        </div>
      </section>

      {/* Journey Detail */}
      <section ref={registerRef("journey")} style={{ padding: "60px 24px 80px" }}>
        <div style={s.maxW}>
          {/* Journey Header */}
          <div style={{ marginBottom: "48px", ...animateIn(isVisible("journey")) }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "12px",
              }}
            >
              <span style={s.label}>{journey.title}</span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "rgba(245,240,235,0.3)",
                  padding: "4px 10px",
                  border: "1px solid rgba(245,240,235,0.08)",
                  borderRadius: "100px",
                }}
              >
                {journey.duration}
              </span>
            </div>
            <h2 style={s.h2}>{journey.subtitle}</h2>

            {/* Stats Row */}
            <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", marginTop: "24px" }}>
              {journey.stats.map((st) => (
                <div key={st.label}>
                  <div style={s.statNum}>{st.num}</div>
                  <div style={s.statLabel}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "0",
              position: "relative",
              marginBottom: "48px",
            }}
          >
            {/* Progress Bar */}
            <div
              style={{
                display: "flex",
                gap: "0",
                marginBottom: "32px",
                position: "relative",
              }}
            >
              {/* Background track */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "0",
                  right: "0",
                  height: "2px",
                  background: "rgba(245,240,235,0.06)",
                  transform: "translateY(-50%)",
                }}
              />
              {/* Active track */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "0",
                  width: `${(activeStep / (journey.steps.length - 1)) * 100}%`,
                  height: "2px",
                  background: "#E8913A",
                  transform: "translateY(-50%)",
                  transition: "width 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {journey.steps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => handleStepChange(idx)}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    position: "relative",
                    zIndex: 2,
                    padding: "0",
                  }}
                >
                  <div
                    style={{
                      width: idx <= activeStep ? "16px" : "12px",
                      height: idx <= activeStep ? "16px" : "12px",
                      borderRadius: "50%",
                      background: idx <= activeStep ? "#E8913A" : "#0A0A0A",
                      border: `2px solid ${idx <= activeStep ? "#E8913A" : "rgba(245,240,235,0.15)"}`,
                      transition: "all 0.3s ease",
                      boxShadow: idx === activeStep ? "0 0 12px rgba(232,145,58,0.4), 0 0 24px rgba(232,145,58,0.15)" : "none",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "10px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: idx === activeStep ? "#E8913A" : "rgba(245,240,235,0.3)",
                      transition: "color 0.3s ease",
                      textAlign: "center",
                    }}
                  >
                    {step.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Step Detail Card */}
            <div
              style={{
                ...s.card,
                opacity: animatingStep ? 0 : 1,
                transform: animatingStep ? "translateY(12px)" : "translateY(0)",
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "24px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "40px",
                      fontWeight: 700,
                      color: "rgba(232,145,58,0.15)",
                      marginBottom: "12px",
                    }}
                  >
                    {String(activeStep + 1).padStart(2, "0")}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Instrument Serif', Georgia, serif",
                      fontSize: "22px",
                      fontStyle: "italic",
                      marginBottom: "8px",
                    }}
                  >
                    {journey.steps[activeStep].event}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      color: "rgba(245,240,235,0.4)",
                      marginBottom: "16px",
                    }}
                  >
                    <MapPin size={12} />
                    {journey.steps[activeStep].venue}
                  </div>
                  <p style={s.body}>{journey.steps[activeStep].description}</p>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "24px",
                    background: "rgba(232,145,58,0.04)",
                    borderRadius: "10px",
                    textAlign: "center",
                  }}
                >
                  <CheckCircle size={32} color="rgba(232,145,58,0.3)" style={{ marginBottom: "12px" }} />
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "11px",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      color: "#E8913A",
                      marginBottom: "8px",
                    }}
                  >
                    Milestone
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: 600 }}>
                    {journey.steps[activeStep].milestone}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "24px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(245,240,235,0.06)",
                }}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (activeStep > 0) handleStepChange(activeStep - 1);
                  }}
                  disabled={activeStep === 0}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(245,240,235,0.12)",
                    borderRadius: "100px",
                    padding: "10px 20px",
                    color: activeStep === 0 ? "rgba(245,240,235,0.15)" : "rgba(245,240,235,0.5)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: activeStep === 0 ? "not-allowed" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  Previous Step
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (activeStep < journey.steps.length - 1)
                      handleStepChange(activeStep + 1);
                  }}
                  disabled={activeStep === journey.steps.length - 1}
                  style={{
                    background:
                      activeStep === journey.steps.length - 1
                        ? "rgba(232,145,58,0.3)"
                        : "#E8913A",
                    border: "none",
                    borderRadius: "100px",
                    padding: "10px 20px",
                    color: "#0A0A0A",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor:
                      activeStep === journey.steps.length - 1
                        ? "not-allowed"
                        : "pointer",
                    transition: "all 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  Next Step <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Success Story */}
          <div
            style={{
              ...s.card,
              background: "rgba(232,145,58,0.04)",
              borderColor: "rgba(232,145,58,0.12)",
              marginBottom: "48px",
              opacity: animatingStep ? 0 : 1,
              transform: animatingStep ? "translateY(8px)" : "translateY(0)",
              transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1) 100ms",
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "#E8913A",
                marginBottom: "16px",
              }}
            >
              Success Story
            </div>
            <blockquote
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(16px, 2.5vw, 20px)",
                fontStyle: "italic",
                lineHeight: 1.7,
                color: "rgba(245,240,235,0.8)",
                margin: "0 0 20px 0",
                padding: 0,
              }}
            >
              "{journey.successStory.quote}"
            </blockquote>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(232,145,58,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#E8913A",
                }}
              >
                {journey.successStory.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 600 }}>
                  {journey.successStory.name}
                </div>
                <div style={{ fontSize: "12px", color: "rgba(245,240,235,0.4)" }}>
                  {journey.successStory.tag}
                </div>
              </div>
            </div>
          </div>

          {/* All Journeys Overview (Mini-cards) */}
          <div ref={registerRef("overview")} style={{ marginBottom: "60px" }}>
            <div style={{ textAlign: "center", marginBottom: "40px", ...animateIn(isVisible("overview")) }}>
              <span style={s.label}>All Journeys</span>
              <h2 style={s.h2}>Find Your Path</h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
              }}
            >
              {JOURNEYS.map((j, idx) => {
                const Icon = j.icon;
                const isActive = activeJourney === j.id;
                return (
                  <button
                    key={j.id}
                    onClick={() => {
                      handleJourneyChange(j.id);
                      window.scrollTo({ top: 300, behavior: "smooth" });
                    }}
                    style={{
                      ...s.card,
                      cursor: "pointer",
                      border: `1px solid ${isActive ? "rgba(232,145,58,0.25)" : "rgba(245,240,235,0.06)"}`,
                      textAlign: "center",
                      background: isActive ? "rgba(232,145,58,0.04)" : "#111111",
                      ...animateIn(isVisible("overview"), idx * 80),
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive)
                        e.currentTarget.style.borderColor = "rgba(232,145,58,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive)
                        e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    }}
                  >
                    <Icon
                      size={24}
                      color={isActive ? "#E8913A" : "rgba(245,240,235,0.3)"}
                      style={{ marginBottom: "12px" }}
                    />
                    <div
                      style={{
                        fontFamily: "'Instrument Serif', Georgia, serif",
                        fontSize: "17px",
                        fontStyle: "italic",
                        marginBottom: "6px",
                        color: isActive ? "#F5F0EB" : "rgba(245,240,235,0.6)",
                      }}
                    >
                      {j.title}
                    </div>
                    <div style={{ fontSize: "12px", color: "rgba(245,240,235,0.35)" }}>
                      {j.duration}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div
            style={{
              textAlign: "center",
              padding: "60px 0",
              borderTop: "1px solid rgba(245,240,235,0.06)",
            }}
          >
            <span style={s.label}>Start Your Journey</span>
            <h2 style={{ ...s.h2, marginBottom: "16px" }}>
              Your Path Starts Saturday at 1pm
            </h2>
            <p style={{ ...s.body, maxWidth: "500px", margin: "0 auto 32px" }}>
              The OG Code & Coffee Meetup at Turkish Brew is where every journey
              begins. No RSVP required, no experience necessary. Grab a Turkish
              coffee, open your laptop, and start building alongside 3,500+
              developers who were once exactly where you are now.
            </p>
            <button
              style={s.btn}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C4722C";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#E8913A";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              Join on Meetup
              <ArrowRight size={14} />
            </button>

            <div
              style={{
                marginTop: "48px",
                fontSize: "13px",
                color: "rgba(245,240,235,0.25)",
              }}
            >
              meetup.com/code-coffee-philly | 3,500+ members | 4.7 rating
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
