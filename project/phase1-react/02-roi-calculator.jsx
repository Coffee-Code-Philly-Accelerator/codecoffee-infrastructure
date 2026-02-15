import React, { useState, useEffect, useRef } from 'react';
import { Calculator, Users, Eye, Globe, Briefcase, BarChart3, ChevronDown, ArrowRight, Megaphone, Share2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50',
};

const PIE_COLORS = ['#E8913A', '#C4722C', '#F5C16C', '#8B5E34', '#D4A574', '#A67C52'];

const tiers = [
  {
    name: 'Community',
    price: 1000,
    events: 12,
    attendeeInteractions: 600,
    logoPlacementsPerQ: 12,
    socialPostsPerQ: 3,
    speakingSlots: 0,
    pressInclusion: false,
    talentAccess: 'basic',
    impressions: {
      event: 6000,
      social: 4500,
      website: 3000,
      email: 1500,
      meetup: 2500,
      press: 0,
    },
  },
  {
    name: 'Growth',
    price: 2500,
    events: 24,
    attendeeInteractions: 1500,
    logoPlacementsPerQ: 36,
    socialPostsPerQ: 6,
    speakingSlots: 1,
    pressInclusion: false,
    talentAccess: 'priority',
    impressions: {
      event: 15000,
      social: 12000,
      website: 6000,
      email: 3500,
      meetup: 5000,
      press: 0,
    },
  },
  {
    name: 'Accelerator',
    price: 5000,
    events: 48,
    attendeeInteractions: 3200,
    logoPlacementsPerQ: 96,
    socialPostsPerQ: 12,
    speakingSlots: 2,
    pressInclusion: true,
    talentAccess: 'priority',
    impressions: {
      event: 32000,
      social: 28000,
      website: 12000,
      email: 7000,
      meetup: 8000,
      press: 5000,
    },
  },
  {
    name: 'Presenting',
    price: 10000,
    events: 60,
    attendeeInteractions: 6000,
    logoPlacementsPerQ: 180,
    socialPostsPerQ: 20,
    speakingSlots: 4,
    pressInclusion: true,
    talentAccess: 'exclusive',
    impressions: {
      event: 60000,
      social: 55000,
      website: 30000,
      email: 15000,
      meetup: 20000,
      press: 25000,
    },
  },
];

const goals = [
  { id: 'brand', label: 'Brand Awareness', icon: Eye },
  { id: 'talent', label: 'Talent Pipeline', icon: Briefcase },
  { id: 'community', label: 'Community Engagement', icon: Users },
  { id: 'thought', label: 'Thought Leadership', icon: Megaphone },
];

const durations = [
  { label: '1 Quarter', quarters: 1 },
  { label: '2 Quarters', quarters: 2 },
  { label: '1 Year', quarters: 4, discount: 0.15 },
  { label: '2 Years', quarters: 8, discount: 0.20 },
];

function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }) {
  const [display, setDisplay] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    const start = prevRef.current;
    const diff = value - start;
    const duration = 600;
    let startTime;

    const animate = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + diff * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    prevRef.current = value;
  }, [value]);

  const formatted = decimals > 0
    ? display.toFixed(decimals)
    : Math.round(display).toLocaleString();

  return <span>{prefix}{formatted}{suffix}</span>;
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
      {children}
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, prefix, suffix, sub, highlight }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: C.bgCard,
        border: `1px solid ${hover ? C.borderHover : C.border}`,
        borderRadius: 14,
        padding: 22,
        transition: 'all 0.35s ease',
        transform: hover ? 'translateY(-3px)' : 'translateY(0)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 8, background: C.accentGlow,
          border: `1px solid ${C.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={C.accent} />
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: C.textMuted }}>
          {label}
        </div>
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: highlight ? C.accent : C.text }}>
        <AnimatedNumber value={value} prefix={prefix || ''} suffix={suffix || ''} decimals={suffix === 'x' ? 1 : 0} />
      </div>
      {sub && <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1, marginTop: 6 }}>{sub}</div>}
    </div>
  );
}

function CustomSelect({ options, value, onChange, label }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selected = options.find(o => o.value === value) || options[0];

  return (
    <div ref={ref} style={{ position: 'relative', marginBottom: 20 }}>
      <label style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, display: 'block', marginBottom: 8 }}>
        {label}
      </label>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', background: C.bgCard, border: `1px solid ${open ? C.borderHover : C.border}`,
          borderRadius: 10, padding: '14px 16px', color: C.text, fontFamily: "'DM Sans', sans-serif",
          fontSize: 15, fontWeight: 600, cursor: 'pointer', textAlign: 'left',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          transition: 'border-color 0.3s ease',
        }}
      >
        <span>{selected.label}</span>
        <ChevronDown size={16} color={C.textMuted} style={{ transition: 'transform 0.3s ease', transform: open ? 'rotate(180deg)' : 'rotate(0)' }} />
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 50,
          background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 10,
          marginTop: 4, overflow: 'hidden', boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
        }}>
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              style={{
                width: '100%', padding: '12px 16px', border: 'none',
                background: opt.value === value ? C.accentGlow : 'transparent',
                color: opt.value === value ? C.accent : C.text,
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, textAlign: 'left',
                cursor: 'pointer', transition: 'background 0.2s ease',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}
              onMouseEnter={e => e.target.style.background = C.accentGlow}
              onMouseLeave={e => e.target.style.background = opt.value === value ? C.accentGlow : 'transparent'}
            >
              <span>{opt.label}</span>
              {opt.sub && <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint }}>{opt.sub}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function HoverButton({ children, primary = true, style = {} }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: primary
          ? (hover ? C.accentDark : C.accent)
          : (hover ? 'rgba(245,240,235,0.06)' : 'transparent'),
        color: primary ? C.bg : (hover ? C.text : C.textMuted),
        border: primary ? 'none' : `1px solid ${hover ? 'rgba(245,240,235,0.25)' : C.border}`,
        borderRadius: 100,
        padding: '14px 32px',
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        transition: 'all 0.3s ease',
        transform: hover && primary ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hover && primary ? '0 8px 30px rgba(232,145,58,0.3)' : 'none',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function CustomPieTooltip({ active, payload }) {
  if (!active || !payload || !payload[0]) return null;
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 10, padding: '10px 14px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{payload[0].name}</div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: C.accent, marginTop: 2 }}>
        {payload[0].value.toLocaleString()} impressions
      </div>
    </div>
  );
}

export default function ROICalculator() {
  const [tierIdx, setTierIdx] = useState(2);
  const [durationIdx, setDurationIdx] = useState(2);
  const [goalIdx, setGoalIdx] = useState(0);

  const tier = tiers[tierIdx];
  const duration = durations[durationIdx];
  const discount = duration.discount || 0;
  const quarters = duration.quarters;

  const totalCost = tier.price * quarters * (1 - discount);
  const totalImpressions = Object.values(tier.impressions).reduce((a, b) => a + b, 0) * quarters;
  const totalEvents = tier.events * quarters;
  const totalAttendee = tier.attendeeInteractions * quarters;
  const totalLogoPlaces = tier.logoPlacementsPerQ * quarters;
  const totalSocialPosts = tier.socialPostsPerQ * quarters;

  const cpmBenchmark = 12;
  const comparableAdCost = Math.round((totalImpressions / 1000) * cpmBenchmark);
  const roiRatio = totalCost > 0 ? comparableAdCost / totalCost : 0;

  const socialImpressions = tier.impressions.social * quarters;
  const talentAccessLabel = tier.talentAccess === 'exclusive'
    ? 'Exclusive recruiter access to 3,500+ members'
    : tier.talentAccess === 'priority'
      ? 'Priority talent matchboard access'
      : 'Standard talent matchboard access';

  const pieData = Object.entries(tier.impressions)
    .filter(([, v]) => v > 0)
    .map(([key, val]) => ({
      name: {
        event: 'In-Person Events',
        social: 'Social Media',
        website: 'Website & Blog',
        email: 'Email & Newsletter',
        meetup: 'Meetup Platform',
        press: 'Press & Media',
      }[key] || key,
      value: val * quarters,
    }));

  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200 }} />

      {/* HEADER */}
      <header style={{
        padding: '24px 0',
        borderBottom: `1px solid ${C.border}`,
        background: 'rgba(10,10,10,0.92)',
        backdropFilter: 'blur(20px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Calculator size={20} color={C.accent} />
            <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic' }}>
              Sponsor ROI Calculator
            </span>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 2, textTransform: 'uppercase' }}>
              Code & Coffee Philadelphia
            </span>
            <HoverButton primary style={{ padding: '10px 22px', fontSize: 11 }}>
              View Full Prospectus
            </HoverButton>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section style={{
        padding: '80px 24px 40px',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
      }}>
        <div style={wrap}>
          <SectionLabel>Interactive ROI Calculator</SectionLabel>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontStyle: 'italic',
            marginBottom: 16,
          }}>
            Calculate your <span style={{ color: C.accent }}>partnership ROI</span>
          </h1>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 600, lineHeight: 1.7 }}>
            Choose your sponsorship level, duration, and primary goal. See real-time projections
            for impressions, interactions, and comparable advertising value.
          </p>
        </div>
      </section>

      {/* CALCULATOR */}
      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ ...wrap, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 32, alignItems: 'start' }}>

          {/* LEFT: INPUTS */}
          <div style={{
            position: 'sticky', top: 100,
            background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28,
          }}>
            <SectionLabel>Configure Partnership</SectionLabel>

            <CustomSelect
              label="Sponsorship Level"
              value={tierIdx}
              onChange={setTierIdx}
              options={tiers.map((t, i) => ({
                value: i,
                label: `${t.name} - $${t.price.toLocaleString()}/quarter`,
                sub: `${Object.values(t.impressions).reduce((a, b) => a + b, 0).toLocaleString()} imp/q`,
              }))}
            />

            <CustomSelect
              label="Duration"
              value={durationIdx}
              onChange={setDurationIdx}
              options={durations.map((d, i) => ({
                value: i,
                label: d.label,
                sub: d.discount ? `Save ${d.discount * 100}%` : '',
              }))}
            />

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, display: 'block', marginBottom: 12 }}>
                Primary Goal
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {goals.map((g, i) => {
                  const Icon = g.icon;
                  const active = goalIdx === i;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setGoalIdx(i)}
                      style={{
                        background: active ? C.accentGlow : 'transparent',
                        border: `1px solid ${active ? C.accent : C.border}`,
                        borderRadius: 10, padding: '12px 10px',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                        cursor: 'pointer', transition: 'all 0.3s ease',
                        color: active ? C.accent : C.textMuted,
                      }}
                    >
                      <Icon size={18} />
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textAlign: 'center' }}>
                        {g.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{
              background: C.bg, borderRadius: 10, padding: 16, marginTop: 20,
              border: `1px solid ${C.border}`,
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 8 }}>
                Total Investment
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700, color: C.accent }}>
                <AnimatedNumber value={totalCost} prefix="$" />
              </div>
              {discount > 0 && (
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.success, marginTop: 4 }}>
                  Saving {discount * 100}% with {duration.label.toLowerCase()} commitment
                </div>
              )}
              <div style={{ fontSize: 12, color: C.textMuted, marginTop: 8 }}>
                ${tier.price.toLocaleString()} x {quarters} quarters{discount > 0 ? ` (-${discount * 100}%)` : ''}
              </div>
            </div>
          </div>

          {/* RIGHT: DASHBOARD */}
          <div>
            {/* Key metrics grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
              <MetricCard icon={Eye} label="Est. Impressions" value={totalImpressions} highlight />
              <MetricCard icon={BarChart3} label="Events Sponsored" value={totalEvents} />
              <MetricCard icon={Users} label="Attendee Interactions" value={totalAttendee} />
              <MetricCard icon={Globe} label="Logo Placements" value={totalLogoPlaces} />
              <MetricCard icon={Share2} label="Social Impressions" value={socialImpressions} />
              <MetricCard icon={Briefcase} label="Talent Pipeline" value={3500} suffix="+" sub={talentAccessLabel} />
            </div>

            {/* Comparable cost + ROI */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
              <div style={{
                background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.1) 0%, ${C.bgCard} 70%)`,
                border: `1px solid ${C.borderHover}`, borderRadius: 14, padding: 28,
              }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 8 }}>
                  Comparable Ad Cost
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700, color: C.accent }}>
                  <AnimatedNumber value={comparableAdCost} prefix="$" />
                </div>
                <div style={{ fontSize: 12, color: C.textMuted, marginTop: 8 }}>
                  Based on industry CPM of ${cpmBenchmark} for tech professional audiences
                </div>
              </div>
              <div style={{
                background: `radial-gradient(ellipse at 50% 0%, rgba(76,175,80,0.08) 0%, ${C.bgCard} 70%)`,
                border: `1px solid rgba(76,175,80,0.25)`, borderRadius: 14, padding: 28,
              }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 8 }}>
                  ROI Ratio
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700, color: C.success }}>
                  <AnimatedNumber value={roiRatio} suffix="x" decimals={1} />
                </div>
                <div style={{ fontSize: 12, color: C.textMuted, marginTop: 8 }}>
                  Your investment returns {roiRatio.toFixed(1)}x in equivalent advertising value
                </div>
              </div>
            </div>

            {/* Pie Chart */}
            <div style={{
              background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28,
              marginBottom: 24,
            }}>
              <SectionLabel>Impression Breakdown by Channel</SectionLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, alignItems: 'center' }}>
                <div style={{ height: 260 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={3}
                        dataKey="value"
                        animationDuration={800}
                        animationEasing="ease-out"
                      >
                        {pieData.map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip content={<CustomPieTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  {pieData.map((d, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <div style={{ width: 12, height: 12, borderRadius: 3, background: PIE_COLORS[i % PIE_COLORS.length], flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{d.name}</div>
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted }}>
                          {d.value.toLocaleString()} impressions
                        </div>
                      </div>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: C.accent }}>
                        {Math.round((d.value / totalImpressions) * 100)}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Goal-specific insights */}
            <div style={{
              background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28,
              marginBottom: 24,
            }}>
              <SectionLabel>Goal-Specific Insights: {goals[goalIdx].label}</SectionLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginTop: 16 }}>
                {goalIdx === 0 && [
                  { label: 'Total Brand Impressions', value: `${totalImpressions.toLocaleString()}+`, desc: 'Across all channels' },
                  { label: 'Social Posts Featuring Brand', value: `${totalSocialPosts}`, desc: 'Dedicated brand mentions' },
                  { label: 'Event Signage Placements', value: `${totalLogoPlaces}`, desc: 'Physical + digital presence' },
                  { label: 'Press Feature Eligibility', value: tier.pressInclusion ? 'Yes' : 'Upgrade to Accelerator', desc: 'Technical.ly, TechTimes, IBTimes' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: 16, borderRadius: 10, background: C.bg, border: `1px solid ${C.border}` }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: C.accent }}>{item.value}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: C.textFaint, marginTop: 2 }}>{item.desc}</div>
                  </div>
                ))}
                {goalIdx === 1 && [
                  { label: 'Talent Pool Access', value: `3,500+`, desc: 'Active tech professionals' },
                  { label: 'Direct Interactions', value: `${totalAttendee.toLocaleString()}`, desc: 'In-person touchpoints' },
                  { label: 'Avg Member Salary', value: '$121K', desc: 'Philadelphia tech average' },
                  { label: 'Access Level', value: tier.talentAccess.charAt(0).toUpperCase() + tier.talentAccess.slice(1), desc: 'Talent matchboard tier' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: 16, borderRadius: 10, background: C.bg, border: `1px solid ${C.border}` }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: C.accent }}>{item.value}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: C.textFaint, marginTop: 2 }}>{item.desc}</div>
                  </div>
                ))}
                {goalIdx === 2 && [
                  { label: 'Events You Sponsor', value: `${totalEvents}`, desc: 'Across all formats' },
                  { label: 'Attendee Interactions', value: `${totalAttendee.toLocaleString()}`, desc: 'Face-to-face connections' },
                  { label: 'Community Rating', value: '4.7/5.0', desc: 'Across 362 reviews' },
                  { label: 'Quarterly Impact Report', value: 'Included', desc: 'Your brand featured in outcomes' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: 16, borderRadius: 10, background: C.bg, border: `1px solid ${C.border}` }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: C.accent }}>{item.value}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: C.textFaint, marginTop: 2 }}>{item.desc}</div>
                  </div>
                ))}
                {goalIdx === 3 && [
                  { label: 'Speaking Slots', value: `${tier.speakingSlots * quarters}`, desc: 'Present to engaged tech audience' },
                  { label: 'Workshop Hosting Eligible', value: tierIdx >= 2 ? 'Yes' : 'Upgrade to Accelerator', desc: 'Branded educational sessions' },
                  { label: 'Press Co-authorship', value: tier.pressInclusion ? 'Included' : 'Upgrade to Accelerator', desc: 'Technical.ly, TechTimes' },
                  { label: 'Content Co-creation', value: tierIdx >= 3 ? 'Included' : 'Presenting tier', desc: 'Blog posts, case studies' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: 16, borderRadius: 10, background: C.bg, border: `1px solid ${C.border}` }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: C.accent }}>{item.value}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: C.textFaint, marginTop: 2 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{
              background: `radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.1) 0%, ${C.bgCard} 70%)`,
              border: `1px solid ${C.borderHover}`, borderRadius: 14, padding: 32, textAlign: 'center',
            }}>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, fontStyle: 'italic', marginBottom: 12 }}>
                Ready to partner?
              </h3>
              <p style={{ fontSize: 14, color: C.textMuted, marginBottom: 24, maxWidth: 480, margin: '0 auto 24px' }}>
                Your {tier.name} partnership delivers an estimated {roiRatio.toFixed(1)}x return
                on ${totalCost.toLocaleString()} invested. Explore the Sponsorship Prospectus
                or request a call with our partnerships team.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <HoverButton primary>
                  Request Partnership Details <ArrowRight size={14} />
                </HoverButton>
                <HoverButton primary={false}>
                  View Fulfillment Dashboard
                </HoverButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '24px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>
            Code & Coffee Philadelphia | Fiscally sponsored by The Hack Foundation (EIN 81-2908499)
          </span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>
            codephilly.com | phillycodes.rsvp
          </span>
        </div>
      </footer>
    </div>
  );
}