import { useState, useEffect, useRef } from "react";
import {
  Users,
  Calendar,
  Clock,
  CheckSquare,
  MessageSquare,
  Star,
  Coffee,
  Mic,
  Code2,
  BookOpen,
  Wifi,
  Zap,
  TrendingUp,
  Heart,
  Shield,
  Target,
  BarChart3,
  X,
} from "lucide-react";

const ACCENT = "#E8913A";
const BG = "#0A0A0A";
const BG_CARD = "#111111";
const TEXT = "#F5F0EB";
const TEXT_MUTED = "rgba(245,240,235,0.55)";
const TEXT_FAINT = "rgba(245,240,235,0.25)";
const BORDER = "rgba(245,240,235,0.06)";
const BORDER_HOVER = "rgba(232,145,58,0.25)";
const SUCCESS = "#4CAF50";
const WARNING = "#FF9800";
const ACCENT_GLOW = "rgba(232,145,58,0.08)";

const ORGANIZERS = [
  {
    id: "tony",
    name: "Tony Siu",
    role: "Founder & Lead",
    initials: "TS",
    eventsLed: 42,
    hoursThisMonth: 38,
    totalHours: 420,
    badges: ["founder", "100-events", "press-featured", "ai-lead"],
    upcomingEvents: [
      { name: "Claude Code Saturdays", date: "Feb 15, 2026", venue: "Turkish Brew" },
      { name: "The OG Code & Coffee Meetup", date: "Feb 22, 2026", venue: "Turkish Brew" },
      { name: "Founder Demo Day", date: "Mar 6, 2026", venue: "Pennovation Center" },
    ],
    tasks: [
      { text: "File 501(c)(3) articles of incorporation", status: "in-progress", priority: "high" },
      { text: "Package Claude Code Zero to Hero corporate workshop", status: "in-progress", priority: "high" },
      { text: "Record Founder Demo Day pitch deck review", status: "todo", priority: "medium" },
    ],
    discordChannels: ["#organizers", "#announcements", "#ai-workshops"],
    specialty: "AI/ML Workshops, Pitch Competitions",
  },
  {
    id: "eve",
    name: "Eve",
    role: "Operations Lead",
    initials: "EV",
    eventsLed: 28,
    hoursThisMonth: 22,
    totalHours: 280,
    badges: ["operations", "50-events", "member-onboarding"],
    upcomingEvents: [
      { name: "The OG Code & Coffee Meetup", date: "Feb 15, 2026", venue: "Turkish Brew" },
      { name: "The OG Code & Coffee Meetup", date: "Feb 22, 2026", venue: "Turkish Brew" },
    ],
    tasks: [
      { text: "Set up member intake form for Turkish Brew events", status: "in-progress", priority: "high" },
      { text: "Update venue contact sheet with Matthew Yilmaz", status: "done", priority: "medium" },
      { text: "Organize volunteer schedule for March events", status: "todo", priority: "medium" },
    ],
    discordChannels: ["#organizers", "#events", "#new-members"],
    specialty: "Event Logistics, Member Intake",
  },
  {
    id: "vish",
    name: "Vish",
    role: "Community Manager",
    initials: "VI",
    eventsLed: 20,
    hoursThisMonth: 16,
    totalHours: 200,
    badges: ["community", "discord-mod", "50-events"],
    upcomingEvents: [
      { name: "The OG Code & Coffee Meetup", date: "Feb 15, 2026", venue: "Turkish Brew" },
      { name: "LeetCode Wednesdays", date: "Feb 19, 2026", venue: "Online" },
    ],
    tasks: [
      { text: "Post weekly Discord recap and event highlights", status: "todo", priority: "medium" },
      { text: "Moderate Discord channels and welcome new members", status: "ongoing", priority: "medium" },
    ],
    discordChannels: ["#organizers", "#general", "#introductions"],
    specialty: "Discord Management, Community Engagement",
  },
  {
    id: "derek",
    name: "Derek Meegan",
    role: "Remote Lead / Virtual Events",
    initials: "DM",
    eventsLed: 15,
    hoursThisMonth: 10,
    totalHours: 150,
    badges: ["career-success", "virtual-events", "mentor"],
    upcomingEvents: [
      { name: "Statistical/Data Science Talks", date: "Feb 20, 2026", venue: "Online" },
    ],
    tasks: [
      { text: "Coordinate next online data science talk speaker", status: "in-progress", priority: "medium" },
      { text: "Mentor 2 career changers from Discord", status: "ongoing", priority: "low" },
    ],
    discordChannels: ["#organizers", "#career-help", "#data-science"],
    specialty: "Virtual Events, Career Mentorship",
  },
  {
    id: "nolan",
    name: "Nolan Makatche",
    role: "Partnerships Lead",
    initials: "NM",
    eventsLed: 24,
    hoursThisMonth: 26,
    totalHours: 310,
    badges: ["partnerships", "pennovation", "100-events", "founder"],
    upcomingEvents: [
      { name: "Founder Friday Startup Coworking", date: "Feb 14, 2026", venue: "Pennovation Center" },
      { name: "Founder Friday Startup Coworking", date: "Feb 21, 2026", venue: "Pennovation Center" },
      { name: "Founder Demo Day", date: "Mar 6, 2026", venue: "Pennovation Center" },
    ],
    tasks: [
      { text: "Coordinate Pennovation Center logistics for Demo Day", status: "in-progress", priority: "high" },
      { text: "Recruit 3 new startups for Demo Day applications", status: "in-progress", priority: "medium" },
      { text: "Confirm catering for Founder Friday Feb 21", status: "todo", priority: "low" },
    ],
    discordChannels: ["#organizers", "#founders", "#partnerships"],
    specialty: "Venue Partnerships, Founder Events",
  },
  {
    id: "himanshu",
    name: "Himanshu",
    role: "Technical Lead",
    initials: "HI",
    eventsLed: 18,
    hoursThisMonth: 14,
    totalHours: 180,
    badges: ["technical", "ai-lead", "paper-reading"],
    upcomingEvents: [
      { name: "Diffusion Paper Reading Group", date: "Feb 19, 2026", venue: "Discord" },
      { name: "AI Paper Discussion Sessions", date: "Feb 26, 2026", venue: "Discord/In-person" },
    ],
    tasks: [
      { text: "Select next paper for Diffusion reading group", status: "done", priority: "medium" },
      { text: "Prepare Claude Code workshop teaching materials", status: "in-progress", priority: "high" },
    ],
    discordChannels: ["#organizers", "#ai-papers", "#technical"],
    specialty: "AI Paper Discussions, Technical Workshops",
  },
  {
    id: "christian",
    name: "Christian Iosif",
    role: "Outreach & Sponsors",
    initials: "CI",
    eventsLed: 12,
    hoursThisMonth: 18,
    totalHours: 160,
    badges: ["outreach", "sponsor-relations", "networking"],
    upcomingEvents: [
      { name: "Debug & Decaf", date: "Feb 17, 2026", venue: "Char & Stave, Ardmore" },
      { name: "Networking mixer", date: "Feb 28, 2026", venue: "TBD" },
    ],
    tasks: [
      { text: "Draft sponsor ROI report for Q4 2025 sponsors", status: "in-progress", priority: "high" },
      { text: "Schedule intro meeting with Verizon community relations", status: "todo", priority: "high" },
      { text: "Contact Technical.ly for Demo Day press coverage", status: "todo", priority: "medium" },
    ],
    discordChannels: ["#organizers", "#sponsors", "#press"],
    specialty: "Sponsor Relations, Media Outreach",
  },
  {
    id: "moses",
    name: "Moses",
    role: "Content & Social Media",
    initials: "MO",
    eventsLed: 10,
    hoursThisMonth: 12,
    totalHours: 120,
    badges: ["content-creator", "social-media", "photographer"],
    upcomingEvents: [
      { name: "The OG Code & Coffee Meetup", date: "Feb 15, 2026", venue: "Turkish Brew" },
    ],
    tasks: [
      { text: "Post weekly Instagram story countdown for Saturday meetup", status: "todo", priority: "medium" },
      { text: "Edit and post photos from last pitch competition", status: "in-progress", priority: "medium" },
      { text: "Design Founder Demo Day social graphics", status: "todo", priority: "high" },
    ],
    discordChannels: ["#organizers", "#content", "#social-media"],
    specialty: "Photography, Social Media, Graphics",
  },
  {
    id: "raphael",
    name: "Raphael Namberd",
    role: "Hackathon Lead",
    initials: "RN",
    eventsLed: 8,
    hoursThisMonth: 10,
    totalHours: 100,
    badges: ["hackathon", "career-success", "mentor"],
    upcomingEvents: [
      { name: "HackerHouse Coding Night", date: "Feb 20, 2026", venue: "Foundry" },
    ],
    tasks: [
      { text: "Plan Q2 hackathon theme and sponsor outreach", status: "todo", priority: "medium" },
      { text: "Coordinate with Foundry for next HackerHouse night", status: "in-progress", priority: "low" },
    ],
    discordChannels: ["#organizers", "#hackathons", "#coding"],
    specialty: "Hackathon Organization, Coding Events",
  },
  {
    id: "chris",
    name: "Chris Crimi",
    role: "Finance & CRA Lead",
    initials: "CC",
    eventsLed: 6,
    hoursThisMonth: 20,
    totalHours: 140,
    badges: ["finance", "cra-lead", "pitch-competition"],
    upcomingEvents: [
      { name: "Founder Demo Day", date: "Mar 6, 2026", venue: "Pennovation Center" },
    ],
    tasks: [
      { text: "Prepare CRA Partnership Brief for Citizens Bank outreach", status: "in-progress", priority: "high" },
      { text: "Research CRA officer contacts at Fulton Bank and PNC", status: "todo", priority: "high" },
      { text: "Draft 3-year financial projections for 501(c)(3) filing", status: "todo", priority: "high" },
    ],
    discordChannels: ["#organizers", "#finance", "#sponsors"],
    specialty: "CRA Banking, Financial Strategy",
  },
  {
    id: "ikechukwu",
    name: "Ikechukwu Anude",
    role: "Mentorship Coordinator",
    initials: "IA",
    eventsLed: 10,
    hoursThisMonth: 8,
    totalHours: 90,
    badges: ["mentor", "career-success", "internship-pioneer"],
    upcomingEvents: [
      { name: "The OG Code & Coffee Meetup", date: "Feb 15, 2026", venue: "Turkish Brew" },
      { name: "Coding on Localhost", date: "Feb 16, 2026", venue: "Localhost" },
    ],
    tasks: [
      { text: "Connect 3 job-seeking members with industry contacts", status: "ongoing", priority: "medium" },
      { text: "Organize informal mentorship pairings for new members", status: "todo", priority: "low" },
    ],
    discordChannels: ["#organizers", "#career-help", "#mentorship"],
    specialty: "Career Mentorship, Internship Pipeline",
  },
  {
    id: "jack",
    name: "Jack Ciafardo",
    role: "Workplace Events Lead",
    initials: "JC",
    eventsLed: 8,
    hoursThisMonth: 6,
    totalHours: 80,
    badges: ["workplace-host", "community-leader", "2-year-member"],
    upcomingEvents: [
      { name: "The OG Code & Coffee Meetup", date: "Feb 15, 2026", venue: "Turkish Brew" },
    ],
    tasks: [
      { text: "Explore hosting C&C event at workplace venue", status: "in-progress", priority: "low" },
      { text: "Help onboard 2 new volunteer organizers", status: "todo", priority: "medium" },
    ],
    discordChannels: ["#organizers", "#events"],
    specialty: "Workplace Partnerships, Volunteer Onboarding",
  },
];

const BADGE_INFO = {
  founder: { label: "Founder", icon: Star, color: "#FFD700" },
  "100-events": { label: "100+ Events", icon: Calendar, color: ACCENT },
  "50-events": { label: "50+ Events", icon: Calendar, color: "#C4722C" },
  "press-featured": { label: "Press Featured", icon: Zap, color: "#E91E63" },
  "ai-lead": { label: "AI Lead", icon: Code2, color: "#9C27B0" },
  operations: { label: "Operations", icon: CheckSquare, color: "#2196F3" },
  "member-onboarding": { label: "Onboarding Pro", icon: Users, color: SUCCESS },
  community: { label: "Community Builder", icon: Heart, color: "#F44336" },
  "discord-mod": { label: "Discord Mod", icon: MessageSquare, color: "#7289DA" },
  "career-success": { label: "Career Success", icon: TrendingUp, color: SUCCESS },
  "virtual-events": { label: "Virtual Events", icon: Wifi, color: "#00BCD4" },
  mentor: { label: "Mentor", icon: Heart, color: "#E91E63" },
  partnerships: { label: "Partnerships", icon: Shield, color: ACCENT },
  pennovation: { label: "Pennovation Lead", icon: Target, color: "#3F51B5" },
  technical: { label: "Technical Lead", icon: Code2, color: "#4CAF50" },
  "paper-reading": { label: "Paper Reading", icon: BookOpen, color: "#795548" },
  outreach: { label: "Outreach", icon: Mic, color: WARNING },
  "sponsor-relations": { label: "Sponsor Relations", icon: BarChart3, color: ACCENT },
  networking: { label: "Networking", icon: Users, color: "#009688" },
  "content-creator": { label: "Content Creator", icon: Star, color: "#FF5722" },
  "social-media": { label: "Social Media", icon: Zap, color: "#E91E63" },
  photographer: { label: "Photographer", icon: Star, color: "#9C27B0" },
  hackathon: { label: "Hackathon Lead", icon: Code2, color: "#FF9800" },
  finance: { label: "Finance", icon: BarChart3, color: "#4CAF50" },
  "cra-lead": { label: "CRA Lead", icon: Shield, color: "#2196F3" },
  "pitch-competition": { label: "Pitch Competition", icon: Mic, color: ACCENT },
  "internship-pioneer": { label: "Internship Pioneer", icon: TrendingUp, color: "#00BCD4" },
  "workplace-host": { label: "Workplace Host", icon: Coffee, color: "#795548" },
  "community-leader": { label: "Community Leader", icon: Users, color: SUCCESS },
  "2-year-member": { label: "2-Year Member", icon: Clock, color: "#9C27B0" },
};

const sectionLabel = {
  fontFamily: "'Space Mono', monospace",
  fontSize: "11px",
  letterSpacing: "4px",
  textTransform: "uppercase",
  color: ACCENT,
};

const cardStyle = {
  background: BG_CARD,
  border: `1px solid ${BORDER}`,
  borderRadius: "14px",
  transition: "all 0.3s ease",
};

const statusColors = {
  todo: TEXT_FAINT,
  "in-progress": WARNING,
  ongoing: "#2196F3",
  done: SUCCESS,
};

export default function VolunteerDashboard() {
  const [selectedOrganizer, setSelectedOrganizer] = useState(null);
  const [view, setView] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [taskFilter, setTaskFilter] = useState("all");

  const filteredOrganizers = ORGANIZERS.filter((o) => {
    if (
      searchTerm &&
      !o.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !o.role.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !o.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    )
      return false;
    return true;
  });

  const totalHoursThisMonth = ORGANIZERS.reduce((s, o) => s + o.hoursThisMonth, 0);
  const totalEventsLed = ORGANIZERS.reduce((s, o) => s + o.eventsLed, 0);
  const totalUpcoming = ORGANIZERS.reduce((s, o) => s + o.upcomingEvents.length, 0);
  const openTasks = ORGANIZERS.reduce(
    (s, o) => s + o.tasks.filter((t) => t.status !== "done").length,
    0
  );

  const renderOrganizerCard = (org) => {
    const isSelected = selectedOrganizer?.id === org.id;
    return (
      <div
        key={org.id}
        onClick={() => setSelectedOrganizer(isSelected ? null : org)}
        style={{
          ...cardStyle,
          padding: "20px",
          cursor: "pointer",
          borderColor: isSelected ? ACCENT : BORDER,
          background: isSelected
            ? `linear-gradient(135deg, ${ACCENT_GLOW}, ${BG_CARD})`
            : BG_CARD,
        }}
        onMouseEnter={(e) => {
          if (!isSelected) {
            e.currentTarget.style.borderColor = BORDER_HOVER;
            e.currentTarget.style.transform = "translateY(-2px)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isSelected) {
            e.currentTarget.style.borderColor = BORDER;
            e.currentTarget.style.transform = "translateY(0)";
          }
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "14px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${ACCENT}, #C4722C)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Space Mono', monospace",
              fontSize: "16px",
              fontWeight: 700,
              color: BG,
              flexShrink: 0,
            }}
          >
            {org.initials}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "16px",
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
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              {org.role}
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "8px",
            marginBottom: "14px",
          }}
        >
          {[
            { value: org.eventsLed, label: "Events Led" },
            { value: `${org.hoursThisMonth}h`, label: "This Month" },
            { value: org.upcomingEvents.length, label: "Upcoming" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "8px 4px",
                background: "rgba(245,240,235,0.03)",
                borderRadius: "8px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: ACCENT,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "9px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: TEXT_FAINT,
                  letterSpacing: "0.5px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "12px" }}>
          {org.badges.slice(0, 4).map((badge) => {
            const info = BADGE_INFO[badge];
            if (!info) return null;
            const Icon = info.icon;
            return (
              <div
                key={badge}
                title={info.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "3px 8px",
                  borderRadius: "100px",
                  background: `${info.color}15`,
                  border: `1px solid ${info.color}30`,
                }}
              >
                <Icon size={10} color={info.color} />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "9px",
                    fontWeight: 600,
                    color: info.color,
                  }}
                >
                  {info.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tasks Preview */}
        <div>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: TEXT_FAINT,
              marginBottom: "6px",
            }}
          >
            TASKS ({org.tasks.filter((t) => t.status !== "done").length} open)
          </div>
          {org.tasks.slice(0, 2).map((task, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "4px 0",
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: statusColors[task.status],
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "12px",
                  color: task.status === "done" ? TEXT_FAINT : TEXT_MUTED,
                  textDecoration: task.status === "done" ? "line-through" : "none",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {task.text}
              </span>
            </div>
          ))}
          {org.tasks.length > 2 && (
            <span
              style={{
                fontSize: "11px",
                color: TEXT_FAINT,
                fontStyle: "italic",
              }}
            >
              +{org.tasks.length - 2} more
            </span>
          )}
        </div>
      </div>
    );
  };

  const renderDetailPanel = () => {
    if (!selectedOrganizer) return null;
    const org = selectedOrganizer;
    return (
      <div
        style={{
          ...cardStyle,
          padding: "24px",
          marginBottom: "24px",
          borderColor: ACCENT,
          background: `linear-gradient(135deg, ${ACCENT_GLOW}, ${BG_CARD})`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "20px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${ACCENT}, #C4722C)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Space Mono', monospace",
                fontSize: "22px",
                fontWeight: 700,
                color: BG,
              }}
            >
              {org.initials}
            </div>
            <div>
              <h2
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "28px",
                  color: TEXT,
                  margin: "0 0 4px",
                }}
              >
                {org.name}
              </h2>
              <p style={{ ...sectionLabel, margin: 0 }}>{org.role}</p>
              <p
                style={{
                  fontSize: "13px",
                  color: TEXT_MUTED,
                  margin: "4px 0 0",
                }}
              >
                {org.specialty}
              </p>
            </div>
          </div>
          <button
            onClick={() => setSelectedOrganizer(null)}
            style={{
              background: "transparent",
              border: `1px solid rgba(245,240,235,0.12)`,
              borderRadius: "8px",
              color: TEXT_FAINT,
              cursor: "pointer",
              padding: "6px",
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "10px",
            marginBottom: "24px",
          }}
        >
          {[
            { value: org.eventsLed, label: "Events Led" },
            { value: `${org.hoursThisMonth}h`, label: "Hours This Month" },
            { value: `${org.totalHours}h`, label: "Total Hours" },
            { value: org.upcomingEvents.length, label: "Upcoming Events" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                padding: "14px",
                background: "rgba(245,240,235,0.03)",
                borderRadius: "10px",
                textAlign: "center",
                border: `1px solid ${BORDER}`,
              }}
            >
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: ACCENT,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "10px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: TEXT_MUTED,
                  letterSpacing: "0.5px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "16px",
          }}
        >
          {/* Upcoming Events */}
          <div>
            <p style={{ ...sectionLabel, marginBottom: "10px" }}>UPCOMING ASSIGNMENTS</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {org.upcomingEvents.map((ev, i) => (
                <div
                  key={i}
                  style={{
                    padding: "12px 14px",
                    background: "rgba(245,240,235,0.03)",
                    borderRadius: "10px",
                    border: `1px solid ${BORDER}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: TEXT,
                      marginBottom: "4px",
                    }}
                  >
                    {ev.name}
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "11px",
                        color: ACCENT,
                      }}
                    >
                      {ev.date}
                    </span>
                    <span style={{ fontSize: "12px", color: TEXT_FAINT }}>{ev.venue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div>
            <p style={{ ...sectionLabel, marginBottom: "10px" }}>ACTION ITEMS</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {org.tasks.map((task, i) => (
                <div
                  key={i}
                  style={{
                    padding: "12px 14px",
                    background: "rgba(245,240,235,0.03)",
                    borderRadius: "10px",
                    border: `1px solid ${BORDER}`,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: statusColors[task.status],
                      flexShrink: 0,
                      marginTop: "5px",
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontSize: "13px",
                        color: task.status === "done" ? TEXT_FAINT : TEXT,
                        margin: "0 0 4px",
                        textDecoration: task.status === "done" ? "line-through" : "none",
                      }}
                    >
                      {task.text}
                    </p>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <span
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "9px",
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          color: statusColors[task.status],
                        }}
                      >
                        {task.status}
                      </span>
                      {task.priority === "high" && (
                        <span
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "9px",
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            color: "#F44336",
                          }}
                        >
                          HIGH
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Communication & Badges */}
          <div>
            <p style={{ ...sectionLabel, marginBottom: "10px" }}>DISCORD CHANNELS</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
              {org.discordChannels.map((channel, i) => (
                <a
                  key={i}
                  href="https://discord.gg/5Vev8Ur3HX"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "6px 12px",
                    borderRadius: "100px",
                    background: "rgba(114,137,218,0.1)",
                    border: "1px solid rgba(114,137,218,0.2)",
                    color: "#7289DA",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "11px",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(114,137,218,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(114,137,218,0.1)";
                  }}
                >
                  {channel}
                </a>
              ))}
            </div>

            <p style={{ ...sectionLabel, marginBottom: "10px" }}>RECOGNITION BADGES</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {org.badges.map((badge) => {
                const info = BADGE_INFO[badge];
                if (!info) return null;
                const Icon = info.icon;
                return (
                  <div
                    key={badge}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "5px 10px",
                      borderRadius: "100px",
                      background: `${info.color}15`,
                      border: `1px solid ${info.color}30`,
                    }}
                  >
                    <Icon size={12} color={info.color} />
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "10px",
                        fontWeight: 600,
                        color: info.color,
                      }}
                    >
                      {info.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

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

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "32px 16px",
          background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 60%)`,
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "24px" }}>
          <p style={sectionLabel}>ORGANIZER OPERATIONS</p>
          <h1
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(28px, 5vw, 42px)",
              color: TEXT,
              margin: "8px 0 8px",
            }}
          >
            Volunteer Organizer Dashboard
          </h1>
          <p style={{ fontSize: "15px", color: TEXT_MUTED, margin: 0 }}>
            Track assignments, hours, tasks, and recognition for all 12 Code & Coffee organizers.
          </p>
        </div>

        {/* Global Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "10px",
            marginBottom: "24px",
          }}
        >
          {[
            { value: "12", label: "Active Organizers", icon: Users, color: ACCENT },
            { value: totalEventsLed, label: "Total Events Led", icon: Calendar, color: SUCCESS },
            { value: `${totalHoursThisMonth}h`, label: "Hours This Month", icon: Clock, color: "#2196F3" },
            { value: totalUpcoming, label: "Upcoming Events", icon: Calendar, color: WARNING },
            { value: openTasks, label: "Open Tasks", icon: CheckSquare, color: "#F44336" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} style={{ ...cardStyle, padding: "16px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <Icon size={14} color={stat.color} />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "11px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      color: TEXT_MUTED,
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "24px",
                    fontWeight: 700,
                    color: stat.color,
                  }}
                >
                  {stat.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Search */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 16px",
              background: BG_CARD,
              borderRadius: "100px",
              border: `1px solid ${BORDER}`,
              flex: 1,
              maxWidth: "360px",
              minWidth: "200px",
            }}
          >
            <Users size={14} color={TEXT_FAINT} />
            <input
              type="text"
              placeholder="Search organizers, roles, specialties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                background: "transparent",
                color: TEXT,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                width: "100%",
              }}
            />
          </div>
        </div>

        {/* Detail Panel */}
        {renderDetailPanel()}

        {/* Organizer Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "12px",
          }}
        >
          {filteredOrganizers.map((org) => renderOrganizerCard(org))}
        </div>

        {/* Communication Hub */}
        <div style={{ marginTop: "32px" }}>
          <p style={sectionLabel}>COMMUNICATION HUB</p>
          <h2
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontSize: "24px",
              color: TEXT,
              margin: "8px 0 16px",
            }}
          >
            Discord Channels
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "10px",
            }}
          >
            {[
              { channel: "#organizers", purpose: "Private organizer coordination", members: "12" },
              { channel: "#announcements", purpose: "Community-wide announcements", members: "3,500+" },
              { channel: "#events", purpose: "Event planning and logistics", members: "Organizers" },
              { channel: "#sponsors", purpose: "Sponsor outreach coordination", members: "4" },
              { channel: "#finance", purpose: "Budget and CRA discussions", members: "3" },
              { channel: "#content", purpose: "Social media and content planning", members: "4" },
              { channel: "#ai-papers", purpose: "Paper reading group discussions", members: "50+" },
              { channel: "#career-help", purpose: "Job seeking and mentorship", members: "200+" },
              { channel: "#founders", purpose: "Startup founder discussions", members: "100+" },
              { channel: "#general", purpose: "Community conversation", members: "3,500+" },
            ].map((ch, i) => (
              <a
                key={i}
                href="https://discord.gg/5Vev8Ur3HX"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...cardStyle,
                  padding: "14px 16px",
                  textDecoration: "none",
                  display: "block",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = BORDER_HOVER;
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = BORDER;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#7289DA",
                    marginBottom: "4px",
                  }}
                >
                  {ch.channel}
                </div>
                <p
                  style={{
                    fontSize: "12px",
                    color: TEXT_MUTED,
                    margin: "0 0 4px",
                  }}
                >
                  {ch.purpose}
                </p>
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "10px",
                    color: TEXT_FAINT,
                  }}
                >
                  {ch.members} members
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: "32px", textAlign: "center", padding: "20px" }}>
          <p style={{ fontSize: "12px", color: TEXT_FAINT }}>
            Code & Coffee Philadelphia -- Volunteer Organizer Dashboard -- 12 Organizers, 217+ Events, Since March 2024
          </p>
        </div>
      </div>
    </div>
  );
}
