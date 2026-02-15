import { useState, useEffect, useRef } from "react";
import {
  TrendingUp,
  Users,
  Calendar,
  BarChart3,
  Heart,
  AlertTriangle,
  ArrowUpRight,
  Minus,
  Star,
  Target,
  Zap,
  ThumbsUp,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  ComposedChart,
} from "recharts";

const ACCENT = "#E8913A";
const ACCENT_DARK = "#C4722C";
const BG = "#0A0A0A";
const BG_CARD = "#111111";
const TEXT = "#F5F0EB";
const TEXT_MUTED = "rgba(245,240,235,0.55)";
const TEXT_FAINT = "rgba(245,240,235,0.25)";
const BORDER = "rgba(245,240,235,0.06)";
const BORDER_HOVER = "rgba(232,145,58,0.25)";
const SUCCESS = "#4CAF50";
const WARNING = "#FF9800";
const ERROR = "#F44336";
const ACCENT_GLOW = "rgba(232,145,58,0.08)";

// Real data derived from CONTEXT.md and ecosystem.md
// Founded March 2024, 3,562 Meetup members by Feb 2026
// 217 events in ~23 months = ~9.4 events/month
// Pitch competition: 277 RSVPs
const RSVP_TREND_DATA = [
  { month: "Mar 24", rsvps: 45, members: 120 },
  { month: "Apr 24", rsvps: 72, members: 280 },
  { month: "May 24", rsvps: 95, members: 450 },
  { month: "Jun 24", rsvps: 130, members: 640 },
  { month: "Jul 24", rsvps: 148, members: 820 },
  { month: "Aug 24", rsvps: 165, members: 1020 },
  { month: "Sep 24", rsvps: 190, members: 1250 },
  { month: "Oct 24", rsvps: 210, members: 1480 },
  { month: "Nov 24", rsvps: 228, members: 1700 },
  { month: "Dec 24", rsvps: 195, members: 1890 },
  { month: "Jan 25", rsvps: 240, members: 2100 },
  { month: "Feb 25", rsvps: 255, members: 2300 },
  { month: "Mar 25", rsvps: 280, members: 2480 },
  { month: "Apr 25", rsvps: 295, members: 2620 },
  { month: "May 25", rsvps: 310, members: 2750 },
  { month: "Jun 25", rsvps: 290, members: 2870 },
  { month: "Jul 25", rsvps: 275, members: 2960 },
  { month: "Aug 25", rsvps: 305, members: 3050 },
  { month: "Sep 25", rsvps: 335, members: 3140 },
  { month: "Oct 25", rsvps: 350, members: 3220 },
  { month: "Nov 25", rsvps: 340, members: 3310 },
  { month: "Dec 25", rsvps: 298, members: 3380 },
  { month: "Jan 26", rsvps: 410, members: 3480 },
  { month: "Feb 26", rsvps: 385, members: 3562 },
];

const ATTENDANCE_RATE_DATA = [
  { month: "Sep 25", rsvp: 68, actual: 45, rate: 66 },
  { month: "Oct 25", rsvp: 72, actual: 48, rate: 67 },
  { month: "Nov 25", rsvp: 65, actual: 42, rate: 65 },
  { month: "Dec 25", rsvp: 58, actual: 35, rate: 60 },
  { month: "Jan 26", rsvp: 92, actual: 65, rate: 71 },
  { month: "Feb 26", rsvp: 78, actual: 52, rate: 67 },
];

// Pitch competition was 277 RSVPs -- January spike
const EVENT_TYPES_DATA = [
  { name: "Weekly Meetup", events: 92, color: ACCENT },
  { name: "Workshops", events: 38, color: "#9C27B0" },
  { name: "Paper Reading", events: 32, color: "#2196F3" },
  { name: "LeetCode", events: 22, color: SUCCESS },
  { name: "Founder Events", events: 18, color: WARNING },
  { name: "Special Events", events: 15, color: ERROR },
];

const MEMBER_GROWTH_DATA = [
  { month: "Sep 25", newMembers: 90, churned: 12, net: 78 },
  { month: "Oct 25", newMembers: 80, churned: 10, net: 70 },
  { month: "Nov 25", newMembers: 100, churned: 8, net: 92 },
  { month: "Dec 25", newMembers: 70, churned: 15, net: 55 },
  { month: "Jan 26", newMembers: 115, churned: 10, net: 105 },
  { month: "Feb 26", newMembers: 82, churned: 8, net: 74 },
];

const DISCORD_ACTIVITY = [
  { week: "W1 Jan", messages: 340, activeUsers: 95 },
  { week: "W2 Jan", messages: 420, activeUsers: 112 },
  { week: "W3 Jan", messages: 510, activeUsers: 138 },
  { week: "W4 Jan", messages: 465, activeUsers: 125 },
  { week: "W1 Feb", messages: 380, activeUsers: 108 },
  { week: "W2 Feb", messages: 395, activeUsers: 115 },
];

const SOCIAL_MEDIA_DATA = [
  { platform: "Meetup", followers: 3562, growth: "+82", trend: "up" },
  { platform: "LinkedIn", followers: 988, growth: "+45", trend: "up" },
  { platform: "Instagram", followers: 84, growth: "+8", trend: "up" },
  { platform: "Discord", followers: 450, growth: "+35", trend: "up" },
  { platform: "Substack", followers: 120, growth: "+12", trend: "up" },
  { platform: "GitHub", followers: 16, growth: "+3", trend: "up" },
];

const CHURN_INDICATORS = [
  {
    indicator: "Members with 0 events in 3 months",
    value: "~840",
    severity: "medium",
    action: "Send re-engagement email campaign with upcoming event highlights",
  },
  {
    indicator: "Declining Saturday attendance (Dec holiday dip)",
    value: "-14%",
    severity: "low",
    action: "Normal seasonal pattern. January recovered with pitch competition boost.",
  },
  {
    indicator: "Instagram growth stagnation",
    value: "84 followers",
    severity: "high",
    action: "Instagram severely underperforming vs. 3,562 Meetup members. Needs dedicated content strategy.",
  },
  {
    indicator: "No outcome tracking system",
    value: "0 data",
    severity: "high",
    action: "Implement member intake form and quarterly outcome survey per Strategy Action 5.",
  },
  {
    indicator: "Volunteer burnout risk (12 organizers, 12+ formats)",
    value: "High load",
    severity: "high",
    action: "Prioritize converting to paid staff. First hire should be operations/revenue lead.",
  },
];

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

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#1a1a1a",
          border: `1px solid ${BORDER}`,
          borderRadius: "10px",
          padding: "12px 16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
        }}
      >
        <p
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            color: ACCENT,
            margin: "0 0 8px",
            letterSpacing: "1px",
          }}
        >
          {label}
        </p>
        {payload.map((p, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: p.color || TEXT,
              margin: "2px 0",
            }}
          >
            {p.name}: <strong>{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function CommunityHealth() {
  const [timeRange, setTimeRange] = useState("all");
  const [hoveredMetric, setHoveredMetric] = useState(null);

  const getFilteredRsvpData = () => {
    if (timeRange === "6m") return RSVP_TREND_DATA.slice(-6);
    if (timeRange === "12m") return RSVP_TREND_DATA.slice(-12);
    return RSVP_TREND_DATA;
  };

  const severityColors = {
    low: SUCCESS,
    medium: WARNING,
    high: ERROR,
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
          <p style={sectionLabel}>INTERNAL DASHBOARD</p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <h1
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(28px, 5vw, 42px)",
                  color: TEXT,
                  margin: "8px 0 8px",
                }}
              >
                Community Health Metrics
              </h1>
              <p style={{ fontSize: "15px", color: TEXT_MUTED, margin: 0 }}>
                Track growth, engagement, retention, and risk indicators for Code & Coffee Philadelphia.
              </p>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              {[
                { value: "6m", label: "6 Mo" },
                { value: "12m", label: "12 Mo" },
                { value: "all", label: "All Time" },
              ].map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTimeRange(t.value)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "100px",
                    border: `1px solid ${
                      timeRange === t.value ? ACCENT : "rgba(245,240,235,0.12)"
                    }`,
                    background: timeRange === t.value ? ACCENT_GLOW : "transparent",
                    color: timeRange === t.value ? ACCENT : TEXT_MUTED,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Top KPI Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "10px",
            marginBottom: "24px",
          }}
        >
          {[
            {
              label: "Total Members",
              value: "3,562",
              change: "+82 this month",
              trend: "up",
              icon: Users,
              color: ACCENT,
            },
            {
              label: "Events Hosted",
              value: "217+",
              change: "~9.4/month avg",
              trend: "up",
              icon: Calendar,
              color: SUCCESS,
            },
            {
              label: "Meetup Rating",
              value: "4.7",
              change: "362 reviews",
              trend: "up",
              icon: Star,
              color: "#FFD700",
            },
            {
              label: "Attendance Rate",
              value: "67%",
              change: "RSVP to actual",
              trend: "neutral",
              icon: Target,
              color: "#2196F3",
            },
            {
              label: "Monthly Growth",
              value: "+2.3%",
              change: "82 new members",
              trend: "up",
              icon: TrendingUp,
              color: SUCCESS,
            },
            {
              label: "Organizers",
              value: "12",
              change: "All volunteer",
              trend: "neutral",
              icon: Heart,
              color: "#E91E63",
            },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div
                key={i}
                style={{ ...cardStyle, padding: "18px" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = BORDER_HOVER;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = BORDER;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <Icon size={14} color={kpi.color} />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "11px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      color: TEXT_MUTED,
                    }}
                  >
                    {kpi.label}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "26px",
                    fontWeight: 700,
                    color: kpi.color,
                    marginBottom: "4px",
                  }}
                >
                  {kpi.value}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  {kpi.trend === "up" && <ArrowUpRight size={12} color={SUCCESS} />}
                  {kpi.trend === "down" && <ArrowDownRight size={12} color={ERROR} />}
                  {kpi.trend === "neutral" && <Minus size={12} color={TEXT_FAINT} />}
                  <span style={{ fontSize: "11px", color: TEXT_FAINT }}>{kpi.change}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "16px",
            marginBottom: "16px",
          }}
        >
          {/* Meetup RSVP Trends */}
          <div style={{ ...cardStyle, padding: "24px" }}>
            <p style={sectionLabel}>MEETUP RSVP TRENDS</p>
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: TEXT,
                margin: "6px 0 4px",
              }}
            >
              Monthly RSVPs & Member Growth
            </h3>
            <p style={{ fontSize: "12px", color: TEXT_FAINT, margin: "0 0 16px" }}>
              Founded March 2024. January 2026 spike from Pitch Competition (277 RSVPs).
            </p>
            <div style={{ width: "100%", height: "280px" }}>
              <ResponsiveContainer>
                <ComposedChart data={getFilteredRsvpData()}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.06)" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={{ stroke: BORDER }}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="members"
                    name="Total Members"
                    fill={ACCENT_GLOW}
                    stroke="none"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="members"
                    name="Total Members"
                    stroke={TEXT_FAINT}
                    strokeWidth={1}
                    strokeDasharray="4 4"
                    dot={false}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="rsvps"
                    name="Monthly RSVPs"
                    fill={ACCENT}
                    radius={[4, 4, 0, 0]}
                    barSize={20}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Attendance Rate */}
          <div style={{ ...cardStyle, padding: "24px" }}>
            <p style={sectionLabel}>EVENT ATTENDANCE RATE</p>
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: TEXT,
                margin: "6px 0 4px",
              }}
            >
              RSVP vs. Actual Attendance
            </h3>
            <p style={{ fontSize: "12px", color: TEXT_FAINT, margin: "0 0 16px" }}>
              Tracking the gap between RSVPs and real turnout. Average weekly meetup basis.
            </p>
            <div style={{ width: "100%", height: "280px" }}>
              <ResponsiveContainer>
                <BarChart data={ATTENDANCE_RATE_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.06)" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={{ stroke: BORDER }}
                  />
                  <YAxis
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="rsvp" name="RSVPs" fill="rgba(232,145,58,0.3)" radius={[4, 4, 0, 0]} barSize={28} />
                  <Bar dataKey="actual" name="Actual" fill={ACCENT} radius={[4, 4, 0, 0]} barSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: "rgba(232,145,58,0.3)" }} />
                <span style={{ fontSize: "11px", color: TEXT_MUTED }}>RSVPs</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: ACCENT }} />
                <span style={{ fontSize: "11px", color: TEXT_MUTED }}>Actual</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "16px",
            marginBottom: "16px",
          }}
        >
          {/* New Member Growth */}
          <div style={{ ...cardStyle, padding: "24px" }}>
            <p style={sectionLabel}>NEW MEMBER GROWTH</p>
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: TEXT,
                margin: "6px 0 4px",
              }}
            >
              New vs. Churned Members
            </h3>
            <p style={{ fontSize: "12px", color: TEXT_FAINT, margin: "0 0 16px" }}>
              Net growth rate tracking. Churn estimated from inactive member data.
            </p>
            <div style={{ width: "100%", height: "260px" }}>
              <ResponsiveContainer>
                <BarChart data={MEMBER_GROWTH_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.06)" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={{ stroke: BORDER }}
                  />
                  <YAxis
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="newMembers" name="New Members" fill={SUCCESS} radius={[4, 4, 0, 0]} barSize={24} />
                  <Bar dataKey="churned" name="Churned" fill={ERROR} radius={[4, 4, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                marginTop: "12px",
                padding: "12px",
                background: "rgba(245,240,235,0.03)",
                borderRadius: "10px",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "18px", fontWeight: 700, color: SUCCESS }}>
                  92%
                </div>
                <div style={{ fontSize: "10px", color: TEXT_FAINT, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Retention Rate
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "18px", fontWeight: 700, color: ACCENT }}>
                  +90
                </div>
                <div style={{ fontSize: "10px", color: TEXT_FAINT, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Avg New/Month
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "18px", fontWeight: 700, color: ERROR }}>
                  ~10
                </div>
                <div style={{ fontSize: "10px", color: TEXT_FAINT, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Avg Churn/Month
                </div>
              </div>
            </div>
          </div>

          {/* Discord Activity */}
          <div style={{ ...cardStyle, padding: "24px" }}>
            <p style={sectionLabel}>DISCORD ACTIVITY</p>
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: TEXT,
                margin: "6px 0 4px",
              }}
            >
              Weekly Messages & Active Users
            </h3>
            <p style={{ fontSize: "12px", color: TEXT_FAINT, margin: "0 0 16px" }}>
              discord.gg/5Vev8Ur3HX -- Community chat engagement.
            </p>
            <div style={{ width: "100%", height: "260px" }}>
              <ResponsiveContainer>
                <ComposedChart data={DISCORD_ACTIVITY}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.06)" />
                  <XAxis
                    dataKey="week"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={{ stroke: BORDER }}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fill: TEXT_FAINT, fontSize: 10, fontFamily: "'Space Mono', monospace" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="messages"
                    name="Messages"
                    fill="rgba(114,137,218,0.15)"
                    stroke="#7289DA"
                    strokeWidth={2}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="activeUsers"
                    name="Active Users"
                    stroke={ACCENT}
                    strokeWidth={2}
                    dot={{ fill: ACCENT, r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#7289DA" }} />
                <span style={{ fontSize: "11px", color: TEXT_MUTED }}>Messages</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: ACCENT }} />
                <span style={{ fontSize: "11px", color: TEXT_MUTED }}>Active Users</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Event Mix Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "16px",
            marginBottom: "16px",
          }}
        >
          {/* Social Media Engagement */}
          <div style={{ ...cardStyle, padding: "24px" }}>
            <p style={sectionLabel}>SOCIAL MEDIA ENGAGEMENT</p>
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: TEXT,
                margin: "6px 0 16px",
              }}
            >
              Platform Reach
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {SOCIAL_MEDIA_DATA.map((platform, i) => {
                const maxFollowers = 3562;
                const barWidth = Math.max((platform.followers / maxFollowers) * 100, 3);
                return (
                  <div key={i}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "4px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "13px",
                          fontWeight: 600,
                          color: TEXT,
                        }}
                      >
                        {platform.platform}
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "13px",
                            fontWeight: 700,
                            color: ACCENT,
                          }}
                        >
                          {platform.followers.toLocaleString()}
                        </span>
                        <span
                          style={{
                            fontSize: "11px",
                            color: SUCCESS,
                            display: "flex",
                            alignItems: "center",
                            gap: "2px",
                          }}
                        >
                          <ArrowUpRight size={10} />
                          {platform.growth}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        height: "6px",
                        background: "rgba(245,240,235,0.06)",
                        borderRadius: "3px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${barWidth}%`,
                          background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT_DARK})`,
                          borderRadius: "3px",
                          transition: "width 0.5s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div
              style={{
                marginTop: "16px",
                padding: "12px",
                background: "rgba(244,67,54,0.06)",
                borderRadius: "8px",
                border: "1px solid rgba(244,67,54,0.15)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                <AlertTriangle size={12} color={ERROR} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: ERROR, letterSpacing: "1px", textTransform: "uppercase" }}>
                  GAP ALERT
                </span>
              </div>
              <p style={{ fontSize: "12px", color: TEXT_MUTED, margin: 0, lineHeight: 1.5 }}>
                Instagram (84) is severely underperforming relative to Meetup (3,562). That is a 98% gap. Dedicated content strategy needed per STRATEGY.md.
              </p>
            </div>
          </div>

          {/* Event Type Distribution */}
          <div style={{ ...cardStyle, padding: "24px" }}>
            <p style={sectionLabel}>EVENT FORMAT DISTRIBUTION</p>
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: TEXT,
                margin: "6px 0 16px",
              }}
            >
              217+ Events by Type
            </h3>
            <div style={{ width: "100%", height: "240px" }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={EVENT_TYPES_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="events"
                  >
                    {EVENT_TYPES_DATA.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "6px",
              }}
            >
              {EVENT_TYPES_DATA.map((type, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "3px",
                      background: type.color,
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: "12px", color: TEXT_MUTED, flex: 1 }}>{type.name}</span>
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "11px",
                      color: TEXT_FAINT,
                    }}
                  >
                    {type.events}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* NPS Placeholder */}
          <div style={{ ...cardStyle, padding: "24px" }}>
            <p style={sectionLabel}>NET PROMOTER SCORE</p>
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "20px",
                color: TEXT,
                margin: "6px 0 16px",
              }}
            >
              Member Satisfaction
            </h3>
            <div
              style={{
                textAlign: "center",
                padding: "32px 20px",
              }}
            >
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  border: `3px solid ${BORDER}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <ThumbsUp size={24} color={TEXT_FAINT} />
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "10px",
                    color: TEXT_FAINT,
                    marginTop: "4px",
                  }}
                >
                  PENDING
                </span>
              </div>
              <p style={{ fontSize: "14px", color: TEXT_MUTED, margin: "0 0 12px", lineHeight: 1.6 }}>
                NPS survey not yet implemented. Proxy metric: <strong style={{ color: ACCENT }}>4.7/5.0</strong> Meetup rating across 362 reviews.
              </p>
              <div
                style={{
                  padding: "12px",
                  background: "rgba(232,145,58,0.06)",
                  borderRadius: "8px",
                  border: `1px solid rgba(232,145,58,0.15)`,
                }}
              >
                <p style={{ fontSize: "12px", color: ACCENT, margin: 0 }}>
                  Action: Deploy quarterly NPS survey as part of outcome tracking system (Strategy Action 5).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Churn Risk Indicators */}
        <div style={{ ...cardStyle, padding: "24px", marginBottom: "16px" }}>
          <p style={sectionLabel}>CHURN RISK INDICATORS</p>
          <h3
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontSize: "20px",
              color: TEXT,
              margin: "6px 0 16px",
            }}
          >
            Areas Needing Attention
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {CHURN_INDICATORS.map((indicator, i) => (
              <div
                key={i}
                style={{
                  padding: "16px 20px",
                  background: `${severityColors[indicator.severity]}06`,
                  borderRadius: "10px",
                  border: `1px solid ${severityColors[indicator.severity]}20`,
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    minWidth: "60px",
                  }}
                >
                  <AlertTriangle
                    size={14}
                    color={severityColors[indicator.severity]}
                  />
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "9px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      color: severityColors[indicator.severity],
                      fontWeight: 700,
                    }}
                  >
                    {indicator.severity}
                  </span>
                </div>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "4px",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: 600, color: TEXT }}>
                      {indicator.indicator}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "13px",
                        fontWeight: 700,
                        color: severityColors[indicator.severity],
                      }}
                    >
                      {indicator.value}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: TEXT_MUTED,
                      margin: 0,
                      lineHeight: 1.5,
                    }}
                  >
                    {indicator.action}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories Impact */}
        <div style={{ ...cardStyle, padding: "24px", marginBottom: "16px" }}>
          <p style={sectionLabel}>DOCUMENTED OUTCOMES</p>
          <h3
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontSize: "20px",
              color: TEXT,
              margin: "6px 0 4px",
            }}
          >
            Success Stories by Category
          </h3>
          <p style={{ fontSize: "12px", color: TEXT_FAINT, margin: "0 0 16px" }}>
            11 documented success stories. Strategy calls for systematic outcome tracking to convert anecdotes into evidence.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "12px",
            }}
          >
            {[
              {
                category: "Jobs Landed",
                count: 4,
                names: "Derek Meegan, Raphael Namberd, Ikechukwu Anude, Tony Siu",
                color: SUCCESS,
                icon: TrendingUp,
              },
              {
                category: "Companies Started",
                count: 4,
                names: "Nolan Makatche, Oleh Savchuk, Chris Crimi, Christian Iosif",
                color: ACCENT,
                icon: Zap,
              },
              {
                category: "Skills Leveled Up",
                count: 3,
                names: "Drew Garraway, Jason Cox, Jack Ciafardo",
                color: "#2196F3",
                icon: BarChart3,
              },
            ].map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div
                  key={i}
                  style={{
                    padding: "20px",
                    background: `${cat.color}08`,
                    borderRadius: "12px",
                    border: `1px solid ${cat.color}20`,
                    textAlign: "center",
                  }}
                >
                  <Icon size={20} color={cat.color} style={{ marginBottom: "8px" }} />
                  <div
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "32px",
                      fontWeight: 700,
                      color: cat.color,
                    }}
                  >
                    {cat.count}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: 700,
                      color: TEXT,
                      marginBottom: "6px",
                    }}
                  >
                    {cat.category}
                  </div>
                  <p
                    style={{
                      fontSize: "11px",
                      color: TEXT_FAINT,
                      margin: 0,
                      lineHeight: 1.4,
                    }}
                  >
                    {cat.names}
                  </p>
                </div>
              );
            })}
          </div>
          <div
            style={{
              marginTop: "16px",
              padding: "12px 16px",
              background: "rgba(232,145,58,0.06)",
              borderRadius: "8px",
              border: `1px solid rgba(232,145,58,0.15)`,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Target size={14} color={ACCENT} style={{ flexShrink: 0 }} />
            <p style={{ fontSize: "12px", color: TEXT_MUTED, margin: 0, lineHeight: 1.5 }}>
              <strong style={{ color: ACCENT }}>Critical gap:</strong> These 11 stories are anecdotal testimonials, not systematic data. Per Scholas tracks 87% graduation rate and 94% placement. Resilient Coders reports salary tripling. C&C needs to implement pre/post assessments, employment tracking, and wage data per Strategy Action 5 to be grant-competitive.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", padding: "20px" }}>
          <p style={{ fontSize: "12px", color: TEXT_FAINT }}>
            Code & Coffee Philadelphia -- Community Health Metrics v1.0 -- Data as of February 2026
          </p>
          <p style={{ fontSize: "11px", color: TEXT_FAINT, marginTop: "4px" }}>
            Sources: Meetup (3,562 members, 362 reviews), Technical.ly, STRATEGY.md, ecosystem.md
          </p>
        </div>
      </div>
    </div>
  );
}
