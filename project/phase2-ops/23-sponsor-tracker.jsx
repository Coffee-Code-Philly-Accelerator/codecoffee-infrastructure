import { useState, useEffect, useRef } from "react";
import {
  Plus,
  MoreHorizontal,
  X,
  Edit3,
  Trash2,
  Building2,
  User,
  ArrowRight,
  Search,
  BarChart3,
  TrendingUp,
  CheckCircle2,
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
const ERROR = "#F44336";

const COLUMNS = [
  { id: "identified", label: "Identified", color: TEXT_FAINT },
  { id: "researched", label: "Researched", color: "#9C27B0" },
  { id: "contacted", label: "Initial Contact", color: "#2196F3" },
  { id: "meeting", label: "Meeting Scheduled", color: WARNING },
  { id: "proposal", label: "Proposal Sent", color: ACCENT },
  { id: "negotiating", label: "Negotiating", color: "#FF5722" },
  { id: "won", label: "Closed Won", color: SUCCESS },
  { id: "lost", label: "Closed Lost", color: ERROR },
];

const TIER_OPTIONS = [
  { value: "platinum", label: "Platinum", amount: "$10K+/quarter", color: "#E8E8E8" },
  { value: "gold", label: "Gold", amount: "$5K/quarter", color: "#FFD700" },
  { value: "silver", label: "Silver", amount: "$2.5K/quarter", color: "#C0C0C0" },
  { value: "bronze", label: "Bronze", amount: "$1K/quarter", color: "#CD7F32" },
  { value: "cra", label: "CRA Partner", amount: "$20-50K/year", color: "#4CAF50" },
];

const INITIAL_CARDS = [
  {
    id: "fulton",
    company: "Fulton Bank",
    contact: "CRA/Community Development Officer",
    tier: "cra",
    column: "identified",
    lastAction: "Identified as GO PA Fund anchor investor",
    nextStep: "Research CRA officer contact via Philadelphia Fed",
    notes: "Regional bank, GO PA Fund anchor investor with WSFS. CRA-qualifying partnership potential for LMI tech training at Turkish Brew.",
    createdAt: "2026-02-10",
  },
  {
    id: "jpmorgan",
    company: "JP Morgan Chase",
    contact: "Foundation / Philadelphia Office",
    tier: "cra",
    column: "identified",
    lastAction: "Identified $339K+ Philly-specific giving",
    nextStep: "Research local community relations manager",
    notes: "Invitation-only for foundation grants. $339K+ in Philly-specific giving. Need track record before approach. CRA partnership may be more accessible entry point.",
    createdAt: "2026-02-10",
  },
  {
    id: "comcast",
    company: "Comcast",
    contact: "Community Affairs / Project UP team",
    tier: "platinum",
    column: "researched",
    lastAction: "Identified Project UP ($1B digital equity commitment, $5M+ Philly direct)",
    nextStep: "Differentiate from Per Scholas (already Comcast partner)",
    notes: "HQ is Philadelphia. Project UP = $1B commitment. Already partners with Per Scholas. C&C differentiator: community-first AI model vs. bootcamp. Largest local corporate funder.",
    createdAt: "2026-02-08",
  },
  {
    id: "verizon",
    company: "Verizon",
    contact: "Local Community Relations Manager",
    tier: "gold",
    column: "researched",
    lastAction: "Identified Skill Forward program alignment + up to $25K/cohort",
    nextStep: "Connect with Philadelphia community relations manager",
    notes: "Community grants up to $25K per cohort. Skill Forward program alignment. Rolling deadlines. Moderate competition. 40% probability of success per strategy assessment.",
    createdAt: "2026-02-09",
  },
  {
    id: "deloitte",
    company: "Deloitte",
    contact: "Deloitte Foundation / Pro bono consulting",
    tier: "silver",
    column: "identified",
    lastAction: "Identified pro bono consulting + small grants potential",
    nextStep: "Research Deloitte Foundation application process",
    notes: "Relationship-based. Pro bono consulting + small grants. Could provide strategic/operational consulting alongside funding.",
    createdAt: "2026-02-11",
  },
  {
    id: "citizens",
    company: "Citizens Bank",
    contact: "Corporate Giving / Workforce Development",
    tier: "cra",
    column: "researched",
    lastAction: "Identified $20M national commitment (2026-2028), 40 Philly branches",
    nextStep: "Prepare CRA Partnership Brief for June 1 deadline",
    notes: "Active $20M workforce commitment (2026-2028). 40 Philadelphia branches. Deadlines: June 1 (Sept decision) and Dec 1 (April decision). Requires established 501(c)(3). Focus: Workforce Development and Financial Empowerment.",
    createdAt: "2026-02-07",
  },
  {
    id: "pnc",
    company: "PNC Bank",
    contact: "Hugh McStravick (PNC Foundation, Philly county)",
    tier: "cra",
    column: "identified",
    lastAction: "Identified named local contact + $275K across 33 Philly grants",
    nextStep: "Draft outreach email to Hugh McStravick",
    notes: "31 Philadelphia branches. Philadelphia gets 'greatest weight' in CRA assessment area. $275K across 33 Philly grants. Small grants ($5-15K range). Named contact: Hugh McStravick.",
    createdAt: "2026-02-10",
  },
  {
    id: "td",
    company: "TD Bank",
    contact: "TD Charitable Foundation",
    tier: "gold",
    column: "researched",
    lastAction: "Identified Capacity Building Fund ($1.75M, targets orgs under $2M budget)",
    nextStep: "Verify if Hack Club fiscal sponsorship satisfies 501(c)(3) requirement",
    notes: "20 Philadelphia branches. 16.5% assessment area weight for Philly. Capacity Building Fund: $5K-$50K, targets orgs with budgets under $2M. 75% directed to leaders-of-color-led orgs. Bi-monthly review cycle. 35% probability of success.",
    createdAt: "2026-02-08",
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

export default function SponsorTracker() {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [draggedCard, setDraggedCard] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);
  const [editingCard, setEditingCard] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTier, setFilterTier] = useState("all");
  const [viewMode, setViewMode] = useState("kanban");
  const [openMenu, setOpenMenu] = useState(null);
  const [newCard, setNewCard] = useState({
    company: "",
    contact: "",
    tier: "silver",
    column: "identified",
    lastAction: "",
    nextStep: "",
    notes: "",
  });

  const scrollRef = useRef(null);

  const filteredCards = cards.filter((c) => {
    if (filterTier !== "all" && c.tier !== filterTier) return false;
    if (
      searchTerm &&
      !c.company.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !c.contact.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !c.notes.toLowerCase().includes(searchTerm.toLowerCase())
    )
      return false;
    return true;
  });

  const getColumnCards = (colId) =>
    filteredCards.filter((c) => c.column === colId);

  const moveCard = (cardId, newCol) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId ? { ...c, column: newCol } : c
      )
    );
  };

  const addCard = () => {
    if (!newCard.company.trim()) return;
    const id = newCard.company.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now();
    setCards((prev) => [
      ...prev,
      {
        ...newCard,
        id,
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
    setNewCard({
      company: "",
      contact: "",
      tier: "silver",
      column: "identified",
      lastAction: "",
      nextStep: "",
      notes: "",
    });
    setShowAddModal(false);
  };

  const deleteCard = (cardId) => {
    setCards((prev) => prev.filter((c) => c.id !== cardId));
    setOpenMenu(null);
  };

  const updateCard = (cardId, updates) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, ...updates } : c))
    );
  };

  const pipelineValue = () => {
    const values = {
      platinum: 40000,
      gold: 20000,
      silver: 10000,
      bronze: 4000,
      cra: 35000,
    };
    const active = cards.filter(
      (c) => !["won", "lost"].includes(c.column)
    );
    return active.reduce((sum, c) => sum + (values[c.tier] || 0), 0);
  };

  const wonValue = () => {
    const values = {
      platinum: 40000,
      gold: 20000,
      silver: 10000,
      bronze: 4000,
      cra: 35000,
    };
    return cards
      .filter((c) => c.column === "won")
      .reduce((sum, c) => sum + (values[c.tier] || 0), 0);
  };

  const handleDragStart = (e, card) => {
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    setDragOverCol(colId);
  };

  const handleDragLeave = () => {
    setDragOverCol(null);
  };

  const handleDrop = (e, colId) => {
    e.preventDefault();
    if (draggedCard) {
      moveCard(draggedCard.id, colId);
    }
    setDraggedCard(null);
    setDragOverCol(null);
  };

  const getTierInfo = (tier) =>
    TIER_OPTIONS.find((t) => t.value === tier) || TIER_OPTIONS[2];

  const renderCard = (card) => {
    const tierInfo = getTierInfo(card.tier);
    const isMenuOpen = openMenu === card.id;

    return (
      <div
        key={card.id}
        draggable
        onDragStart={(e) => handleDragStart(e, card)}
        style={{
          background: "#1a1a1a",
          border: `1px solid ${BORDER}`,
          borderRadius: "10px",
          padding: "14px",
          cursor: "grab",
          transition: "all 0.2s ease",
          opacity: draggedCard?.id === card.id ? 0.4 : 1,
          position: "relative",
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
        {/* Card Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "10px",
          }}
        >
          <div>
            <h4
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                color: TEXT,
                margin: "0 0 4px",
              }}
            >
              {card.company}
            </h4>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: tierInfo.color,
                }}
              />
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "9px",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  color: tierInfo.color,
                }}
              >
                {tierInfo.label}
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "9px",
                  color: TEXT_FAINT,
                  marginLeft: "4px",
                }}
              >
                {tierInfo.amount}
              </span>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu(isMenuOpen ? null : card.id);
              }}
              style={{
                background: "transparent",
                border: "none",
                color: TEXT_FAINT,
                cursor: "pointer",
                padding: "4px",
                borderRadius: "4px",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = TEXT)}
              onMouseLeave={(e) => (e.currentTarget.style.color = TEXT_FAINT)}
            >
              <MoreHorizontal size={16} />
            </button>
            {isMenuOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  background: "#222",
                  border: `1px solid ${BORDER}`,
                  borderRadius: "8px",
                  padding: "4px",
                  zIndex: 200,
                  minWidth: "140px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                }}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingCard(card);
                    setOpenMenu(null);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    width: "100%",
                    padding: "8px 10px",
                    border: "none",
                    background: "transparent",
                    color: TEXT_MUTED,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    cursor: "pointer",
                    borderRadius: "6px",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(245,240,235,0.06)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <Edit3 size={12} /> Edit
                </button>
                {COLUMNS.filter((col) => col.id !== card.column).map((col) => (
                  <button
                    key={col.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      moveCard(card.id, col.id);
                      setOpenMenu(null);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      width: "100%",
                      padding: "8px 10px",
                      border: "none",
                      background: "transparent",
                      color: TEXT_MUTED,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "12px",
                      cursor: "pointer",
                      borderRadius: "6px",
                      textAlign: "left",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(245,240,235,0.06)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <ArrowRight size={12} /> {col.label}
                  </button>
                ))}
                <div style={{ height: "1px", background: BORDER, margin: "4px 0" }} />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteCard(card.id);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    width: "100%",
                    padding: "8px 10px",
                    border: "none",
                    background: "transparent",
                    color: ERROR,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    cursor: "pointer",
                    borderRadius: "6px",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(244,67,54,0.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Contact */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "8px",
          }}
        >
          <User size={11} color={TEXT_FAINT} />
          <span style={{ fontSize: "12px", color: TEXT_MUTED }}>{card.contact}</span>
        </div>

        {/* Last Action */}
        <div
          style={{
            fontSize: "12px",
            color: TEXT_MUTED,
            marginBottom: "6px",
            lineHeight: 1.4,
          }}
        >
          <span style={{ color: TEXT_FAINT, fontFamily: "'Space Mono', monospace", fontSize: "9px", textTransform: "uppercase", letterSpacing: "1px" }}>
            LAST:
          </span>{" "}
          {card.lastAction}
        </div>

        {/* Next Step */}
        <div
          style={{
            fontSize: "12px",
            color: ACCENT,
            lineHeight: 1.4,
            marginBottom: "8px",
          }}
        >
          <span style={{ color: TEXT_FAINT, fontFamily: "'Space Mono', monospace", fontSize: "9px", textTransform: "uppercase", letterSpacing: "1px" }}>
            NEXT:
          </span>{" "}
          {card.nextStep}
        </div>

        {/* Notes preview */}
        {card.notes && (
          <p
            style={{
              fontSize: "11px",
              color: TEXT_FAINT,
              margin: 0,
              lineHeight: 1.4,
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {card.notes}
          </p>
        )}

        {/* Date */}
        <div
          style={{
            marginTop: "8px",
            fontSize: "10px",
            fontFamily: "'Space Mono', monospace",
            color: TEXT_FAINT,
          }}
        >
          Added {card.createdAt}
        </div>
      </div>
    );
  };

  const renderEditModal = () => {
    if (!editingCard) return null;
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.7)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "16px",
        }}
        onClick={() => setEditingCard(null)}
      >
        <div
          style={{
            background: "#1a1a1a",
            borderRadius: "14px",
            border: `1px solid ${BORDER}`,
            padding: "24px",
            maxWidth: "500px",
            width: "100%",
            maxHeight: "90vh",
            overflowY: "auto",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "22px",
                color: TEXT,
                margin: 0,
              }}
            >
              Edit: {editingCard.company}
            </h3>
            <button
              onClick={() => setEditingCard(null)}
              style={{
                background: "transparent",
                border: "none",
                color: TEXT_FAINT,
                cursor: "pointer",
              }}
            >
              <X size={20} />
            </button>
          </div>

          {[
            { label: "Company", key: "company" },
            { label: "Contact", key: "contact" },
            { label: "Last Action", key: "lastAction" },
            { label: "Next Step", key: "nextStep" },
          ].map((field) => (
            <div key={field.key} style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: TEXT_MUTED,
                  marginBottom: "6px",
                }}
              >
                {field.label}
              </label>
              <input
                type="text"
                value={editingCard[field.key]}
                onChange={(e) =>
                  setEditingCard({ ...editingCard, [field.key]: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  background: "rgba(245,240,235,0.04)",
                  border: `1px solid ${BORDER}`,
                  borderRadius: "8px",
                  color: TEXT,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => (e.target.style.borderColor = ACCENT)}
                onBlur={(e) => (e.target.style.borderColor = BORDER)}
              />
            </div>
          ))}

          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                color: TEXT_MUTED,
                marginBottom: "6px",
              }}
            >
              Tier Target
            </label>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {TIER_OPTIONS.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setEditingCard({ ...editingCard, tier: t.value })}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "100px",
                    border: `1px solid ${editingCard.tier === t.value ? t.color : "rgba(245,240,235,0.12)"}`,
                    background: editingCard.tier === t.value ? `${t.color}15` : "transparent",
                    color: editingCard.tier === t.value ? t.color : TEXT_MUTED,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11px",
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

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                color: TEXT_MUTED,
                marginBottom: "6px",
              }}
            >
              Notes
            </label>
            <textarea
              value={editingCard.notes}
              onChange={(e) =>
                setEditingCard({ ...editingCard, notes: e.target.value })
              }
              rows={4}
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "rgba(245,240,235,0.04)",
                border: `1px solid ${BORDER}`,
                borderRadius: "8px",
                color: TEXT,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                outline: "none",
                resize: "vertical",
                boxSizing: "border-box",
              }}
              onFocus={(e) => (e.target.style.borderColor = ACCENT)}
              onBlur={(e) => (e.target.style.borderColor = BORDER)}
            />
          </div>

          <button
            onClick={() => {
              updateCard(editingCard.id, editingCard);
              setEditingCard(null);
            }}
            style={{
              background: ACCENT,
              color: BG,
              border: "none",
              borderRadius: "100px",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              padding: "12px 28px",
              fontSize: "12px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    );
  };

  const renderAddModal = () => {
    if (!showAddModal) return null;
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.7)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "16px",
        }}
        onClick={() => setShowAddModal(false)}
      >
        <div
          style={{
            background: "#1a1a1a",
            borderRadius: "14px",
            border: `1px solid ${BORDER}`,
            padding: "24px",
            maxWidth: "500px",
            width: "100%",
            maxHeight: "90vh",
            overflowY: "auto",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h3
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontSize: "22px",
                color: TEXT,
                margin: 0,
              }}
            >
              Add Sponsor Prospect
            </h3>
            <button
              onClick={() => setShowAddModal(false)}
              style={{
                background: "transparent",
                border: "none",
                color: TEXT_FAINT,
                cursor: "pointer",
              }}
            >
              <X size={20} />
            </button>
          </div>

          {[
            { label: "Company Name", key: "company", placeholder: "e.g. Wells Fargo" },
            { label: "Contact", key: "contact", placeholder: "e.g. Community Development Officer" },
            { label: "Last Action", key: "lastAction", placeholder: "What has been done so far" },
            { label: "Next Step", key: "nextStep", placeholder: "What needs to happen next" },
          ].map((field) => (
            <div key={field.key} style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: TEXT_MUTED,
                  marginBottom: "6px",
                }}
              >
                {field.label}
              </label>
              <input
                type="text"
                value={newCard[field.key]}
                onChange={(e) =>
                  setNewCard({ ...newCard, [field.key]: e.target.value })
                }
                placeholder={field.placeholder}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  background: "rgba(245,240,235,0.04)",
                  border: `1px solid ${BORDER}`,
                  borderRadius: "8px",
                  color: TEXT,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => (e.target.style.borderColor = ACCENT)}
                onBlur={(e) => (e.target.style.borderColor = BORDER)}
              />
            </div>
          ))}

          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                color: TEXT_MUTED,
                marginBottom: "6px",
              }}
            >
              Tier Target
            </label>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {TIER_OPTIONS.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setNewCard({ ...newCard, tier: t.value })}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "100px",
                    border: `1px solid ${newCard.tier === t.value ? t.color : "rgba(245,240,235,0.12)"}`,
                    background: newCard.tier === t.value ? `${t.color}15` : "transparent",
                    color: newCard.tier === t.value ? t.color : TEXT_MUTED,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {t.label} ({t.amount})
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                color: TEXT_MUTED,
                marginBottom: "6px",
              }}
            >
              Notes
            </label>
            <textarea
              value={newCard.notes}
              onChange={(e) =>
                setNewCard({ ...newCard, notes: e.target.value })
              }
              rows={3}
              placeholder="Background research, CRA relevance, strategic notes..."
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "rgba(245,240,235,0.04)",
                border: `1px solid ${BORDER}`,
                borderRadius: "8px",
                color: TEXT,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                outline: "none",
                resize: "vertical",
                boxSizing: "border-box",
              }}
              onFocus={(e) => (e.target.style.borderColor = ACCENT)}
              onBlur={(e) => (e.target.style.borderColor = BORDER)}
            />
          </div>

          <button
            onClick={addCard}
            style={{
              background: ACCENT,
              color: BG,
              border: "none",
              borderRadius: "100px",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              padding: "12px 28px",
              fontSize: "12px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Add to Pipeline
          </button>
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

      <div style={{ padding: "32px 16px" }}>
        {/* Header */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            marginBottom: "24px",
          }}
        >
          <p style={sectionLabel}>SPONSOR PIPELINE</p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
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
                Sponsor Outreach Tracker
              </h1>
              <p style={{ fontSize: "15px", color: TEXT_MUTED, margin: 0 }}>
                Track sponsor prospects from identification through closing. Drag cards between stages or use the menu to move them.
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              style={{
                background: ACCENT,
                color: BG,
                border: "none",
                borderRadius: "100px",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                padding: "12px 24px",
                fontSize: "12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                flexShrink: 0,
              }}
            >
              <Plus size={16} /> Add Prospect
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto 20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "10px",
          }}
        >
          {[
            {
              label: "Pipeline Value",
              value: `$${pipelineValue().toLocaleString()}`,
              icon: TrendingUp,
              color: ACCENT,
            },
            {
              label: "Closed Won",
              value: `$${wonValue().toLocaleString()}`,
              icon: CheckCircle2,
              color: SUCCESS,
            },
            {
              label: "Active Prospects",
              value: cards.filter((c) => !["won", "lost"].includes(c.column)).length,
              icon: Building2,
              color: "#2196F3",
            },
            {
              label: "Total Prospects",
              value: cards.length,
              icon: BarChart3,
              color: TEXT_MUTED,
            },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} style={{ ...cardStyle, padding: "16px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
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
                    fontSize: "22px",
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

        {/* Filters */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto 20px",
            display: "flex",
            gap: "10px",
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
              minWidth: "200px",
            }}
          >
            <Search size={14} color={TEXT_FAINT} />
            <input
              type="text"
              placeholder="Search prospects..."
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
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {[{ value: "all", label: "All Tiers" }, ...TIER_OPTIONS].map((t) => (
              <button
                key={t.value}
                onClick={() => setFilterTier(t.value)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "100px",
                  border: `1px solid ${
                    filterTier === t.value ? (t.color || ACCENT) : "rgba(245,240,235,0.12)"
                  }`,
                  background: filterTier === t.value ? `${(t.color || ACCENT)}15` : "transparent",
                  color: filterTier === t.value ? (t.color || ACCENT) : TEXT_MUTED,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Kanban Board */}
        <div
          ref={scrollRef}
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            overflowX: "auto",
            paddingBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
              minWidth: "fit-content",
            }}
          >
            {COLUMNS.map((col) => {
              const colCards = getColumnCards(col.id);
              const isDragOver = dragOverCol === col.id;
              return (
                <div
                  key={col.id}
                  onDragOver={(e) => handleDragOver(e, col.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, col.id)}
                  style={{
                    width: "280px",
                    minWidth: "280px",
                    flexShrink: 0,
                  }}
                >
                  {/* Column Header */}
                  <div
                    style={{
                      padding: "12px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "8px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "3px",
                          background: col.color,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "13px",
                          fontWeight: 700,
                          color: TEXT,
                        }}
                      >
                        {col.label}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "11px",
                        color: TEXT_FAINT,
                        background: "rgba(245,240,235,0.06)",
                        padding: "2px 8px",
                        borderRadius: "100px",
                      }}
                    >
                      {colCards.length}
                    </span>
                  </div>

                  {/* Cards Container */}
                  <div
                    style={{
                      minHeight: "120px",
                      padding: "8px",
                      borderRadius: "12px",
                      background: isDragOver
                        ? "rgba(232,145,58,0.06)"
                        : "rgba(245,240,235,0.02)",
                      border: `1px dashed ${
                        isDragOver ? ACCENT : "rgba(245,240,235,0.06)"
                      }`,
                      transition: "all 0.2s ease",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    {colCards.map((card) => renderCard(card))}
                    {colCards.length === 0 && (
                      <div
                        style={{
                          textAlign: "center",
                          padding: "20px",
                          color: TEXT_FAINT,
                          fontSize: "12px",
                        }}
                      >
                        {isDragOver ? "Drop here" : "No prospects"}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {renderEditModal()}
      {renderAddModal()}
    </div>
  );
}
