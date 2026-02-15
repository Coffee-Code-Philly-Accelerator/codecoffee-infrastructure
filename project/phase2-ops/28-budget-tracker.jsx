import { useState, useEffect, useRef } from "react";
import {
  DollarSign, TrendingUp, TrendingDown, PieChart, Calendar, Plus,
  Trash2, Edit3, Check, X, ChevronDown, ChevronRight, BarChart3,
  ArrowUpRight, ArrowDownRight, AlertTriangle, Target, Wallet
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart as RechartsPie, Pie, Cell, LineChart, Line, Legend, Area, AreaChart
} from "recharts";

const FONTS_LINK = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const REVENUE_CATEGORIES = [
  { key: "sponsorships", label: "Sponsorships", color: "#E8913A" },
  { key: "workshops", label: "Workshops", color: "#4CAF50" },
  { key: "donations", label: "Donations", color: "#2196F3" },
  { key: "merch", label: "Merchandise", color: "#9C27B0" },
  { key: "grants", label: "Grants", color: "#FF9800" },
  { key: "training", label: "Training Contracts", color: "#00BCD4" },
];

const EXPENSE_CATEGORIES = [
  { key: "venue", label: "Venue", color: "#F44336" },
  { key: "supplies", label: "Supplies & Materials", color: "#E91E63" },
  { key: "marketing", label: "Marketing", color: "#FF5722" },
  { key: "software", label: "Software & Tools", color: "#795548" },
  { key: "food", label: "Food & Beverages", color: "#607D8B" },
  { key: "travel", label: "Travel", color: "#9E9E9E" },
  { key: "misc", label: "Miscellaneous", color: "#455A64" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const INITIAL_BUDGET = {
  sponsorships: 25000,
  workshops: 15000,
  donations: 5000,
  merch: 2000,
  grants: 10000,
  training: 25000,
};

const INITIAL_MONTHLY_DATA = [
  { month: "Jan", sponsorships: 0, workshops: 0, donations: 200, merch: 80, grants: 0, training: 0, venue: 175, supplies: 50, marketing: 25, software: 30, food: 100, travel: 0, misc: 20 },
  { month: "Feb", sponsorships: 500, workshops: 0, donations: 350, merch: 120, grants: 0, training: 0, venue: 350, supplies: 75, marketing: 50, software: 30, food: 150, travel: 0, misc: 30 },
  { month: "Mar", sponsorships: 2000, workshops: 2000, donations: 400, merch: 150, grants: 0, training: 0, venue: 525, supplies: 100, marketing: 100, software: 30, food: 200, travel: 50, misc: 25 },
  { month: "Apr", sponsorships: 2500, workshops: 3000, donations: 300, merch: 100, grants: 0, training: 0, venue: 525, supplies: 80, marketing: 75, software: 30, food: 175, travel: 0, misc: 40 },
  { month: "May", sponsorships: 5000, workshops: 5000, donations: 500, merch: 200, grants: 10000, training: 0, venue: 700, supplies: 120, marketing: 150, software: 30, food: 250, travel: 100, misc: 50 },
  { month: "Jun", sponsorships: 5000, workshops: 5000, donations: 400, merch: 180, grants: 0, training: 0, venue: 525, supplies: 90, marketing: 100, software: 30, food: 200, travel: 0, misc: 35 },
  { month: "Jul", sponsorships: 2500, workshops: 0, donations: 250, merch: 100, grants: 0, training: 0, venue: 350, supplies: 60, marketing: 50, software: 30, food: 120, travel: 0, misc: 20 },
  { month: "Aug", sponsorships: 2500, workshops: 0, donations: 300, merch: 80, grants: 0, training: 0, venue: 350, supplies: 50, marketing: 50, software: 30, food: 100, travel: 0, misc: 25 },
  { month: "Sep", sponsorships: 2500, workshops: 3000, donations: 400, merch: 150, grants: 0, training: 0, venue: 525, supplies: 100, marketing: 100, software: 30, food: 200, travel: 50, misc: 30 },
  { month: "Oct", sponsorships: 2500, workshops: 3000, donations: 350, merch: 120, grants: 0, training: 0, venue: 525, supplies: 80, marketing: 75, software: 30, food: 175, travel: 0, misc: 40 },
  { month: "Nov", sponsorships: 0, workshops: 0, donations: 500, merch: 200, grants: 0, training: 0, venue: 350, supplies: 70, marketing: 50, software: 30, food: 150, travel: 0, misc: 25 },
  { month: "Dec", sponsorships: 0, workshops: 0, donations: 800, merch: 300, grants: 0, training: 0, venue: 175, supplies: 50, marketing: 25, software: 30, food: 100, travel: 0, misc: 20 },
];

const BUDGET_TARGETS = {
  venue: 5400,
  supplies: 1200,
  marketing: 1200,
  software: 400,
  food: 2400,
  travel: 400,
  misc: 500,
};

export default function BudgetTracker() {
  const [monthlyData, setMonthlyData] = useState(INITIAL_MONTHLY_DATA);
  const [budgetTargets, setBudgetTargets] = useState(INITIAL_BUDGET);
  const [expenseTargets, setExpenseTargets] = useState(BUDGET_TARGETS);
  const [activeQuarter, setActiveQuarter] = useState(0);
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [viewMode, setViewMode] = useState("dashboard");

  useEffect(() => {
    const existing = document.querySelector(`link[href="${FONTS_LINK}"]`);
    if (!existing) {
      const link = document.createElement("link");
      link.href = FONTS_LINK;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);

  // Computed values
  const totalRevenue = monthlyData.reduce((sum, m) => {
    return sum + REVENUE_CATEGORIES.reduce((s, c) => s + (m[c.key] || 0), 0);
  }, 0);

  const totalExpenses = monthlyData.reduce((sum, m) => {
    return sum + EXPENSE_CATEGORIES.reduce((s, c) => s + (m[c.key] || 0), 0);
  }, 0);

  const totalBudgetTarget = Object.values(budgetTargets).reduce((a, b) => a + b, 0);
  const totalExpenseTarget = Object.values(expenseTargets).reduce((a, b) => a + b, 0);

  const netIncome = totalRevenue - totalExpenses;

  const monthlyRevenues = monthlyData.map((m) => REVENUE_CATEGORIES.reduce((s, c) => s + (m[c.key] || 0), 0));
  const monthlyExpenses = monthlyData.map((m) => EXPENSE_CATEGORIES.reduce((s, c) => s + (m[c.key] || 0), 0));
  const avgMonthlyBurn = totalExpenses / 12;
  const cashOnHand = netIncome > 0 ? netIncome : 0;
  const runwayMonths = avgMonthlyBurn > 0 ? Math.round(cashOnHand / avgMonthlyBurn * 10) / 10 : Infinity;

  const revenueBySource = REVENUE_CATEGORIES.map((c) => ({
    name: c.label,
    value: monthlyData.reduce((s, m) => s + (m[c.key] || 0), 0),
    color: c.color,
  })).filter((d) => d.value > 0);

  const expenseByCategory = EXPENSE_CATEGORIES.map((c) => ({
    name: c.label,
    value: monthlyData.reduce((s, m) => s + (m[c.key] || 0), 0),
    color: c.color,
  })).filter((d) => d.value > 0);

  const chartData = monthlyData.map((m, i) => ({
    month: m.month,
    revenue: monthlyRevenues[i],
    expenses: monthlyExpenses[i],
    net: monthlyRevenues[i] - monthlyExpenses[i],
  }));

  const cumulativeData = chartData.reduce((acc, d, i) => {
    const prev = i > 0 ? acc[i - 1] : { cumRevenue: 0, cumExpenses: 0 };
    acc.push({
      month: d.month,
      cumRevenue: prev.cumRevenue + d.revenue,
      cumExpenses: prev.cumExpenses + d.expenses,
      cumNet: prev.cumRevenue + d.revenue - prev.cumExpenses - d.expenses,
    });
    return acc;
  }, []);

  const quarters = [
    { label: "Q1", months: [0, 1, 2] },
    { label: "Q2", months: [3, 4, 5] },
    { label: "Q3", months: [6, 7, 8] },
    { label: "Q4", months: [9, 10, 11] },
  ];

  const quarterSummary = quarters.map((q) => {
    const rev = q.months.reduce((s, i) => s + monthlyRevenues[i], 0);
    const exp = q.months.reduce((s, i) => s + monthlyExpenses[i], 0);
    return { ...q, revenue: rev, expenses: exp, net: rev - exp };
  });

  const startCellEdit = (monthIdx, field, currentValue) => {
    setEditingCell(`${monthIdx}-${field}`);
    setEditValue(String(currentValue || 0));
  };

  const saveCellEdit = (monthIdx, field) => {
    const val = Math.max(0, parseInt(editValue, 10) || 0);
    setMonthlyData((prev) => prev.map((m, i) => i === monthIdx ? { ...m, [field]: val } : m));
    setEditingCell(null);
  };

  const fmt = (n) => {
    if (n >= 1000) return `$${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K`;
    return `$${n.toLocaleString()}`;
  };

  const pct = (actual, target) => target > 0 ? Math.round((actual / target) * 100) : 0;

  const s = {
    wrapper: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    header: { padding: "40px 24px 32px", maxWidth: 1200, margin: "0 auto", background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)" },
    sectionLabel: { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#E8913A", marginBottom: 8 },
    h1: { fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1.15, margin: "0 0 8px" },
    sub: { color: "rgba(245,240,235,0.55)", fontSize: 15, lineHeight: 1.6, maxWidth: 600 },
    body: { maxWidth: 1200, margin: "0 auto", padding: "0 24px 80px" },
    card: { background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 14, padding: 24, marginBottom: 16 },
    statCard: { background: "#111111", border: "1px solid rgba(245,240,235,0.06)", borderRadius: 14, padding: "20px", textAlign: "center" },
    btnPrimary: { background: "#E8913A", color: "#0A0A0A", border: "none", borderRadius: 100, padding: "10px 24px", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" },
    btnSecondary: { background: "transparent", border: "1px solid rgba(245,240,235,0.12)", color: "rgba(245,240,235,0.5)", borderRadius: 100, padding: "8px 20px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" },
    tabActive: { background: "rgba(232,145,58,0.15)", border: "1px solid rgba(232,145,58,0.4)", color: "#E8913A" },
    tabInactive: { background: "rgba(245,240,235,0.03)", border: "1px solid rgba(245,240,235,0.08)", color: "rgba(245,240,235,0.5)" },
    progressBar: (pctVal, color) => ({
      height: 6, borderRadius: 3, background: "rgba(245,240,235,0.06)", overflow: "hidden", position: "relative",
    }),
    progressFill: (pctVal, color) => ({
      height: "100%", borderRadius: 3, width: `${Math.min(pctVal, 100)}%`,
      background: pctVal > 100 ? "#F44336" : color, transition: "width 0.5s ease",
    }),
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload) return null;
    return (
      <div style={{ background: "#1A1A1A", border: "1px solid rgba(245,240,235,0.1)", borderRadius: 8, padding: "10px 14px", fontSize: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 6, color: "#F5F0EB" }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 2 }}>
            <span>{p.name}</span>
            <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700 }}>${p.value?.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderKPIs = () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 12, marginBottom: 24 }}>
      {[
        { label: "TOTAL REVENUE", value: fmt(totalRevenue), icon: TrendingUp, color: "#4CAF50", sub: `Target: ${fmt(totalBudgetTarget)}` },
        { label: "TOTAL EXPENSES", value: fmt(totalExpenses), icon: TrendingDown, color: "#F44336", sub: `Budget: ${fmt(totalExpenseTarget)}` },
        { label: "NET INCOME", value: `${netIncome >= 0 ? "+" : ""}${fmt(Math.abs(netIncome))}`, icon: DollarSign, color: netIncome >= 0 ? "#4CAF50" : "#F44336", sub: netIncome >= 0 ? "Surplus" : "Deficit" },
        { label: "MONTHLY BURN", value: fmt(Math.round(avgMonthlyBurn)), icon: Wallet, color: "#FF9800", sub: `${runwayMonths === Infinity ? "N/A" : runwayMonths + " mo"} runway` },
        { label: "BUDGET USED", value: `${pct(totalRevenue, totalBudgetTarget)}%`, icon: Target, color: pct(totalRevenue, totalBudgetTarget) >= 80 ? "#4CAF50" : "#FF9800", sub: "Revenue vs target" },
      ].map((kpi) => {
        const Icon = kpi.icon;
        return (
          <div key={kpi.label} style={s.statCard}>
            <Icon size={18} style={{ color: kpi.color, marginBottom: 8 }} />
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700, color: kpi.color }}>{kpi.value}</div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(245,240,235,0.45)", marginTop: 4 }}>{kpi.label}</div>
            <div style={{ fontSize: 11, color: "rgba(245,240,235,0.35)", marginTop: 4 }}>{kpi.sub}</div>
          </div>
        );
      })}
    </div>
  );

  const renderRevenueExpenseChart = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>MONTHLY REVENUE VS EXPENSES</div>
      <div style={{ height: 280, marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.06)" />
            <XAxis dataKey="month" tick={{ fill: "rgba(245,240,235,0.45)", fontSize: 11, fontFamily: "'Space Mono', monospace" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(245,240,235,0.45)", fontSize: 11, fontFamily: "'Space Mono', monospace" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v >= 1000 ? `${v / 1000}K` : v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" name="Revenue" fill="#4CAF50" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="#F44336" radius={[4, 4, 0, 0]} opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const renderCumulativeChart = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>CUMULATIVE CASH FLOW</div>
      <div style={{ height: 250, marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={cumulativeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,240,235,0.06)" />
            <XAxis dataKey="month" tick={{ fill: "rgba(245,240,235,0.45)", fontSize: 11, fontFamily: "'Space Mono', monospace" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(245,240,235,0.45)", fontSize: 11, fontFamily: "'Space Mono', monospace" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v >= 1000 ? `${v / 1000}K` : v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="cumRevenue" name="Cumulative Revenue" stroke="#4CAF50" fill="rgba(76,175,80,0.1)" />
            <Area type="monotone" dataKey="cumExpenses" name="Cumulative Expenses" stroke="#F44336" fill="rgba(244,67,54,0.1)" />
            <Line type="monotone" dataKey="cumNet" name="Net Position" stroke="#E8913A" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const renderPieCharts = () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
      {[
        { label: "REVENUE BY SOURCE", data: revenueBySource },
        { label: "EXPENSES BY CATEGORY", data: expenseByCategory },
      ].map((chart) => (
        <div key={chart.label} style={s.card}>
          <div style={s.sectionLabel}>{chart.label}</div>
          <div style={{ height: 220, marginTop: 8 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie data={chart.data} cx="50%" cy="50%" outerRadius={80} innerRadius={40} paddingAngle={2} dataKey="value">
                  {chart.data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
            {chart.data.map((d) => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.color }} />
                <span style={{ color: "rgba(245,240,235,0.55)" }}>{d.name}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, color: "#F5F0EB" }}>{fmt(d.value)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderBudgetVsActual = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>BUDGET VS ACTUAL -- REVENUE</div>
      <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
        {REVENUE_CATEGORIES.map((cat) => {
          const actual = monthlyData.reduce((s, m) => s + (m[cat.key] || 0), 0);
          const target = budgetTargets[cat.key] || 0;
          const p = pct(actual, target);
          return (
            <div key={cat.key}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: "rgba(245,240,235,0.7)" }}>{cat.label}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: p >= 80 ? "#4CAF50" : p >= 50 ? "#FF9800" : "rgba(245,240,235,0.5)" }}>
                  {fmt(actual)} / {fmt(target)} ({p}%)
                </span>
              </div>
              <div style={s.progressBar(p, cat.color)}>
                <div style={s.progressFill(p, cat.color)} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 24 }}>
        <div style={s.sectionLabel}>BUDGET VS ACTUAL -- EXPENSES</div>
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {EXPENSE_CATEGORIES.map((cat) => {
            const actual = monthlyData.reduce((s, m) => s + (m[cat.key] || 0), 0);
            const target = expenseTargets[cat.key] || 0;
            const p = pct(actual, target);
            return (
              <div key={cat.key}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color: "rgba(245,240,235,0.7)" }}>{cat.label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: p > 100 ? "#F44336" : p >= 80 ? "#FF9800" : "#4CAF50" }}>
                    {fmt(actual)} / {fmt(target)} ({p}%)
                  </span>
                </div>
                <div style={s.progressBar(p, cat.color)}>
                  <div style={s.progressFill(p, cat.color)} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderQuarterlySummary = () => (
    <div style={s.card}>
      <div style={s.sectionLabel}>QUARTERLY SUMMARY</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginTop: 16 }}>
        {quarterSummary.map((q, i) => (
          <div
            key={q.label}
            style={{
              padding: 16, borderRadius: 12, cursor: "pointer", transition: "all 0.2s",
              background: activeQuarter === i ? "rgba(232,145,58,0.08)" : "rgba(245,240,235,0.02)",
              border: `1px solid ${activeQuarter === i ? "rgba(232,145,58,0.3)" : "rgba(245,240,235,0.06)"}`,
            }}
            onClick={() => setActiveQuarter(i)}
            onMouseEnter={(e) => { if (activeQuarter !== i) e.currentTarget.style.borderColor = "rgba(232,145,58,0.15)"; }}
            onMouseLeave={(e) => { if (activeQuarter !== i) e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)"; }}
          >
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, marginBottom: 12, color: activeQuarter === i ? "#E8913A" : "#F5F0EB" }}>{q.label} 2026</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
              <span style={{ color: "rgba(245,240,235,0.5)" }}>Revenue</span>
              <span style={{ fontFamily: "'Space Mono', monospace", color: "#4CAF50" }}>{fmt(q.revenue)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
              <span style={{ color: "rgba(245,240,235,0.5)" }}>Expenses</span>
              <span style={{ fontFamily: "'Space Mono', monospace", color: "#F44336" }}>{fmt(q.expenses)}</span>
            </div>
            <div style={{ borderTop: "1px solid rgba(245,240,235,0.06)", paddingTop: 8, marginTop: 8, display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600 }}>
              <span>Net</span>
              <span style={{ fontFamily: "'Space Mono', monospace", color: q.net >= 0 ? "#4CAF50" : "#F44336" }}>
                {q.net >= 0 ? "+" : ""}{fmt(Math.abs(q.net))}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDataTable = () => {
    const allCats = [...REVENUE_CATEGORIES, ...EXPENSE_CATEGORIES];
    return (
      <div style={{ ...s.card, overflowX: "auto", padding: "16px" }}>
        <div style={s.sectionLabel}>MONTHLY DETAIL -- CLICK TO EDIT</div>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12, fontSize: 12 }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "8px 6px", borderBottom: "1px solid rgba(245,240,235,0.1)", fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, color: "rgba(245,240,235,0.45)" }}>MONTH</th>
              {allCats.map((c) => (
                <th key={c.key} style={{ textAlign: "right", padding: "8px 6px", borderBottom: "1px solid rgba(245,240,235,0.1)", fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 1, color: c.color, whiteSpace: "nowrap" }}>{c.label.toUpperCase()}</th>
              ))}
              <th style={{ textAlign: "right", padding: "8px 6px", borderBottom: "1px solid rgba(245,240,235,0.1)", fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, color: "#E8913A" }}>NET</th>
            </tr>
          </thead>
          <tbody>
            {monthlyData.map((m, mIdx) => {
              const mRev = REVENUE_CATEGORIES.reduce((s, c) => s + (m[c.key] || 0), 0);
              const mExp = EXPENSE_CATEGORIES.reduce((s, c) => s + (m[c.key] || 0), 0);
              const mNet = mRev - mExp;
              return (
                <tr key={m.month} style={{ borderBottom: "1px solid rgba(245,240,235,0.03)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(245,240,235,0.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "6px", fontWeight: 600, fontFamily: "'Space Mono', monospace", fontSize: 11 }}>{m.month}</td>
                  {allCats.map((c) => {
                    const cellId = `${mIdx}-${c.key}`;
                    const isEditing = editingCell === cellId;
                    return (
                      <td key={c.key} style={{ padding: "4px 6px", textAlign: "right" }}>
                        {isEditing ? (
                          <input
                            autoFocus
                            style={{
                              width: 60, padding: "2px 6px", background: "rgba(232,145,58,0.1)",
                              border: "1px solid #E8913A", borderRadius: 4, color: "#F5F0EB",
                              fontFamily: "'Space Mono', monospace", fontSize: 11, textAlign: "right", outline: "none",
                            }}
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => saveCellEdit(mIdx, c.key)}
                            onKeyDown={(e) => { if (e.key === "Enter") saveCellEdit(mIdx, c.key); if (e.key === "Escape") setEditingCell(null); }}
                          />
                        ) : (
                          <span
                            style={{ cursor: "pointer", fontFamily: "'Space Mono', monospace", fontSize: 11, color: m[c.key] > 0 ? "rgba(245,240,235,0.7)" : "rgba(245,240,235,0.2)", padding: "2px 4px", borderRadius: 3, transition: "background 0.15s" }}
                            onClick={() => startCellEdit(mIdx, c.key, m[c.key])}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(232,145,58,0.1)")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            {m[c.key] > 0 ? `$${m[c.key].toLocaleString()}` : "--"}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td style={{ padding: "6px", textAlign: "right", fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, color: mNet >= 0 ? "#4CAF50" : "#F44336" }}>
                    {mNet >= 0 ? "+" : ""}${Math.abs(mNet).toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr style={{ borderTop: "2px solid rgba(245,240,235,0.1)" }}>
              <td style={{ padding: "8px 6px", fontWeight: 700, fontFamily: "'Space Mono', monospace", fontSize: 11 }}>TOTAL</td>
              {allCats.map((c) => {
                const total = monthlyData.reduce((s, m) => s + (m[c.key] || 0), 0);
                return (
                  <td key={c.key} style={{ padding: "8px 6px", textAlign: "right", fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, color: c.color }}>
                    ${total.toLocaleString()}
                  </td>
                );
              })}
              <td style={{ padding: "8px 6px", textAlign: "right", fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700, color: netIncome >= 0 ? "#4CAF50" : "#F44336" }}>
                {netIncome >= 0 ? "+" : ""}${Math.abs(netIncome).toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    );
  };

  const tabs = [
    { key: "dashboard", label: "DASHBOARD" },
    { key: "detail", label: "MONTHLY DETAIL" },
  ];

  return (
    <div style={s.wrapper}>
      <div style={s.header}>
        <div style={s.sectionLabel}>ARTIFACT #28 -- BUDGET TRACKER</div>
        <h1 style={s.h1}>Budget & Revenue Tracker</h1>
        <p style={s.sub}>
          Financial dashboard for Code & Coffee Philadelphia. Track revenue by source,
          expenses by category, monthly burn rate, runway projections, and budget vs actual performance.
        </p>
      </div>

      <div style={s.body}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              style={{
                ...s.btnSecondary,
                ...(viewMode === tab.key ? s.tabActive : s.tabInactive),
              }}
              onClick={() => setViewMode(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {viewMode === "dashboard" && (
          <>
            {renderKPIs()}
            {renderRevenueExpenseChart()}
            {renderPieCharts()}
            {renderCumulativeChart()}
            {renderBudgetVsActual()}
            {renderQuarterlySummary()}
          </>
        )}

        {viewMode === "detail" && renderDataTable()}

        {/* Strategy Note */}
        <div style={{ ...s.card, borderColor: "rgba(232,145,58,0.15)", marginTop: 24 }}>
          <div style={s.sectionLabel}>STRATEGIC CONTEXT</div>
          <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", lineHeight: 1.7 }}>
            <p style={{ margin: "0 0 8px" }}>
              <strong style={{ color: "#E8913A" }}>Year 1 Target (2026):</strong> $82,000 total revenue from corporate sponsorships ($25K), workshops ($15K), CRA bank partnerships ($20K), foundation grants ($10K), donations ($5K), member fees ($5K), and merchandise ($2K).
            </p>
            <p style={{ margin: "0 0 8px" }}>
              <strong style={{ color: "#E8913A" }}>Critical Path:</strong> Corporate AI workshops are the fastest revenue source (no prerequisites). CRA bank partnerships offer the highest ROI per effort ($20K-$50K per bank). Foundation grants provide largest awards but longest lead time.
            </p>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "#E8913A" }}>Revenue Milestone:</strong> First $10K month targeted by Month 6 (workshop + sponsor combination). Currently fiscally sponsored by The Hack Foundation (501(c)(3), EIN 81-2908499).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
