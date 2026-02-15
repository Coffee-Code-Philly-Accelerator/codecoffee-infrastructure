import { useState, useEffect, useRef } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Coffee,
  Code,
  Rocket,
  GraduationCap,
  Lightbulb,
  Heart,
  Users,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Calendar,
  BookOpen,
  Star,
  ArrowRight,
  Sparkles,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const ACCENT = "#E8913A";
const BG = "#0A0A0A";
const BG_CARD = "#111111";
const TEXT = "#F5F0EB";
const TEXT_MUTED = "rgba(245,240,235,0.55)";
const TEXT_FAINT = "rgba(245,240,235,0.25)";
const BORDER = "rgba(245,240,235,0.06)";
const BORDER_HOVER = "rgba(232,145,58,0.25)";
const ACCENT_GLOW = "rgba(232,145,58,0.08)";
const SUCCESS = "#4CAF50";

const ORGANIZERS = [
  {
    name: "Tony Siu",
    role: "Founder",
    bio: "Originally from Hong Kong, self-taught programmer through coffee shop meetups in Taiwan. Ex-Google University Research, founding engineer at Variant Inc Labs (a16z Speedrun cohort). Founded Code & Coffee Philadelphia in 2024.",
    initials: "TS",
  },
  {
    name: "Eve",
    role: "Co-Organizer",
    bio: "Dedicated community builder helping grow Code & Coffee into Philadelphia's most active tech community. Leads event coordination and member engagement.",
    initials: "EV",
  },
  {
    name: "Vish",
    role: "Co-Organizer",
    bio: "Tech professional passionate about bringing developers together. Helps run weekly meetups and special events across Philadelphia.",
    initials: "VI",
  },
  {
    name: "Derek Meegan",
    role: "Co-Organizer",
    bio: "Career transformed through Code & Coffee. Now works at one of the fastest growing startups in San Francisco. Hosts virtual events and mentors new members.",
    initials: "DM",
  },
  {
    name: "Nolan Makatche",
    role: "Co-Organizer",
    bio: "Went from basement solo builder to leading a community of 3,000+ engineers. Manages Pennovation Center partnership and Founder Friday programming.",
    initials: "NM",
  },
  {
    name: "Himanshu",
    role: "Co-Organizer",
    bio: "Brings technical depth to community programming. Helps organize AI Paper Discussion Sessions and technical workshops.",
    initials: "HI",
  },
  {
    name: "Christian Iosif",
    role: "Co-Organizer",
    bio: "Venture builder who found Code & Coffee after 3 years of networking. Now helps other entrepreneurs discover blockers and maintain momentum.",
    initials: "CI",
  },
  {
    name: "Moses",
    role: "Co-Organizer",
    bio: "Active organizer helping expand Code & Coffee's reach across Philadelphia neighborhoods and ensuring inclusive community programming.",
    initials: "MO",
  },
  {
    name: "Raphael Namberd",
    role: "Co-Organizer",
    bio: "Competed in a hackathon with C&C members, placed 2nd, and landed a full-time job. Now pays it forward as an organizer and mentor.",
    initials: "RN",
  },
];

const PATHS = [
  {
    id: "career-changer",
    label: "Career Changer",
    icon: Rocket,
    description:
      "Transitioning into tech from another field. Looking for skills, connections, and your first opportunity.",
    events: [
      "The OG Code & Coffee Meetup",
      "LeetCode Wednesdays",
      "Claude Code Saturdays",
    ],
    tip: "Start with Saturday meetups to build your network. LeetCode Wednesdays will sharpen your interview skills.",
  },
  {
    id: "builder",
    label: "Builder",
    icon: Code,
    description:
      "Already coding and want to ship projects, get feedback, and level up alongside other builders.",
    events: [
      "HackerHouse Coding Night",
      "The OG Code & Coffee Meetup",
      "Debug & Decaf",
    ],
    tip: "Bring your laptop and your current project. Builders thrive in the Saturday sessions where you can get real-time feedback.",
  },
  {
    id: "founder",
    label: "Founder",
    icon: Lightbulb,
    description:
      "Building a startup or thinking about it. Want co-founders, feedback, and access to the ecosystem.",
    events: [
      "Founder Friday Startup Coworking",
      "Philly Founder Pitch Competition",
      "Founder Demo Day",
    ],
    tip: "Founder Fridays at Pennovation are all-day coworking with other founders. The pitch competition had 277 RSVPs and 14 startups in its inaugural event.",
  },
  {
    id: "learner",
    label: "Learner",
    icon: GraduationCap,
    description:
      "Just starting your tech journey. Want a welcoming space to learn, ask questions, and grow.",
    events: [
      "The OG Code & Coffee Meetup",
      "Claude Code Saturdays",
      "Coding on Localhost",
    ],
    tip: "The Saturday meetup is the friendliest entry point. No experience required. Bring a laptop and curiosity.",
  },
  {
    id: "mentor",
    label: "Mentor",
    icon: Heart,
    description:
      "Experienced professional wanting to give back, share knowledge, and help others grow.",
    events: [
      "AI Paper Discussion Sessions",
      "Diffusion Paper Reading Group",
      "LeetCode Wednesdays",
    ],
    tip: "Mentors are the backbone of Code & Coffee. Lead a session, share your expertise, or simply pair-program with a newcomer.",
  },
];

const PLATFORMS = [
  {
    name: "Discord",
    url: "https://discord.gg/5Vev8Ur3HX",
    description: "Real-time chat, event updates, project channels",
    icon: MessageSquare,
  },
  {
    name: "Meetup",
    url: "https://meetup.com/code-coffee-philly",
    description: "RSVP to events, join 3,500+ members",
    icon: Calendar,
  },
  {
    name: "Instagram",
    url: "https://instagram.com/philly_codes",
    description: "Event photos, community highlights",
    icon: Star,
  },
  {
    name: "Newsletter",
    url: "https://codecoffeephilly.substack.com",
    description: "Weekly updates, event recaps, opportunities",
    icon: BookOpen,
  },
];

const CHECKLIST = [
  { text: "Attend your first Saturday meetup at The Turkish Brew", day: "Day 1-3" },
  { text: "Introduce yourself on Discord #introductions", day: "Day 1-3" },
  { text: "RSVP to 2 upcoming events on Meetup", day: "Day 1-3" },
  { text: "Follow @philly_codes on Instagram", day: "Day 3-5" },
  { text: "Subscribe to the newsletter on Substack", day: "Day 3-5" },
  { text: "Share what you are working on with someone at an event", day: "Day 5-7" },
  { text: "Join a themed event (LeetCode, AI Paper, Debug & Decaf)", day: "Day 5-7" },
];

const FAQ = [
  {
    q: "Do I need coding experience to attend?",
    a: "Not at all. Code & Coffee welcomes everyone from complete beginners to senior engineers. The Saturday meetup at Turkish Brew is the perfect starting point regardless of your level.",
  },
  {
    q: "Is there a cost to join?",
    a: "Almost all events are completely free. The one exception is Coding on Localhost at the gaming lounge, which has a $5.40 tabletop fee that goes to the venue. Everything else -- workshops, meetups, pitch competitions -- is free.",
  },
  {
    q: "Where do events happen?",
    a: "Our home base is The Turkish Brew at 1444 North 7th Street (near Temple University). Major events like pitch competitions happen at the Pennovation Center (UPenn). We also meet at Foundry, Localhost, and Char & Stave Cafe in Ardmore.",
  },
  {
    q: "How often are events held?",
    a: "We run 12+ recurring event formats. There are events nearly every day of the week -- Saturday meetups, Sunday coding, Wednesday LeetCode, Friday founder coworking, and more. Check Meetup for the full calendar.",
  },
  {
    q: "Can I bring a project I am working on?",
    a: "Absolutely. That is what Code & Coffee is all about. Bring your laptop, share what you are building, and get feedback from the community. Many members have found co-founders, collaborators, and mentors this way.",
  },
  {
    q: "How is Code & Coffee different from a bootcamp?",
    a: "We are community-first, not curriculum-first. There are no cohorts, no tuition, and no rigid schedules. You come when you want, work on what matters to you, and grow through peer connection. We complement programs like Per Scholas and LaunchCode rather than compete with them.",
  },
  {
    q: "What is the community size?",
    a: "Over 3,500 members on Meetup with a 4.7-star rating across 362 reviews. We have hosted 217+ events since founding in March 2024. We are the most active chapter in the national Code & Coffee network (35,000+ members, 26+ chapters).",
  },
];

const EVENTS_DATA = {
  "The OG Code & Coffee Meetup": {
    day: "Saturdays",
    time: "1pm",
    venue: "The Turkish Brew",
  },
  "Coding on Localhost": {
    day: "Sundays",
    time: "1pm",
    venue: "Localhost game lounge",
  },
  "Claude Code Saturdays": {
    day: "Saturdays",
    time: "Various",
    venue: "The Turkish Brew",
  },
  "LeetCode Wednesdays": {
    day: "Wednesdays (biweekly)",
    time: "Evening",
    venue: "Online/In-person",
  },
  "Diffusion Paper Reading Group": {
    day: "Wednesdays",
    time: "8-9pm EST",
    venue: "Discord",
  },
  "AI Paper Discussion Sessions": {
    day: "Biweekly",
    time: "Various",
    venue: "Discord/In-person",
  },
  "Debug & Decaf": {
    day: "Various",
    time: "Late evening",
    venue: "Char & Stave Cafe, Ardmore",
  },
  "HackerHouse Coding Night": {
    day: "Various",
    time: "Evening",
    venue: "Foundry startup hub",
  },
  "Founder Friday Startup Coworking": {
    day: "Fridays",
    time: "10am-6pm",
    venue: "Pennovation Center",
  },
  "Philly Founder Pitch Competition": {
    day: "Special",
    time: "Evening",
    venue: "Pennovation Center",
  },
  "Founder Demo Day": {
    day: "Special",
    time: "Various",
    venue: "Pennovation Center",
  },
};

const sectionLabel = {
  fontFamily: "'Space Mono', monospace",
  fontSize: "11px",
  letterSpacing: "4px",
  textTransform: "uppercase",
  color: ACCENT,
  marginBottom: "8px",
};

const cardStyle = {
  background: BG_CARD,
  border: `1px solid ${BORDER}`,
  borderRadius: "14px",
  padding: "24px",
  transition: "all 0.3s ease",
};

const btnPrimary = {
  background: ACCENT,
  color: BG,
  border: "none",
  borderRadius: "100px",
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 700,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  padding: "14px 32px",
  fontSize: "13px",
  cursor: "pointer",
  transition: "all 0.3s ease",
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
};

const btnSecondary = {
  background: "transparent",
  border: `1px solid rgba(245,240,235,0.12)`,
  color: "rgba(245,240,235,0.5)",
  borderRadius: "100px",
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  padding: "14px 32px",
  fontSize: "13px",
  cursor: "pointer",
  transition: "all 0.3s ease",
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
};

export default function MemberOnboarding() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({
    name: "",
    role: "",
    experience: "",
    interests: [],
  });
  const [selectedPath, setSelectedPath] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const [animating, setAnimating] = useState(false);
  const containerRef = useRef(null);

  const totalSteps = 8;

  const interestOptions = [
    "Web Development",
    "AI / Machine Learning",
    "Mobile Apps",
    "Data Science",
    "Cybersecurity",
    "DevOps / Cloud",
    "Startups / Founding",
    "Game Development",
    "Blockchain / Web3",
    "UI/UX Design",
  ];

  const experienceOptions = [
    "Complete beginner",
    "Learning / Student",
    "Junior (0-2 years)",
    "Mid-level (2-5 years)",
    "Senior (5+ years)",
    "Career changer",
  ];

  const roleOptions = [
    "Software Engineer",
    "Data Scientist",
    "Designer",
    "Product Manager",
    "Founder / Entrepreneur",
    "Student",
    "Career Changer",
    "Other",
  ];

  const goNext = () => {
    if (step < totalSteps - 1) {
      setAnimating(true);
      setTimeout(() => {
        setStep((s) => s + 1);
        setAnimating(false);
      }, 200);
    }
  };

  const goBack = () => {
    if (step > 0) {
      setAnimating(true);
      setTimeout(() => {
        setStep((s) => s - 1);
        setAnimating(false);
      }, 200);
    }
  };

  const toggleInterest = (interest) => {
    setProfile((p) => ({
      ...p,
      interests: p.interests.includes(interest)
        ? p.interests.filter((i) => i !== interest)
        : [...p.interests, interest],
    }));
  };

  const toggleCheck = (idx) => {
    setCheckedItems((c) => ({ ...c, [idx]: !c[idx] }));
  };

  const stepLabels = [
    "Welcome",
    "About You",
    "Choose Path",
    "Recommended Events",
    "Join Platforms",
    "Meet Organizers",
    "First Week",
    "FAQ",
  ];

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [step]);

  const renderProgressBar = () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        padding: "20px 24px",
        borderBottom: `1px solid ${BORDER}`,
        overflowX: "auto",
      }}
    >
      {stepLabels.map((label, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            flexShrink: 0,
          }}
        >
          <div
            onClick={() => {
              if (i <= step) {
                setAnimating(true);
                setTimeout(() => {
                  setStep(i);
                  setAnimating(false);
                }, 200);
              }
            }}
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "11px",
              fontFamily: "'Space Mono', monospace",
              fontWeight: 700,
              background:
                i < step
                  ? SUCCESS
                  : i === step
                  ? ACCENT
                  : "rgba(245,240,235,0.06)",
              color: i <= step ? BG : TEXT_FAINT,
              cursor: i <= step ? "pointer" : "default",
              transition: "all 0.3s ease",
            }}
          >
            {i < step ? (
              <CheckCircle2 size={14} />
            ) : (
              i + 1
            )}
          </div>
          <span
            className="onboarding-step-label"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              color: i === step ? TEXT : TEXT_FAINT,
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
          {i < totalSteps - 1 && (
            <div
              style={{
                width: "16px",
                height: "1px",
                background: i < step ? SUCCESS : BORDER,
                transition: "all 0.3s ease",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );

  const renderWelcome = () => (
    <div style={{ textAlign: "center", padding: "40px 20px", maxWidth: "600px", margin: "0 auto" }}>
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${ACCENT}, #C4722C)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 24px",
        }}
      >
        <Coffee size={36} color={BG} />
      </div>
      <p style={{ ...sectionLabel, textAlign: "center" }}>WELCOME TO</p>
      <h1
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(32px, 6vw, 48px)",
          color: TEXT,
          margin: "8px 0 16px",
          lineHeight: 1.1,
        }}
      >
        Code & Coffee Philadelphia
      </h1>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "16px",
          color: TEXT_MUTED,
          lineHeight: 1.7,
          maxWidth: "480px",
          margin: "0 auto 32px",
        }}
      >
        Where developers, designers, and tech enthusiasts come together to learn, build, and grow.
        You are joining a community of <strong style={{ color: TEXT }}>3,500+ members</strong> with
        a <strong style={{ color: TEXT }}>4.7-star rating</strong> across 362 reviews, hosting{" "}
        <strong style={{ color: TEXT }}>217+ events</strong> since March 2024.
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "24px",
          flexWrap: "wrap",
          marginBottom: "32px",
        }}
      >
        {[
          { num: "3,500+", label: "Members" },
          { num: "217+", label: "Events" },
          { num: "12", label: "Organizers" },
          { num: "12+", label: "Event Formats" },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "24px",
                fontWeight: 700,
                color: ACCENT,
              }}
            >
              {s.num}
            </div>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                color: TEXT_MUTED,
                letterSpacing: "1px",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "14px",
          fontStyle: "italic",
          color: TEXT_MUTED,
          maxWidth: "420px",
          margin: "0 auto 32px",
        }}
      >
        "Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less."
        <br />
        <span style={{ color: ACCENT, fontSize: "12px" }}>-- Tony Siu, Founder</span>
      </p>
      <button onClick={goNext} style={btnPrimary}>
        Get Started <ChevronRight size={16} />
      </button>
    </div>
  );

  const renderAboutYou = () => (
    <div style={{ padding: "32px 20px", maxWidth: "600px", margin: "0 auto" }}>
      <p style={sectionLabel}>STEP 2 OF 8</p>
      <h2
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(24px, 5vw, 36px)",
          color: TEXT,
          margin: "8px 0 24px",
        }}
      >
        Tell us about yourself
      </h2>

      <div style={{ marginBottom: "24px" }}>
        <label
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            fontWeight: 600,
            color: TEXT_MUTED,
            display: "block",
            marginBottom: "8px",
          }}
        >
          Your Name
        </label>
        <input
          type="text"
          value={profile.name}
          onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
          placeholder="Enter your name"
          style={{
            width: "100%",
            padding: "14px 16px",
            background: "rgba(245,240,235,0.04)",
            border: `1px solid ${BORDER}`,
            borderRadius: "10px",
            color: TEXT,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "15px",
            outline: "none",
            transition: "border-color 0.3s ease",
            boxSizing: "border-box",
          }}
          onFocus={(e) => (e.target.style.borderColor = ACCENT)}
          onBlur={(e) => (e.target.style.borderColor = BORDER)}
        />
      </div>

      <div style={{ marginBottom: "24px" }}>
        <label
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            fontWeight: 600,
            color: TEXT_MUTED,
            display: "block",
            marginBottom: "8px",
          }}
        >
          Your Role
        </label>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {roleOptions.map((r) => (
            <button
              key={r}
              onClick={() => setProfile((p) => ({ ...p, role: r }))}
              style={{
                padding: "8px 16px",
                borderRadius: "100px",
                border: `1px solid ${
                  profile.role === r ? ACCENT : "rgba(245,240,235,0.12)"
                }`,
                background:
                  profile.role === r ? ACCENT_GLOW : "transparent",
                color: profile.role === r ? ACCENT : TEXT_MUTED,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <label
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            fontWeight: 600,
            color: TEXT_MUTED,
            display: "block",
            marginBottom: "8px",
          }}
        >
          Experience Level
        </label>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {experienceOptions.map((e) => (
            <button
              key={e}
              onClick={() => setProfile((p) => ({ ...p, experience: e }))}
              style={{
                padding: "8px 16px",
                borderRadius: "100px",
                border: `1px solid ${
                  profile.experience === e ? ACCENT : "rgba(245,240,235,0.12)"
                }`,
                background:
                  profile.experience === e ? ACCENT_GLOW : "transparent",
                color: profile.experience === e ? ACCENT : TEXT_MUTED,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: "32px" }}>
        <label
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            fontWeight: 600,
            color: TEXT_MUTED,
            display: "block",
            marginBottom: "8px",
          }}
        >
          Interests (select all that apply)
        </label>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {interestOptions.map((interest) => (
            <button
              key={interest}
              onClick={() => toggleInterest(interest)}
              style={{
                padding: "8px 16px",
                borderRadius: "100px",
                border: `1px solid ${
                  profile.interests.includes(interest)
                    ? ACCENT
                    : "rgba(245,240,235,0.12)"
                }`,
                background: profile.interests.includes(interest)
                  ? ACCENT_GLOW
                  : "transparent",
                color: profile.interests.includes(interest)
                  ? ACCENT
                  : TEXT_MUTED,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderChoosePath = () => (
    <div style={{ padding: "32px 20px", maxWidth: "700px", margin: "0 auto" }}>
      <p style={sectionLabel}>STEP 3 OF 8</p>
      <h2
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(24px, 5vw, 36px)",
          color: TEXT,
          margin: "8px 0 8px",
        }}
      >
        Choose your path
      </h2>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "15px",
          color: TEXT_MUTED,
          marginBottom: "24px",
        }}
      >
        What best describes where you are right now? This helps us recommend the right events for
        you.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {PATHS.map((path) => {
          const Icon = path.icon;
          const isSelected = selectedPath === path.id;
          return (
            <div
              key={path.id}
              onClick={() => setSelectedPath(path.id)}
              style={{
                ...cardStyle,
                cursor: "pointer",
                borderColor: isSelected ? ACCENT : BORDER,
                background: isSelected
                  ? `linear-gradient(135deg, rgba(232,145,58,0.06), ${BG_CARD})`
                  : BG_CARD,
                transform: isSelected ? "scale(1.01)" : "scale(1)",
                display: "flex",
                gap: "16px",
                alignItems: "flex-start",
              }}
              onMouseEnter={(e) => {
                if (!isSelected) e.currentTarget.style.borderColor = BORDER_HOVER;
              }}
              onMouseLeave={(e) => {
                if (!isSelected) e.currentTarget.style.borderColor = BORDER;
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: isSelected ? ACCENT : "rgba(245,240,235,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.3s ease",
                }}
              >
                <Icon size={22} color={isSelected ? BG : TEXT_MUTED} />
              </div>
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: isSelected ? ACCENT : TEXT,
                    margin: "0 0 4px",
                  }}
                >
                  {path.label}
                </h3>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px",
                    color: TEXT_MUTED,
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {path.description}
                </p>
              </div>
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  border: `2px solid ${isSelected ? ACCENT : "rgba(245,240,235,0.15)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.3s ease",
                }}
              >
                {isSelected && (
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: ACCENT,
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderRecommendedEvents = () => {
    const path = PATHS.find((p) => p.id === selectedPath) || PATHS[3];
    return (
      <div style={{ padding: "32px 20px", maxWidth: "700px", margin: "0 auto" }}>
        <p style={sectionLabel}>STEP 4 OF 8</p>
        <h2
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(24px, 5vw, 36px)",
            color: TEXT,
            margin: "8px 0 8px",
          }}
        >
          Your recommended events
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "15px",
            color: TEXT_MUTED,
            marginBottom: "24px",
          }}
        >
          Based on the <strong style={{ color: ACCENT }}>{path.label}</strong> path, here are the
          events we recommend starting with.
        </p>

        <div
          style={{
            ...cardStyle,
            marginBottom: "16px",
            background: `linear-gradient(135deg, rgba(232,145,58,0.04), ${BG_CARD})`,
            borderColor: BORDER_HOVER,
          }}
        >
          <Sparkles size={16} color={ACCENT} style={{ marginBottom: "8px" }} />
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              color: TEXT,
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            {path.tip}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {path.events.map((eventName, i) => {
            const ev = EVENTS_DATA[eventName] || {};
            return (
              <div
                key={i}
                style={{
                  ...cardStyle,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <h3
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "16px",
                      fontWeight: 700,
                      color: TEXT,
                      margin: "0 0 4px",
                    }}
                  >
                    {eventName}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      gap: "12px",
                      flexWrap: "wrap",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "11px",
                        color: ACCENT,
                        letterSpacing: "1px",
                      }}
                    >
                      {ev.day}
                    </span>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "13px",
                        color: TEXT_MUTED,
                      }}
                    >
                      {ev.time}
                    </span>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "13px",
                        color: TEXT_FAINT,
                      }}
                    >
                      {ev.venue}
                    </span>
                  </div>
                </div>
                <a
                  href="https://meetup.com/code-coffee-philly"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...btnPrimary,
                    padding: "10px 20px",
                    fontSize: "11px",
                    textDecoration: "none",
                  }}
                >
                  RSVP <ExternalLink size={12} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderJoinPlatforms = () => (
    <div style={{ padding: "32px 20px", maxWidth: "600px", margin: "0 auto" }}>
      <p style={sectionLabel}>STEP 5 OF 8</p>
      <h2
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(24px, 5vw, 36px)",
          color: TEXT,
          margin: "8px 0 8px",
        }}
      >
        Join our platforms
      </h2>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "15px",
          color: TEXT_MUTED,
          marginBottom: "24px",
        }}
      >
        Stay connected between events. Each platform serves a different purpose.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {PLATFORMS.map((platform, i) => {
          const Icon = platform.icon;
          return (
            <a
              key={i}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...cardStyle,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = BORDER_HOVER;
                e.currentTarget.style.transform = "translateX(4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = BORDER;
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(232,145,58,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={22} color={ACCENT} />
              </div>
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: TEXT,
                    margin: "0 0 2px",
                  }}
                >
                  {platform.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "13px",
                    color: TEXT_MUTED,
                    margin: 0,
                  }}
                >
                  {platform.description}
                </p>
              </div>
              <ExternalLink size={16} color={TEXT_FAINT} style={{ flexShrink: 0 }} />
            </a>
          );
        })}
      </div>

      <div
        style={{
          ...cardStyle,
          marginTop: "16px",
          borderColor: BORDER_HOVER,
          background: `linear-gradient(135deg, rgba(232,145,58,0.04), ${BG_CARD})`,
        }}
      >
        <p style={{ ...sectionLabel, marginBottom: "4px" }}>ALSO FIND US</p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "12px",
          }}
        >
          {[
            { label: "Website", url: "https://codephilly.com" },
            { label: "LinkedIn", url: "https://linkedin.com/company/code-coffee-philadelphia" },
            { label: "Blog", url: "https://codephilly.com/blog" },
            { label: "Merch Shop", url: "https://nol-kky-shop.fourthwall.com" },
          ].map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "6px 14px",
                borderRadius: "100px",
                border: `1px solid rgba(245,240,235,0.12)`,
                color: TEXT_MUTED,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = ACCENT;
                e.currentTarget.style.color = ACCENT;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(245,240,235,0.12)";
                e.currentTarget.style.color = TEXT_MUTED;
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMeetOrganizers = () => (
    <div style={{ padding: "32px 20px", maxWidth: "700px", margin: "0 auto" }}>
      <p style={sectionLabel}>STEP 6 OF 8</p>
      <h2
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(24px, 5vw, 36px)",
          color: TEXT,
          margin: "8px 0 8px",
        }}
      >
        Meet your organizers
      </h2>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "15px",
          color: TEXT_MUTED,
          marginBottom: "24px",
        }}
      >
        Code & Coffee is run by 12 volunteer organizers. These are the people who make it all happen.
        Say hi at your first event.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "12px",
        }}
      >
        {ORGANIZERS.map((org, i) => (
          <div
            key={i}
            style={{
              ...cardStyle,
              textAlign: "center",
              padding: "20px 16px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = BORDER_HOVER;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = BORDER;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${ACCENT}, #C4722C)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 12px",
                fontFamily: "'Space Mono', monospace",
                fontSize: "18px",
                fontWeight: 700,
                color: BG,
              }}
            >
              {org.initials}
            </div>
            <h3
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                fontWeight: 700,
                color: TEXT,
                margin: "0 0 2px",
              }}
            >
              {org.name}
            </h3>
            <p
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
                color: ACCENT,
                letterSpacing: "2px",
                textTransform: "uppercase",
                margin: "0 0 8px",
              }}
            >
              {org.role}
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                color: TEXT_MUTED,
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              {org.bio}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFirstWeek = () => {
    const completedCount = Object.values(checkedItems).filter(Boolean).length;
    return (
      <div style={{ padding: "32px 20px", maxWidth: "600px", margin: "0 auto" }}>
        <p style={sectionLabel}>STEP 7 OF 8</p>
        <h2
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(24px, 5vw, 36px)",
            color: TEXT,
            margin: "8px 0 8px",
          }}
        >
          Your first week checklist
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "15px",
            color: TEXT_MUTED,
            marginBottom: "16px",
          }}
        >
          Complete these in your first 7 days to get the most out of Code & Coffee.
        </p>

        <div
          style={{
            marginBottom: "24px",
            padding: "16px 20px",
            background: BG_CARD,
            borderRadius: "14px",
            border: `1px solid ${BORDER}`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "8px",
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "13px",
                color: ACCENT,
                fontWeight: 700,
              }}
            >
              {completedCount}/{CHECKLIST.length}
            </span>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                color: TEXT_MUTED,
              }}
            >
              {completedCount === CHECKLIST.length ? "All done!" : "In progress"}
            </span>
          </div>
          <div
            style={{
              height: "4px",
              background: "rgba(245,240,235,0.06)",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${(completedCount / CHECKLIST.length) * 100}%`,
                background: completedCount === CHECKLIST.length
                  ? SUCCESS
                  : `linear-gradient(90deg, ${ACCENT}, #C4722C)`,
                borderRadius: "2px",
                transition: "width 0.5s ease",
              }}
            />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {CHECKLIST.map((item, i) => (
            <div
              key={i}
              onClick={() => toggleCheck(i)}
              style={{
                ...cardStyle,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                cursor: "pointer",
                borderColor: checkedItems[i] ? "rgba(76,175,80,0.3)" : BORDER,
                background: checkedItems[i]
                  ? "rgba(76,175,80,0.04)"
                  : BG_CARD,
              }}
            >
              <div
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "6px",
                  border: `2px solid ${checkedItems[i] ? SUCCESS : "rgba(245,240,235,0.15)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  background: checkedItems[i] ? SUCCESS : "transparent",
                  transition: "all 0.2s ease",
                }}
              >
                {checkedItems[i] && (
                  <CheckCircle2 size={14} color={BG} />
                )}
              </div>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px",
                    color: checkedItems[i] ? TEXT_MUTED : TEXT,
                    margin: 0,
                    textDecoration: checkedItems[i] ? "line-through" : "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.text}
                </p>
              </div>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  color: TEXT_FAINT,
                  letterSpacing: "1px",
                  flexShrink: 0,
                }}
              >
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderFAQ = () => (
    <div style={{ padding: "32px 20px", maxWidth: "600px", margin: "0 auto" }}>
      <p style={sectionLabel}>STEP 8 OF 8</p>
      <h2
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(24px, 5vw, 36px)",
          color: TEXT,
          margin: "8px 0 8px",
        }}
      >
        Frequently asked questions
      </h2>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "15px",
          color: TEXT_MUTED,
          marginBottom: "24px",
        }}
      >
        Everything you need to know before your first event.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {FAQ.map((faq, i) => (
          <div
            key={i}
            style={{
              ...cardStyle,
              padding: "0",
              overflow: "hidden",
              borderColor: openFaq === i ? BORDER_HOVER : BORDER,
            }}
          >
            <div
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              style={{
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "pointer",
                gap: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                <HelpCircle
                  size={18}
                  color={openFaq === i ? ACCENT : TEXT_FAINT}
                  style={{ flexShrink: 0 }}
                />
                <h3
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "15px",
                    fontWeight: 600,
                    color: openFaq === i ? TEXT : TEXT_MUTED,
                    margin: 0,
                  }}
                >
                  {faq.q}
                </h3>
              </div>
              {openFaq === i ? (
                <ChevronUp size={18} color={ACCENT} style={{ flexShrink: 0 }} />
              ) : (
                <ChevronDown size={18} color={TEXT_FAINT} style={{ flexShrink: 0 }} />
              )}
            </div>
            <div
              style={{
                maxHeight: openFaq === i ? "300px" : "0px",
                overflow: "hidden",
                transition: "max-height 0.3s ease",
              }}
            >
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: TEXT_MUTED,
                  lineHeight: 1.7,
                  padding: "0 20px 16px 50px",
                  margin: 0,
                }}
              >
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "32px" }}>
        <div
          style={{
            ...cardStyle,
            background: `linear-gradient(135deg, rgba(232,145,58,0.08), ${BG_CARD})`,
            borderColor: BORDER_HOVER,
            padding: "32px",
          }}
        >
          <h3
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontSize: "24px",
              color: TEXT,
              margin: "0 0 8px",
            }}
          >
            {profile.name ? `Welcome, ${profile.name}!` : "You are all set!"}
          </h3>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "15px",
              color: TEXT_MUTED,
              margin: "0 0 20px",
            }}
          >
            Your Space to Build & Brew awaits. See you at the next event.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://meetup.com/code-coffee-philly"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...btnPrimary, textDecoration: "none" }}
            >
              Browse Events <ArrowRight size={16} />
            </a>
            <a
              href="https://discord.gg/5Vev8Ur3HX"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...btnSecondary, textDecoration: "none" }}
            >
              Join Discord
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  const steps = [
    renderWelcome,
    renderAboutYou,
    renderChoosePath,
    renderRecommendedEvents,
    renderJoinPlatforms,
    renderMeetOrganizers,
    renderFirstWeek,
    renderFAQ,
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BG,
        color: TEXT,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .onboarding-step-label { display: none; }
        @media (min-width: 768px) { .onboarding-step-label { display: inline !important; } }
      `}</style>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {renderProgressBar()}

        <div
          ref={containerRef}
          style={{
            flex: 1,
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(8px)" : "translateY(0)",
            transition: "all 0.2s ease",
            overflowY: "auto",
          }}
        >
          {steps[step]()}
        </div>

        {step > 0 && (
          <div
            style={{
              padding: "16px 24px",
              borderTop: `1px solid ${BORDER}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <button onClick={goBack} style={btnSecondary}>
              <ChevronLeft size={16} /> Back
            </button>
            {step < totalSteps - 1 && (
              <button onClick={goNext} style={btnPrimary}>
                Continue <ChevronRight size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
