import { useState, useEffect, useRef } from "react";
import {
  Calendar, ChevronLeft, ChevronRight, Plus, X, Check, Edit3,
  Instagram, Linkedin, MessageSquare, Mail, Globe, Hash, Trash2,
  Filter, Eye, Clock, FileText, Users, Megaphone, Handshake, Star,
  ChevronDown
} from "lucide-react";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const CONTENT_TYPES = [
  { value: "blog", label: "Blog Post", icon: FileText, color: "#E8913A" },
  { value: "social", label: "Social Post", icon: Hash, color: "#2196F3" },
  { value: "newsletter", label: "Newsletter", icon: Mail, color: "#9C27B0" },
  { value: "event", label: "Event Promo", icon: Megaphone, color: "#4CAF50" },
  { value: "partner", label: "Partner Spotlight", icon: Handshake, color: "#FF9800" },
];

const PLATFORMS = [
  { value: "instagram", label: "Instagram", icon: Instagram, color: "#E1306C" },
  { value: "linkedin", label: "LinkedIn", icon: Linkedin, color: "#0A66C2" },
  { value: "meetup", label: "Meetup", icon: Users, color: "#ED1C40" },
  { value: "discord", label: "Discord", icon: MessageSquare, color: "#5865F2" },
  { value: "substack", label: "Substack", icon: Mail, color: "#FF6719" },
  { value: "website", label: "Website", icon: Globe, color: "#E8913A" },
];

const STATUSES = [
  { value: "draft", label: "Draft", color: "rgba(245,240,235,0.35)" },
  { value: "review", label: "Review", color: "#FF9800" },
  { value: "scheduled", label: "Scheduled", color: "#2196F3" },
  { value: "published", label: "Published", color: "#4CAF50" },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const SEED_ITEMS = [
  { id: 1, date: "2026-03-01", type: "event", platforms: ["meetup", "instagram", "linkedin"], status: "scheduled", title: "Saturday Code & Coffee @ Turkish Brew", notes: "Weekly OG meetup promo. 1pm at The Turkish Brew, 1444 N 7th St.", time: "09:00" },
  { id: 2, date: "2026-03-03", type: "social", platforms: ["instagram", "linkedin"], status: "draft", title: "Member Spotlight: Derek Meegan", notes: "Career transformation story -- joined C&C, now at fastest growing startup in SF.", time: "12:00" },
  { id: 3, date: "2026-03-05", type: "event", platforms: ["meetup", "discord"], status: "scheduled", title: "LeetCode Wednesday", notes: "Biweekly coding challenge session. Evening online/in-person.", time: "10:00" },
  { id: 4, date: "2026-03-06", type: "event", platforms: ["meetup", "instagram", "linkedin"], status: "published", title: "Founder Demo Day @ Pennovation", notes: "Startup demo showcases at Pennovation Center, 3401 Grays Ferry Ave. Major event.", time: "09:00" },
  { id: 5, date: "2026-03-07", type: "newsletter", platforms: ["substack"], status: "draft", title: "Weekly Digest: Demo Day Recap", notes: "Recap of Founder Demo Day, upcoming events, community wins.", time: "08:00" },
  { id: 6, date: "2026-03-08", type: "event", platforms: ["meetup", "instagram"], status: "scheduled", title: "Saturday Code & Coffee + Claude Code Workshop", notes: "Claude Code Saturdays -- hands-on AI coding with Anthropic's Claude.", time: "09:00" },
  { id: 7, date: "2026-03-10", type: "partner", platforms: ["instagram", "linkedin"], status: "draft", title: "Sponsor Spotlight: Anthropic", notes: "Highlight partnership -- powers Claude Code Saturdays workshops.", time: "12:00" },
  { id: 8, date: "2026-03-12", type: "social", platforms: ["instagram"], status: "draft", title: "Behind the Scenes: Turkish Brew Setup", notes: "Show the weekly setup, the coffee, the vibes. Community feel.", time: "11:00" },
  { id: 9, date: "2026-03-14", type: "blog", platforms: ["website", "substack"], status: "draft", title: "How Code & Coffee Helped 4 Members Land Tech Jobs", notes: "Long-form post featuring Derek, Raphael, Ikechukwu, Tony stories.", time: "10:00" },
  { id: 10, date: "2026-03-15", type: "event", platforms: ["meetup", "instagram"], status: "scheduled", title: "Saturday Code & Coffee @ Turkish Brew", notes: "Weekly OG meetup promo.", time: "09:00" },
  { id: 11, date: "2026-03-17", type: "social", platforms: ["linkedin"], status: "draft", title: "Philly Tech Ecosystem: $92B and Growing", notes: "Stats post -- Philadelphia tech ecosystem value, 235K+ positions, #13 globally.", time: "08:00" },
  { id: 12, date: "2026-03-19", type: "event", platforms: ["meetup", "discord"], status: "scheduled", title: "AI Paper Discussion Session", notes: "Biweekly deep-dive into AI research papers on Discord.", time: "10:00" },
  { id: 13, date: "2026-03-21", type: "newsletter", platforms: ["substack"], status: "draft", title: "Weekly Digest: AI Workshop Recap + Upcoming Events", notes: "Newsletter with event recaps and previews.", time: "08:00" },
  { id: 14, date: "2026-03-22", type: "event", platforms: ["meetup", "instagram"], status: "scheduled", title: "Saturday Code & Coffee @ Turkish Brew", notes: "Weekly OG meetup promo.", time: "09:00" },
  { id: 15, date: "2026-03-24", type: "partner", platforms: ["instagram", "linkedin"], status: "draft", title: "Venue Spotlight: Pennovation Center", notes: "UPenn's 58,000 sq ft innovation hub. Our major events home. $37.5M investment.", time: "12:00" },
  { id: 16, date: "2026-03-26", type: "social", platforms: ["instagram"], status: "draft", title: "Community Quote: Nolan Makatche", notes: "From basement solo builder to leading 3,000 engineers.", time: "11:00" },
  { id: 17, date: "2026-03-28", type: "social", platforms: ["instagram", "linkedin"], status: "draft", title: "3,500 Members Milestone Celebration", notes: "Celebrate community growth -- 3,500+ Meetup members in under 2 years.", time: "10:00" },
  { id: 18, date: "2026-03-29", type: "event", platforms: ["meetup", "instagram"], status: "scheduled", title: "Saturday Code & Coffee @ Turkish Brew", notes: "Weekly OG meetup promo.", time: "09:00" },
  { id: 19, date: "2026-03-30", type: "event", platforms: ["meetup"], status: "draft", title: "Coding on Localhost -- Sunday Session", notes: "Sundays 1pm at Localhost game lounge. $5.40 tabletop fee.", time: "09:00" },
];

const DEFAULT_ITEM = {
  title: "",
  type: "social",
  platforms: ["instagram"],
  status: "draft",
  notes: "",
  time: "12:00",
};

export default function ContentCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1));
  const [items, setItems] = useState(SEED_ITEMS);
  const [selectedDate, setSelectedDate] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState("all");
  const [filterPlatform, setFilterPlatform] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState("calendar");
  const nextId = useRef(20);

  useEffect(() => {
    const existing = document.querySelector(`link[href="${FONTS_LINK}"]`);
    if (!existing) {
      const link = document.createElement("link");
      link.href = FONTS_LINK;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getDateStr = (day) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const filteredItems = items.filter((item) => {
    if (filterType !== "all" && item.type !== filterType) return false;
    if (filterPlatform !== "all" && !item.platforms.includes(filterPlatform)) return false;
    if (filterStatus !== "all" && item.status !== filterStatus) return false;
    return true;
  });

  const getItemsForDay = (day) => {
    const dateStr = getDateStr(day);
    return filteredItems.filter((item) => item.date === dateStr);
  };

  const openNewItem = (dateStr) => {
    setEditItem({ ...DEFAULT_ITEM, date: dateStr, id: null });
    setShowModal(true);
  };

  const openEditItem = (item) => {
    setEditItem({ ...item });
    setShowModal(true);
  };

  const saveItem = () => {
    if (!editItem.title.trim()) return;
    if (editItem.id) {
      setItems((prev) => prev.map((i) => (i.id === editItem.id ? editItem : i)));
    } else {
      setItems((prev) => [...prev, { ...editItem, id: nextId.current++ }]);
    }
    setShowModal(false);
    setEditItem(null);
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setShowModal(false);
    setEditItem(null);
  };

  const cycleStatus = (item) => {
    const order = ["draft", "review", "scheduled", "published"];
    const idx = order.indexOf(item.status);
    const next = order[(idx + 1) % order.length];
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, status: next } : i)));
  };

  const monthItems = filteredItems.filter((item) => {
    const d = new Date(item.date + "T12:00:00");
    return d.getFullYear() === year && d.getMonth() === month;
  });

  const statusCounts = STATUSES.map((st) => ({
    ...st,
    count: monthItems.filter((i) => i.status === st.value).length,
  }));

  const typeCounts = CONTENT_TYPES.map((ct) => ({
    ...ct,
    count: monthItems.filter((i) => i.type === ct.value).length,
  }));

  const platformCounts = PLATFORMS.map((pl) => ({
    ...pl,
    count: monthItems.filter((i) => i.platforms.includes(pl.value)).length,
  }));

  const s = {
    wrapper: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    header: { padding: "40px 24px 32px", maxWidth: 1200, margin: "0 auto", background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)" },
    sectionLabel: { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#E8913A", marginBottom: 8 },
    h1: { fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1.15, margin: "0 0 8px" },
    sub: { color: "rgba(245,240,235,0.55)", fontSize: 15, lineHeight: 1.6, maxWidth: 600 },
    body: { maxWidth: 1200, margin: "0 auto", padding: "0 24px 80px" },
    card: { background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 14, padding: 24, marginBottom: 16 },
    btnPrimary: { background: "#E8913A", color: "#0A0A0A", border: "none", borderRadius: 100, padding: "10px 24px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 6 },
    btnSecondary: { background: "transparent", border: "1px solid rgba(245,240,235,0.12)", color: "rgba(245,240,235,0.5)", borderRadius: 100, padding: "8px 16px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 4 },
    input: { width: "100%", padding: "10px 14px", background: "rgba(245,240,235,0.04)", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", boxSizing: "border-box" },
    select: { width: "100%", padding: "10px 14px", background: "rgba(245,240,235,0.04)", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", appearance: "none", cursor: "pointer", boxSizing: "border-box" },
    textarea: { width: "100%", padding: "10px 14px", background: "rgba(245,240,235,0.04)", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", minHeight: 60, resize: "vertical", boxSizing: "border-box" },
    label: { fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.45)", display: "block", marginBottom: 4 },
    chip: (active, color) => ({
      padding: "4px 10px", borderRadius: 100, fontSize: 11, cursor: "pointer", transition: "all 0.2s",
      background: active ? `${color}22` : "rgba(245,240,235,0.03)",
      border: `1px solid ${active ? color : "rgba(245,240,235,0.06)"}`,
      color: active ? color : "rgba(245,240,235,0.4)",
      display: "inline-flex", alignItems: "center", gap: 4,
    }),
    calendarGrid: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 1 },
    dayHeader: { padding: "8px 4px", textAlign: "center", fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, color: "rgba(245,240,235,0.4)", textTransform: "uppercase" },
    dayCell: (isToday, hasItems, isEmpty) => ({
      minHeight: 100, padding: "6px", background: isEmpty ? "transparent" : isToday ? "rgba(232,145,58,0.06)" : "#111111",
      border: `1px solid ${isToday ? "rgba(232,145,58,0.3)" : "rgba(245,240,235,0.04)"}`,
      borderRadius: 8, cursor: isEmpty ? "default" : "pointer", transition: "all 0.2s",
      opacity: isEmpty ? 0.3 : 1,
    }),
    modal: { position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 },
    modalPanel: { width: "100%", maxWidth: 520, background: "#1A1A1A", borderRadius: 14, padding: 24, border: "1px solid rgba(245,240,235,0.1)", maxHeight: "90vh", overflowY: "auto" },
  };

  const renderFilters = () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginRight: 8 }}>
        <Filter size={14} style={{ color: "rgba(245,240,235,0.4)" }} />
        <span style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", letterSpacing: 2, color: "rgba(245,240,235,0.4)", textTransform: "uppercase" }}>FILTER:</span>
      </div>

      <div style={s.chip(filterType === "all", "#E8913A")} onClick={() => setFilterType("all")}>All Types</div>
      {CONTENT_TYPES.map((ct) => (
        <div key={ct.value} style={s.chip(filterType === ct.value, ct.color)} onClick={() => setFilterType(filterType === ct.value ? "all" : ct.value)}>
          {ct.label}
        </div>
      ))}

      <div style={{ width: 1, background: "rgba(245,240,235,0.08)", margin: "0 4px" }} />

      {STATUSES.map((st) => (
        <div key={st.value} style={s.chip(filterStatus === st.value, st.color)} onClick={() => setFilterStatus(filterStatus === st.value ? "all" : st.value)}>
          {st.label} ({statusCounts.find((sc) => sc.value === st.value)?.count || 0})
        </div>
      ))}
    </div>
  );

  const renderStatusSummary = () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginBottom: 16 }}>
      {statusCounts.map((st) => (
        <div key={st.value} style={{ background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 10, padding: "12px", textAlign: "center" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: st.color }}>{st.count}</div>
          <div style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.4)", marginTop: 2 }}>{st.label}</div>
        </div>
      ))}
      <div style={{ background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 10, padding: "12px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: "#E8913A" }}>{monthItems.length}</div>
        <div style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.4)", marginTop: 2 }}>TOTAL</div>
      </div>
    </div>
  );

  const renderCalendarHeader = () => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button onClick={prevMonth} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(245,240,235,0.5)", padding: 4 }}>
          <ChevronLeft size={20} />
        </button>
        <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontStyle: "italic" }}>
          {MONTH_NAMES[month]} {year}
        </div>
        <button onClick={nextMonth} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(245,240,235,0.5)", padding: 4 }}>
          <ChevronRight size={20} />
        </button>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {["calendar", "list"].map((v) => (
          <button key={v} onClick={() => setViewMode(v)}
            style={{ ...s.btnSecondary, ...(viewMode === v ? { background: "rgba(232,145,58,0.15)", borderColor: "rgba(232,145,58,0.4)", color: "#E8913A" } : {}) }}
          >
            {v === "calendar" ? <Calendar size={14} /> : <FileText size={14} />}
            {v.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );

  const renderCalendarGrid = () => {
    const cells = [];
    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} style={s.dayCell(false, false, true)} />);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = getDateStr(day);
      const dayItems = getItemsForDay(day);
      const isToday = new Date().toISOString().slice(0, 10) === dateStr;
      cells.push(
        <div
          key={day}
          style={s.dayCell(isToday, dayItems.length > 0, false)}
          onClick={() => { setSelectedDate(dateStr); }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = isToday ? "rgba(232,145,58,0.3)" : "rgba(245,240,235,0.04)"; }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{
              fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: isToday ? 700 : 400,
              color: isToday ? "#E8913A" : "rgba(245,240,235,0.6)",
              width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: "50%", background: isToday ? "rgba(232,145,58,0.15)" : "transparent",
            }}>
              {day}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); openNewItem(dateStr); }}
              style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(245,240,235,0.15)", padding: 0, transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#E8913A")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,235,0.15)")}
            >
              <Plus size={14} />
            </button>
          </div>
          {dayItems.slice(0, 3).map((item) => {
            const typeData = CONTENT_TYPES.find((ct) => ct.value === item.type);
            const statusData = STATUSES.find((st) => st.value === item.status);
            return (
              <div
                key={item.id}
                onClick={(e) => { e.stopPropagation(); openEditItem(item); }}
                style={{
                  padding: "3px 6px", borderRadius: 4, marginBottom: 2, fontSize: 10, lineHeight: 1.3,
                  background: `${typeData?.color || "#E8913A"}15`, borderLeft: `2px solid ${typeData?.color || "#E8913A"}`,
                  color: "rgba(245,240,235,0.7)", cursor: "pointer", transition: "background 0.15s",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = `${typeData?.color || "#E8913A"}30`)}
                onMouseLeave={(e) => (e.currentTarget.style.background = `${typeData?.color || "#E8913A"}15`)}
              >
                <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: statusData?.color || "#999", marginRight: 4, flexShrink: 0 }} />
                {item.title}
              </div>
            );
          })}
          {dayItems.length > 3 && (
            <div style={{ fontSize: 10, color: "rgba(245,240,235,0.35)", textAlign: "center", marginTop: 2 }}>
              +{dayItems.length - 3} more
            </div>
          )}
        </div>
      );
    }
    return cells;
  };

  const renderListView = () => {
    const sorted = [...monthItems].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    return (
      <div style={{ display: "grid", gap: 8 }}>
        {sorted.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: "rgba(245,240,235,0.3)" }}>
            No content items for this month.
          </div>
        )}
        {sorted.map((item) => {
          const typeData = CONTENT_TYPES.find((ct) => ct.value === item.type);
          const statusData = STATUSES.find((st) => st.value === item.status);
          const TypeIcon = typeData?.icon || FileText;
          const dateObj = new Date(item.date + "T12:00:00");
          return (
            <div
              key={item.id}
              style={{
                background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 10,
                padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer",
                transition: "all 0.2s", borderLeft: `3px solid ${typeData?.color || "#E8913A"}`,
              }}
              onClick={() => openEditItem(item)}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)"; e.currentTarget.style.background = "rgba(245,240,235,0.02)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)"; e.currentTarget.style.background = "#111111"; }}
            >
              <TypeIcon size={18} style={{ color: typeData?.color || "#E8913A", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</div>
                <div style={{ fontSize: 11, color: "rgba(245,240,235,0.4)", marginTop: 2, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span>{dateObj.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
                  <span>{item.time}</span>
                  <span>{item.platforms.map((p) => PLATFORMS.find((pl) => pl.value === p)?.label).join(", ")}</span>
                </div>
              </div>
              <div
                style={{
                  padding: "4px 10px", borderRadius: 100, fontSize: 10, fontWeight: 600,
                  background: `${statusData?.color || "#999"}22`, color: statusData?.color || "#999",
                  border: `1px solid ${statusData?.color || "#999"}44`, cursor: "pointer", textTransform: "uppercase",
                  fontFamily: "'Space Mono', monospace", letterSpacing: 1,
                }}
                onClick={(e) => { e.stopPropagation(); cycleStatus(item); }}
              >
                {statusData?.label}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderModal = () => {
    if (!showModal || !editItem) return null;
    return (
      <div style={s.modal} onClick={() => setShowModal(false)}>
        <div style={s.modalPanel} onClick={(e) => e.stopPropagation()}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={s.sectionLabel}>{editItem.id ? "EDIT CONTENT" : "NEW CONTENT"}</div>
            <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(245,240,235,0.4)", padding: 4 }}>
              <X size={18} />
            </button>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={s.label}>Title</label>
            <input style={s.input} value={editItem.title} onChange={(e) => setEditItem((p) => ({ ...p, title: e.target.value }))}
              placeholder="Content title..." autoFocus
              onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
            <div>
              <label style={s.label}>Date</label>
              <input style={s.input} type="date" value={editItem.date} onChange={(e) => setEditItem((p) => ({ ...p, date: e.target.value }))} />
            </div>
            <div>
              <label style={s.label}>Time</label>
              <input style={s.input} type="time" value={editItem.time} onChange={(e) => setEditItem((p) => ({ ...p, time: e.target.value }))} />
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={s.label}>Content Type</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {CONTENT_TYPES.map((ct) => (
                <div key={ct.value} style={s.chip(editItem.type === ct.value, ct.color)}
                  onClick={() => setEditItem((p) => ({ ...p, type: ct.value }))}>
                  {ct.label}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={s.label}>Platforms</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {PLATFORMS.map((pl) => {
                const Icon = pl.icon;
                return (
                  <div key={pl.value}
                    style={s.chip(editItem.platforms.includes(pl.value), pl.color)}
                    onClick={() => {
                      setEditItem((p) => ({
                        ...p,
                        platforms: p.platforms.includes(pl.value)
                          ? p.platforms.filter((v) => v !== pl.value)
                          : [...p.platforms, pl.value],
                      }));
                    }}
                  >
                    <Icon size={12} /> {pl.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={s.label}>Status</label>
            <div style={{ display: "flex", gap: 6 }}>
              {STATUSES.map((st) => (
                <div key={st.value} style={s.chip(editItem.status === st.value, st.color)}
                  onClick={() => setEditItem((p) => ({ ...p, status: st.value }))}>
                  {st.label}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={s.label}>Notes</label>
            <textarea style={s.textarea} value={editItem.notes} onChange={(e) => setEditItem((p) => ({ ...p, notes: e.target.value }))}
              placeholder="Content notes, copy, or instructions..."
              onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")} />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              {editItem.id && (
                <button onClick={() => deleteItem(editItem.id)}
                  style={{ ...s.btnSecondary, borderColor: "rgba(244,67,54,0.3)", color: "#F44336" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(244,67,54,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  <Trash2 size={14} /> DELETE
                </button>
              )}
            </div>
            <button onClick={saveItem}
              style={{ ...s.btnPrimary, opacity: editItem.title.trim() ? 1 : 0.4 }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
            >
              <Check size={14} /> {editItem.id ? "SAVE CHANGES" : "ADD CONTENT"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderPlatformMix = () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
      {platformCounts.filter((p) => p.count > 0).map((pl) => {
        const Icon = pl.icon;
        return (
          <div key={pl.value}
            style={s.chip(filterPlatform === pl.value, pl.color)}
            onClick={() => setFilterPlatform(filterPlatform === pl.value ? "all" : pl.value)}
          >
            <Icon size={12} /> {pl.label} ({pl.count})
          </div>
        );
      })}
    </div>
  );

  return (
    <div style={s.wrapper}>
      <div style={s.header}>
        <div style={s.sectionLabel}>ARTIFACT #29 -- CONTENT CALENDAR</div>
        <h1 style={s.h1}>Content Calendar</h1>
        <p style={s.sub}>
          Plan and manage social media content for Code & Coffee Philadelphia across Instagram, LinkedIn,
          Meetup, Discord, Substack, and the website. Track status from draft through publication.
        </p>
      </div>

      <div style={s.body}>
        {renderStatusSummary()}
        {renderFilters()}
        {renderPlatformMix()}
        {renderCalendarHeader()}

        {viewMode === "calendar" && (
          <div style={{ ...s.card, padding: 8 }}>
            <div style={s.calendarGrid}>
              {DAYS.map((d) => <div key={d} style={s.dayHeader}>{d}</div>)}
              {renderCalendarGrid()}
            </div>
          </div>
        )}

        {viewMode === "list" && renderListView()}

        {/* Quick Add */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
          <button style={s.btnPrimary}
            onClick={() => openNewItem(getDateStr(new Date().getDate()))}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#C4722C"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#E8913A"; }}
          >
            <Plus size={16} /> ADD CONTENT ITEM
          </button>
        </div>

        {/* Content Type Mix */}
        <div style={{ ...s.card, marginTop: 24 }}>
          <div style={s.sectionLabel}>CONTENT MIX -- {MONTH_NAMES[month].toUpperCase()}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginTop: 12 }}>
            {typeCounts.map((tc) => {
              const Icon = tc.icon;
              return (
                <div key={tc.value} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, background: "rgba(245,240,235,0.02)", border: "1px solid rgba(245,240,235,0.04)" }}>
                  <Icon size={18} style={{ color: tc.color }} />
                  <div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700 }}>{tc.count}</div>
                    <div style={{ fontSize: 10, color: "rgba(245,240,235,0.4)", textTransform: "uppercase", fontFamily: "'Space Mono', monospace", letterSpacing: 1 }}>{tc.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Posting Cadence Guidance */}
        <div style={{ ...s.card, borderColor: "rgba(232,145,58,0.15)" }}>
          <div style={s.sectionLabel}>RECOMMENDED POSTING CADENCE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginTop: 12 }}>
            {[
              { platform: "Instagram (@philly_codes)", cadence: "3-5x/week", note: "Currently 84 followers -- growth priority. Reels, carousels, stories." },
              { platform: "LinkedIn", cadence: "2-3x/week", note: "988 followers. Professional audience for sponsors and partners." },
              { platform: "Meetup", cadence: "Per event", note: "3,562 members. Primary RSVP and event discovery channel." },
              { platform: "Discord", cadence: "Daily engagement", note: "Active community hub. Paper discussions, Q&A, announcements." },
              { platform: "Substack", cadence: "1x/week", note: "Newsletter digest. Event recaps, upcoming events, community wins." },
              { platform: "Blog (codephilly.com)", cadence: "2-4x/month", note: "Currently 3 posts. SEO and long-form thought leadership." },
            ].map((item) => (
              <div key={item.platform} style={{ fontSize: 12, lineHeight: 1.6 }}>
                <div style={{ fontWeight: 700, color: "#E8913A", marginBottom: 2 }}>{item.platform}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#F5F0EB" }}>{item.cadence}</div>
                <div style={{ color: "rgba(245,240,235,0.45)", fontSize: 11, marginTop: 2 }}>{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {renderModal()}
    </div>
  );
}
