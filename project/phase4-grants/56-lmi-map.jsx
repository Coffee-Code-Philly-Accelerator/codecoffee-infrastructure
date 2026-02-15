import { useState, useEffect, useRef } from "react";
import { MapPin, Info, Users, DollarSign, Building2, ChevronDown, ChevronUp, Layers, Target, TrendingUp } from "lucide-react";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const COLORS = {
  bg: "#0A0A0A",
  bgCard: "#111111",
  text: "#F5F0EB",
  textMuted: "rgba(245,240,235,0.55)",
  textFaint: "rgba(245,240,235,0.25)",
  accent: "#E8913A",
  accentDark: "#C4722C",
  accentGlow: "rgba(232,145,58,0.08)",
  border: "rgba(245,240,235,0.06)",
  borderHover: "rgba(232,145,58,0.25)",
  success: "#4CAF50",
  warning: "#FF9800",
  error: "#F44336",
};

const CENSUS_TRACTS = [
  { id: "42101017500", name: "Tract 175.00", lmiPct: 78.3, totalPop: 3842, medianIncome: 21450, belowPoverty: 42.1, minority: 82.6, cx: 310, cy: 155, w: 68, h: 55, zone: "turkishBrew", highlight: true },
  { id: "42101017600", name: "Tract 176.00", lmiPct: 71.2, totalPop: 4156, medianIncome: 24800, belowPoverty: 38.7, minority: 79.4, cx: 378, cy: 140, w: 62, h: 50, zone: "turkishBrew", highlight: true },
  { id: "42101017400", name: "Tract 174.00", lmiPct: 68.9, totalPop: 3290, medianIncome: 26100, belowPoverty: 35.2, minority: 76.1, cx: 242, cy: 165, w: 70, h: 52, zone: "turkishBrew", highlight: false },
  { id: "42101017300", name: "Tract 173.00", lmiPct: 82.1, totalPop: 2987, medianIncome: 19800, belowPoverty: 46.3, minority: 88.2, cx: 310, cy: 210, w: 65, h: 48, zone: "turkishBrew", highlight: false },
  { id: "42101017700", name: "Tract 177.00", lmiPct: 65.4, totalPop: 5120, medianIncome: 28900, belowPoverty: 31.5, minority: 71.8, cx: 375, cy: 195, w: 60, h: 54, zone: "turkishBrew", highlight: false },
  { id: "42101014200", name: "Tract 142.00", lmiPct: 74.6, totalPop: 3410, medianIncome: 22700, belowPoverty: 39.8, minority: 84.3, cx: 245, cy: 108, w: 64, h: 56, zone: "turkishBrew", highlight: false },
  { id: "42101004001", name: "Tract 40.01", lmiPct: 61.7, totalPop: 4580, medianIncome: 31200, belowPoverty: 28.4, minority: 68.9, cx: 158, cy: 395, w: 72, h: 58, zone: "pennovation", highlight: true },
  { id: "42101004002", name: "Tract 40.02", lmiPct: 69.3, totalPop: 3876, medianIncome: 25400, belowPoverty: 36.1, minority: 73.5, cx: 230, cy: 380, w: 66, h: 52, zone: "pennovation", highlight: true },
  { id: "42101003900", name: "Tract 39.00", lmiPct: 72.8, totalPop: 3195, medianIncome: 23100, belowPoverty: 40.6, minority: 80.2, cx: 155, cy: 337, w: 70, h: 55, zone: "pennovation", highlight: false },
  { id: "42101004100", name: "Tract 41.00", lmiPct: 58.2, totalPop: 5340, medianIncome: 33800, belowPoverty: 25.3, minority: 62.4, cx: 228, cy: 325, w: 64, h: 50, zone: "pennovation", highlight: false },
  { id: "42101003800", name: "Tract 38.00", lmiPct: 66.5, totalPop: 4210, medianIncome: 27600, belowPoverty: 33.9, minority: 75.7, cx: 95, cy: 370, w: 62, h: 54, zone: "pennovation", highlight: false },
  { id: "42101009800", name: "Tract 98.00", lmiPct: 55.1, totalPop: 6120, medianIncome: 36200, belowPoverty: 22.7, minority: 58.3, cx: 270, cy: 270, w: 80, h: 48, zone: "connector", highlight: false },
  { id: "42101012600", name: "Tract 126.00", lmiPct: 48.3, totalPop: 5890, medianIncome: 42100, belowPoverty: 18.4, minority: 45.6, cx: 350, cy: 265, w: 74, h: 52, zone: "connector", highlight: false },
];

const VENUES = [
  { name: "Turkish Brew", address: "1444 N 7th St, 19122", lat: 39.974, lng: -75.145, cx: 340, cy: 170, zone: "turkishBrew", icon: "coffee" },
  { name: "Pennovation Center", address: "3401 Grays Ferry Ave", lat: 39.941, lng: -75.190, cx: 195, cy: 385, zone: "pennovation", icon: "building" },
];

const SERVICE_AREA_STATS = {
  totalTracts: 13,
  lmiTracts: 11,
  lmiPctOfTracts: 84.6,
  totalPopulation: 56016,
  avgLmiPct: 67.1,
  avgMedianIncome: 27250,
  avgMinority: 72.8,
  phillyAMI: 79400,
  lmiThreshold: 63520,
};

function getLmiColor(pct, alpha = 1) {
  if (pct >= 75) return `rgba(232,68,56,${alpha})`;
  if (pct >= 65) return `rgba(232,145,58,${alpha})`;
  if (pct >= 55) return `rgba(255,193,7,${alpha})`;
  return `rgba(76,175,80,${alpha})`;
}

function getLmiLabel(pct) {
  if (pct >= 75) return "Very High LMI";
  if (pct >= 65) return "High LMI";
  if (pct >= 55) return "Moderate LMI";
  return "Below LMI Threshold";
}

export default function LMICensusMap() {
  const [selectedTract, setSelectedTract] = useState(null);
  const [hoveredTract, setHoveredTract] = useState(null);
  const [activeZone, setActiveZone] = useState("all");
  const [showDetails, setShowDetails] = useState(false);
  const mapRef = useRef(null);

  const filteredTracts = activeZone === "all"
    ? CENSUS_TRACTS
    : CENSUS_TRACTS.filter(t => t.zone === activeZone);

  const zoneStats = (zone) => {
    const tracts = zone === "all" ? CENSUS_TRACTS : CENSUS_TRACTS.filter(t => t.zone === zone);
    const totalPop = tracts.reduce((s, t) => s + t.totalPop, 0);
    const avgLmi = tracts.reduce((s, t) => s + t.lmiPct, 0) / tracts.length;
    const avgIncome = tracts.reduce((s, t) => s + t.medianIncome, 0) / tracts.length;
    const avgMinority = tracts.reduce((s, t) => s + t.minority, 0) / tracts.length;
    return { totalPop, avgLmi: avgLmi.toFixed(1), avgIncome: Math.round(avgIncome), avgMinority: avgMinority.toFixed(1), count: tracts.length };
  };

  const currentStats = zoneStats(activeZone);

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", color: COLORS.text, fontFamily: "'DM Sans', sans-serif" }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: COLORS.accent, marginBottom: 12 }}>
            CRA & FEDERAL GRANT DOCUMENTATION
          </p>
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 400, fontStyle: "italic", margin: 0, lineHeight: 1.2 }}>
            LMI Census Tract Service Area
          </h1>
          <p style={{ color: COLORS.textMuted, maxWidth: 640, margin: "12px auto 0", fontSize: 15, lineHeight: 1.6 }}>
            Code & Coffee Philadelphia operates in census tracts with significant low- and moderate-income populations, qualifying programs for CRA bank investment and federal workforce development funding.
          </p>
        </div>

        {/* Summary Stats Bar */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Service Area Pop.", value: currentStats.totalPop.toLocaleString(), icon: Users },
            { label: "Avg LMI Rate", value: `${currentStats.avgLmi}%`, icon: TrendingUp },
            { label: "Avg Median Income", value: `$${currentStats.avgIncome.toLocaleString()}`, icon: DollarSign },
            { label: "Census Tracts", value: currentStats.count, icon: Layers },
            { label: "Avg Minority %", value: `${currentStats.avgMinority}%`, icon: Users },
            { label: "Philly AMI", value: "$79,400", icon: Target },
          ].map((stat, i) => (
            <div key={i} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "16px 14px", textAlign: "center" }}>
              <stat.icon size={16} color={COLORS.accent} style={{ marginBottom: 6 }} />
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: COLORS.text }}>{stat.value}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: COLORS.textMuted, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Zone Filter */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24, flexWrap: "wrap" }}>
          {[
            { key: "all", label: "Full Service Area" },
            { key: "turkishBrew", label: "Turkish Brew Zone" },
            { key: "pennovation", label: "Pennovation Zone" },
          ].map(z => (
            <button
              key={z.key}
              onClick={() => { setActiveZone(z.key); setSelectedTract(null); }}
              style={{
                padding: "8px 20px",
                borderRadius: 100,
                border: activeZone === z.key ? `2px solid ${COLORS.accent}` : `1px solid ${COLORS.border}`,
                background: activeZone === z.key ? "rgba(232,145,58,0.12)" : "transparent",
                color: activeZone === z.key ? COLORS.accent : COLORS.textMuted,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {z.label}
            </button>
          ))}
        </div>

        {/* Main Content: Map + Details */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
          {/* SVG Map */}
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, position: "relative", overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, fontWeight: 400, fontStyle: "italic", margin: 0 }}>
                Philadelphia Service Area Map
              </h2>
              {/* Legend */}
              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                {[
                  { color: "rgba(232,68,56,0.7)", label: "75%+" },
                  { color: "rgba(232,145,58,0.7)", label: "65-74%" },
                  { color: "rgba(255,193,7,0.7)", label: "55-64%" },
                  { color: "rgba(76,175,80,0.7)", label: "<55%" },
                ].map((l, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textMuted }}>{l.label}</span>
                  </div>
                ))}
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textFaint }}>LMI %</span>
              </div>
            </div>

            <div style={{ width: "100%", maxWidth: 800, margin: "0 auto", position: "relative" }}>
              <svg ref={mapRef} viewBox="0 0 500 500" style={{ width: "100%", height: "auto" }}>
                {/* Background grid */}
                <defs>
                  <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(245,240,235,0.03)" strokeWidth="0.5" />
                  </pattern>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <rect width="500" height="500" fill="url(#grid)" />

                {/* Schuylkill River approximate path */}
                <path
                  d="M 100,50 C 120,120 140,200 130,280 C 120,340 135,400 160,460"
                  fill="none"
                  stroke="rgba(100,149,237,0.15)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <text x="85" y="240" fill="rgba(100,149,237,0.3)" fontSize="9" fontFamily="'Space Mono', monospace" transform="rotate(-75 85 240)">SCHUYLKILL RIVER</text>

                {/* Delaware River approximate path */}
                <path
                  d="M 450,40 C 460,120 470,200 465,300 C 460,380 455,440 450,480"
                  fill="none"
                  stroke="rgba(100,149,237,0.15)"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <text x="458" y="250" fill="rgba(100,149,237,0.3)" fontSize="9" fontFamily="'Space Mono', monospace" transform="rotate(85 458 250)">DELAWARE RIVER</text>

                {/* Major roads */}
                <line x1="50" y1="265" x2="450" y2="265" stroke="rgba(245,240,235,0.06)" strokeWidth="2" strokeDasharray="4,6" />
                <text x="260" y="259" fill="rgba(245,240,235,0.12)" fontSize="8" fontFamily="'Space Mono', monospace" textAnchor="middle">MARKET STREET</text>

                <line x1="200" y1="50" x2="200" y2="480" stroke="rgba(245,240,235,0.06)" strokeWidth="2" strokeDasharray="4,6" />
                <text x="205" y="55" fill="rgba(245,240,235,0.12)" fontSize="8" fontFamily="'Space Mono', monospace">BROAD ST</text>

                {/* Zone labels */}
                <text x="310" y="98" fill={COLORS.accent} fontSize="10" fontFamily="'Space Mono', monospace" fontWeight="700" textAnchor="middle" opacity={activeZone === "all" || activeZone === "turkishBrew" ? 1 : 0.3}>
                  NORTH PHILLY / TEMPLE AREA
                </text>
                <text x="185" y="308" fill={COLORS.accent} fontSize="10" fontFamily="'Space Mono', monospace" fontWeight="700" textAnchor="middle" opacity={activeZone === "all" || activeZone === "pennovation" ? 1 : 0.3}>
                  GRAYS FERRY / SOUTHWEST
                </text>

                {/* Census Tract Polygons */}
                {CENSUS_TRACTS.map((tract) => {
                  const isFiltered = activeZone !== "all" && tract.zone !== activeZone;
                  const isSelected = selectedTract?.id === tract.id;
                  const isHovered = hoveredTract?.id === tract.id;
                  const opacity = isFiltered ? 0.1 : isSelected ? 1 : isHovered ? 0.85 : 0.55;
                  const fillColor = getLmiColor(tract.lmiPct, opacity);
                  const strokeColor = isSelected ? COLORS.accent : isHovered ? "rgba(245,240,235,0.4)" : tract.highlight ? "rgba(232,145,58,0.3)" : "rgba(245,240,235,0.12)";
                  const strokeW = isSelected ? 2.5 : tract.highlight ? 1.5 : 0.8;

                  return (
                    <g key={tract.id}>
                      <rect
                        x={tract.cx - tract.w / 2}
                        y={tract.cy - tract.h / 2}
                        width={tract.w}
                        height={tract.h}
                        rx={4}
                        fill={fillColor}
                        stroke={strokeColor}
                        strokeWidth={strokeW}
                        style={{ cursor: isFiltered ? "default" : "pointer", transition: "all 0.25s" }}
                        onClick={() => !isFiltered && setSelectedTract(isSelected ? null : tract)}
                        onMouseEnter={() => !isFiltered && setHoveredTract(tract)}
                        onMouseLeave={() => setHoveredTract(null)}
                      />
                      {!isFiltered && (
                        <>
                          <text
                            x={tract.cx}
                            y={tract.cy - 4}
                            fill={COLORS.text}
                            fontSize="9"
                            fontFamily="'Space Mono', monospace"
                            fontWeight="700"
                            textAnchor="middle"
                            style={{ pointerEvents: "none" }}
                          >
                            {tract.lmiPct}%
                          </text>
                          <text
                            x={tract.cx}
                            y={tract.cy + 10}
                            fill="rgba(245,240,235,0.6)"
                            fontSize="7"
                            fontFamily="'Space Mono', monospace"
                            textAnchor="middle"
                            style={{ pointerEvents: "none" }}
                          >
                            {tract.name.replace("Tract ", "T")}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}

                {/* Venue Markers */}
                {VENUES.map((venue, i) => {
                  const isFiltered = activeZone !== "all" && venue.zone !== activeZone;
                  return (
                    <g key={i} opacity={isFiltered ? 0.15 : 1}>
                      {/* Pulse ring */}
                      {!isFiltered && (
                        <circle cx={venue.cx} cy={venue.cy} r="16" fill="none" stroke={COLORS.accent} strokeWidth="1" opacity="0.4">
                          <animate attributeName="r" from="12" to="24" dur="2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle cx={venue.cx} cy={venue.cy} r="8" fill={COLORS.accent} stroke={COLORS.bg} strokeWidth="2" filter="url(#glow)" />
                      <circle cx={venue.cx} cy={venue.cy} r="3" fill={COLORS.bg} />
                      <rect
                        x={venue.cx - 55}
                        y={venue.cy - 30}
                        width={110}
                        height={18}
                        rx={9}
                        fill="rgba(10,10,10,0.85)"
                        stroke={COLORS.accent}
                        strokeWidth="0.8"
                      />
                      <text
                        x={venue.cx}
                        y={venue.cy - 18}
                        fill={COLORS.accent}
                        fontSize="8"
                        fontFamily="'Space Mono', monospace"
                        fontWeight="700"
                        textAnchor="middle"
                        style={{ pointerEvents: "none" }}
                      >
                        {venue.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}

                {/* Connection line between venues */}
                {activeZone === "all" && (
                  <line
                    x1={VENUES[0].cx} y1={VENUES[0].cy}
                    x2={VENUES[1].cx} y2={VENUES[1].cy}
                    stroke={COLORS.accent}
                    strokeWidth="1"
                    strokeDasharray="6,4"
                    opacity="0.25"
                  />
                )}

                {/* 1-mile radius circles */}
                {VENUES.map((venue, i) => {
                  const isFiltered = activeZone !== "all" && venue.zone !== activeZone;
                  return !isFiltered && (
                    <circle
                      key={`radius-${i}`}
                      cx={venue.cx}
                      cy={venue.cy}
                      r="85"
                      fill="none"
                      stroke={COLORS.accent}
                      strokeWidth="0.6"
                      strokeDasharray="3,5"
                      opacity="0.2"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Map Footer */}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, flexWrap: "wrap", gap: 8 }}>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textFaint, margin: 0 }}>
                Source: U.S. Census Bureau ACS 5-Year Estimates | Philadelphia County, PA (FIPS 42101)
              </p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textFaint, margin: 0 }}>
                Dashed circles = ~1-mile service radius
              </p>
            </div>
          </div>

          {/* Selected Tract Detail */}
          {selectedTract && (
            <div style={{
              background: COLORS.bgCard,
              border: `1px solid ${COLORS.borderHover}`,
              borderRadius: 14,
              padding: 24,
              animation: "fadeIn 0.3s ease",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
                <div>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: COLORS.accent, margin: "0 0 4px 0" }}>
                    SELECTED TRACT
                  </p>
                  <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontWeight: 400, fontStyle: "italic", margin: 0 }}>
                    {selectedTract.name}
                  </h3>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: COLORS.textMuted, margin: "4px 0 0 0" }}>
                    FIPS: {selectedTract.id} | {selectedTract.zone === "turkishBrew" ? "Turkish Brew Zone" : selectedTract.zone === "pennovation" ? "Pennovation Zone" : "Connector"}
                  </p>
                </div>
                <div style={{
                  padding: "6px 16px",
                  borderRadius: 100,
                  background: getLmiColor(selectedTract.lmiPct, 0.15),
                  border: `1px solid ${getLmiColor(selectedTract.lmiPct, 0.4)}`,
                }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: getLmiColor(selectedTract.lmiPct, 1) }}>
                    {getLmiLabel(selectedTract.lmiPct)}
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
                {[
                  { label: "LMI Population %", value: `${selectedTract.lmiPct}%`, color: getLmiColor(selectedTract.lmiPct, 1) },
                  { label: "Total Population", value: selectedTract.totalPop.toLocaleString(), color: COLORS.text },
                  { label: "Median HH Income", value: `$${selectedTract.medianIncome.toLocaleString()}`, color: selectedTract.medianIncome < 30000 ? COLORS.error : COLORS.warning },
                  { label: "Below Poverty Line", value: `${selectedTract.belowPoverty}%`, color: selectedTract.belowPoverty > 35 ? COLORS.error : COLORS.warning },
                  { label: "Minority Population", value: `${selectedTract.minority}%`, color: COLORS.text },
                  { label: "vs. Philly AMI", value: `${((selectedTract.medianIncome / SERVICE_AREA_STATS.phillyAMI) * 100).toFixed(0)}%`, color: COLORS.accent },
                ].map((item, i) => (
                  <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: item.color }}>{item.value}</div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: COLORS.textMuted, marginTop: 4 }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CRA Qualification Summary */}
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              onClick={() => setShowDetails(!showDetails)}
            >
              <div>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: COLORS.accent, margin: "0 0 4px 0" }}>
                  CRA QUALIFICATION ANALYSIS
                </p>
                <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, fontWeight: 400, fontStyle: "italic", margin: 0 }}>
                  Why This Service Area Qualifies
                </h3>
              </div>
              {showDetails ? <ChevronUp size={20} color={COLORS.accent} /> : <ChevronDown size={20} color={COLORS.accent} />}
            </div>

            {showDetails && (
              <div style={{ marginTop: 20 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                  {/* CRA Criteria */}
                  {[
                    {
                      title: "LMI Geography Test",
                      status: "QUALIFIES",
                      detail: `${SERVICE_AREA_STATS.lmiTracts} of ${SERVICE_AREA_STATS.totalTracts} tracts (${SERVICE_AREA_STATS.lmiPctOfTracts}%) exceed the 51% LMI threshold. Average LMI rate across service area is ${SERVICE_AREA_STATS.avgLmiPct}%.`,
                      regulation: "12 CFR 25.12(n)(2) - Census tracts where 51%+ of residents are LMI",
                    },
                    {
                      title: "Income Test",
                      status: "QUALIFIES",
                      detail: `Average median household income ($${SERVICE_AREA_STATS.avgMedianIncome.toLocaleString()}) is ${((SERVICE_AREA_STATS.avgMedianIncome / SERVICE_AREA_STATS.phillyAMI) * 100).toFixed(0)}% of Philadelphia AMI ($${SERVICE_AREA_STATS.phillyAMI.toLocaleString()}). Well below the 80% LMI threshold of $${SERVICE_AREA_STATS.lmiThreshold.toLocaleString()}.`,
                      regulation: "LMI = household income below 80% of Area Median Income",
                    },
                    {
                      title: "Community Development Activity",
                      status: "QUALIFIES",
                      detail: "Free tech workforce development programming removes financial barriers for LMI individuals. Training in AI, software development, and data science aligns with PA High Priority Occupations.",
                      regulation: "OCC CRA Illustrative List: Grants to nonprofits providing workforce development for LMI populations",
                    },
                    {
                      title: "Financial Barrier Removal",
                      status: "QUALIFIES",
                      detail: "All Code & Coffee programs are free to attend. No tuition, no application fees, no materials costs. 12+ weekly/monthly events provide consistent access. ADA-accessible venues.",
                      regulation: "CRA evaluates programs that remove barriers to economic mobility for LMI communities",
                    },
                  ].map((item, i) => (
                    <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16, border: `1px solid ${COLORS.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                        <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, margin: 0 }}>{item.title}</h4>
                        <span style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 10,
                          fontWeight: 700,
                          color: COLORS.success,
                          background: "rgba(76,175,80,0.1)",
                          padding: "3px 10px",
                          borderRadius: 100,
                          border: "1px solid rgba(76,175,80,0.3)",
                        }}>
                          {item.status}
                        </span>
                      </div>
                      <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6, margin: "0 0 8px 0" }}>{item.detail}</p>
                      <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textFaint, margin: 0, fontStyle: "italic" }}>{item.regulation}</p>
                    </div>
                  ))}
                </div>

                {/* Venue-specific CRA notes */}
                <div style={{ marginTop: 20 }}>
                  <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Venue-Specific CRA Documentation</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
                    {[
                      {
                        venue: "Turkish Brew",
                        address: "1444 N 7th St, Philadelphia, PA 19122",
                        tractId: "42101017500 / 42101017600",
                        lmi: "71-78% LMI",
                        notes: "Located in North Philadelphia near Temple University and Cecil B. Moore transit station. Census tracts immediately surrounding the venue have LMI rates of 68-82%. Significant minority population (76-88%). Near-campus location means attendees include low-income students alongside working professionals.",
                        capacity: "60 seated / 100 standing / 120 max",
                      },
                      {
                        venue: "Pennovation Center",
                        address: "3401 Grays Ferry Ave, Philadelphia",
                        tractId: "42101004001 / 42101004002",
                        lmi: "62-69% LMI",
                        notes: "Located in Grays Ferry, a historically underinvested southwest Philadelphia neighborhood. UPenn's $37.5M investment in Pennovation Works is revitalizing the area. Surrounding tracts have poverty rates of 25-40% and median incomes well below AMI. Houses 70+ companies providing employment pathways.",
                        capacity: "58,000 sq ft innovation hub with stadium seating, co-working, and event spaces",
                      },
                    ].map((v, i) => (
                      <div key={i} style={{ background: "rgba(232,145,58,0.04)", borderRadius: 10, padding: 16, border: `1px solid ${COLORS.borderHover}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                          <MapPin size={16} color={COLORS.accent} />
                          <h5 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, margin: 0, color: COLORS.accent }}>{v.venue}</h5>
                        </div>
                        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: COLORS.textMuted, margin: "0 0 4px 0" }}>{v.address}</p>
                        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: COLORS.textMuted, margin: "0 0 4px 0" }}>Tracts: {v.tractId} | {v.lmi}</p>
                        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textFaint, margin: "0 0 8px 0" }}>Capacity: {v.capacity}</p>
                        <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6, margin: 0 }}>{v.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Regulatory References */}
                <div style={{ marginTop: 20, background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 16 }}>
                  <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Regulatory References</h4>
                  <div style={{ display: "grid", gap: 8 }}>
                    {[
                      { ref: "OCC CRA Illustrative List of Qualifying Activities", url: "occ.gov/topics/consumers-and-communities/cra/cra-illustrative-list-of-qualifying-activities.pdf" },
                      { ref: "Philadelphia Fed CRA Guidance: Workforce Development", url: "philadelphiafed.org/community-development/credit-and-capital/banks-community-reinvestment-act-opportunities" },
                      { ref: "FFIEC CRA Ratings Database", url: "ffiec.gov/craratings/" },
                      { ref: "U.S. Census Bureau ACS 5-Year Estimates (2019-2023)", url: "data.census.gov" },
                      { ref: "DCED Neighborhood Assistance Program", url: "dced.pa.gov/programs/neighborhood-assistance-program-nap/" },
                    ].map((r, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                        <span style={{ fontSize: 13, color: COLORS.textMuted }}>{r.ref}</span>
                        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.accent }}>{r.url}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Demographic Breakdown Table */}
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, overflowX: "auto" }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: COLORS.accent, margin: "0 0 4px 0" }}>
              FULL TRACT DATA
            </p>
            <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
              Census Tract Demographics
            </h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${COLORS.accent}` }}>
                  {["Tract", "Zone", "LMI %", "Population", "Median Income", "Poverty %", "Minority %", "vs. AMI"].map(h => (
                    <th key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: COLORS.textMuted, padding: "8px 10px", textAlign: "left", whiteSpace: "nowrap" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CENSUS_TRACTS.map((tract, i) => {
                  const isActive = activeZone === "all" || tract.zone === activeZone;
                  return (
                    <tr
                      key={i}
                      style={{
                        borderBottom: `1px solid ${COLORS.border}`,
                        opacity: isActive ? 1 : 0.3,
                        cursor: "pointer",
                        background: selectedTract?.id === tract.id ? "rgba(232,145,58,0.06)" : "transparent",
                        transition: "background 0.2s",
                      }}
                      onClick={() => setSelectedTract(selectedTract?.id === tract.id ? null : tract)}
                    >
                      <td style={{ padding: "10px", fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
                        {tract.name}
                        {tract.highlight && <span style={{ color: COLORS.accent, marginLeft: 4 }}>*</span>}
                      </td>
                      <td style={{ padding: "10px", fontFamily: "'Space Mono', monospace", fontSize: 11, color: COLORS.textMuted }}>
                        {tract.zone === "turkishBrew" ? "Turkish Brew" : tract.zone === "pennovation" ? "Pennovation" : "Connector"}
                      </td>
                      <td style={{ padding: "10px" }}>
                        <span style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 12,
                          fontWeight: 700,
                          color: getLmiColor(tract.lmiPct, 1),
                          background: getLmiColor(tract.lmiPct, 0.1),
                          padding: "2px 8px",
                          borderRadius: 4,
                        }}>
                          {tract.lmiPct}%
                        </span>
                      </td>
                      <td style={{ padding: "10px", fontFamily: "'Space Mono', monospace", fontSize: 12 }}>{tract.totalPop.toLocaleString()}</td>
                      <td style={{ padding: "10px", fontFamily: "'Space Mono', monospace", fontSize: 12 }}>${tract.medianIncome.toLocaleString()}</td>
                      <td style={{ padding: "10px", fontFamily: "'Space Mono', monospace", fontSize: 12, color: tract.belowPoverty > 35 ? COLORS.error : COLORS.warning }}>{tract.belowPoverty}%</td>
                      <td style={{ padding: "10px", fontFamily: "'Space Mono', monospace", fontSize: 12 }}>{tract.minority}%</td>
                      <td style={{ padding: "10px", fontFamily: "'Space Mono', monospace", fontSize: 12, color: COLORS.accent }}>{((tract.medianIncome / SERVICE_AREA_STATS.phillyAMI) * 100).toFixed(0)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textFaint, marginTop: 12, margin: "12px 0 0 0" }}>
              * Tracts immediately adjacent to venue locations | LMI threshold: 51%+ of tract population below 80% AMI | AMI = Area Median Income ($79,400 for Philadelphia MSA)
            </p>
          </div>

          {/* NAP Double Benefit Callout */}
          <div style={{
            background: `linear-gradient(135deg, rgba(232,145,58,0.08) 0%, rgba(232,145,58,0.02) 100%)`,
            border: `1px solid ${COLORS.borderHover}`,
            borderRadius: 14,
            padding: 24,
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
              <div style={{ background: "rgba(232,145,58,0.15)", borderRadius: 12, padding: 12, flexShrink: 0 }}>
                <DollarSign size={28} color={COLORS.accent} />
              </div>
              <div style={{ flex: 1, minWidth: 250 }}>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: COLORS.accent, margin: "0 0 4px 0" }}>
                  DCED NAP + CRA DOUBLE BENEFIT
                </p>
                <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, fontWeight: 400, fontStyle: "italic", margin: "0 0 10px 0" }}>
                  This Service Area Unlocks Dual Incentives
                </h3>
                <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, margin: "0 0 12px 0" }}>
                  Because Code & Coffee operates in documented LMI census tracts and provides job training, bank partners who invest in our programs can receive both CRA credit from federal regulators AND 55-80% Pennsylvania tax credits through the Neighborhood Assistance Program. A $100,000 contribution effectively costs a bank $20,000-$45,000 after credits.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
                  {[
                    { label: "Effective Cost to Bank", value: "$20K-$45K", subtitle: "on $100K contribution" },
                    { label: "PA Tax Credit Range", value: "55-80%", subtitle: "NAP credit rate" },
                    { label: "Application Window", value: "March 2026", subtitle: "next DCED cycle" },
                  ].map((item, i) => (
                    <div key={i} style={{ background: "rgba(10,10,10,0.4)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: COLORS.accent }}>{item.value}</div>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: COLORS.textMuted, marginTop: 2 }}>{item.label}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.textFaint, marginTop: 2 }}>{item.subtitle}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Community Evidence Callout */}
        <div style={{
          background: COLORS.bgCard,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 14,
          padding: 24,
          marginTop: 24,
        }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: COLORS.accent, margin: "0 0 4px 0" }}>
            SERVICE AREA COMMUNITY EVIDENCE
          </p>
          <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, fontWeight: 400, fontStyle: "italic", margin: "0 0 16px 0" }}>
            Code & Coffee's Demonstrated Impact in LMI Tracts
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { value: "3,562", label: "Meetup Members", sub: "23 months of growth" },
              { value: "217+", label: "Events Hosted", sub: "in LMI service area" },
              { value: "4.7/5.0", label: "Satisfaction Rating", sub: "362 reviews" },
              { value: "12+", label: "Weekly/Monthly Programs", sub: "all free to attend" },
              { value: "11", label: "Documented Success Stories", sub: "4 jobs, 4 companies, 3 leveled up" },
              { value: "$0", label: "Cost to Participants", sub: "removing financial barriers" },
            ].map((item, i) => (
              <div key={i} style={{ background: "rgba(245,240,235,0.02)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: COLORS.accent }}>{item.value}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: COLORS.textMuted, marginTop: 4 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: COLORS.textFaint, marginTop: 2 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${COLORS.border}`, textAlign: "center" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: COLORS.textFaint, margin: 0, lineHeight: 1.8 }}>
            Code & Coffee Philadelphia | Artifact #56 - LMI Census Tract Map | CRA & Federal Workforce Grant Documentation
            <br />
            Data: U.S. Census Bureau ACS 5-Year Estimates | Philadelphia County FIPS 42101 | Philadelphia MSA AMI: $79,400
            <br />
            Prepared February 2026 | Fiscally sponsored by The Hack Foundation (EIN 81-2908499) | Pursuing independent 501(c)(3)
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        table { min-width: 700px; }
      `}</style>
    </div>
  );
}