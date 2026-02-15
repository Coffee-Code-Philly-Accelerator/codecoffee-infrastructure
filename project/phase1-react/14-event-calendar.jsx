import { useState, useEffect, useRef } from "react";
import {
  Calendar,
  List,
  Grid3X3,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Users,
  Filter,
  ExternalLink,
  Star,
  Coffee,
  Code,
  Brain,
  Rocket,
  Gamepad2,
  BookOpen,
  Mic,
  BarChart3,
  Search,
  X,
} from "lucide-react";

const EVENT_DATA = [
  {
    id: 1,
    name: "The OG Code & Coffee Meetup",
    type: "community",
    venue: "The Turkish Brew",
    address: "1444 N 7th St, Philadelphia",
    day: "Saturday",
    time: "1:00 PM",
    duration: "3 hours",
    description:
      "The original weekly coding session where it all started. Bring your laptop, grab a Turkish coffee, and build alongside Philadelphia's most active developer community. All skill levels welcome.",
    recurring: true,
    difficulty: "All Levels",
    rsvpCount: 45,
    avgAttendance: 38,
    icon: Coffee,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 80,
  },
  {
    id: 2,
    name: "Coding on Localhost",
    type: "community",
    venue: "Localhost Game Lounge",
    address: "401 N Broad St, Philadelphia",
    day: "Sunday",
    time: "1:00 PM",
    duration: "3 hours",
    description:
      "Code and game in the same session. Bring your laptop to Localhost game lounge for a relaxed coding environment with optional tabletop gaming breaks. $5.40 venue fee for tabletop access.",
    recurring: true,
    difficulty: "All Levels",
    rsvpCount: 28,
    avgAttendance: 22,
    icon: Gamepad2,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 30,
  },
  {
    id: 3,
    name: "Claude Code Saturdays",
    type: "workshop",
    venue: "The Turkish Brew",
    address: "1444 N 7th St, Philadelphia",
    day: "Saturday",
    time: "Varies",
    duration: "2-3 hours",
    description:
      "Hands-on AI coding workshops powered by Anthropic's Claude. Learn to build with Claude Code, the AI pair-programmer that's changing how developers ship software. Direct partnership with Anthropic.",
    recurring: true,
    difficulty: "Beginner to Intermediate",
    rsvpCount: 35,
    avgAttendance: 30,
    icon: Brain,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 20,
  },
  {
    id: 4,
    name: "LeetCode Wednesdays",
    type: "skills",
    venue: "Online / In-Person",
    address: "Various",
    day: "Wednesday",
    time: "Evening",
    duration: "1.5 hours",
    description:
      "Biweekly coding challenge sessions. Work through LeetCode problems together, discuss algorithms and data structures, and sharpen your technical interview skills. Great prep for job seekers.",
    recurring: true,
    difficulty: "Intermediate",
    rsvpCount: 20,
    avgAttendance: 16,
    icon: Code,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 25,
  },
  {
    id: 5,
    name: "Diffusion Paper Reading Group",
    type: "research",
    venue: "Discord",
    address: "Online",
    day: "Wednesday",
    time: "8:00 PM EST",
    duration: "1 hour",
    description:
      "Weekly deep-dive into ML/AI research papers focusing on diffusion models, generative AI, and transformer architectures. For practitioners and researchers who want to stay at the cutting edge.",
    recurring: true,
    difficulty: "Advanced",
    rsvpCount: 15,
    avgAttendance: 12,
    icon: BookOpen,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 30,
  },
  {
    id: 6,
    name: "AI Paper Discussion Sessions",
    type: "research",
    venue: "Discord / In-Person",
    address: "Various",
    day: "Biweekly",
    time: "Varies",
    duration: "1.5 hours",
    description:
      "Biweekly deep-dives into the latest AI research. Recent topics include reasoning models, multi-agent systems, and AI safety. Led by community members with research backgrounds at Google and academic institutions.",
    recurring: true,
    difficulty: "Advanced",
    rsvpCount: 18,
    avgAttendance: 14,
    icon: Brain,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 20,
  },
  {
    id: 7,
    name: "Debug & Decaf",
    type: "community",
    venue: "Char & Stave Cafe",
    address: "Ardmore, PA",
    day: "Varies",
    time: "Late Evening",
    duration: "2 hours",
    description:
      "Late-night debugging sessions at a cozy Main Line cafe. Bring your trickiest bugs, pair program with other devs, and solve problems together over decaf. Suburban Philadelphia's coding night out.",
    recurring: true,
    difficulty: "All Levels",
    rsvpCount: 15,
    avgAttendance: 12,
    icon: Coffee,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 15,
  },
  {
    id: 8,
    name: "HackerHouse Coding Night",
    type: "community",
    venue: "Foundry",
    address: "Philadelphia",
    day: "Varies",
    time: "Evening",
    duration: "3 hours",
    description:
      "Code at Philadelphia's premier startup incubator. Foundry houses early-stage companies and provides the energy of a startup environment. Connect with founders while you build.",
    recurring: true,
    difficulty: "All Levels",
    rsvpCount: 22,
    avgAttendance: 18,
    icon: Code,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 15,
  },
  {
    id: 9,
    name: "Founder Friday Startup Coworking",
    type: "startup",
    venue: "Pennovation Center",
    address: "3401 Grays Ferry Ave, Philadelphia",
    day: "Friday",
    time: "10:00 AM - 6:00 PM",
    duration: "Full day",
    description:
      "All-day coworking at UPenn's $37.5M Pennovation Center. Work alongside 70+ companies in robotics, life sciences, and software. Perfect for founders, freelancers, and remote workers seeking startup energy.",
    recurring: true,
    difficulty: "All Levels",
    rsvpCount: 30,
    avgAttendance: 25,
    icon: Rocket,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 20,
  },
  {
    id: 10,
    name: "Philly Founder Pitch Competition",
    type: "startup",
    venue: "Pennovation Center",
    address: "3401 Grays Ferry Ave, Philadelphia",
    day: "Special",
    time: "Evening",
    duration: "3 hours",
    description:
      "Startup pitch competition with judges from Ben Franklin Tech Partners, Wharton, and the VC ecosystem. 277 RSVPs at the inaugural January 2026 event. 14 startups pitched with 3-minute presentations and Q&A.",
    recurring: false,
    difficulty: "All Levels",
    rsvpCount: 277,
    avgAttendance: 200,
    icon: Mic,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 1,
  },
  {
    id: 11,
    name: "Founder Demo Day",
    type: "startup",
    venue: "Pennovation Center",
    address: "3401 Grays Ferry Ave, Philadelphia",
    day: "Special",
    time: "Varies",
    duration: "4 hours",
    description:
      "Startup demo showcases at Pennovation Center. March 6, 2026 is the next event. Present your product to investors, press, and the broader Philadelphia tech ecosystem.",
    recurring: false,
    difficulty: "All Levels",
    rsvpCount: 120,
    avgAttendance: null,
    icon: Rocket,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 0,
  },
  {
    id: 12,
    name: "Statistical / Data Science Talks",
    type: "research",
    venue: "Online",
    address: "Virtual",
    day: "Varies",
    time: "Varies",
    duration: "1.5 hours",
    description:
      "Online presentations on statistical methods, data science workflows, and applied ML. Expert speakers from the Philadelphia data community share real-world case studies and techniques.",
    recurring: true,
    difficulty: "Intermediate to Advanced",
    rsvpCount: 25,
    avgAttendance: 18,
    icon: BarChart3,
    meetupLink: "meetup.com/code-coffee-philly",
    pastEvents: 10,
  },
];

const EVENT_TYPES = [
  { value: "all", label: "All Events" },
  { value: "community", label: "Community" },
  { value: "workshop", label: "Workshops" },
  { value: "skills", label: "Skills" },
  { value: "research", label: "Research" },
  { value: "startup", label: "Startup" },
];

const VENUES = [
  { value: "all", label: "All Venues" },
  { value: "The Turkish Brew", label: "Turkish Brew" },
  { value: "Pennovation Center", label: "Pennovation" },
  { value: "Localhost Game Lounge", label: "Localhost" },
  { value: "Foundry", label: "Foundry" },
  { value: "Char & Stave Cafe", label: "Char & Stave" },
  { value: "Discord", label: "Discord" },
  { value: "Online", label: "Online" },
];

const DAYS = [
  { value: "all", label: "All Days" },
  { value: "Monday", label: "Mon" },
  { value: "Tuesday", label: "Tue" },
  { value: "Wednesday", label: "Wed" },
  { value: "Thursday", label: "Thu" },
  { value: "Friday", label: "Fri" },
  { value: "Saturday", label: "Sat" },
  { value: "Sunday", label: "Sun" },
  { value: "Biweekly", label: "Biweekly" },
  { value: "Special", label: "Special" },
];

const DIFFICULTIES = [
  { value: "all", label: "All Levels" },
  { value: "All Levels", label: "Beginner Friendly" },
  { value: "Beginner to Intermediate", label: "Beginner-Int." },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Intermediate to Advanced", label: "Int.-Advanced" },
  { value: "Advanced", label: "Advanced" },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function EventCalendarHub() {
  const [viewMode, setViewMode] = useState("list");
  const [currentMonth, setCurrentMonth] = useState(1); // Feb 2026
  const [currentYear] = useState(2026);
  const [filterType, setFilterType] = useState("all");
  const [filterVenue, setFilterVenue] = useState("all");
  const [filterDay, setFilterDay] = useState("all");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [visibleSections, setVisibleSections] = useState(new Set());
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

  const filteredEvents = EVENT_DATA.filter((event) => {
    if (filterType !== "all" && event.type !== filterType) return false;
    if (filterVenue !== "all" && event.venue !== filterVenue) return false;
    if (filterDay !== "all" && event.day !== filterDay) return false;
    if (filterDifficulty !== "all" && event.difficulty !== filterDifficulty) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        event.name.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q) ||
        event.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeFilterCount = [filterType, filterVenue, filterDay, filterDifficulty].filter(
    (f) => f !== "all"
  ).length + (searchQuery ? 1 : 0);

  const clearFilters = () => {
    setFilterType("all");
    setFilterVenue("all");
    setFilterDay("all");
    setFilterDifficulty("all");
    setSearchQuery("");
  };

  // Calendar helpers
  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

  // Map events to days of the week for calendar
  const dayMap = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };

  const getEventsForDay = (dayNum) => {
    const date = new Date(currentYear, currentMonth, dayNum);
    const dayOfWeek = DAYS_OF_WEEK[date.getDay()];
    const fullDay = Object.keys(dayMap).find(
      (key) => dayMap[key] === date.getDay()
    );

    return filteredEvents.filter((e) => {
      if (e.day === fullDay) return true;
      if (e.day === "Biweekly" && fullDay === "Wednesday" && dayNum % 14 < 7) return true;
      if (e.day === "Varies") return false;
      if (e.day === "Special") return false;
      return false;
    });
  };

  const typeColors = {
    community: "rgba(232,145,58,0.8)",
    workshop: "rgba(76,175,80,0.8)",
    skills: "rgba(33,150,243,0.8)",
    research: "rgba(156,39,176,0.8)",
    startup: "rgba(255,87,34,0.8)",
  };

  const s = {
    page: {
      background: "#0A0A0A",
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      minHeight: "100vh",
    },
    maxW: { maxWidth: "1200px", margin: "0 auto", padding: "0 24px" },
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
      fontSize: "clamp(32px, 5vw, 56px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.1,
      marginBottom: "20px",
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
      padding: "24px",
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
      padding: "12px 24px",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "13px",
      fontWeight: 700,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    filterSelect: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.1)",
      borderRadius: "10px",
      padding: "10px 14px",
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "13px",
      cursor: "pointer",
      outline: "none",
      appearance: "none",
      WebkitAppearance: "none",
      minWidth: "120px",
    },
    viewToggle: (isActive) => ({
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "36px",
      height: "36px",
      borderRadius: "8px",
      border: "none",
      background: isActive ? "rgba(232,145,58,0.15)" : "transparent",
      color: isActive ? "#E8913A" : "rgba(245,240,235,0.3)",
      cursor: "pointer",
      transition: "all 0.2s ease",
    }),
    typeBadge: (type) => ({
      display: "inline-block",
      fontFamily: "'Space Mono', monospace",
      fontSize: "9px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      padding: "3px 8px",
      borderRadius: "100px",
      background: `${typeColors[type] || "rgba(245,240,235,0.1)"}20`,
      color: typeColors[type] || "rgba(245,240,235,0.5)",
    }),
    animateIn: (visible, delay = 0) => ({
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
    }),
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
          padding: "80px 24px 40px",
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.10) 0%, transparent 70%)",
        }}
      >
        <div style={s.maxW}>
          <div style={s.animateIn(isVisible("hero"))}>
            <span style={s.label}>Event Calendar</span>
            <h1 style={s.h1}>12+ Formats. Every Week.</h1>
            <p style={{ ...s.body, maxWidth: "600px", marginBottom: "32px" }}>
              Saturday coding sessions at Turkish Brew. All-day coworking
              at UPenn's Pennovation Center. Late-night debugging at Char & Stave.
              There is always something happening in Philadelphia's most active
              developer community.
            </p>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "20px",
              maxWidth: "600px",
              ...s.animateIn(isVisible("hero"), 200),
            }}
          >
            {[
              { num: "204+", lbl: "Past Events" },
              { num: "~51", lbl: "Upcoming" },
              { num: "12+", lbl: "Formats" },
              { num: "4.7", lbl: "Avg Rating" },
            ].map((st) => (
              <div key={st.lbl}>
                <div style={s.statNum}>{st.num}</div>
                <div style={s.statLabel}>{st.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <section
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(10,10,10,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(245,240,235,0.06)",
          padding: "12px 24px",
        }}
      >
        <div
          style={{
            ...s.maxW,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
            padding: 0,
          }}
        >
          {/* View toggles */}
          <div style={{ display: "flex", gap: "4px" }}>
            {[
              { mode: "list", icon: List },
              { mode: "week", icon: Grid3X3 },
              { mode: "month", icon: Calendar },
            ].map(({ mode, icon: Icon }) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                style={s.viewToggle(viewMode === mode)}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>

          {/* Search */}
          <div
            style={{
              position: "relative",
              flex: "1 1 200px",
              maxWidth: "300px",
            }}
          >
            <Search
              size={14}
              color="rgba(245,240,235,0.3)"
              style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                ...s.filterSelect,
                width: "100%",
                paddingLeft: "34px",
                minWidth: "unset",
              }}
            />
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              ...s.viewToggle(showFilters),
              width: "auto",
              padding: "8px 14px",
              display: "flex",
              gap: "6px",
              fontSize: "12px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <Filter size={14} />
            Filters
            {activeFilterCount > 0 && (
              <span
                style={{
                  background: "#E8913A",
                  color: "#0A0A0A",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: 700,
                }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filter Bar */}
        {showFilters && (
          <div
            style={{
              ...s.maxW,
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              paddingTop: "12px",
              paddingBottom: "4px",
              alignItems: "center",
            }}
          >
            {[
              { value: filterType, setter: setFilterType, options: EVENT_TYPES },
              { value: filterVenue, setter: setFilterVenue, options: VENUES },
              { value: filterDay, setter: setFilterDay, options: DAYS },
              { value: filterDifficulty, setter: setFilterDifficulty, options: DIFFICULTIES },
            ].map((filter, idx) => (
              <select
                key={idx}
                value={filter.value}
                onChange={(e) => filter.setter(e.target.value)}
                style={s.filterSelect}
              >
                {filter.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ))}
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                style={{
                  background: "none",
                  border: "none",
                  color: "#E8913A",
                  fontSize: "12px",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <X size={12} /> Clear all
              </button>
            )}
          </div>
        )}
      </section>

      {/* Main Content */}
      <section ref={registerRef("content")} style={{ padding: "40px 24px 80px" }}>
        <div style={s.maxW}>
          {/* Results count */}
          <div
            style={{
              fontSize: "13px",
              color: "rgba(245,240,235,0.35)",
              marginBottom: "24px",
            }}
          >
            Showing {filteredEvents.length} of {EVENT_DATA.length} event formats
          </div>

          {/* LIST VIEW */}
          {viewMode === "list" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {filteredEvents.map((event, idx) => {
                const Icon = event.icon;
                return (
                  <div
                    key={event.id}
                    style={{
                      ...s.card,
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: "16px",
                      cursor: "pointer",
                      ...s.animateIn(isVisible("content"), idx * 50),
                    }}
                    onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(232,145,58,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", flex: "1 1 auto" }}>
                        <div
                          style={{
                            width: "44px",
                            height: "44px",
                            borderRadius: "12px",
                            background: "rgba(232,145,58,0.08)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={20} color="#E8913A" />
                        </div>
                        <div>
                          <div style={{ fontSize: "16px", fontWeight: 600, marginBottom: "6px" }}>
                            {event.name}
                          </div>
                          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                            <span style={s.typeBadge(event.type)}>{event.type}</span>
                            <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "rgba(245,240,235,0.4)" }}>
                              <MapPin size={11} /> {event.venue}
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "rgba(245,240,235,0.4)" }}>
                              <Clock size={11} /> {event.day} {event.time}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", gap: "16px", alignItems: "center", flexShrink: 0 }}>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "rgba(245,240,235,0.5)" }}>
                            <Users size={12} />
                            {event.rsvpCount} RSVPs
                          </div>
                          <div style={{ fontSize: "11px", color: "rgba(245,240,235,0.25)", marginTop: "2px" }}>
                            {event.difficulty}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded content */}
                    {selectedEvent === event.id && (
                      <div
                        style={{
                          paddingTop: "16px",
                          borderTop: "1px solid rgba(245,240,235,0.06)",
                        }}
                      >
                        <p style={{ ...s.body, fontSize: "14px", marginBottom: "16px" }}>
                          {event.description}
                        </p>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                            gap: "16px",
                            marginBottom: "16px",
                          }}
                        >
                          <div>
                            <div style={s.statLabel}>Duration</div>
                            <div style={{ fontSize: "14px", fontWeight: 600, marginTop: "4px" }}>{event.duration}</div>
                          </div>
                          <div>
                            <div style={s.statLabel}>Avg Attendance</div>
                            <div style={{ fontSize: "14px", fontWeight: 600, marginTop: "4px" }}>{event.avgAttendance || "TBD"}</div>
                          </div>
                          <div>
                            <div style={s.statLabel}>Past Events</div>
                            <div style={{ fontSize: "14px", fontWeight: 600, marginTop: "4px" }}>{event.pastEvents}</div>
                          </div>
                          <div>
                            <div style={s.statLabel}>Recurring</div>
                            <div style={{ fontSize: "14px", fontWeight: 600, marginTop: "4px" }}>{event.recurring ? "Yes" : "One-time"}</div>
                          </div>
                        </div>
                        <button
                          style={s.btn}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#C4722C";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#E8913A";
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          RSVP on Meetup
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* WEEK VIEW */}
          {viewMode === "week" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "8px" }}>
                {DAYS_OF_WEEK.map((day) => (
                  <div
                    key={day}
                    style={{
                      textAlign: "center",
                      padding: "12px 4px",
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "11px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "rgba(245,240,235,0.4)",
                    }}
                  >
                    {day}
                  </div>
                ))}
                {DAYS_OF_WEEK.map((day) => {
                  const fullDay = Object.keys(dayMap).find((k) => dayMap[k] === DAYS_OF_WEEK.indexOf(day));
                  const events = filteredEvents.filter((e) => {
                    if (e.day === fullDay) return true;
                    if (e.day === "Biweekly" && fullDay === "Wednesday") return true;
                    return false;
                  });
                  return (
                    <div
                      key={`events-${day}`}
                      style={{
                        ...s.card,
                        padding: "12px",
                        minHeight: "120px",
                      }}
                    >
                      {events.length === 0 && (
                        <div style={{ fontSize: "12px", color: "rgba(245,240,235,0.15)", textAlign: "center", paddingTop: "20px" }}>
                          No events
                        </div>
                      )}
                      {events.map((event) => {
                        const Icon = event.icon;
                        return (
                          <div
                            key={event.id}
                            style={{
                              padding: "8px",
                              marginBottom: "6px",
                              borderRadius: "8px",
                              background: `${typeColors[event.type]}10`,
                              borderLeft: `3px solid ${typeColors[event.type]}`,
                              cursor: "pointer",
                            }}
                            onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                          >
                            <div style={{ fontSize: "12px", fontWeight: 600, marginBottom: "2px", lineHeight: 1.3 }}>
                              {event.name.length > 25 ? event.name.substring(0, 25) + "..." : event.name}
                            </div>
                            <div style={{ fontSize: "10px", color: "rgba(245,240,235,0.4)" }}>
                              {event.time}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* Selected event detail */}
              {selectedEvent && (
                <div style={{ ...s.card, marginTop: "24px" }}>
                  {(() => {
                    const event = EVENT_DATA.find((e) => e.id === selectedEvent);
                    if (!event) return null;
                    const Icon = event.icon;
                    return (
                      <div>
                        <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px" }}>
                          <Icon size={20} color="#E8913A" />
                          <div style={{ fontSize: "18px", fontWeight: 600 }}>{event.name}</div>
                          <button
                            onClick={() => setSelectedEvent(null)}
                            style={{ marginLeft: "auto", background: "none", border: "none", color: "rgba(245,240,235,0.3)", cursor: "pointer" }}
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <p style={{ ...s.body, fontSize: "14px" }}>{event.description}</p>
                        <div style={{ display: "flex", gap: "16px", marginTop: "12px", fontSize: "13px", color: "rgba(245,240,235,0.5)" }}>
                          <span><MapPin size={12} style={{ marginRight: "4px" }} />{event.venue}</span>
                          <span><Clock size={12} style={{ marginRight: "4px" }} />{event.time}</span>
                          <span><Users size={12} style={{ marginRight: "4px" }} />{event.rsvpCount} RSVPs</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {/* MONTH VIEW */}
          {viewMode === "month" && (
            <div>
              {/* Month Navigation */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "24px",
                }}
              >
                <button
                  onClick={() => setCurrentMonth((prev) => (prev === 0 ? 11 : prev - 1))}
                  style={{
                    background: "none",
                    border: "1px solid rgba(245,240,235,0.1)",
                    borderRadius: "8px",
                    padding: "8px",
                    color: "rgba(245,240,235,0.5)",
                    cursor: "pointer",
                  }}
                >
                  <ChevronLeft size={16} />
                </button>
                <div
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: "24px",
                    fontStyle: "italic",
                  }}
                >
                  {MONTHS[currentMonth]} {currentYear}
                </div>
                <button
                  onClick={() => setCurrentMonth((prev) => (prev === 11 ? 0 : prev + 1))}
                  style={{
                    background: "none",
                    border: "1px solid rgba(245,240,235,0.1)",
                    borderRadius: "8px",
                    padding: "8px",
                    color: "rgba(245,240,235,0.5)",
                    cursor: "pointer",
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Calendar Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
                {/* Day headers */}
                {DAYS_OF_WEEK.map((d) => (
                  <div
                    key={d}
                    style={{
                      textAlign: "center",
                      padding: "8px",
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "10px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "rgba(245,240,235,0.3)",
                    }}
                  >
                    {d}
                  </div>
                ))}

                {/* Empty cells for offset */}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} style={{ padding: "8px", minHeight: "80px" }} />
                ))}

                {/* Day cells */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const events = getEventsForDay(dayNum);
                  const isToday = dayNum === 14 && currentMonth === 1; // Feb 14, 2026
                  return (
                    <div
                      key={dayNum}
                      style={{
                        background: isToday ? "rgba(232,145,58,0.06)" : "#111111",
                        border: `1px solid ${isToday ? "rgba(232,145,58,0.2)" : "rgba(245,240,235,0.04)"}`,
                        borderRadius: "8px",
                        padding: "8px",
                        minHeight: "80px",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "12px",
                          color: isToday ? "#E8913A" : "rgba(245,240,235,0.4)",
                          marginBottom: "6px",
                        }}
                      >
                        {dayNum}
                      </div>
                      {events.slice(0, 3).map((ev) => (
                        <div
                          key={ev.id}
                          style={{
                            fontSize: "9px",
                            padding: "2px 4px",
                            marginBottom: "3px",
                            borderRadius: "4px",
                            background: `${typeColors[ev.type]}15`,
                            color: typeColors[ev.type],
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            cursor: "pointer",
                          }}
                          onClick={() => setSelectedEvent(ev.id)}
                        >
                          {ev.name.length > 18 ? ev.name.substring(0, 18) + "..." : ev.name}
                        </div>
                      ))}
                      {events.length > 3 && (
                        <div style={{ fontSize: "9px", color: "rgba(245,240,235,0.25)" }}>
                          +{events.length - 3} more
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Past Events Stats */}
          <div
            ref={registerRef("past")}
            style={{
              marginTop: "60px",
              paddingTop: "40px",
              borderTop: "1px solid rgba(245,240,235,0.06)",
            }}
          >
            <div style={s.animateIn(isVisible("past"))}>
              <span style={s.label}>Past Events</span>
              <h2
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: "clamp(24px, 3vw, 36px)",
                  fontStyle: "italic",
                  marginBottom: "24px",
                }}
              >
                204+ Events and Counting
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                  gap: "16px",
                }}
              >
                {[
                  { num: "80+", label: "OG Meetups" },
                  { num: "30+", label: "Localhost Sessions" },
                  { num: "25+", label: "LeetCode Wednesdays" },
                  { num: "20+", label: "AI Workshops" },
                  { num: "20+", label: "Founder Events" },
                  { num: "30+", label: "Paper Discussions" },
                ].map((st, idx) => (
                  <div key={st.label} style={{ ...s.card, textAlign: "center", ...s.animateIn(isVisible("past"), idx * 60) }}>
                    <div style={s.statNum}>{st.num}</div>
                    <div style={s.statLabel}>{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div
            style={{
              textAlign: "center",
              marginTop: "60px",
              paddingTop: "40px",
              borderTop: "1px solid rgba(245,240,235,0.06)",
            }}
          >
            <span style={s.label}>Join Us</span>
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(24px, 3vw, 36px)",
                fontStyle: "italic",
                marginBottom: "16px",
              }}
            >
              Never Miss an Event
            </h2>
            <p style={{ ...s.body, maxWidth: "500px", margin: "0 auto 24px" }}>
              Join 3,500+ members on Meetup and get notified about every event.
              All core programming is free.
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
              <ExternalLink size={12} />
            </button>
            <div style={{ marginTop: "32px", fontSize: "12px", color: "rgba(245,240,235,0.25)" }}>
              meetup.com/code-coffee-philly | phillycodes.rsvp
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
