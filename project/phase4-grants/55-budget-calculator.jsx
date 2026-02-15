import React, { useState, useEffect, useRef } from 'react';
import { DollarSign, Calculator, FileText, ChevronRight, ChevronDown, ChevronUp, Download, Settings, Users, Building2, Monitor, Package, Car, Percent, AlertTriangle, Info, Target } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800', error: '#F44336',
};

const PROGRAM_TYPES = {
  'ai-workshop': {
    label: 'AI/ML Workshop Program',
    description: 'Claude Code Saturdays-style hands-on AI training program (8-12 week cohort)',
    personnelPct: 0.42,
    facilitiesPct: 0.12,
    equipmentPct: 0.08,
    suppliesPct: 0.06,
    travelPct: 0.04,
    participantSupportPct: 0.15,
    otherPct: 0.03,
  },
  'workforce-dev': {
    label: 'Workforce Development Training',
    description: 'WIOA-aligned tech workforce training with job placement (16-week program)',
    personnelPct: 0.45,
    facilitiesPct: 0.10,
    equipmentPct: 0.10,
    suppliesPct: 0.05,
    travelPct: 0.03,
    participantSupportPct: 0.15,
    otherPct: 0.02,
  },
  'startup-ecosystem': {
    label: 'Startup Ecosystem Program',
    description: 'Pitch competitions, founder coworking, demo days, mentoring (12-month program)',
    personnelPct: 0.38,
    facilitiesPct: 0.18,
    equipmentPct: 0.05,
    suppliesPct: 0.08,
    travelPct: 0.06,
    participantSupportPct: 0.12,
    otherPct: 0.03,
  },
  'community-tech': {
    label: 'Community Tech Hub',
    description: 'General community programming, meetups, networking, peer learning (12-month operation)',
    personnelPct: 0.40,
    facilitiesPct: 0.15,
    equipmentPct: 0.07,
    suppliesPct: 0.08,
    travelPct: 0.05,
    participantSupportPct: 0.12,
    otherPct: 0.03,
  },
};

const PHILLY_COST_DATA = {
  personnel: {
    programDirector: { title: 'Program Director', annualSalary: 65000, benefits: 0.25, fte: 1.0, justification: 'Full-time director to manage program operations, grant compliance, partnership development, and reporting. Philadelphia nonprofit program director median salary: $62,000-$72,000 (Nonprofit Finance Fund, 2025).' },
    programCoordinator: { title: 'Program Coordinator', annualSalary: 45000, benefits: 0.25, fte: 1.0, justification: 'Coordinates event logistics, participant intake/tracking, volunteer management, and communications across 12+ event formats. Philadelphia nonprofit coordinator median: $42,000-$50,000.' },
    leadInstructor: { title: 'Lead Instructor (AI/Tech)', annualSalary: 85000, benefits: 0.25, fte: 0.5, justification: 'Part-time lead instructor for AI/ML and software development training. Philadelphia tech salary average: $121,187. Instructor rate set below market to reflect nonprofit positioning.' },
    assistantInstructors: { title: 'Assistant Instructors (2)', annualSalary: 25000, benefits: 0.0, fte: 0.5, justification: 'Two part-time assistant instructors/TAs at $25/hr x 20 hrs/week. Supports hands-on workshops, office hours, and individual mentoring. Rate consistent with Philadelphia adjunct/contract instructor market.' },
    dataAnalyst: { title: 'Data & Outcomes Analyst', annualSalary: 55000, benefits: 0.25, fte: 0.5, justification: 'Part-time analyst managing outcome tracking database, WIOA reporting, participant surveys, and impact analysis. Philadelphia data analyst median: $52,000-$60,000.' },
  },
  facilities: {
    venueRental: { title: 'Primary Venue Rental (Turkish Brew)', monthly: 700, justification: 'Turkish Brew event space: $175/event x 4 events/month. 2,000 sq ft, 100-person capacity, ADA accessible, LMI census tract (CRA-qualifying). Located at 1444 N 7th St near Temple University.' },
    pennovation: { title: 'Pennovation Center (Major Events)', monthly: 500, justification: 'UPenn Pennovation Center for pitch competitions, demo days, and large gatherings. 58,000 sq ft innovation hub. Discounted rate via existing partnership. 4-6 events per year.' },
    coworking: { title: 'Co-working Space (Founder Fridays)', monthly: 300, justification: 'Dedicated co-working day at Pennovation or partner venue for Founder Friday programming. Includes WiFi, meeting rooms, AV equipment access.' },
    insurance: { title: 'Venue Insurance & Liability', monthly: 200, justification: 'General liability insurance for events, D&O insurance for board members. Philadelphia nonprofit rates: $2,000-$3,000/year.' },
  },
  equipment: {
    laptops: { title: 'Participant Laptops (10)', unit: 600, quantity: 10, justification: 'Loaner laptops for participants who lack equipment. Chromebook or refurbished laptops at $600 each. Essential for equitable access in LMI community.' },
    projector: { title: 'Presentation Equipment', unit: 1200, quantity: 1, justification: 'Portable projector + screen + microphone for workshops and presentations across multiple venues. Turkish Brew has existing projector; equipment needed for satellite locations.' },
    networking: { title: 'Networking Equipment (Hotspots)', unit: 50, quantity: 5, justification: 'Mobile WiFi hotspots for events at venues with unreliable internet. $50/month x 5 units.' },
    software: { title: 'Software Licenses & Cloud Credits', unit: 200, quantity: 12, justification: 'GitHub Enterprise, cloud computing credits (AWS/GCP), IDE licenses, LMS platform. Monthly cost for cohort of 20-30 participants.' },
  },
  supplies: {
    curriculum: { title: 'Curriculum Materials & Printing', monthly: 200, justification: 'Printed handouts, workbooks, assessment forms, completion certificates. Supports 20-30 participants per cohort.' },
    food: { title: 'Food & Beverages (Events)', monthly: 400, justification: 'Coffee, snacks, and light meals for 4+ weekly events averaging 30-50 attendees. Turkish Brew provides venue food at cost. $10/person/event average.' },
    office: { title: 'Office Supplies & Signage', monthly: 100, justification: 'Name badges, whiteboards, markers, cables, adapters, event signage, promotional materials.' },
    swag: { title: 'Participant Swag & Incentives', monthly: 150, justification: 'T-shirts for program completers ($22 each via Fourthwall), survey completion incentives, and event prizes to maintain engagement.' },
  },
  travel: {
    local: { title: 'Local Travel (Staff)', monthly: 150, justification: 'SEPTA passes and rideshare for staff traveling between venues (Turkish Brew, Pennovation, Localhost, Foundry). SEPTA monthly pass: $102/person.' },
    conferences: { title: 'Conference Travel (2/year)', annual: 3000, justification: 'Two conferences per year for program staff to attend workforce development or tech education conferences (NAWB, ASU+GSV). Includes registration, airfare, hotel.' },
    employer: { title: 'Employer Site Visits', annual: 1000, justification: 'Travel for employer partnership development visits in Philadelphia metro. Parking, tolls, rideshare costs.' },
  },
  participantSupport: {
    stipends: { title: 'Participant Stipends', perParticipant: 500, justification: 'Completion stipends for full program participants to offset lost wages during training. $500 per participant for 20-30 participants per cohort. Aligns with Per Scholas and LaunchCode models.' },
    childcare: { title: 'Childcare Assistance', perParticipant: 200, justification: 'Childcare subsidies for participants with dependents. $200 per participant (estimated 30% utilization). Removes key barrier for LMI participants.' },
    transportation: { title: 'Transportation Assistance', perParticipant: 100, justification: 'SEPTA pass subsidies for participants. Monthly SEPTA pass: $102. Partial subsidy to reduce participation barriers.' },
    certification: { title: 'Certification Exam Fees', perParticipant: 300, justification: 'Industry certification exam fees (CompTIA A+ $246, AWS Cloud Practitioner $100, Google IT Support $49/month). Covers 1-2 certifications per participant.' },
  },
};

const PIE_COLORS = ['#E8913A', '#64B5F6', '#4CAF50', '#FF9800', '#CE93D8', '#FF7043', '#78909C'];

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
  const [ref, inView] = useInView(0.06);
  return (
    <section ref={ref} id={id} style={{
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)',
      transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      padding: '60px 0',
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

function NumberInput({ label, value, onChange, min = 0, max, step = 1, prefix = '', suffix = '' }) {
  return (
    <div>
      <label style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textMuted, display: 'block', marginBottom: 6 }}>
        {label}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {prefix && <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: C.accent }}>{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          style={{
            background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8,
            color: C.text, fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700,
            padding: '10px 14px', width: '100%', outline: 'none',
          }}
        />
        {suffix && <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.textMuted, whiteSpace: 'nowrap' }}>{suffix}</span>}
      </div>
    </div>
  );
}

function BudgetLineItem({ title, amount, justification, percentage, isExpanded, onToggle }) {
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12,
      overflow: 'hidden', marginBottom: 8,
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 18px', background: 'transparent', border: 'none', color: C.text,
          cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
          <span style={{ fontSize: 14, fontWeight: 500, textAlign: 'left' }}>{title}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: C.accent }}>
            ${amount.toLocaleString()}
          </span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>
            {percentage.toFixed(1)}%
          </span>
          {isExpanded ? <ChevronUp size={14} color={C.textMuted} /> : <ChevronDown size={14} color={C.textMuted} />}
        </div>
      </button>
      {isExpanded && (
        <div style={{ padding: '0 18px 14px' }}>
          <div style={{
            background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8,
            padding: 14,
          }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.accent, marginBottom: 6 }}>
              Justification Narrative
            </div>
            <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>{justification}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function calculateBudget(grantAmount, programType, durationMonths, indirectRate, participantCount) {
  const prog = PROGRAM_TYPES[programType];
  if (!prog) return null;

  const directTotal = grantAmount / (1 + indirectRate);
  const indirectAmount = grantAmount - directTotal;

  const categories = [
    {
      id: 'personnel',
      title: 'Personnel',
      icon: Users,
      pct: prog.personnelPct,
      amount: Math.round(directTotal * prog.personnelPct),
      items: [],
    },
    {
      id: 'facilities',
      title: 'Facilities & Rent',
      icon: Building2,
      pct: prog.facilitiesPct,
      amount: Math.round(directTotal * prog.facilitiesPct),
      items: [],
    },
    {
      id: 'equipment',
      title: 'Equipment & Technology',
      icon: Monitor,
      pct: prog.equipmentPct,
      amount: Math.round(directTotal * prog.equipmentPct),
      items: [],
    },
    {
      id: 'supplies',
      title: 'Supplies & Materials',
      icon: Package,
      pct: prog.suppliesPct,
      amount: Math.round(directTotal * prog.suppliesPct),
      items: [],
    },
    {
      id: 'travel',
      title: 'Travel',
      icon: Car,
      pct: prog.travelPct,
      amount: Math.round(directTotal * prog.travelPct),
      items: [],
    },
    {
      id: 'participant-support',
      title: 'Participant Support',
      icon: Users,
      pct: prog.participantSupportPct,
      amount: Math.round(directTotal * prog.participantSupportPct),
      items: [],
    },
    {
      id: 'other',
      title: 'Other Direct Costs',
      icon: Package,
      pct: prog.otherPct,
      amount: Math.round(directTotal * prog.otherPct),
      items: [],
    },
  ];

  // Generate line items with justifications
  const durationYears = durationMonths / 12;

  // Personnel
  const personnelBudget = categories[0].amount;
  const personnelItems = Object.values(PHILLY_COST_DATA.personnel);
  const totalRawPersonnel = personnelItems.reduce((sum, p) => sum + (p.annualSalary * (1 + p.benefits) * p.fte * durationYears), 0);
  const personnelScale = personnelBudget / totalRawPersonnel;
  categories[0].items = personnelItems.map(p => {
    const rawCost = p.annualSalary * (1 + p.benefits) * p.fte * durationYears;
    return {
      title: `${p.title} (${(p.fte * 100).toFixed(0)}% FTE)`,
      amount: Math.round(rawCost * personnelScale),
      justification: p.justification + ` Budgeted at $${Math.round(p.annualSalary * personnelScale).toLocaleString()}/year${p.benefits > 0 ? ` plus ${(p.benefits * 100).toFixed(0)}% fringe benefits` : ''} for ${durationMonths} months.`,
    };
  });

  // Facilities
  const facilityItems = Object.values(PHILLY_COST_DATA.facilities);
  const totalRawFacility = facilityItems.reduce((sum, f) => sum + f.monthly * durationMonths, 0);
  const facilityScale = categories[1].amount / totalRawFacility;
  categories[1].items = facilityItems.map(f => ({
    title: f.title,
    amount: Math.round(f.monthly * durationMonths * facilityScale),
    justification: f.justification + ` $${Math.round(f.monthly * facilityScale).toLocaleString()}/month for ${durationMonths} months.`,
  }));

  // Equipment
  const equipItems = Object.values(PHILLY_COST_DATA.equipment);
  const totalRawEquip = equipItems.reduce((sum, e) => sum + e.unit * e.quantity, 0);
  const equipScale = categories[2].amount / totalRawEquip;
  categories[2].items = equipItems.map(e => ({
    title: `${e.title}${e.quantity > 1 ? ` (${e.quantity} units)` : ''}`,
    amount: Math.round(e.unit * e.quantity * equipScale),
    justification: e.justification,
  }));

  // Supplies
  const supplyItems = Object.values(PHILLY_COST_DATA.supplies);
  const totalRawSupply = supplyItems.reduce((sum, s) => sum + s.monthly * durationMonths, 0);
  const supplyScale = categories[3].amount / totalRawSupply;
  categories[3].items = supplyItems.map(s => ({
    title: s.title,
    amount: Math.round(s.monthly * durationMonths * supplyScale),
    justification: s.justification + ` $${Math.round(s.monthly * supplyScale).toLocaleString()}/month for ${durationMonths} months.`,
  }));

  // Travel
  const travelBudget = categories[4].amount;
  const localTravel = PHILLY_COST_DATA.travel.local.monthly * durationMonths;
  const confTravel = PHILLY_COST_DATA.travel.conferences.annual * durationYears;
  const empTravel = PHILLY_COST_DATA.travel.employer.annual * durationYears;
  const totalRawTravel = localTravel + confTravel + empTravel;
  const travelScale = travelBudget / totalRawTravel;
  categories[4].items = [
    { title: PHILLY_COST_DATA.travel.local.title, amount: Math.round(localTravel * travelScale), justification: PHILLY_COST_DATA.travel.local.justification },
    { title: PHILLY_COST_DATA.travel.conferences.title, amount: Math.round(confTravel * travelScale), justification: PHILLY_COST_DATA.travel.conferences.justification },
    { title: PHILLY_COST_DATA.travel.employer.title, amount: Math.round(empTravel * travelScale), justification: PHILLY_COST_DATA.travel.employer.justification },
  ];

  // Participant Support
  const psItems = Object.values(PHILLY_COST_DATA.participantSupport);
  const totalRawPS = psItems.reduce((sum, p) => sum + p.perParticipant * participantCount, 0);
  const psScale = categories[5].amount / totalRawPS;
  categories[5].items = psItems.map(p => ({
    title: `${p.title} (${participantCount} participants)`,
    amount: Math.round(p.perParticipant * participantCount * psScale),
    justification: p.justification + ` $${Math.round(p.perParticipant * psScale).toLocaleString()} per participant x ${participantCount} participants.`,
  }));

  // Other
  categories[6].items = [
    { title: 'Evaluation & Assessment', amount: Math.round(categories[6].amount * 0.4), justification: 'External evaluator for program assessment, pre/post analysis, and annual impact report. Required by most federal and foundation grants. Philadelphia-area evaluator rates: $75-$150/hour.' },
    { title: 'Accounting & Legal', amount: Math.round(categories[6].amount * 0.35), justification: 'Bookkeeping (Pilot.com sponsor discount), annual audit preparation, and legal compliance review. Required for maintaining 501(c)(3) compliance and grant reporting.' },
    { title: 'Marketing & Outreach', amount: Math.round(categories[6].amount * 0.25), justification: 'Participant recruitment, social media promotion, and community outreach materials. Leverages existing 3,562-member Meetup community and 988 LinkedIn followers for organic reach.' },
  ];

  return {
    grantAmount,
    directTotal: Math.round(directTotal),
    indirectAmount: Math.round(indirectAmount),
    indirectRate,
    categories,
    costPerParticipant: Math.round(grantAmount / participantCount),
    durationMonths,
    programType: prog.label,
  };
}

const CustomPieTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10,
      padding: 12, fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{payload[0].name}</div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: C.accent }}>
        ${payload[0].value.toLocaleString()} ({((payload[0].value / payload[0].payload.total) * 100).toFixed(1)}%)
      </div>
    </div>
  );
};

export default function BudgetJustificationCalculator() {
  const [grantAmount, setGrantAmount] = useState(100000);
  const [programType, setProgramType] = useState('ai-workshop');
  const [durationMonths, setDurationMonths] = useState(12);
  const [indirectRate, setIndirectRate] = useState(0.10);
  const [participantCount, setParticipantCount] = useState(25);
  const [expandedItems, setExpandedItems] = useState({});
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setNavVisible(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const budget = calculateBudget(grantAmount, programType, durationMonths, indirectRate, participantCount);
  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  const toggleExpand = (key) => {
    setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const pieData = budget ? budget.categories.map(cat => ({
    name: cat.title,
    value: cat.amount,
    total: budget.grantAmount,
  })).concat([{ name: 'Indirect Costs', value: budget.indirectAmount, total: budget.grantAmount }]) : [];

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', overflowX: 'hidden' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <style>{`
        @media (max-width: 768px) {
          .calc-grid { grid-template-columns: 1fr !important; }
          .input-grid { grid-template-columns: 1fr !important; }
          .summary-grid { grid-template-columns: 1fr 1fr !important; }
        }
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button { opacity: 1; }
        input[type="number"]:focus { border-color: ${C.accent}; }
        select:focus { border-color: ${C.accent}; outline: none; }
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
            Budget Justification Calculator
          </span>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
        padding: '120px 24px 40px',
      }}>
        <div style={wrap}>
          <SectionLabel>Grant Budget Generator -- Philadelphia Cost Data</SectionLabel>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(36px, 6vw, 60px)',
            fontWeight: 400, fontStyle: 'italic', lineHeight: 1.08, marginBottom: 20, maxWidth: 800,
          }}>
            Budget justification <span style={{ color: C.accent }}>in minutes</span>
          </h1>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 32 }}>
            Input your grant amount, program type, and duration. Generates a complete line-item budget
            with justification narratives pre-populated with realistic Philadelphia cost data.
            Ready for grant applications to William Penn, NSF, DCED NAP, CRA, and more.
          </p>
        </div>
      </section>

      {/* Calculator Inputs */}
      <Section id="inputs">
        <div style={wrap}>
          <div style={{
            background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 20,
            padding: 'clamp(24px, 4vw, 40px)',
          }}>
            <SectionLabel>Configuration</SectionLabel>
            <div className="input-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, marginBottom: 32 }}>
              <NumberInput
                label="Grant Amount"
                value={grantAmount}
                onChange={setGrantAmount}
                min={5000}
                max={5000000}
                step={5000}
                prefix="$"
              />
              <div>
                <label style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textMuted, display: 'block', marginBottom: 6 }}>
                  Program Type
                </label>
                <select
                  value={programType}
                  onChange={e => setProgramType(e.target.value)}
                  style={{
                    background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8,
                    color: C.text, fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                    padding: '10px 14px', width: '100%', cursor: 'pointer',
                  }}
                >
                  {Object.entries(PROGRAM_TYPES).map(([key, val]) => (
                    <option key={key} value={key}>{val.label}</option>
                  ))}
                </select>
              </div>
              <NumberInput
                label="Duration"
                value={durationMonths}
                onChange={setDurationMonths}
                min={3}
                max={36}
                step={3}
                suffix="months"
              />
              <NumberInput
                label="Participants"
                value={participantCount}
                onChange={setParticipantCount}
                min={5}
                max={200}
                step={5}
              />
              <div>
                <label style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textMuted, display: 'block', marginBottom: 6 }}>
                  Indirect Rate
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[0.10, 0.12, 0.15].map(rate => (
                    <button
                      key={rate}
                      onClick={() => setIndirectRate(rate)}
                      style={{
                        flex: 1, padding: '10px 0', borderRadius: 8, cursor: 'pointer',
                        fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700,
                        background: indirectRate === rate ? C.accent : C.bg,
                        color: indirectRate === rate ? C.bg : C.textMuted,
                        border: `1px solid ${indirectRate === rate ? C.accent : C.border}`,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {(rate * 100).toFixed(0)}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Program Description */}
            <div style={{
              background: C.accentGlow, border: `1px solid ${C.borderHover}`, borderRadius: 12,
              padding: 16, display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <Info size={18} color={C.accent} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{PROGRAM_TYPES[programType].label}</div>
                <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{PROGRAM_TYPES[programType].description}</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Budget Output */}
      {budget && (
        <Section id="budget">
          <div style={wrap}>
            {/* Summary Cards */}
            <div className="summary-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40 }}>
              {[
                { label: 'Total Grant', value: `$${budget.grantAmount.toLocaleString()}`, sub: budget.programType },
                { label: 'Direct Costs', value: `$${budget.directTotal.toLocaleString()}`, sub: `${((1 - budget.indirectRate) * 100).toFixed(0)}% of total` },
                { label: 'Indirect Costs', value: `$${budget.indirectAmount.toLocaleString()}`, sub: `${(budget.indirectRate * 100).toFixed(0)}% MTDC rate` },
                { label: 'Cost Per Participant', value: `$${budget.costPerParticipant.toLocaleString()}`, sub: `${participantCount} participants / ${durationMonths} months` },
              ].map((card, i) => (
                <div key={i} style={{
                  background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
                  padding: 24, textAlign: 'center',
                }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textMuted, marginBottom: 8 }}>
                    {card.label}
                  </div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700, color: C.accent }}>
                    {card.value}
                  </div>
                  <div style={{ fontSize: 11, color: C.textFaint, marginTop: 4 }}>{card.sub}</div>
                </div>
              ))}
            </div>

            {/* Main Layout: Line Items + Pie Chart */}
            <div className="calc-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32 }}>
              {/* Line Items */}
              <div>
                <SectionLabel>Line-Item Budget with Justifications</SectionLabel>

                {budget.categories.map((cat, catIdx) => {
                  const Icon = cat.icon;
                  const catKey = `cat-${catIdx}`;
                  const isExpanded = expandedItems[catKey] !== false; // default open

                  return (
                    <div key={catIdx} style={{ marginBottom: 24 }}>
                      <button
                        onClick={() => toggleExpand(catKey)}
                        style={{
                          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          padding: '14px 0', background: 'transparent', border: 'none', color: C.text,
                          cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                          borderBottom: `1px solid ${C.border}`, marginBottom: 10,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{
                            width: 36, height: 36, borderRadius: 10,
                            background: C.accentGlow, border: `1px solid ${C.borderHover}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            <Icon size={16} color={C.accent} />
                          </div>
                          <span style={{ fontSize: 16, fontWeight: 600 }}>{cat.title}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: C.accent }}>
                            ${cat.amount.toLocaleString()}
                          </span>
                          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint }}>
                            {((cat.amount / budget.grantAmount) * 100).toFixed(1)}%
                          </span>
                          {isExpanded ? <ChevronUp size={16} color={C.textMuted} /> : <ChevronDown size={16} color={C.textMuted} />}
                        </div>
                      </button>

                      {isExpanded && cat.items.map((item, itemIdx) => (
                        <BudgetLineItem
                          key={itemIdx}
                          title={item.title}
                          amount={item.amount}
                          justification={item.justification}
                          percentage={(item.amount / budget.grantAmount) * 100}
                          isExpanded={expandedItems[`${catKey}-${itemIdx}`]}
                          onToggle={() => toggleExpand(`${catKey}-${itemIdx}`)}
                        />
                      ))}
                    </div>
                  );
                })}

                {/* Indirect Costs */}
                <div style={{
                  background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 14,
                  padding: 24, marginTop: 16,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Percent size={18} color={C.accent} />
                      <span style={{ fontSize: 16, fontWeight: 600 }}>Indirect Costs (F&A)</span>
                    </div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: C.accent }}>
                      ${budget.indirectAmount.toLocaleString()}
                    </div>
                  </div>
                  <div style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: 14 }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.accent, marginBottom: 6 }}>
                      Justification
                    </div>
                    <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>
                      Indirect cost rate of {(budget.indirectRate * 100).toFixed(0)}% applied to Modified Total Direct Costs (MTDC).
                      Covers organizational overhead including accounting, legal compliance, IT infrastructure, office operations,
                      and administrative support. Rate is below the federal de minimis rate of 15% (2 CFR 200.414)
                      {budget.indirectRate < 0.15 ? ', reflecting C&C\'s lean operational model.' : '.'}
                      {' '}Code & Coffee Philadelphia operates with near-zero overhead as an all-volunteer organization;
                      indirect costs support the minimum administrative infrastructure required for grant compliance and reporting.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sidebar: Pie Chart + Notes */}
              <div style={{ position: 'sticky', top: 100, alignSelf: 'start' }}>
                <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16, textAlign: 'center' }}>
                    Budget Allocation
                  </div>
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {pieData.map((_, index) => (
                          <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomPieTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ marginTop: 16 }}>
                    {pieData.map((item, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 2, background: PIE_COLORS[i % PIE_COLORS.length] }} />
                          <span style={{ fontSize: 11, color: C.textMuted }}>{item.name}</span>
                        </div>
                        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.text }}>
                          ${item.value.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compliance Notes */}
                <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: C.warning, marginBottom: 12 }}>
                    Grant Compliance Notes
                  </div>
                  {[
                    'Personnel costs should not exceed 45% for most federal grants',
                    'Equipment over $5,000/unit may require prior approval',
                    'Participant support costs are excluded from MTDC for indirect calculation',
                    'All costs must be allowable, allocable, and reasonable (2 CFR 200)',
                    'Budget narrative must match line items exactly',
                  ].map((note, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                      <AlertTriangle size={12} color={C.warning} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.4 }}>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Quick Scenarios */}
      <Section id="scenarios">
        <div style={wrap}>
          <SectionLabel>Pre-Built Scenarios</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
            Common grant <span style={{ color: C.accent }}>budget scenarios</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { label: 'TD Bank Capacity Building', amount: 25000, type: 'community-tech', months: 12, participants: 50, desc: '$5K-$50K from $1.75M fund' },
              { label: 'PHL Most Diverse Tech Hub', amount: 100000, type: 'workforce-dev', months: 12, participants: 30, desc: '$100K-$125K per awardee' },
              { label: 'DCED NAP Tax Credits', amount: 75000, type: 'workforce-dev', months: 12, participants: 25, desc: 'Tax credit-based program' },
              { label: 'William Penn Foundation', amount: 250000, type: 'workforce-dev', months: 24, participants: 60, desc: '$100K-$500K per awardee' },
              { label: 'NSF ExLENT', amount: 500000, type: 'ai-workshop', months: 36, participants: 100, desc: 'Up to $1M per award' },
              { label: 'CRA Bank Partnership', amount: 50000, type: 'community-tech', months: 12, participants: 100, desc: '$25K-$250K per bank' },
            ].map((scenario, i) => (
              <div
                key={i}
                onClick={() => {
                  setGrantAmount(scenario.amount);
                  setProgramType(scenario.type);
                  setDurationMonths(scenario.months);
                  setParticipantCount(scenario.participants);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{
                  background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
                  padding: 24, cursor: 'pointer', transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{scenario.label}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: C.accent, marginBottom: 6 }}>
                  ${scenario.amount.toLocaleString()}
                </div>
                <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 8 }}>{scenario.desc}</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>
                    {scenario.months}mo
                  </span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint }}>
                    {scenario.participants} participants
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, color: C.accent, fontSize: 12, fontWeight: 600 }}>
                  Load scenario <ChevronRight size={12} />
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
                Budget Justification Calculator -- Philadelphia Cost Data
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 1, textAlign: 'right' }}>
              <div>Cost data: Philadelphia metro, February 2026</div>
              <div>Compliance: 2 CFR 200 (Uniform Guidance)</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
