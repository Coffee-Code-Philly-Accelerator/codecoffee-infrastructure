import { useState, useEffect, useRef } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coffee,
  Mic,
  Code2,
  BookOpen,
  Users,
  Wifi,
  MapPin,
  User,
  RotateCcw,
  Search,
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

const ORGANIZERS_LIST = [
  "Tony Siu",
  "Eve",
  "Vish",
  "Derek Meegan",
  "Nolan Makatche",
  "Himanshu",
  "Christian Iosif",
  "Moses",
  "Raphael Namberd",
  "Chris Crimi",
  "Jack Ciafardo",
  "Ikechukwu Anude",
];

const TEMPLATES = {
  weekly: {
    label: "Weekly Meetup",
    icon: Coffee,
    description: "The OG Code & Coffee Saturday meetup at The Turkish Brew. 60-120 attendees, weekly cadence.",
    venue: "The Turkish Brew, 1444 N 7th St",
    capacity: "60 seated / 100 standing / 120 max",
    defaultAssign: "Eve",
    sections: [
      {
        title: "4 Weeks Before",
        phase: "pre-4w",
        items: [
          { text: "Confirm venue availability with Matthew Yilmaz (Turkish Brew Event Manager)", assign: "Eve", priority: "high" },
          { text: "Create Meetup event listing with description, agenda, and venue details", assign: "Tony Siu", priority: "high" },
          { text: "Post event announcement on Discord #events channel", assign: "Vish", priority: "medium" },
          { text: "Schedule Instagram story / post with event details", assign: "Moses", priority: "medium" },
        ],
      },
      {
        title: "2 Weeks Before",
        phase: "pre-2w",
        items: [
          { text: "Check RSVP count on Meetup -- plan seating layout accordingly", assign: "Eve", priority: "high" },
          { text: "Confirm any guest speakers or workshop leads", assign: "Tony Siu", priority: "medium" },
          { text: "Prepare discussion topic or project showcase theme for the week", assign: "Himanshu", priority: "medium" },
          { text: "Send reminder message on Discord with RSVP link", assign: "Vish", priority: "low" },
        ],
      },
      {
        title: "1 Week Before",
        phase: "pre-1w",
        items: [
          { text: "Send Meetup reminder to all RSVPs", assign: "Tony Siu", priority: "high" },
          { text: "Confirm A/V needs: projector, WiFi password, power strip locations", assign: "Eve", priority: "medium" },
          { text: "Prepare name tags, sign-in sheet, and new member intake forms", assign: "Moses", priority: "medium" },
          { text: "Post Instagram story countdown", assign: "Moses", priority: "low" },
        ],
      },
      {
        title: "Day-Of Logistics",
        phase: "day-of",
        items: [
          { text: "Arrive 30 min early -- arrange tables, test projector, set up sign-in", assign: "Eve", priority: "high" },
          { text: "Put out Code & Coffee signage at entrance and inside venue", assign: "Moses", priority: "high" },
          { text: "Welcome new members personally -- introduce them to at least 2 regulars", assign: "Tony Siu", priority: "high" },
          { text: "Run opening circle: brief welcome, announcements, upcoming events", assign: "Tony Siu", priority: "high" },
          { text: "Take event photos for Instagram and website", assign: "Moses", priority: "medium" },
          { text: "Collect new member intake forms (name, email, zip, goals)", assign: "Eve", priority: "high" },
          { text: "Facilitate organic conversations -- connect people with shared interests", assign: "All organizers", priority: "medium" },
          { text: "End-of-event announcements: next week, upcoming special events, Discord", assign: "Tony Siu", priority: "medium" },
        ],
      },
      {
        title: "Post-Event Follow-Up",
        phase: "post",
        items: [
          { text: "Post event recap + photos to Instagram within 24 hours", assign: "Moses", priority: "high" },
          { text: "Send thank-you message on Discord #general with event highlights", assign: "Vish", priority: "medium" },
          { text: "Enter new member data into tracking spreadsheet", assign: "Eve", priority: "high" },
          { text: "Update Meetup event with photos and attendance count", assign: "Tony Siu", priority: "medium" },
          { text: "Note any issues, feedback, or improvements for next week", assign: "Eve", priority: "low" },
          { text: "Thank Turkish Brew staff -- maintain the relationship", assign: "Eve", priority: "medium" },
        ],
      },
    ],
  },
  pitch: {
    label: "Pitch Competition",
    icon: Mic,
    description: "Startup pitch event at Pennovation Center. Inaugural event had 277 RSVPs, 28 applications, 14 startups.",
    venue: "Pennovation Center, 3401 Grays Ferry Ave",
    capacity: "Stadium seating lobby + meeting rooms",
    defaultAssign: "Chris Crimi",
    sections: [
      {
        title: "4 Weeks Before",
        phase: "pre-4w",
        items: [
          { text: "Confirm Pennovation Center venue booking and AV setup (Nolan Makatche)", assign: "Nolan Makatche", priority: "high" },
          { text: "Open pitch applications -- create application form with 3-min pitch format", assign: "Tony Siu", priority: "high" },
          { text: "Recruit judges panel (target: VC, angel investor, corporate exec, academic)", assign: "Chris Crimi", priority: "high" },
          { text: "Reach out to sponsors: Google, Pinecone, Ben Franklin, Ionos, SaaS Talent, Pilot", assign: "Chris Crimi", priority: "high" },
          { text: "Create Meetup event listing with competition details and application link", assign: "Tony Siu", priority: "high" },
          { text: "Coordinate media outreach: Technical.ly, Technically Philly, Billy Penn", assign: "Christian Iosif", priority: "medium" },
          { text: "Design promotional graphics with sponsor logos for social media", assign: "Moses", priority: "medium" },
        ],
      },
      {
        title: "2 Weeks Before",
        phase: "pre-2w",
        items: [
          { text: "Close pitch applications -- review and select finalists (target 10-15)", assign: "Tony Siu", priority: "high" },
          { text: "Confirm all judges: send calendar invites with venue address and agenda", assign: "Chris Crimi", priority: "high" },
          { text: "Prepare judging rubric and scorecards (feasibility, market, team, innovation)", assign: "Chris Crimi", priority: "high" },
          { text: "Confirm sponsor deliverables: logos, mentions, booth space, prizes", assign: "Christian Iosif", priority: "medium" },
          { text: "Order any printed materials: programs, name badges, sponsor banners", assign: "Moses", priority: "medium" },
          { text: "Brief all selected startups: format (3 min pitch + 3-5 min Q&A), tech setup", assign: "Tony Siu", priority: "high" },
          { text: "Plan networking segment: post-pitch mixer with food and drinks", assign: "Nolan Makatche", priority: "medium" },
        ],
      },
      {
        title: "1 Week Before",
        phase: "pre-1w",
        items: [
          { text: "Send final logistics email to all RSVPs (277+ for inaugural)", assign: "Tony Siu", priority: "high" },
          { text: "Confirm catering/refreshments order for Pennovation", assign: "Nolan Makatche", priority: "medium" },
          { text: "Run tech rehearsal: projector, microphones, timer display, backup laptop", assign: "Nolan Makatche", priority: "high" },
          { text: "Brief volunteer team on roles: registration, timing, photography, door", assign: "Eve", priority: "high" },
          { text: "Prepare judges gift/thank-you packets", assign: "Chris Crimi", priority: "low" },
          { text: "Push final social media blitz: Instagram, LinkedIn, Meetup, Discord", assign: "Moses", priority: "medium" },
        ],
      },
      {
        title: "Day-Of Logistics",
        phase: "day-of",
        items: [
          { text: "Arrive 90 min early -- venue setup, registration desk, AV check", assign: "Nolan Makatche", priority: "high" },
          { text: "Set up sponsor signage and booth areas", assign: "Moses", priority: "high" },
          { text: "Brief judges in private room: scoring criteria, timing, Q&A protocol", assign: "Chris Crimi", priority: "high" },
          { text: "Brief pitchers in separate room: order, tech, backup slides on USB", assign: "Tony Siu", priority: "high" },
          { text: "Run registration/check-in desk -- collect attendee data", assign: "Eve", priority: "high" },
          { text: "MC opening: welcome, sponsors, judges introductions, format explanation", assign: "Tony Siu", priority: "high" },
          { text: "Run pitch timer (strict 3 minutes) and manage transitions", assign: "Himanshu", priority: "high" },
          { text: "Photograph/video each pitch for post-event content", assign: "Moses", priority: "medium" },
          { text: "Tabulate scores during networking break", assign: "Chris Crimi", priority: "high" },
          { text: "Announce winners, distribute prizes, closing remarks", assign: "Tony Siu", priority: "high" },
          { text: "Facilitate networking mixer -- connect startups with judges and sponsors", assign: "All organizers", priority: "medium" },
        ],
      },
      {
        title: "Post-Event Follow-Up",
        phase: "post",
        items: [
          { text: "Send thank-you emails to judges, sponsors, and pitchers within 24 hours", assign: "Chris Crimi", priority: "high" },
          { text: "Post event recap with photos and winners on all platforms", assign: "Moses", priority: "high" },
          { text: "Share pitch recordings/highlight reel on YouTube and social media", assign: "Moses", priority: "medium" },
          { text: "Send sponsor ROI report: attendance, media coverage, logo impressions", assign: "Christian Iosif", priority: "high" },
          { text: "Collect attendee feedback via post-event survey", assign: "Eve", priority: "medium" },
          { text: "Follow up with winning startups for demo day invitation (March 6, 2026)", assign: "Tony Siu", priority: "high" },
          { text: "Pitch media coverage: Technical.ly story, LinkedIn post, newsletter feature", assign: "Christian Iosif", priority: "medium" },
          { text: "Debrief meeting with organizer team: what worked, what to improve", assign: "Tony Siu", priority: "medium" },
        ],
      },
    ],
  },
  hackathon: {
    label: "Hackathon",
    icon: Code2,
    description: "Multi-hour or multi-day build event. Teams form, build, and present projects. Great for portfolio building.",
    venue: "Pennovation Center or Foundry Hub",
    capacity: "50-100 participants",
    defaultAssign: "Raphael Namberd",
    sections: [
      {
        title: "4 Weeks Before",
        phase: "pre-4w",
        items: [
          { text: "Define hackathon theme and challenge tracks (AI, Web, Mobile, Open)", assign: "Tony Siu", priority: "high" },
          { text: "Secure venue and confirm 8-12 hour availability (or multi-day)", assign: "Nolan Makatche", priority: "high" },
          { text: "Recruit sponsors for prizes (API credits, cash, mentorship sessions)", assign: "Christian Iosif", priority: "high" },
          { text: "Create registration form: individual or team, skill level, tech stack preferences", assign: "Raphael Namberd", priority: "high" },
          { text: "Plan mentorship roster -- recruit 5-8 experienced devs as floating mentors", assign: "Himanshu", priority: "medium" },
          { text: "Confirm WiFi capacity for 50-100 simultaneous devices", assign: "Nolan Makatche", priority: "medium" },
        ],
      },
      {
        title: "2 Weeks Before",
        phase: "pre-2w",
        items: [
          { text: "Close registration or set capacity cap -- form waiting list if needed", assign: "Raphael Namberd", priority: "high" },
          { text: "Send team-formation thread on Discord -- help solo participants find teams", assign: "Vish", priority: "high" },
          { text: "Prepare judging criteria: technical execution, creativity, impact, presentation", assign: "Tony Siu", priority: "medium" },
          { text: "Arrange food and drinks for the duration (breakfast, lunch, snacks, coffee)", assign: "Eve", priority: "medium" },
          { text: "Prepare starter repos, API keys, and resource links for participants", assign: "Himanshu", priority: "medium" },
        ],
      },
      {
        title: "1 Week Before",
        phase: "pre-1w",
        items: [
          { text: "Send final participant email: schedule, what to bring, parking, team info", assign: "Raphael Namberd", priority: "high" },
          { text: "Confirm judges panel for demo presentations", assign: "Chris Crimi", priority: "high" },
          { text: "Test all tech: WiFi, projector, power strips, extension cords at every table", assign: "Nolan Makatche", priority: "high" },
          { text: "Create submission form (GitHub link, demo video, slide deck)", assign: "Himanshu", priority: "medium" },
        ],
      },
      {
        title: "Day-Of Logistics",
        phase: "day-of",
        items: [
          { text: "Setup: registration desk, team areas, snack station, mentor lounge", assign: "Raphael Namberd", priority: "high" },
          { text: "Opening ceremony: rules, timeline, challenge tracks, prizes, mentor intros", assign: "Tony Siu", priority: "high" },
          { text: "Facilitate team formation for solo participants", assign: "Vish", priority: "high" },
          { text: "Run floating mentor schedule -- rotate mentors across teams", assign: "Himanshu", priority: "medium" },
          { text: "Midpoint check-in: any teams stuck? Technical issues? Morale check.", assign: "Eve", priority: "medium" },
          { text: "1-hour warning announcement -- teams prepare demos", assign: "Raphael Namberd", priority: "high" },
          { text: "Run demo presentations (3-5 min each) with judges Q&A", assign: "Tony Siu", priority: "high" },
          { text: "Judges deliberation, announce winners, distribute prizes", assign: "Chris Crimi", priority: "high" },
          { text: "Group photo with all participants", assign: "Moses", priority: "medium" },
        ],
      },
      {
        title: "Post-Event Follow-Up",
        phase: "post",
        items: [
          { text: "Post project gallery on website and GitHub organization", assign: "Himanshu", priority: "high" },
          { text: "Share winner spotlight posts on Instagram, LinkedIn, Meetup", assign: "Moses", priority: "high" },
          { text: "Send participant feedback survey", assign: "Raphael Namberd", priority: "medium" },
          { text: "Connect winning teams with sponsor mentors for follow-up", assign: "Tony Siu", priority: "medium" },
          { text: "Send thank-you to sponsors with attendance data and project count", assign: "Christian Iosif", priority: "medium" },
        ],
      },
    ],
  },
  workshop: {
    label: "Workshop",
    icon: BookOpen,
    description: "Hands-on technical workshop. Examples: Claude Code Saturdays, Google Cloud Gemini CLI, ML System Design.",
    venue: "The Turkish Brew or Pennovation Center",
    capacity: "30-60 attendees",
    defaultAssign: "Tony Siu",
    sections: [
      {
        title: "4 Weeks Before",
        phase: "pre-4w",
        items: [
          { text: "Define workshop topic, learning objectives, and prerequisite skill level", assign: "Tony Siu", priority: "high" },
          { text: "Prepare workshop curriculum: slides, code examples, exercises, solution keys", assign: "Tony Siu", priority: "high" },
          { text: "Coordinate with tech partner if applicable (Anthropic for Claude, Google for Gemini)", assign: "Tony Siu", priority: "high" },
          { text: "Create Meetup event with detailed description and prerequisite checklist", assign: "Eve", priority: "high" },
          { text: "Set up any required accounts, API keys, or sandbox environments for attendees", assign: "Himanshu", priority: "medium" },
        ],
      },
      {
        title: "2 Weeks Before",
        phase: "pre-2w",
        items: [
          { text: "Send pre-workshop setup instructions (install X, create account Y, clone repo Z)", assign: "Tony Siu", priority: "high" },
          { text: "Recruit 2-3 teaching assistants from senior community members", assign: "Himanshu", priority: "medium" },
          { text: "Test full workshop flow end-to-end -- time each section", assign: "Tony Siu", priority: "high" },
          { text: "Prepare printed cheat sheets or reference cards for attendees", assign: "Eve", priority: "low" },
        ],
      },
      {
        title: "1 Week Before",
        phase: "pre-1w",
        items: [
          { text: "Send reminder email with setup checklist -- flag common installation issues", assign: "Tony Siu", priority: "high" },
          { text: "Confirm venue AV: projector resolution, screen share capability, WiFi load", assign: "Eve", priority: "medium" },
          { text: "Prepare backup materials: offline slides, pre-downloaded packages, USB drives", assign: "Himanshu", priority: "medium" },
        ],
      },
      {
        title: "Day-Of Logistics",
        phase: "day-of",
        items: [
          { text: "Setup help desk 20 min before start for installation troubleshooting", assign: "Himanshu", priority: "high" },
          { text: "Welcome, objectives overview, and format explanation (code-along pace)", assign: "Tony Siu", priority: "high" },
          { text: "Teach in 15-20 min blocks with hands-on exercises between each", assign: "Tony Siu", priority: "high" },
          { text: "TAs circulate during exercises -- help anyone stuck", assign: "Himanshu", priority: "high" },
          { text: "Collect attendance and run quick satisfaction poll at the end", assign: "Eve", priority: "medium" },
          { text: "Share repository link, additional resources, and Discord study channel", assign: "Tony Siu", priority: "medium" },
        ],
      },
      {
        title: "Post-Event Follow-Up",
        phase: "post",
        items: [
          { text: "Push final workshop code to GitHub with clear README", assign: "Tony Siu", priority: "high" },
          { text: "Send follow-up email with recording link (if recorded), resources, next workshop date", assign: "Eve", priority: "high" },
          { text: "Post workshop recap on blog or Substack newsletter", assign: "Christian Iosif", priority: "medium" },
          { text: "Report attendance and feedback to tech partner (Anthropic, Google, etc.)", assign: "Tony Siu", priority: "medium" },
          { text: "Note improvements for next iteration of this workshop", assign: "Tony Siu", priority: "low" },
        ],
      },
    ],
  },
  networking: {
    label: "Networking Event",
    icon: Users,
    description: "Casual networking events: Debug & Decaf, Founder Friday coworking, HackerHouse nights.",
    venue: "Various: Char & Stave, Foundry, Pennovation",
    capacity: "20-60 attendees",
    defaultAssign: "Nolan Makatche",
    sections: [
      {
        title: "4 Weeks Before",
        phase: "pre-4w",
        items: [
          { text: "Confirm venue booking and any food/drink minimum requirements", assign: "Nolan Makatche", priority: "high" },
          { text: "Define event theme or focus (coworking, casual networking, topic discussion)", assign: "Christian Iosif", priority: "medium" },
          { text: "Create Meetup event listing with venue details and parking/transit info", assign: "Eve", priority: "high" },
        ],
      },
      {
        title: "2 Weeks Before",
        phase: "pre-2w",
        items: [
          { text: "Post event on Discord and Instagram -- highlight the casual, welcoming vibe", assign: "Moses", priority: "medium" },
          { text: "Identify any icebreaker activities or conversation starters to prepare", assign: "Christian Iosif", priority: "low" },
          { text: "Check if any sponsors or partners want to attend or co-host", assign: "Nolan Makatche", priority: "low" },
        ],
      },
      {
        title: "1 Week Before",
        phase: "pre-1w",
        items: [
          { text: "Send Meetup reminder with venue address and what to expect", assign: "Eve", priority: "medium" },
          { text: "Confirm headcount with venue for seating/table arrangement", assign: "Nolan Makatche", priority: "medium" },
        ],
      },
      {
        title: "Day-Of Logistics",
        phase: "day-of",
        items: [
          { text: "Arrive 15-20 min early -- claim area, set up any signage", assign: "Nolan Makatche", priority: "high" },
          { text: "Greet arrivals, make introductions, connect people with shared interests", assign: "Christian Iosif", priority: "high" },
          { text: "If coworking format: brief opening, then let people self-organize", assign: "Nolan Makatche", priority: "medium" },
          { text: "Take a few candid photos for social media", assign: "Moses", priority: "low" },
          { text: "Closing: announce upcoming events, invite people to join Discord", assign: "Christian Iosif", priority: "medium" },
        ],
      },
      {
        title: "Post-Event Follow-Up",
        phase: "post",
        items: [
          { text: "Post photos and brief recap on Discord and Instagram", assign: "Moses", priority: "medium" },
          { text: "Follow up with any new members who attended -- send Discord link", assign: "Eve", priority: "medium" },
          { text: "Note any venue feedback or scheduling changes for future events", assign: "Nolan Makatche", priority: "low" },
        ],
      },
    ],
  },
  online: {
    label: "Online Event",
    icon: Wifi,
    description: "Virtual events: Diffusion Paper Reading Group, AI Paper Discussion, LeetCode Wednesdays, Statistical Talks.",
    venue: "Discord / Zoom / Google Meet",
    capacity: "Unlimited",
    defaultAssign: "Himanshu",
    sections: [
      {
        title: "4 Weeks Before",
        phase: "pre-4w",
        items: [
          { text: "Select topic/paper/problem set and create event listing on Meetup", assign: "Himanshu", priority: "high" },
          { text: "Share reading material or problem links on Discord with prep time", assign: "Himanshu", priority: "high" },
          { text: "Schedule Discord event or create calendar invite with meeting link", assign: "Vish", priority: "medium" },
        ],
      },
      {
        title: "2 Weeks Before",
        phase: "pre-2w",
        items: [
          { text: "Post discussion questions or focus areas to guide preparation", assign: "Himanshu", priority: "medium" },
          { text: "Recruit a co-presenter or discussion facilitator if applicable", assign: "Himanshu", priority: "low" },
        ],
      },
      {
        title: "1 Week Before",
        phase: "pre-1w",
        items: [
          { text: "Send reminder on Discord and Meetup with meeting link and agenda", assign: "Vish", priority: "medium" },
          { text: "Test screen sharing and audio setup", assign: "Himanshu", priority: "medium" },
        ],
      },
      {
        title: "Day-Of Logistics",
        phase: "day-of",
        items: [
          { text: "Open call 5 min early for tech check and casual chat", assign: "Himanshu", priority: "medium" },
          { text: "Welcome attendees, share agenda, set discussion norms", assign: "Himanshu", priority: "high" },
          { text: "Facilitate discussion -- ensure all voices are heard, manage time", assign: "Himanshu", priority: "high" },
          { text: "Record session if participants consent (for async viewing)", assign: "Vish", priority: "low" },
          { text: "Wrap up with key takeaways and next session preview", assign: "Himanshu", priority: "medium" },
        ],
      },
      {
        title: "Post-Event Follow-Up",
        phase: "post",
        items: [
          { text: "Post session summary and key insights on Discord #papers or #leetcode", assign: "Himanshu", priority: "medium" },
          { text: "Share recording link if available", assign: "Vish", priority: "low" },
          { text: "Tee up next session topic based on group interest", assign: "Himanshu", priority: "medium" },
        ],
      },
    ],
  },
};

const priorityColors = {
  high: "#F44336",
  medium: WARNING,
  low: SUCCESS,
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

export default function EventChecklist() {
  const [selectedTemplate, setSelectedTemplate] = useState("weekly");
  const [checks, setChecks] = useState({});
  const [expandedSections, setExpandedSections] = useState({});
  const [assignOverrides, setAssignOverrides] = useState({});
  const [filterPriority, setFilterPriority] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingAssign, setEditingAssign] = useState(null);

  const template = TEMPLATES[selectedTemplate];

  useEffect(() => {
    setChecks({});
    setAssignOverrides({});
    const expanded = {};
    template.sections.forEach((s, i) => {
      expanded[i] = true;
    });
    setExpandedSections(expanded);
  }, [selectedTemplate]);

  const toggleCheck = (sectionIdx, itemIdx) => {
    const key = `${sectionIdx}-${itemIdx}`;
    setChecks((c) => ({ ...c, [key]: !c[key] }));
  };

  const toggleSection = (idx) => {
    setExpandedSections((e) => ({ ...e, [idx]: !e[idx] }));
  };

  const getAssign = (sectionIdx, itemIdx, item) => {
    const key = `${sectionIdx}-${itemIdx}`;
    return assignOverrides[key] || item.assign;
  };

  const setAssign = (sectionIdx, itemIdx, name) => {
    const key = `${sectionIdx}-${itemIdx}`;
    setAssignOverrides((o) => ({ ...o, [key]: name }));
    setEditingAssign(null);
  };

  const totalItems = template.sections.reduce((sum, s) => sum + s.items.length, 0);
  const checkedCount = Object.values(checks).filter(Boolean).length;
  const progress = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;

  const getSectionProgress = (sectionIdx) => {
    const section = template.sections[sectionIdx];
    const checked = section.items.filter((_, i) => checks[`${sectionIdx}-${i}`]).length;
    return { checked, total: section.items.length };
  };

  const resetChecklist = () => {
    setChecks({});
    setAssignOverrides({});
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

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "32px 16px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <p style={sectionLabel}>EVENT OPERATIONS</p>
          <h1
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(28px, 5vw, 42px)",
              color: TEXT,
              margin: "8px 0 8px",
            }}
          >
            Event Planning Checklist
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: TEXT_MUTED,
              margin: 0,
            }}
          >
            Interactive checklist templates for all Code & Coffee event formats.
            Select a template, assign owners, and track progress.
          </p>
        </div>

        {/* Template Selector */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: "10px",
            marginBottom: "24px",
          }}
        >
          {Object.entries(TEMPLATES).map(([key, t]) => {
            const Icon = t.icon;
            const isActive = selectedTemplate === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedTemplate(key)}
                style={{
                  ...cardStyle,
                  padding: "16px 12px",
                  cursor: "pointer",
                  borderColor: isActive ? ACCENT : BORDER,
                  background: isActive
                    ? `linear-gradient(135deg, rgba(232,145,58,0.08), ${BG_CARD})`
                    : BG_CARD,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  textAlign: "center",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.borderColor = BORDER_HOVER;
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.borderColor = BORDER;
                }}
              >
                <Icon size={22} color={isActive ? ACCENT : TEXT_MUTED} />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? ACCENT : TEXT_MUTED,
                  }}
                >
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Template Info Card */}
        <div
          style={{
            ...cardStyle,
            padding: "20px 24px",
            marginBottom: "20px",
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: 1, minWidth: "250px" }}>
            <h2
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "18px",
                fontWeight: 700,
                color: TEXT,
                margin: "0 0 6px",
              }}
            >
              {template.label}
            </h2>
            <p style={{ fontSize: "13px", color: TEXT_MUTED, margin: "0 0 12px", lineHeight: 1.5 }}>
              {template.description}
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <MapPin size={13} color={ACCENT} />
                <span style={{ fontSize: "12px", color: TEXT_MUTED }}>{template.venue}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Users size={13} color={ACCENT} />
                <span style={{ fontSize: "12px", color: TEXT_MUTED }}>{template.capacity}</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "28px",
                  fontWeight: 700,
                  color: progress === 100 ? SUCCESS : ACCENT,
                }}
              >
                {Math.round(progress)}%
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: TEXT_MUTED,
                }}
              >
                {checkedCount}/{totalItems} Complete
              </div>
            </div>
            <div
              style={{
                width: "120px",
                height: "4px",
                background: "rgba(245,240,235,0.06)",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background:
                    progress === 100
                      ? SUCCESS
                      : `linear-gradient(90deg, ${ACCENT}, #C4722C)`,
                  borderRadius: "2px",
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>
        </div>

        {/* Toolbar */}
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
              padding: "8px 14px",
              background: BG_CARD,
              borderRadius: "100px",
              border: `1px solid ${BORDER}`,
              flex: 1,
              minWidth: "200px",
              maxWidth: "320px",
            }}
          >
            <Search size={14} color={TEXT_FAINT} />
            <input
              type="text"
              placeholder="Search tasks..."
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
          <div style={{ display: "flex", gap: "6px" }}>
            {["all", "high", "medium", "low"].map((p) => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "100px",
                  border: `1px solid ${
                    filterPriority === p ? ACCENT : "rgba(245,240,235,0.12)"
                  }`,
                  background: filterPriority === p ? "rgba(232,145,58,0.08)" : "transparent",
                  color: filterPriority === p ? ACCENT : TEXT_MUTED,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {p === "all" ? "All" : p}
              </button>
            ))}
          </div>
          <button
            onClick={resetChecklist}
            style={{
              padding: "7px 14px",
              borderRadius: "100px",
              border: `1px solid rgba(245,240,235,0.12)`,
              background: "transparent",
              color: TEXT_MUTED,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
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
            <RotateCcw size={12} /> Reset
          </button>
        </div>

        {/* Checklist Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {template.sections.map((section, sIdx) => {
            const sp = getSectionProgress(sIdx);
            const isExpanded = expandedSections[sIdx] !== false;

            const filteredItems = section.items
              .map((item, iIdx) => ({ item, iIdx }))
              .filter(({ item }) => {
                if (filterPriority !== "all" && item.priority !== filterPriority) return false;
                if (
                  searchTerm &&
                  !item.text.toLowerCase().includes(searchTerm.toLowerCase()) &&
                  !item.assign.toLowerCase().includes(searchTerm.toLowerCase())
                )
                  return false;
                return true;
              });

            if (filteredItems.length === 0 && (filterPriority !== "all" || searchTerm)) return null;

            const phaseColors = {
              "pre-4w": "rgba(232,145,58,0.15)",
              "pre-2w": "rgba(232,145,58,0.25)",
              "pre-1w": "rgba(232,145,58,0.4)",
              "day-of": "rgba(244,67,54,0.3)",
              post: "rgba(76,175,80,0.25)",
            };

            return (
              <div key={sIdx} style={{ ...cardStyle, overflow: "hidden" }}>
                <div
                  onClick={() => toggleSection(sIdx)}
                  style={{
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    borderBottom: isExpanded ? `1px solid ${BORDER}` : "none",
                    background: `linear-gradient(90deg, ${phaseColors[section.phase] || "transparent"}, transparent)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background:
                          sp.checked === sp.total ? SUCCESS : section.phase === "day-of" ? "#F44336" : ACCENT,
                      }}
                    />
                    <h3
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "15px",
                        fontWeight: 700,
                        color: TEXT,
                        margin: 0,
                      }}
                    >
                      {section.title}
                    </h3>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "11px",
                        color: sp.checked === sp.total ? SUCCESS : TEXT_FAINT,
                      }}
                    >
                      {sp.checked}/{sp.total}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp size={18} color={TEXT_FAINT} />
                  ) : (
                    <ChevronDown size={18} color={TEXT_FAINT} />
                  )}
                </div>

                {isExpanded && (
                  <div style={{ padding: "8px 0" }}>
                    {filteredItems.map(({ item, iIdx }) => {
                      const key = `${sIdx}-${iIdx}`;
                      const isChecked = checks[key];
                      const assignee = getAssign(sIdx, iIdx, item);
                      const isEditing = editingAssign === key;

                      return (
                        <div
                          key={iIdx}
                          style={{
                            padding: "12px 20px",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "12px",
                            borderBottom: `1px solid ${BORDER}`,
                            transition: "background 0.2s ease",
                            background: isChecked ? "rgba(76,175,80,0.03)" : "transparent",
                          }}
                          onMouseEnter={(e) => {
                            if (!isChecked) e.currentTarget.style.background = "rgba(245,240,235,0.02)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = isChecked
                              ? "rgba(76,175,80,0.03)"
                              : "transparent";
                          }}
                        >
                          <div
                            onClick={() => toggleCheck(sIdx, iIdx)}
                            style={{
                              width: "20px",
                              height: "20px",
                              borderRadius: "5px",
                              border: `2px solid ${isChecked ? SUCCESS : "rgba(245,240,235,0.15)"}`,
                              background: isChecked ? SUCCESS : "transparent",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              flexShrink: 0,
                              marginTop: "2px",
                              transition: "all 0.2s ease",
                            }}
                          >
                            {isChecked && <CheckCircle2 size={12} color={BG} />}
                          </div>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p
                              style={{
                                fontSize: "14px",
                                color: isChecked ? TEXT_MUTED : TEXT,
                                margin: "0 0 6px",
                                lineHeight: 1.5,
                                textDecoration: isChecked ? "line-through" : "none",
                                transition: "all 0.2s ease",
                              }}
                            >
                              {item.text}
                            </p>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                              <div
                                style={{
                                  position: "relative",
                                }}
                              >
                                <button
                                  onClick={() => setEditingAssign(isEditing ? null : key)}
                                  style={{
                                    padding: "3px 10px",
                                    borderRadius: "100px",
                                    border: `1px solid rgba(245,240,235,0.1)`,
                                    background: "rgba(245,240,235,0.04)",
                                    color: TEXT_MUTED,
                                    fontFamily: "'DM Sans', sans-serif",
                                    fontSize: "11px",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "4px",
                                    transition: "all 0.2s ease",
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = ACCENT;
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.1)";
                                  }}
                                >
                                  <User size={10} />
                                  {assignee}
                                </button>
                                {isEditing && (
                                  <div
                                    style={{
                                      position: "absolute",
                                      top: "100%",
                                      left: 0,
                                      marginTop: "4px",
                                      background: "#1a1a1a",
                                      border: `1px solid ${BORDER}`,
                                      borderRadius: "10px",
                                      padding: "6px",
                                      zIndex: 100,
                                      minWidth: "160px",
                                      boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                                    }}
                                  >
                                    {ORGANIZERS_LIST.map((name) => (
                                      <button
                                        key={name}
                                        onClick={() => setAssign(sIdx, iIdx, name)}
                                        style={{
                                          display: "block",
                                          width: "100%",
                                          padding: "6px 10px",
                                          border: "none",
                                          background:
                                            assignee === name
                                              ? "rgba(232,145,58,0.1)"
                                              : "transparent",
                                          color: assignee === name ? ACCENT : TEXT_MUTED,
                                          fontFamily: "'DM Sans', sans-serif",
                                          fontSize: "12px",
                                          cursor: "pointer",
                                          borderRadius: "6px",
                                          textAlign: "left",
                                          transition: "background 0.15s ease",
                                        }}
                                        onMouseEnter={(e) => {
                                          e.currentTarget.style.background = "rgba(245,240,235,0.06)";
                                        }}
                                        onMouseLeave={(e) => {
                                          e.currentTarget.style.background =
                                            assignee === name ? "rgba(232,145,58,0.1)" : "transparent";
                                        }}
                                      >
                                        {name}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                              <span
                                style={{
                                  padding: "2px 8px",
                                  borderRadius: "100px",
                                  fontSize: "9px",
                                  fontFamily: "'Space Mono', monospace",
                                  fontWeight: 700,
                                  textTransform: "uppercase",
                                  letterSpacing: "1px",
                                  color: priorityColors[item.priority],
                                  border: `1px solid ${priorityColors[item.priority]}33`,
                                  background: `${priorityColors[item.priority]}11`,
                                }}
                              >
                                {item.priority}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "32px",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "12px", color: TEXT_FAINT }}>
            Code & Coffee Philadelphia -- Event Planning Checklist v1.0 -- {template.label} Template
          </p>
        </div>
      </div>
    </div>
  );
}
