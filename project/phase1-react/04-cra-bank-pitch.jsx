import React, { useState, useEffect, useRef } from 'react';
import { Shield, Users, MapPin, CheckCircle, ArrowRight, Building2, DollarSign, FileText, BarChart3, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip as ReTooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800',
  craBlue: '#2C5282', craBlueDark: '#1A365D',
};

const PIE_COLORS = ['#E8913A', '#4CAF50', '#2C5282', '#C4722C'];

function useInView(threshold = 0.12) {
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

function AnimatedCounter({ end, duration = 2000, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView();
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

function Section({ children, id }) {
  const [ref, inView] = useInView(0.06);
  return (
    <section
      ref={ref}
      id={id}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(36px)',
        transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        padding: '72px 0',
      }}
    >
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
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: C.bgCard, border: `1px solid ${hover ? C.borderHover : C.border}`,
        borderRadius: 14, padding: 26, transition: 'all 0.35s ease',
        transform: hover ? 'translateY(-3px)' : 'translateY(0)', ...style,
      }}
    >
      {children}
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
        color: primary ? C.bg : (hover ? C.text : 'rgba(245,240,235,0.5)'),
        border: primary ? 'none' : `1px solid ${hover ? 'rgba(245,240,235,0.25)' : 'rgba(245,240,235,0.12)'}`,
        borderRadius: 100,
        padding: '16px 36px',
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: 13,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        cursor: 'pointer',
        display: 'flex',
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

function CheckItem({ children, bold }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
      <CheckCircle size={16} color={C.success} style={{ marginTop: 2, flexShrink: 0 }} />
      <span style={{ fontSize: 14, color: bold ? C.text : C.textMuted, lineHeight: 1.6, fontWeight: bold ? 600 : 400 }}>
        {children}
      </span>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload[0]) return null;
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 8, padding: '8px 12px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
    }}>
      <div style={{ fontSize: 12, fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: C.accent }}>{payload[0].value}</div>
    </div>
  );
}

export default function CRABankPitch() {
  const impactData = [
    { label: 'Year 1', participants: 150, employed: 45, lmi: 90 },
    { label: 'Year 2', participants: 350, employed: 140, lmi: 210 },
    { label: 'Year 3', participants: 600, employed: 300, lmi: 360 },
  ];

  const investmentTiers = [
    {
      name: 'CRA Community Partner',
      price: '$20,000',
      period: '/year',
      features: [
        'Quarterly CRA compliance reports documenting LMI impact',
        'Named partner on all CRA-qualifying programs',
        'Logo on event signage, website, and printed materials',
        'Quarterly meetings with program leadership',
        'Annual CRA impact summary for examiner submission',
        'Employee volunteer hour coordination (CRA service credit)',
      ],
    },
    {
      name: 'CRA Strategic Partner',
      price: '$35,000',
      period: '/year',
      features: [
        'Everything in Community Partner, plus:',
        'Co-branded workforce development programming',
        'Direct access to LMI participant outcome data',
        'Custom CRA narrative support for examination preparation',
        'Speaking opportunities at marquee events (Pitch Competition, Demo Day)',
        'Financial literacy workshop integration (co-developed curriculum)',
        'Priority talent pipeline for bank hiring needs',
        'PA DCED NAP eligibility (55-80% state tax credits on contribution)',
      ],
      popular: true,
    },
    {
      name: 'CRA Presenting Partner',
      price: '$50,000',
      period: '/year',
      features: [
        'Everything in Strategic Partner, plus:',
        'Title naming rights on flagship program series',
        'Exclusive quarterly CRA strategy sessions',
        'Board advisory seat (demonstrates ongoing commitment)',
        'Joint press releases for CRA-qualifying activities',
        'Co-authored impact reports for OCC/Fed submission',
        'Employee mentorship program (documented CRA service hours)',
        'Multi-year partnership agreement with escalating impact metrics',
        'Direct engagement with Philadelphia Federal Reserve Community Development',
      ],
    },
  ];

  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', overflowX: 'hidden' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200 }} />

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(10,10,10,0.92)', backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${C.border}`, padding: '16px 24px',
      }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Shield size={18} color={C.accent} />
            <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic' }}>
              Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 2, textTransform: 'uppercase' }}>
              CRA Partnership Brief
            </span>
            <HoverButton primary style={{ padding: '10px 24px', fontSize: 11 }}>Schedule CRA Discussion</HoverButton>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        position: 'relative', padding: '120px 24px 80px',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
      }}>
        <div style={wrap}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Shield size={18} color={C.accent} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: C.accent }}>
              CRA-Qualifying Investment
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(38px, 6vw, 72px)', fontWeight: 400, fontStyle: 'italic',
            lineHeight: 1.08, marginBottom: 28, maxWidth: 850,
          }}>
            CRA-qualifying workforce<br />
            development <span style={{ color: C.accent }}>investment</span>
          </h1>
          <p style={{ fontSize: 18, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            Code & Coffee Philadelphia delivers documented workforce development outcomes in
            LMI census tracts -- free technology training, job placement, and entrepreneurship
            support. Your investment qualifies for CRA credit under OCC, Federal Reserve, and
            FDIC guidance, with quarterly compliance reporting designed for examiner submission.
          </p>
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            {[
              { num: 3500, suffix: '+', label: 'Community Members' },
              { num: 204, suffix: '+', label: 'Programs Delivered' },
              { num: 11, suffix: '', label: 'Documented Outcomes' },
              { num: 12, suffix: '', label: 'Corporate Partners' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, color: C.accent }}>
                  <AnimatedCounter end={s.num} suffix={s.suffix} />
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: C.textMuted, marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <HoverButton primary>Schedule CRA Discussion <ChevronRight size={16} /></HoverButton>
            <HoverButton primary={false}>Download CRA Brief</HoverButton>
          </div>
        </div>
      </section>

      {/* CRA REQUIREMENTS EXPLAINED */}
      <Section id="cra-basics">
        <div style={wrap}>
          <SectionLabel>CRA Compliance Context</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16 }}>
            How workforce development satisfies CRA requirements
          </h2>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            The Community Reinvestment Act requires banks to serve the needs of their entire
            assessment area, including LMI communities. Workforce development for LMI individuals
            is an explicitly qualifying activity under all three regulatory frameworks.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, background: C.accentGlow,
                  border: `1px solid ${C.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <FileText size={18} color={C.accent} />
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>
                  OCC Guidance
                </div>
              </div>
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7 }}>
                The OCC explicitly recognizes workforce development programs that provide job
                skills training for LMI individuals as qualifying community development activities.
                Programs that remove financial barriers to participation receive particular consideration.
              </p>
            </Card>
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, background: C.accentGlow,
                  border: `1px solid ${C.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Building2 size={18} color={C.accent} />
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>
                  Federal Reserve
                </div>
              </div>
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7 }}>
                Federal Reserve examiners consider investments in community development organizations
                that target economic development in LMI areas. Technology workforce development
                aligns with the Federal Reserve's emphasis on emerging industry job creation.
              </p>
            </Card>
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, background: C.accentGlow,
                  border: `1px solid ${C.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Shield size={18} color={C.accent} />
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>
                  FDIC Assessment
                </div>
              </div>
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7 }}>
                FDIC CRA assessment considers community development investments proportional to
                bank size and assessment area. Documented, measurable workforce outcomes in
                LMI tracts receive favorable weight in performance evaluations.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* WHY C&C QUALIFIES */}
      <Section id="qualification">
        <div style={wrap}>
          <SectionLabel>CRA Qualification</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16 }}>
            Why Code & Coffee qualifies for <span style={{ color: C.accent }}>CRA credit</span>
          </h2>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            Three qualifying factors make this investment defensible at examination.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            <Card style={{ borderLeft: `3px solid ${C.accent}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
                Factor 1: LMI Geography
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <MapPin size={20} color={C.accent} />
                <div style={{ fontSize: 16, fontWeight: 600 }}>The Turkish Brew - Primary Venue</div>
              </div>
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 16 }}>
                1444 North 7th Street, Philadelphia, PA 19122. Located in a census tract with
                significant LMI population, near Temple University and Cecil B. Moore transit station.
              </p>
              <CheckItem bold>Census tract qualifies as LMI under FFIEC mapping</CheckItem>
              <CheckItem>ADA accessible venue with 50 parking spaces</CheckItem>
              <CheckItem>Public transit accessible (Cecil B. Moore station)</CheckItem>
              <CheckItem>100-person capacity, 2,000 sq ft event space</CheckItem>
            </Card>

            <Card style={{ borderLeft: `3px solid ${C.success}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.success, marginBottom: 16 }}>
                Factor 2: Free Programming
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <DollarSign size={20} color={C.success} />
                <div style={{ fontSize: 16, fontWeight: 600 }}>Zero Financial Barriers</div>
              </div>
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 16 }}>
                All Code & Coffee programming is free. This is a core organizational principle that
                directly removes financial barriers to technology workforce participation for LMI individuals.
              </p>
              <CheckItem bold>All 12+ recurring event formats are free</CheckItem>
              <CheckItem>No membership fees, no tuition, no hidden costs</CheckItem>
              <CheckItem>AI training (Claude Code Saturdays) at zero cost</CheckItem>
              <CheckItem>Startup resources (Founder Fridays, Pitch Competitions) at zero cost</CheckItem>
            </Card>

            <Card style={{ borderLeft: `3px solid ${C.warning}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.warning, marginBottom: 16 }}>
                Factor 3: Documented Outcomes
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <BarChart3 size={20} color={C.warning} />
                <div style={{ fontSize: 16, fontWeight: 600 }}>Measurable Impact</div>
              </div>
              <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 16 }}>
                11 documented success stories with verified employment outcomes. Systematic outcome
                tracking is being implemented in Q1 2026 with ZIP code and income data collection.
              </p>
              <CheckItem bold>4 members landed tech jobs through C&C connections</CheckItem>
              <CheckItem>4 companies founded by C&C community members</CheckItem>
              <CheckItem>3 members documented career advancement</CheckItem>
              <CheckItem>Outcome tracking system launching Q1 2026 with LMI verification</CheckItem>
            </Card>
          </div>
        </div>
      </Section>

      {/* IMPACT METRICS VISUALIZATION */}
      <Section id="impact">
        <div style={wrap}>
          <SectionLabel>Projected Impact</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 40 }}>
            Three-year CRA impact projection
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            <Card>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
                Participant Growth
              </div>
              <div style={{ height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={impactData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="label" tick={{ fill: C.textMuted, fontFamily: "'Space Mono', monospace", fontSize: 11 }} axisLine={{ stroke: C.border }} tickLine={false} />
                    <YAxis tick={{ fill: C.textFaint, fontFamily: "'Space Mono', monospace", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <ReTooltip content={<CustomTooltip />} cursor={{ fill: C.accentGlow }} />
                    <Bar dataKey="participants" fill={C.accent} radius={[4, 4, 0, 0]} barSize={36} name="Total Participants" />
                    <Bar dataKey="lmi" fill={C.success} radius={[4, 4, 0, 0]} barSize={36} name="LMI Participants" />
                    <Bar dataKey="employed" fill={C.warning} radius={[4, 4, 0, 0]} barSize={36} name="Employed" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', gap: 20, marginTop: 16, justifyContent: 'center' }}>
                {[
                  { label: 'Total Participants', color: C.accent },
                  { label: 'LMI Participants', color: C.success },
                  { label: 'Employment Outcomes', color: C.warning },
                ].map((l, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color }} />
                    <span style={{ fontSize: 11, color: C.textMuted }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
                Year 3 Outcome Distribution
              </div>
              <div style={{ height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Employed in Tech', value: 300 },
                        { name: 'Founded Company', value: 60 },
                        { name: 'Skills Advancement', value: 140 },
                        { name: 'Continuing Education', value: 100 },
                      ]}
                      cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                      paddingAngle={3} dataKey="value"
                    >
                      {PIE_COLORS.map((color, i) => (
                        <Cell key={i} fill={color} />
                      ))}
                    </Pie>
                    <ReTooltip
                      content={({ active, payload }) => {
                        if (!active || !payload?.[0]) return null;
                        return (
                          <div style={{ background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 8, padding: '8px 12px' }}>
                            <div style={{ fontSize: 12, fontWeight: 600 }}>{payload[0].name}</div>
                            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: C.accent }}>{payload[0].value} participants</div>
                          </div>
                        );
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
                {[
                  { label: 'Employed in Tech', color: PIE_COLORS[0] },
                  { label: 'Founded Company', color: PIE_COLORS[1] },
                  { label: 'Skills Advancement', color: PIE_COLORS[2] },
                  { label: 'Continuing Education', color: PIE_COLORS[3] },
                ].map((l, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 11, color: C.textMuted }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginTop: 24 }}>
            {[
              { value: '600', label: 'Year 3 Participants', sub: 'Growing from 150 in Year 1' },
              { value: '60%', label: 'LMI Participation Rate', sub: 'Documented by census tract / income' },
              { value: '50%', label: 'Employment Outcome Rate', sub: 'Tech job placement or founded company' },
              { value: '$121K', label: 'Avg Tech Salary (Philly)', sub: 'Wage impact for LMI participants' },
            ].map((s, i) => (
              <Card key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: C.accent }}>{s.value}</div>
                <div style={{ fontSize: 12, fontWeight: 600, marginTop: 4 }}>{s.label}</div>
                <div style={{ fontSize: 10, color: C.textFaint, marginTop: 4 }}>{s.sub}</div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* PARTNERSHIP STRUCTURE */}
      <Section id="partnership">
        <div style={wrap}>
          <SectionLabel>Partnership Structure</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16 }}>
            Structured for CRA <span style={{ color: C.accent }}>examination readiness</span>
          </h2>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            Every partnership tier includes documentation specifically designed for CRA examination.
            Quarterly reports map directly to OCC and Federal Reserve community development assessment criteria.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
            {investmentTiers.map((tier, i) => (
              <Card
                key={i}
                style={{
                  padding: 0, overflow: 'hidden',
                  border: tier.popular ? `2px solid ${C.accent}` : `1px solid ${C.border}`,
                }}
              >
                {tier.popular && (
                  <div style={{
                    background: C.accent, color: C.bg, textAlign: 'center', padding: '6px 0',
                    fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700,
                  }}>
                    Recommended
                  </div>
                )}
                <div style={{ padding: 28 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
                    {tier.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${C.border}` }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700 }}>{tier.price}</span>
                    <span style={{ fontSize: 14, color: C.textMuted }}>{tier.period}</span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {tier.features.map((f, j) => (
                      <li key={j} style={{
                        fontSize: 13, color: C.textMuted, lineHeight: 1.6, marginBottom: 10,
                        paddingLeft: 22, position: 'relative',
                      }}>
                        <CheckCircle size={14} color={C.success} style={{ position: 'absolute', left: 0, top: 3 }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <HoverButton
                    primary={tier.popular}
                    style={{
                      width: '100%', marginTop: 20, padding: '14px 24px',
                      justifyContent: 'center',
                    }}
                  >
                    Schedule Discussion <ArrowRight size={14} />
                  </HoverButton>
                </div>
              </Card>
            ))}
          </div>

          <div style={{
            background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
            padding: 24, marginTop: 32,
          }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
              PA DCED Neighborhood Assistance Program (NAP) Advantage
            </div>
            <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7 }}>
              If Code & Coffee receives DCED NAP approval (application estimated March 2026), your CRA investment
              becomes even more efficient. Banks receive <strong style={{ color: C.text }}>CRA credit AND 55-80% Pennsylvania state tax credits</strong> on
              the same contribution. A $35,000 investment could cost as little as $7,000-$15,750 after credits, while
              still qualifying for full CRA consideration. <strong style={{ color: C.accent }}>Partnerships established before NAP
              approval are grandfathered in at the most favorable terms.</strong>
            </p>
          </div>
        </div>
      </Section>

      {/* ROI VS TRADITIONAL CRA */}
      <Section id="comparison">
        <div style={wrap}>
          <SectionLabel>Comparative Advantage</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 40 }}>
            Why this outperforms traditional CRA investments
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            <Card style={{ opacity: 0.7, borderLeft: `3px solid ${C.textFaint}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.textFaint, marginBottom: 16 }}>
                Traditional CRA Grant
              </div>
              {[
                { label: 'Reporting Frequency', value: 'Annual' },
                { label: 'Impact Visibility', value: 'Indirect / Delayed' },
                { label: 'Community Engagement', value: 'Low (check-writing)' },
                { label: 'Outcome Measurability', value: 'Difficult to attribute' },
                { label: 'Employee Involvement', value: 'None typically' },
                { label: 'Press/Brand Value', value: 'Minimal' },
                { label: 'Tax Credit Stacking', value: 'Rare' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: 13, color: C.textFaint }}>{r.label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.textFaint }}>{r.value}</span>
                </div>
              ))}
            </Card>

            <Card style={{ borderLeft: `3px solid ${C.accent}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
                Code & Coffee Partnership
              </div>
              {[
                { label: 'Reporting Frequency', value: 'Quarterly', highlight: true },
                { label: 'Impact Visibility', value: 'Direct / Real-time', highlight: true },
                { label: 'Community Engagement', value: 'High (events, mentoring)', highlight: true },
                { label: 'Outcome Measurability', value: 'Documented outcomes', highlight: true },
                { label: 'Employee Involvement', value: 'CRA service hours', highlight: true },
                { label: 'Press/Brand Value', value: 'Technical.ly, TechTimes', highlight: true },
                { label: 'Tax Credit Stacking', value: 'CRA + NAP (55-80%)', highlight: true },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: 13, color: C.textMuted }}>{r.label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: r.highlight ? C.accent : C.text, fontWeight: r.highlight ? 700 : 400 }}>{r.value}</span>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </Section>

      {/* CREDIBILITY MARKERS */}
      <Section id="credibility">
        <div style={wrap}>
          <SectionLabel>Institutional Credibility</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 32 }}>
            Trusted by leading institutions
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {[
              { name: 'Google', role: 'Event Partner' },
              { name: 'Anthropic', role: 'AI Programming Partner' },
              { name: 'Pennovation Center (UPenn)', role: 'Venue Partner ($37.5M hub)' },
              { name: 'Ben Franklin Technology Partners', role: 'Ecosystem Partner' },
              { name: 'Pinecone', role: 'Technology Partner' },
              { name: 'One Six One Ventures', role: 'VC Partner' },
            ].map((s, i) => (
              <Card key={i} style={{ padding: 20 }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{s.name}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>{s.role}</div>
              </Card>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 24, padding: 20, background: C.bgCard, borderRadius: 14, border: `1px solid ${C.border}` }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: C.accent, marginRight: 8 }}>
              Press:
            </span>
            {['Technical.ly (Feb 2026)', 'Tech Times (Feb 2026)', 'International Business Times (Jan 2026)', 'Rolling Out (March 2025)'].map((p, i) => (
              <span key={i} style={{ fontSize: 13, color: C.textMuted, padding: '4px 12px', borderRadius: 100, border: `1px solid ${C.border}` }}>
                {p}
              </span>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: 20, background: C.bgCard, borderRadius: 14, border: `1px solid ${C.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Shield size={14} color={C.accent} />
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: C.accent }}>
                Tax-Exempt Status
              </span>
            </div>
            <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>
              Code & Coffee Philadelphia is fiscally sponsored by The Hack Foundation (EIN 81-2908499),
              a 501(c)(3) public charity. All contributions are tax-deductible to the extent allowed by law.
              This structure provides the legal framework required for CRA-qualifying investments.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section id="cta">
        <div style={wrap}>
          <div style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.12) 0%, ${C.bgCard} 70%)`,
            border: `1px solid ${C.borderHover}`, borderRadius: 20, padding: 'clamp(40px, 6vw, 72px)', textAlign: 'center',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
              <Shield size={22} color={C.accent} />
              <SectionLabel>Next Steps</SectionLabel>
            </div>
            <h2 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16,
            }}>
              Schedule a CRA discussion
            </h2>
            <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 560, margin: '0 auto 20px', lineHeight: 1.7 }}>
              Haluk Gul, Founder of Code & Coffee Philadelphia, will personally prepare a customized
              CRA partnership brief for your institution, including assessment area mapping, projected
              LMI impact metrics, and a sample quarterly compliance report.
            </p>
            <p style={{ fontSize: 13, color: C.textFaint, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.6 }}>
              Philadelphia Fed Community Development: philadelphiafed.org
              {' | '}FFIEC CRA Geocoding: ffiec.gov/cra
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <HoverButton primary style={{ padding: '16px 40px' }}>Schedule CRA Discussion <ArrowRight size={16} /></HoverButton>
              <HoverButton primary={false} style={{ padding: '16px 40px' }}>Download CRA Partnership Brief</HoverButton>
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{ padding: '32px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 16, fontStyle: 'italic', marginBottom: 4 }}>
              Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
            </div>
            <div style={{ fontSize: 11, color: C.textFaint }}>
              Fiscally sponsored by The Hack Foundation (EIN 81-2908499)
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>
              CRA Reference: occ.gov/topics/consumers-and-communities/cra
            </div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1, marginTop: 2 }}>
              Philadelphia Fed: philadelphiafed.org/community-development
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}