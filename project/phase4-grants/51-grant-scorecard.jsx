import React, { useState, useEffect, useRef } from 'react';
import { Shield, FileText, BarChart3, Building2, Users, CheckCircle2, AlertTriangle, XCircle, ChevronRight, ArrowRight, Target, Lock, TrendingUp, ClipboardCheck } from 'lucide-react';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800', error: '#F44336',
};

const STATUS = {
  red: { color: C.error, bg: 'rgba(244,67,54,0.08)', border: 'rgba(244,67,54,0.2)', label: 'Not Ready', Icon: XCircle },
  yellow: { color: C.warning, bg: 'rgba(255,152,0,0.08)', border: 'rgba(255,152,0,0.2)', label: 'In Progress', Icon: AlertTriangle },
  green: { color: C.success, bg: 'rgba(76,175,80,0.08)', border: 'rgba(76,175,80,0.2)', label: 'Ready', Icon: CheckCircle2 },
};

const scorecardData = [
  {
    id: 'legal',
    title: 'Legal Status',
    icon: Shield,
    score: 3,
    status: 'red',
    summary: 'Fiscally sponsored through Hack Club Bank (EIN 81-2908499). Not an independent 501(c)(3). Most foundation and corporate grants require an independent 501(c)(3).',
    currentState: [
      'Operating under The Hack Foundation, 501(c)(3), EIN 81-2908499',
      'Hack Club fiscal sponsorship designed for student orgs, not scaling nonprofits',
      'Can accept tax-deductible donations through Hack Club Bank',
      'Cannot apply independently to most foundation or corporate grants',
    ],
    requirements: [
      { item: 'Independent 501(c)(3) status', status: 'red', note: 'Not filed. Estimated 6-12 months after filing.' },
      { item: 'Articles of Incorporation (PA)', status: 'red', note: 'Draft needed. File with PA Bureau of Corporations.' },
      { item: 'Bylaws and Conflict of Interest Policy', status: 'red', note: 'Not drafted.' },
      { item: 'IRS Form 1023 or 1023-EZ', status: 'red', note: 'Cost: $275 (1023-EZ) or $600 (1023).' },
      { item: 'Board of Directors established', status: 'red', note: 'No formal board (fiscal sponsor structure).' },
      { item: 'PA business registrations', status: 'yellow', note: 'Hack Club handles currently.' },
    ],
    actionItems: [
      'File Articles of Incorporation in Pennsylvania',
      'Draft Bylaws + Conflict of Interest Policy',
      'Recruit 3-5 board members from sponsor/advisor network',
      'File IRS Form 1023 (or 1023-EZ if eligible)',
      'Target: Filing initiated by March 31, 2026',
    ],
    unlocks: 'Citizens Bank ($20M program), TD Bank Capacity Building, William Penn Foundation, JPMorgan Chase, DCED NAP, PHL Most Diverse Tech Hub -- estimated $500K-$2M+ in annual eligibility',
    timeline: '6-12 months from filing',
    cost: '$275-$600 IRS fees + PA filing fees',
  },
  {
    id: 'financial',
    title: 'Financial History',
    icon: BarChart3,
    score: 1,
    status: 'red',
    summary: 'No independent Form 990, no audited financials, no financial track record beyond Hack Club Bank. Disqualifies C&C from most grants over $25K.',
    currentState: [
      'All finances processed through Hack Club Bank',
      'No independent Form 990 filed',
      'No audited financial statements',
      'No multi-year financial history as independent entity',
      'Estimated annual revenue: $6,000-$21,000',
    ],
    requirements: [
      { item: 'Independent Form 990 filing', status: 'red', note: 'Requires own 501(c)(3) first.' },
      { item: 'Audited financial statements', status: 'red', note: 'Required for grants over $100K (William Penn, Comcast).' },
      { item: 'Multi-year financial projections', status: 'red', note: 'Needed for 1023 application and grant proposals.' },
      { item: 'Financial management policies', status: 'red', note: 'No documented policies.' },
      { item: 'Accounting system setup', status: 'yellow', note: 'Pilot.com is a sponsor -- potential pro bono.' },
      { item: 'Bank account in organization name', status: 'red', note: 'Currently Hack Club Bank.' },
    ],
    actionItems: [
      'Prepare 3-year financial projections for 1023 application',
      'Engage Pilot.com for pro bono bookkeeping setup',
      'Document all Hack Club Bank transactions as financial history',
      'Open dedicated organizational bank account post-501(c)(3)',
      'Schedule first independent audit for Year 2',
    ],
    unlocks: 'Foundation grants over $25K, William Penn Foundation ($100K-$500K), Comcast Project UP, GuideStar/Candid transparency rating',
    timeline: '12-18 months to first audited statements',
    cost: '$5,000-$15,000 for first audit',
  },
  {
    id: 'programs',
    title: 'Program Documentation',
    icon: FileText,
    score: 2,
    status: 'red',
    summary: 'C&C runs 12+ event formats but none have formal curriculum, learning objectives, assessment rubrics, or completion criteria. Meetup descriptions are the only documentation.',
    currentState: [
      '12+ recurring event formats documented on Meetup',
      '217 events hosted in under 2 years',
      'Claude Code Saturdays (Anthropic partnership) -- closest to structured training',
      'No formal curriculum guides or learning objectives',
      'No assessment rubrics or completion certificates',
      'Blog content (3 posts) and Meetup descriptions only',
    ],
    requirements: [
      { item: 'Formal curriculum documents (6-16 week programs)', status: 'red', note: 'Required for ETPL, WIOA, and all workforce grants.' },
      { item: 'Learning objectives aligned to PA High Priority Occupations', status: 'red', note: 'Software developers, data analysts, cybersecurity on PA list.' },
      { item: 'Pre/post skill assessments', status: 'red', note: 'No assessment tools exist.' },
      { item: 'Completion certificates or credentials', status: 'red', note: 'No credentialing system.' },
      { item: 'Program theory of change / logic model', status: 'red', note: 'Not documented.' },
      { item: 'Instructor qualifications documentation', status: 'yellow', note: 'Tony Siu: Google Research, a16z. Credible but not documented.' },
    ],
    actionItems: [
      'Package Claude Code Saturdays as formal 8-week AI training program',
      'Write learning objectives for top 3 event formats',
      'Create completion certificates for structured programs',
      'Develop pre/post skill assessment rubrics',
      'Document instructor qualifications and bios',
      'Align all programs to PA High Priority Occupations list',
    ],
    unlocks: 'ETPL listing ($3K-$10K per participant via WIOA ITAs), NSF ExLENT, William Penn Foundation, all workforce development grants',
    timeline: '2-4 months for initial curriculum',
    cost: '$0-$5,000 (volunteer-driven with potential consultant)',
  },
  {
    id: 'outcomes',
    title: 'Outcome Tracking',
    icon: TrendingUp,
    score: 2,
    status: 'red',
    summary: '11 documented success stories (4 jobs, 4 companies, 3 leveled up) collected as testimonials. Compelling narratives but not systematic data. No pre/post assessments, wage data, or retention metrics.',
    currentState: [
      '11 documented success stories (testimonials)',
      '4 members landed tech jobs through community connections',
      '4 members started companies with community support',
      '3 members documented meaningful skills growth',
      '3,562 members and 217 events as activity metrics',
      'No systematic data collection or tracking database',
    ],
    requirements: [
      { item: 'Member intake form (demographics, goals, employment)', status: 'red', note: 'Not collecting at events.' },
      { item: 'Quarterly outcome surveys', status: 'red', note: 'No follow-up system exists.' },
      { item: 'Employment rate tracking', status: 'red', note: 'Per Scholas: 87% grad rate. Resilient Coders: 94%.' },
      { item: 'Wage/salary data collection', status: 'red', note: 'No wage data. WIOA requires Q2/Q4 median earnings.' },
      { item: 'LMI participant documentation (zip code/income)', status: 'red', note: 'Required for CRA bank partnerships.' },
      { item: 'Demographic data (race, ethnicity, age)', status: 'red', note: 'Required for PHL Most Diverse Tech Hub.' },
      { item: 'Tracking database or CRM', status: 'red', note: 'No database. Even a spreadsheet would be a start.' },
    ],
    actionItems: [
      'Create member intake form (Google Form) -- deploy at every event',
      'Create quarterly outcome survey',
      'Set up simple spreadsheet tracking database',
      'Collect zip codes for LMI census tract mapping (CRA)',
      'Collect demographic data for city grant applications',
      'Target: 100 intake forms and 30 outcome surveys within 90 days',
      'Deploy at events starting March 1, 2026',
    ],
    unlocks: 'CRA proposals (LMI documentation), PHL Tech Hub (demographics), all grant applications (outcome metrics), sponsor impact reports',
    timeline: '1-2 months to deploy; 6 months for meaningful data',
    cost: '$0 (Google Forms + Sheets)',
  },
  {
    id: 'compliance',
    title: 'Compliance Infrastructure',
    icon: ClipboardCheck,
    score: 1,
    status: 'red',
    summary: 'No SAM.gov registration, no DUNS/UEI number, no ETPL listing, no NAICS certification, no insurance. These are table stakes for government funding at every level.',
    currentState: [
      'No SAM.gov registration (required for all federal funding)',
      'No Unique Entity Identifier (UEI) number',
      'No ETPL listing with PA Department of Labor',
      'No NAICS code certifications',
      'No insurance documentation (D&O, general liability)',
      'No data privacy or conflict of interest policies',
    ],
    requirements: [
      { item: 'SAM.gov entity registration', status: 'red', note: 'Free. Takes 2-4 weeks. No reason not to do immediately.' },
      { item: 'Unique Entity Identifier (UEI)', status: 'red', note: 'Obtained through SAM.gov registration.' },
      { item: 'ETPL listing (PA Dept of Labor & Industry)', status: 'red', note: 'Requires formal curriculum + outcome tracking first.' },
      { item: 'NAICS code registrations', status: 'yellow', note: 'Codes identified: 611420, 611430, 611710.' },
      { item: 'D&O and general liability insurance', status: 'red', note: 'Required for most grants over $50K.' },
      { item: 'Data privacy policy', status: 'red', note: 'Required for member data collection.' },
      { item: 'Conflict of interest policy', status: 'red', note: 'Required for 501(c)(3) and most grants.' },
    ],
    actionItems: [
      'Register on SAM.gov immediately (free, 2-4 weeks)',
      'Obtain UEI number through SAM.gov',
      'Apply for ETPL listing once curriculum is formalized',
      'Register NAICS codes: 611420, 611430, 611710',
      'Obtain D&O insurance quote',
      'Draft data privacy and conflict of interest policies',
      'Target: SAM.gov registration by March 31, 2026',
    ],
    unlocks: 'All federal grant eligibility, ETPL/WIOA revenue ($3K-$10K per participant), state grant eligibility, government contract eligibility',
    timeline: 'SAM.gov: 2-4 weeks. ETPL: 6-12 months (depends on curriculum).',
    cost: 'SAM.gov: $0. Insurance: $1,000-$3,000/year.',
  },
  {
    id: 'capacity',
    title: 'Organizational Capacity',
    icon: Users,
    score: 3,
    status: 'yellow',
    summary: '12-15 volunteer organizers with high-quality talent (Google, Wharton, Ben Franklin connections). Zero paid staff means no one can dedicate full-time to grant writing, compliance, or program admin.',
    currentState: [
      '12-15 active volunteer organizers',
      'Founder Tony Siu: Google Research, a16z Speedrun cohort, published AI researcher',
      '12 confirmed sponsors including Google, Anthropic, Ben Franklin',
      '5 press features in 12 months',
      'Part of national network (35,000+ members, 26+ chapters)',
      'Zero paid staff -- volunteer burnout is existential risk',
      'No executive director, no financial officer, no board',
    ],
    requirements: [
      { item: 'At least 1 paid staff member', status: 'red', note: 'First hire should be operations/revenue lead.' },
      { item: 'Board of Directors (3-5 members)', status: 'red', note: 'Required for 501(c)(3) and funder confidence.' },
      { item: 'Executive Director designation', status: 'yellow', note: 'Tony Siu is de facto ED but not formally designated.' },
      { item: 'Grant writing capacity', status: 'red', note: 'No one can dedicate time to grant applications.' },
      { item: 'Financial management capacity', status: 'red', note: 'No treasurer or financial officer.' },
      { item: 'Succession plan / key-person risk mitigation', status: 'red', note: 'Heavy dependency on Tony Siu.' },
    ],
    actionItems: [
      'Formally designate Executive Director',
      'Recruit 3-5 board members from advisor/sponsor network',
      'Prioritize first paid hire (operations/development lead)',
      'Create organizer handbook to reduce key-person risk',
      'Identify volunteer or pro bono grant writer',
      'Target: Board formed by Q2 2026',
    ],
    unlocks: 'Funder confidence, grant management capacity, sustainable operations, reduced burnout risk',
    timeline: '3-6 months for board formation; 12 months for first paid hire',
    cost: '$40,000-$60,000/year for first paid staff',
  },
];

const grantReadinessMap = [
  { grant: 'Verizon Community Grants', amount: '$25K', requirements: ['legal', 'programs'], probability: '40%', timeline: '0-3 months' },
  { grant: 'Knight Emerging City Champions', amount: '$5.5K', requirements: [], probability: '15%', timeline: '0-3 months' },
  { grant: 'TD Bank Capacity Building', amount: '$5K-$50K', requirements: ['legal'], probability: '35%', timeline: '3-9 months' },
  { grant: 'Citizens Bank Workforce', amount: '$10K-$100K', requirements: ['legal', 'financial'], probability: '25%', timeline: '3-9 months' },
  { grant: 'PHL Most Diverse Tech Hub', amount: '$100K-$125K', requirements: ['legal', 'outcomes'], probability: '30%', timeline: '3-9 months' },
  { grant: 'DCED NAP Tax Credits', amount: '$50K-$200K', requirements: ['legal', 'programs', 'compliance'], probability: '25%', timeline: '3-9 months' },
  { grant: 'Comcast Local Impact', amount: '$25K-$100K', requirements: ['legal', 'outcomes', 'programs'], probability: '20%', timeline: '6-12 months' },
  { grant: 'William Penn Foundation', amount: '$100K-$500K', requirements: ['legal', 'financial', 'programs', 'outcomes', 'compliance'], probability: '10-25%', timeline: '9-24 months' },
  { grant: 'NSF ExLENT', amount: '$100K-$1M', requirements: ['legal', 'programs', 'outcomes', 'compliance', 'capacity'], probability: '15%', timeline: '9-24 months' },
  { grant: 'Google.org AI Opportunity', amount: '$50K-$250K', requirements: ['legal', 'programs', 'outcomes', 'compliance', 'capacity'], probability: '10%', timeline: '9-24 months' },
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

function Card({ children, style = {}, hoverEffect = true, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hoverEffect && setHover(true)}
      onMouseLeave={() => hoverEffect && setHover(false)}
      style={{
        background: C.bgCard, border: `1px solid ${hover ? C.borderHover : C.border}`,
        borderRadius: 14, padding: 28, transition: 'all 0.35s ease',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hover ? '0 12px 40px rgba(0,0,0,0.3)' : 'none',
        cursor: onClick ? 'pointer' : 'default', ...style,
      }}
    >
      {children}
    </div>
  );
}

function StatusBadge({ status }) {
  const s = STATUS[status];
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 12px', borderRadius: 100,
      background: s.bg, border: `1px solid ${s.border}`,
    }}>
      <s.Icon size={12} color={s.color} />
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: s.color, fontWeight: 700 }}>
        {s.label}
      </span>
    </div>
  );
}

function ScoreBar({ score, max = 10 }) {
  const pct = (score / max) * 100;
  const color = score <= 2 ? C.error : score <= 4 ? C.warning : score <= 6 ? C.accent : C.success;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
      <div style={{ flex: 1, height: 6, background: 'rgba(245,240,235,0.06)', borderRadius: 3 }}>
        <div style={{
          height: '100%', width: `${pct}%`, background: color, borderRadius: 3,
          transition: 'width 1s ease',
        }} />
      </div>
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color, minWidth: 48, textAlign: 'right' }}>
        {score}/{max}
      </span>
    </div>
  );
}

function DetailPanel({ area, onClose }) {
  if (!area) return null;
  const Icon = area.icon;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(20px)',
      display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
      overflow: 'auto', padding: '40px 20px',
    }} onClick={onClose}>
      <div
        style={{
          background: C.bg, border: `1px solid ${C.border}`, borderRadius: 20,
          maxWidth: 760, width: '100%', padding: 'clamp(24px, 4vw, 48px)',
          animation: 'slideUp 0.4s ease',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14,
              background: STATUS[area.status].bg, border: `1px solid ${STATUS[area.status].border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={24} color={STATUS[area.status].color} />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, fontStyle: 'italic', margin: 0 }}>
                {area.title}
              </h2>
              <StatusBadge status={area.status} />
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent', border: `1px solid ${C.border}`, borderRadius: 100,
              color: C.textMuted, padding: '8px 20px', fontFamily: "'DM Sans', sans-serif",
              fontSize: 12, cursor: 'pointer', fontWeight: 600,
            }}
          >
            Close
          </button>
        </div>

        <ScoreBar score={area.score} />
        <p style={{ fontSize: 15, color: C.textMuted, lineHeight: 1.7, marginTop: 20, marginBottom: 32 }}>
          {area.summary}
        </p>

        {/* Current State */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
            Current State
          </div>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
            {area.currentState.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: i < area.currentState.length - 1 ? 10 : 0 }}>
                <span style={{ color: C.textFaint, fontFamily: "'Space Mono', monospace", fontSize: 12 }}>-</span>
                <span style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements Checklist */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
            Requirements for Green Status
          </div>
          {area.requirements.map((req, i) => {
            const reqStatus = STATUS[req.status];
            return (
              <div key={i} style={{
                display: 'flex', gap: 12, padding: '12px 16px', marginBottom: 8,
                background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10,
                alignItems: 'flex-start',
              }}>
                <reqStatus.Icon size={16} color={reqStatus.color} style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{req.item}</div>
                  <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{req.note}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Items */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
            Action Items (Red to Green)
          </div>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
            {area.actionItems.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: i < area.actionItems.length - 1 ? 10 : 0, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.accent, fontWeight: 700, minWidth: 20 }}>{i + 1}.</span>
                <span style={{ fontSize: 13, color: C.text, lineHeight: 1.6 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* What It Unlocks */}
        <div style={{
          background: C.accentGlow, border: `1px solid ${C.borderHover}`, borderRadius: 14,
          padding: 24, marginBottom: 24,
        }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
            What Green Status Unlocks
          </div>
          <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7, margin: 0 }}>{area.unlocks}</p>
        </div>

        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 4 }}>Timeline</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{area.timeline}</div>
          </div>
          <div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 4 }}>Cost</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{area.cost}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GrantReadinessScorecard() {
  const [selectedArea, setSelectedArea] = useState(null);
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setNavVisible(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const overallScore = (scorecardData.reduce((sum, a) => sum + a.score, 0) / scorecardData.length).toFixed(1);
  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', overflowX: 'hidden' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <style>{`
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          .scorecard-grid { grid-template-columns: 1fr !important; }
          .grant-grid { grid-template-columns: 1fr !important; }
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
            Grant Readiness Scorecard
          </span>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
        padding: '120px 24px 60px',
      }}>
        <div style={wrap}>
          <SectionLabel>Grant Readiness Assessment -- February 2026</SectionLabel>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(36px, 6vw, 68px)',
            fontWeight: 400, fontStyle: 'italic', lineHeight: 1.08, marginBottom: 24, maxWidth: 800,
          }}>
            Overall Readiness: <span style={{ color: C.error }}>{overallScore} / 10</span>
          </h1>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 680, lineHeight: 1.7, marginBottom: 40 }}>
            C&C has extraordinary community assets -- 3,562 members, 217 events, elite sponsors -- but lacks
            the institutional infrastructure funders require. This scorecard identifies every gap and the
            specific actions needed to close each one.
          </p>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 40 }}>
            {[
              { count: scorecardData.filter(a => a.status === 'red').length, label: 'Areas Not Ready', color: C.error },
              { count: scorecardData.filter(a => a.status === 'yellow').length, label: 'Areas In Progress', color: C.warning },
              { count: scorecardData.filter(a => a.status === 'green').length, label: 'Areas Ready', color: C.success },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: s.color,
                  background: `${s.color}12`, border: `1px solid ${s.color}30`,
                }}>
                  {s.count}
                </div>
                <span style={{ fontSize: 13, color: C.textMuted }}>{s.label}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 0.5 }}>
            Source: STRATEGY.md Section 4 -- Grant Readiness Score 2.3/10
          </p>
        </div>
      </section>

      {/* Scorecard Grid */}
      <Section id="scorecard">
        <div style={wrap}>
          <SectionLabel>Requirement Areas</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 48px)', fontStyle: 'italic', marginBottom: 12 }}>
            Click any area to see the <span style={{ color: C.accent }}>path to green</span>
          </h2>
          <p style={{ fontSize: 15, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 48 }}>
            Each area is scored independently. The detail panel shows current state, every requirement for
            full readiness, specific action items, and what funding becomes accessible at green status.
          </p>

          <div className="scorecard-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20 }}>
            {scorecardData.map((area) => {
              const Icon = area.icon;
              const statusInfo = STATUS[area.status];
              return (
                <Card key={area.id} onClick={() => setSelectedArea(area)} style={{ padding: 0, overflow: 'hidden' }}>
                  <div style={{ padding: 28 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{
                          width: 48, height: 48, borderRadius: 12,
                          background: statusInfo.bg, border: `1px solid ${statusInfo.border}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Icon size={22} color={statusInfo.color} />
                        </div>
                        <div>
                          <h3 style={{ fontSize: 17, fontWeight: 600, margin: 0, marginBottom: 4 }}>{area.title}</h3>
                          <StatusBadge status={area.status} />
                        </div>
                      </div>
                      <div style={{
                        fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700,
                        color: area.score <= 2 ? C.error : area.score <= 4 ? C.warning : C.success,
                      }}>
                        {area.score}<span style={{ fontSize: 14, color: C.textFaint }}>/10</span>
                      </div>
                    </div>

                    <ScoreBar score={area.score} />

                    <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, marginTop: 16, marginBottom: 20, minHeight: 60 }}>
                      {area.summary.length > 160 ? area.summary.substring(0, 160) + '...' : area.summary}
                    </p>

                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 8, color: C.accent,
                      fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
                    }}>
                      View requirements & action plan <ChevronRight size={14} />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Grant-to-Requirement Mapping */}
      <Section id="grants">
        <div style={wrap}>
          <SectionLabel>Grant Readiness Map</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 48px)', fontStyle: 'italic', marginBottom: 12 }}>
            Which grants become accessible <span style={{ color: C.accent }}>as you improve</span>
          </h2>
          <p style={{ fontSize: 15, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 48 }}>
            Each grant maps to specific requirement areas. As areas turn green, more funding sources
            become accessible. Grants are ordered by probability of success.
          </p>

          <div className="grant-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
            {grantReadinessMap.map((grant, i) => {
              const blocked = grant.requirements.filter(r => {
                const area = scorecardData.find(a => a.id === r);
                return area && area.status === 'red';
              });
              const isAccessible = blocked.length === 0;

              return (
                <Card key={i} style={{
                  padding: 24,
                  borderLeft: `3px solid ${isAccessible ? C.success : blocked.length >= 3 ? C.error : C.warning}`,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <h4 style={{ fontSize: 15, fontWeight: 600, margin: 0, marginBottom: 4 }}>{grant.grant}</h4>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: C.accent }}>
                        {grant.amount}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint, letterSpacing: 1 }}>
                        {grant.probability}
                      </div>
                      <div style={{ fontSize: 11, color: C.textMuted }}>{grant.timeline}</div>
                    </div>
                  </div>

                  {grant.requirements.length === 0 ? (
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      padding: '4px 12px', borderRadius: 100,
                      background: STATUS.green.bg, border: `1px solid ${STATUS.green.border}`,
                      fontSize: 11, fontFamily: "'Space Mono', monospace", letterSpacing: 1,
                      textTransform: 'uppercase', color: C.success,
                    }}>
                      <CheckCircle2 size={12} /> Apply Now
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {grant.requirements.map((req, j) => {
                        const area = scorecardData.find(a => a.id === req);
                        const areaStatus = area ? area.status : 'red';
                        const statusInfo = STATUS[areaStatus];
                        return (
                          <span key={j} style={{
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                            padding: '3px 10px', borderRadius: 100, fontSize: 10,
                            fontFamily: "'Space Mono', monospace", letterSpacing: 1, textTransform: 'uppercase',
                            background: statusInfo.bg, border: `1px solid ${statusInfo.border}`,
                            color: statusInfo.color, cursor: 'pointer',
                          }}
                            onClick={() => area && setSelectedArea(area)}
                          >
                            {areaStatus === 'red' ? <Lock size={10} /> : areaStatus === 'yellow' ? <AlertTriangle size={10} /> : <CheckCircle2 size={10} />}
                            {area ? area.title : req}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Critical Path Summary */}
      <Section id="path">
        <div style={wrap}>
          <div style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.08) 0%, ${C.bgCard} 70%)`,
            border: `1px solid ${C.borderHover}`, borderRadius: 20,
            padding: 'clamp(32px, 5vw, 64px)',
          }}>
            <SectionLabel>90-Day Critical Path</SectionLabel>
            <h2 style={{
              fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)',
              fontStyle: 'italic', marginBottom: 32,
            }}>
              Five actions to move from <span style={{ color: C.error }}>2.3</span> to <span style={{ color: C.warning }}>5.0+</span>
            </h2>

            {[
              { num: 1, action: 'File for independent 501(c)(3)', impact: 'Unlocks $500K-$2M+ in annual grant eligibility', by: 'March 31, 2026', cost: '$275-$600' },
              { num: 2, action: 'Register on SAM.gov + obtain UEI', impact: 'Unlocks all federal + state grant eligibility', by: 'February 28, 2026', cost: '$0' },
              { num: 3, action: 'Deploy member intake + outcome tracking forms', impact: 'Enables CRA, PHL Tech Hub, and all grant applications', by: 'March 1, 2026', cost: '$0' },
              { num: 4, action: 'Formalize Claude Code Saturdays as 8-week curriculum', impact: 'Enables ETPL listing and WIOA per-participant revenue', by: 'April 30, 2026', cost: '$0-$5,000' },
              { num: 5, action: 'Form Board of Directors (3-5 members)', impact: 'Required for 501(c)(3) and funder confidence', by: 'Q2 2026', cost: '$0' },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', gap: 20, padding: '20px 0',
                borderBottom: i < 4 ? `1px solid ${C.border}` : 'none',
                alignItems: 'flex-start',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: C.accentGlow, border: `1px solid ${C.borderHover}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: C.accent,
                }}>
                  {item.num}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{item.action}</div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{item.impact}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, color: C.accent }}>{item.by}</div>
                  <div style={{ fontSize: 11, color: C.textFaint }}>{item.cost}</div>
                </div>
              </div>
            ))}
          </div>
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
                Fiscally sponsored by The Hack Foundation (EIN 81-2908499)
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 1 }}>
              Data sourced from STRATEGY.md Section 4 -- February 2026
            </div>
          </div>
        </div>
      </section>

      {/* Detail Panel Overlay */}
      <DetailPanel area={selectedArea} onClose={() => setSelectedArea(null)} />
    </div>
  );
}
