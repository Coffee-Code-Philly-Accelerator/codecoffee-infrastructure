import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Target, DollarSign, Award, BookOpen, Briefcase, AlertTriangle, CheckCircle2, XCircle, ChevronRight, Info, Users, Clock } from 'lucide-react';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800', error: '#F44336',
};

const wioaIndicators = [
  {
    id: 'q2-employment',
    title: 'Q2 Employment Rate',
    description: 'Percentage of program exiters employed in the 2nd quarter after exit.',
    icon: Briefcase,
    wioaTarget: '75%',
    perScholasRate: '87%',
    resilientRate: '94%',
    currentData: null,
    currentStatus: 'not-tracking',
    canTrack: 'partially',
    whatWeHave: '4 documented job placements from 11 success stories. No systematic Q2 follow-up mechanism.',
    whatWeNeed: [
      'Member intake form capturing employment status at enrollment',
      'Quarterly outcome survey sent to all program participants',
      'Database tracking employment status at Q2 and Q4 post-exit',
      'Social Security wage record matching (via state partnership) or self-reported employment verification',
    ],
    targetY1: '60%',
    targetY2: '70%',
    targetY3: '78%',
    gapAnalysis: 'C&C has anecdotal placement data (4 of 11 documented outcomes are jobs). Need to formalize: define "program exit," track all exiters systematically, and verify employment at Q2.',
  },
  {
    id: 'q4-employment',
    title: 'Q4 Employment Rate',
    description: 'Percentage of program exiters employed in the 4th quarter after exit. Measures job retention.',
    icon: TrendingUp,
    wioaTarget: '72%',
    perScholasRate: 'Not published',
    resilientRate: 'Not published',
    currentData: null,
    currentStatus: 'not-tracking',
    canTrack: 'no',
    whatWeHave: 'No Q4 follow-up data. Derek Meegan and Tony Siu have retained employment long-term (anecdotal).',
    whatWeNeed: [
      'All Q2 tracking requirements plus continued Q4 follow-up',
      'Retention tracking database with automated Q4 check-in surveys',
      'Incentive structure for alumni to respond (e.g., community perks)',
      'Partnership with PA L&I for wage record access (long-term)',
    ],
    targetY1: '55%',
    targetY2: '65%',
    targetY3: '72%',
    gapAnalysis: 'This is the hardest metric to track for community-based orgs. Bootcamps (Per Scholas, Year Up) have structured follow-up. C&C needs to build alumni engagement infrastructure.',
  },
  {
    id: 'q2-earnings',
    title: 'Q2 Median Earnings',
    description: 'Median earnings of program exiters in the 2nd quarter after exit.',
    icon: DollarSign,
    wioaTarget: '$6,500/quarter',
    perScholasRate: '$48K/year',
    resilientRate: '$98K/year',
    currentData: null,
    currentStatus: 'not-tracking',
    canTrack: 'partially',
    whatWeHave: 'No wage data collected. Philadelphia average tech salary is $121,187. Community members include senior engineers (likely high earners) and career changers (lower initial).',
    whatWeNeed: [
      'Pre-program salary/wage data on intake form',
      'Q2 post-exit salary/wage data via outcome survey',
      'Median earnings calculation for each program cohort',
      'Wage verification process (self-reported with documentation)',
    ],
    targetY1: '$7,000/Q',
    targetY2: '$8,500/Q',
    targetY3: '$10,000/Q',
    gapAnalysis: 'Philadelphia tech salaries ($121K avg) suggest strong earning potential for participants. C&C\'s AI-forward focus commands premium salaries. Need to collect pre/post wage data to prove this.',
  },
  {
    id: 'credential',
    title: 'Credential Attainment Rate',
    description: 'Percentage of participants who attain a recognized postsecondary credential or diploma within 1 year of exit.',
    icon: Award,
    wioaTarget: '50%',
    perScholasRate: '87% completion',
    resilientRate: '~70%',
    currentData: null,
    currentStatus: 'not-tracking',
    canTrack: 'no',
    whatWeHave: 'No credentials issued. No completion certificates. No industry certifications offered.',
    whatWeNeed: [
      'Develop industry-recognized credential or completion certificate',
      'Partner with credentialing body (CompTIA, AWS, Google, etc.)',
      'Create formal program with defined completion criteria',
      'Track credential attainment within 1 year of program exit',
      'Consider ETPL-aligned credentials that PA recognizes',
    ],
    targetY1: '30%',
    targetY2: '50%',
    targetY3: '65%',
    gapAnalysis: 'This is the biggest gap. C&C issues no credentials. Options: (1) Partner with Google/Anthropic for branded certificates, (2) Develop own completion certificates for structured programs, (3) Subsidize industry certs (CompTIA, AWS) for participants.',
  },
  {
    id: 'skill-gains',
    title: 'Measurable Skill Gains',
    description: 'Percentage of participants achieving documented skill gains during the program (educational milestones, training milestones, skills progression, or exam passage).',
    icon: BookOpen,
    wioaTarget: '55%',
    perScholasRate: 'Documented',
    resilientRate: 'Documented',
    currentData: null,
    currentStatus: 'not-tracking',
    canTrack: 'partially',
    whatWeHave: '3 documented "leveled up" stories. LeetCode Wednesdays and Claude Code Saturdays involve skill building but are not assessed.',
    whatWeNeed: [
      'Pre/post skill assessments for structured programs',
      'Rubric-based evaluation of skills progression',
      'Portfolio review or project completion milestones',
      'Documentation of educational achievement (completion of modules)',
      'Skills self-assessment with validated instrument',
    ],
    targetY1: '40%',
    targetY2: '55%',
    targetY3: '65%',
    gapAnalysis: 'Most achievable WIOA metric for C&C. Implement pre/post assessments for Claude Code Saturdays and LeetCode Wednesdays. Portfolio-based assessment (project completion) is natural for coding communities.',
  },
  {
    id: 'employer-effectiveness',
    title: 'Effectiveness in Serving Employers',
    description: 'Measures program\'s effectiveness in serving employers through retention, repeat business, and employer penetration rate.',
    icon: Users,
    wioaTarget: 'Varies',
    perScholasRate: '850+ employers',
    resilientRate: 'Employer pipeline',
    currentData: null,
    currentStatus: 'not-tracking',
    canTrack: 'partially',
    whatWeHave: '12 sponsors (not placement partners). SaaS Talent is a recruiting sponsor. Pitch competition attracted employers. Talent Matchboard on website.',
    whatWeNeed: [
      'Formal employer partnership agreements (not just sponsorships)',
      'Employer satisfaction surveys',
      'Tracking of employer retention (repeat hiring from C&C pipeline)',
      'Employer penetration rate (% of local tech employers engaged)',
      'Structured talent pipeline with placement tracking',
    ],
    targetY1: '5 employers',
    targetY2: '15 employers',
    targetY3: '30 employers',
    gapAnalysis: 'C&C has informal employer connections but no structured pipeline. Per Scholas has 850+ employer partners. C&C should start with its 12 sponsors as a talent pipeline foundation, converting sponsors to hiring partners.',
  },
];

const trackingCapabilityData = [
  { name: 'Q2 Employment', current: 15, needed: 100 },
  { name: 'Q4 Employment', current: 5, needed: 100 },
  { name: 'Q2 Earnings', current: 10, needed: 100 },
  { name: 'Credentials', current: 0, needed: 100 },
  { name: 'Skill Gains', current: 20, needed: 100 },
  { name: 'Employer Eff.', current: 15, needed: 100 },
];

const radarData = [
  { indicator: 'Q2 Employ', current: 15, target: 75, benchmark: 87 },
  { indicator: 'Q4 Employ', current: 5, target: 72, benchmark: 72 },
  { indicator: 'Earnings', current: 10, target: 65, benchmark: 80 },
  { indicator: 'Credential', current: 0, target: 50, benchmark: 87 },
  { indicator: 'Skill Gains', current: 20, target: 55, benchmark: 60 },
  { indicator: 'Employer', current: 15, target: 50, benchmark: 85 },
];

const timelineData = [
  { phase: 'Q1 2026', label: 'Deploy intake + outcome tracking forms', status: 'immediate' },
  { phase: 'Q2 2026', label: 'First cohort data from structured programs', status: 'near' },
  { phase: 'Q3 2026', label: 'Formalize curriculum, begin ETPL application', status: 'near' },
  { phase: 'Q4 2026', label: 'First Q2 employment data available', status: 'mid' },
  { phase: 'Q1 2027', label: 'First credential attainment data', status: 'mid' },
  { phase: 'Q2 2027', label: 'ETPL listing approved, first WIOA ITAs', status: 'future' },
  { phase: 'Q4 2027', label: 'First complete WIOA reporting cycle', status: 'future' },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Section({ children, id }) {
  const [ref, inView] = useInView(0.08);
  return (
    <section ref={ref} id={id} style={{
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)',
      transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      padding: '80px 0',
    }}>
      {children}
    </section>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
      {children}
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
      padding: 28, ...style,
    }}>
      {children}
    </div>
  );
}

function IndicatorCard({ indicator, onSelect, isSelected }) {
  const [hover, setHover] = useState(false);
  const Icon = indicator.icon;
  const statusColor = indicator.canTrack === 'partially' ? C.warning : indicator.canTrack === 'no' ? C.error : C.success;

  return (
    <div
      onClick={() => onSelect(indicator.id)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: isSelected ? 'rgba(232,145,58,0.06)' : C.bgCard,
        border: `1px solid ${isSelected ? C.borderHover : hover ? C.borderHover : C.border}`,
        borderRadius: 14, padding: 24, cursor: 'pointer',
        transition: 'all 0.35s ease',
        transform: hover ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hover ? '0 8px 30px rgba(0,0,0,0.2)' : 'none',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: C.accentGlow, border: `1px solid ${C.borderHover}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={20} color={C.accent} />
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '3px 10px', borderRadius: 100,
          background: `${statusColor}12`, border: `1px solid ${statusColor}30`,
        }}>
          {indicator.canTrack === 'partially' ? <AlertTriangle size={11} color={statusColor} /> :
           indicator.canTrack === 'no' ? <XCircle size={11} color={statusColor} /> :
           <CheckCircle2 size={11} color={statusColor} />}
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 1.5,
            textTransform: 'uppercase', color: statusColor, fontWeight: 700,
          }}>
            {indicator.canTrack === 'partially' ? 'Partial' : indicator.canTrack === 'no' ? 'Gap' : 'Ready'}
          </span>
        </div>
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6, margin: 0 }}>{indicator.title}</h3>
      <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5, marginBottom: 16, margin: '6px 0 16px' }}>
        {indicator.description}
      </p>

      <div style={{ display: 'flex', gap: 16 }}>
        <div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 2 }}>WIOA Target</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: C.accent }}>{indicator.wioaTarget}</div>
        </div>
        <div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 2 }}>C&C Current</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: indicator.currentData ? C.text : C.textFaint }}>
            {indicator.currentData || 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailPanel({ indicator }) {
  if (!indicator) return null;
  const Icon = indicator.icon;
  const statusColor = indicator.canTrack === 'partially' ? C.warning : indicator.canTrack === 'no' ? C.error : C.success;

  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 20,
      padding: 'clamp(24px, 4vw, 40px)', animation: 'fadeIn 0.4s ease',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <div style={{
          width: 52, height: 52, borderRadius: 14,
          background: C.accentGlow, border: `1px solid ${C.borderHover}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={24} color={C.accent} />
        </div>
        <div>
          <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontStyle: 'italic', margin: 0 }}>
            {indicator.title}
          </h3>
          <p style={{ fontSize: 13, color: C.textMuted, margin: 0 }}>{indicator.description}</p>
        </div>
      </div>

      {/* Benchmark Comparison */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 28 }}>
        {[
          { label: 'WIOA Standard', value: indicator.wioaTarget, color: C.accent },
          { label: 'Per Scholas', value: indicator.perScholasRate, color: C.success },
          { label: 'Resilient Coders', value: indicator.resilientRate, color: '#64B5F6' },
        ].map((bench, i) => (
          <div key={i} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: 14, textAlign: 'center' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: bench.color, marginBottom: 4 }}>
              {bench.value}
            </div>
            <div style={{ fontSize: 10, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>
              {bench.label}
            </div>
          </div>
        ))}
      </div>

      {/* What We Have */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 10 }}>
          What C&C Can Track Now
        </div>
        <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
          <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>{indicator.whatWeHave}</p>
        </div>
      </div>

      {/* What We Need */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: statusColor, marginBottom: 10 }}>
          What C&C Needs to Track
        </div>
        {indicator.whatWeNeed.map((item, i) => (
          <div key={i} style={{
            display: 'flex', gap: 10, marginBottom: 8, alignItems: 'flex-start',
          }}>
            <XCircle size={14} color={C.error} style={{ flexShrink: 0, marginTop: 2 }} />
            <span style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>{item}</span>
          </div>
        ))}
      </div>

      {/* Targets */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 10 }}>
          Target Trajectory
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[
            { year: 'Year 1', value: indicator.targetY1 },
            { year: 'Year 2', value: indicator.targetY2 },
            { year: 'Year 3', value: indicator.targetY3 },
          ].map((t, i) => (
            <div key={i} style={{
              flex: 1, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10,
              padding: 14, textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: C.accent }}>{t.value}</div>
              <div style={{ fontSize: 10, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 1, textTransform: 'uppercase' }}>{t.year}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Gap Analysis */}
      <div style={{
        background: C.accentGlow, border: `1px solid ${C.borderHover}`, borderRadius: 12, padding: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Info size={14} color={C.accent} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.accent, fontWeight: 700 }}>
            Gap Analysis
          </span>
        </div>
        <p style={{ fontSize: 13, color: C.text, lineHeight: 1.7, margin: 0 }}>{indicator.gapAnalysis}</p>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10,
      padding: 14, fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize: 12, color: p.color, marginBottom: 2 }}>
          {p.name}: {p.value}%
        </div>
      ))}
    </div>
  );
};

export default function WIOADashboard() {
  const [selectedIndicator, setSelectedIndicator] = useState('q2-employment');
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setNavVisible(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentIndicator = wioaIndicators.find(i => i.id === selectedIndicator);
  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  const canTrackCount = wioaIndicators.filter(i => i.canTrack === 'partially').length;
  const cantTrackCount = wioaIndicators.filter(i => i.canTrack === 'no').length;
  const readyCount = wioaIndicators.filter(i => i.canTrack === 'yes').length;

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', overflowX: 'hidden' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          .indicator-grid { grid-template-columns: 1fr !important; }
          .detail-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: navVisible ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: navVisible ? 'blur(20px)' : 'none',
        borderBottom: navVisible ? `1px solid ${C.border}` : 'none',
        padding: '16px 24px', transition: 'all 0.4s ease',
      }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontStyle: 'italic' }}>
            Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
          </div>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, letterSpacing: 2, textTransform: 'uppercase' }}>
            WIOA Outcomes Dashboard
          </span>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
        padding: '120px 24px 60px',
      }}>
        <div style={wrap}>
          <SectionLabel>WIOA Primary Indicators -- Assessment February 2026</SectionLabel>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: 400, fontStyle: 'italic', lineHeight: 1.08, marginBottom: 24, maxWidth: 800,
          }}>
            Workforce Outcomes <span style={{ color: C.accent }}>Tracking Readiness</span>
          </h1>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 680, lineHeight: 1.7, marginBottom: 40 }}>
            WIOA requires tracking 6 primary indicators for all federally-funded training programs.
            This dashboard maps C&C's current data against WIOA standards, identifies gaps,
            and defines what must be built to achieve ETPL listing and WIOA ITA eligibility.
          </p>

          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 40 }}>
            {[
              { count: readyCount, label: 'Indicators Ready', color: C.success, icon: CheckCircle2 },
              { count: canTrackCount, label: 'Partially Trackable', color: C.warning, icon: AlertTriangle },
              { count: cantTrackCount, label: 'Critical Gaps', color: C.error, icon: XCircle },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `${s.color}12`, border: `1px solid ${s.color}30`,
                }}>
                  <s.icon size={20} color={s.color} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: s.color }}>{s.count}</div>
                  <div style={{ fontSize: 11, color: C.textMuted }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint, letterSpacing: 0.5 }}>
            Revenue potential: $3,000-$10,000 per participant via WIOA Individual Training Accounts (ITAs) once ETPL-listed
          </div>
        </div>
      </section>

      {/* Tracking Readiness Chart */}
      <Section id="readiness">
        <div style={wrap}>
          <SectionLabel>Tracking Capability Assessment</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 32 }}>
            Current vs. required <span style={{ color: C.accent }}>tracking infrastructure</span>
          </h2>
          <Card style={{ padding: 32 }}>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={trackingCapabilityData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="name" tick={{ fill: C.textMuted, fontSize: 11, fontFamily: "'Space Mono', monospace" }} axisLine={{ stroke: C.border }} />
                <YAxis tick={{ fill: C.textMuted, fontSize: 11 }} axisLine={{ stroke: C.border }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="current" fill={C.accent} name="Current Capability" radius={[4, 4, 0, 0]} />
                <Bar dataKey="needed" fill="rgba(245,240,235,0.08)" name="Required for WIOA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: C.accent }} />
                <span style={{ fontSize: 12, color: C.textMuted }}>Current Tracking Capability</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(245,240,235,0.08)', border: `1px solid ${C.border}` }} />
                <span style={{ fontSize: 12, color: C.textMuted }}>Required for WIOA Compliance</span>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* 6 Indicators + Detail */}
      <Section id="indicators">
        <div style={wrap}>
          <SectionLabel>Six Primary Indicators</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 12 }}>
            Select an indicator for <span style={{ color: C.accent }}>detailed analysis</span>
          </h2>
          <p style={{ fontSize: 15, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            Each card shows current tracking status, WIOA targets, and benchmarks from comparable organizations.
            Click to see gap analysis, required infrastructure, and target trajectory.
          </p>

          <div className="detail-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {/* Indicator Cards */}
            <div>
              <div className="indicator-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
                {wioaIndicators.map(indicator => (
                  <IndicatorCard
                    key={indicator.id}
                    indicator={indicator}
                    onSelect={setSelectedIndicator}
                    isSelected={selectedIndicator === indicator.id}
                  />
                ))}
              </div>
            </div>

            {/* Detail Panel */}
            <div style={{ position: 'sticky', top: 100, alignSelf: 'start' }}>
              <DetailPanel indicator={currentIndicator} />
            </div>
          </div>
        </div>
      </Section>

      {/* Implementation Timeline */}
      <Section id="timeline">
        <div style={wrap}>
          <SectionLabel>Implementation Timeline</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 32 }}>
            Path to WIOA <span style={{ color: C.accent }}>compliance</span>
          </h2>

          <div style={{ position: 'relative', paddingLeft: 40 }}>
            <div style={{
              position: 'absolute', left: 15, top: 0, bottom: 0, width: 2,
              background: `linear-gradient(${C.accent}, ${C.border})`,
            }} />
            {timelineData.map((item, i) => {
              const dotColor = item.status === 'immediate' ? C.accent : item.status === 'near' ? C.warning : item.status === 'mid' ? C.textMuted : C.textFaint;
              return (
                <div key={i} style={{ position: 'relative', marginBottom: 32, paddingLeft: 24 }}>
                  <div style={{
                    position: 'absolute', left: -26, top: 4,
                    width: 12, height: 12, borderRadius: '50%',
                    background: dotColor, border: `2px solid ${C.bg}`,
                    boxShadow: item.status === 'immediate' ? `0 0 12px ${C.accent}40` : 'none',
                  }} />
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: dotColor, marginBottom: 4 }}>
                    {item.phase}
                  </div>
                  <div style={{ fontSize: 14, color: C.text, lineHeight: 1.5 }}>{item.label}</div>
                </div>
              );
            })}
          </div>

          {/* Revenue Projection */}
          <Card style={{ marginTop: 48 }}>
            <SectionLabel>WIOA Revenue Potential</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
              {[
                { year: 'Year 1 (2026)', participants: '0', revenue: '$0', note: 'Building tracking infrastructure' },
                { year: 'Year 2 (2027)', participants: '5-10', revenue: '$25K-$100K', note: 'ETPL listing, first ITAs' },
                { year: 'Year 3 (2028)', participants: '15-25', revenue: '$75K-$250K', note: 'Scaled enrollment' },
              ].map((proj, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 8 }}>
                    {proj.year}
                  </div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700, color: C.accent, marginBottom: 4 }}>
                    {proj.revenue}
                  </div>
                  <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 2 }}>{proj.participants} participants</div>
                  <div style={{ fontSize: 11, color: C.textFaint }}>{proj.note}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${C.border}`, fontSize: 12, color: C.textFaint, textAlign: 'center' }}>
              Based on $3,000-$10,000 per participant via WIOA ITAs. Philadelphia Works administers locally.
            </div>
          </Card>
        </div>
      </Section>

      {/* Footer */}
      <section style={{ padding: '40px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={wrap}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic', marginBottom: 4 }}>
                Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
              </div>
              <div style={{ fontSize: 12, color: C.textFaint }}>
                WIOA Title I -- Primary Indicators of Performance
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 1, textAlign: 'right' }}>
              <div>ETPL Contact: ra-li-bwpo-ccs@pa.gov</div>
              <div>Philadelphia Works: philaworks.org</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
