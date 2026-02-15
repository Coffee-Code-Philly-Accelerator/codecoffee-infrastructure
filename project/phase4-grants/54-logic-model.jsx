import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Users, Building2, DollarSign, BookOpen, Calendar, Briefcase, TrendingUp, Award, Target, Globe, Coffee, Brain, Code, Mic, ChevronRight, ChevronDown, X, Lightbulb, Heart } from 'lucide-react';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800', error: '#F44336',
};

const COLUMNS = {
  inputs: {
    label: 'Inputs',
    color: '#64B5F6',
    description: 'Resources invested into the program',
    items: [
      {
        id: 'volunteers',
        icon: Users,
        title: 'Volunteer Organizers',
        metric: '12-15 active',
        detail: 'Volunteer organizers managing 12+ event formats weekly. Key personnel: Tony Siu (Founder, ex-Google Research, a16z), Nolan Makatche (Pennovation liaison), Chris Crimi CFA (Finance lead), Derek Meegan, Eve, Vish, Himanshu, Christian, Moses, Raphael, and others.',
        evidence: 'All organizers documented on Meetup. Average 2.4 events/week delivered consistently since March 2024.',
        status: 'active',
      },
      {
        id: 'venues',
        icon: Building2,
        title: 'Venue Partnerships',
        metric: '4+ venues',
        detail: 'Turkish Brew (primary -- 1444 N 7th St, 2,000 sq ft, 100-person capacity, ADA accessible, LMI census tract). Pennovation Center (UPenn -- 58,000 sq ft, $37.5M investment, 70+ companies). Localhost/Nerd Street (gaming lounge). Foundry (startup hub). Char & Stave Cafe (Ardmore).',
        evidence: 'Turkish Brew event hire from $175. Pennovation is official sponsor. All venues confirmed via Meetup event listings.',
        status: 'active',
      },
      {
        id: 'sponsors',
        icon: DollarSign,
        title: 'Sponsors & Partners',
        metric: '12 confirmed',
        detail: 'Tech: Google, Anthropic, Pinecone, Ionos, Brio. Investment: Ben Franklin Technology Partners, One Six One Ventures, Long View Partners. Venue: Pennovation (UPenn), Turkish Brew. Services: Pilot.com (accounting), SaaS Talent (recruiting).',
        evidence: 'All sponsors listed on codephilly.com. Google and Anthropic provide direct program support (workshops, tools). Ben Franklin judge at pitch competition.',
        status: 'active',
      },
      {
        id: 'curriculum',
        icon: BookOpen,
        title: 'Curriculum & Content',
        metric: 'Informal',
        detail: 'Claude Code Saturdays curriculum (Anthropic partnership). AI Paper Discussion content. LeetCode challenge sets. Pitch competition format and judging rubrics. No formal documented curriculum yet -- identified as critical gap.',
        evidence: 'Event content visible on Meetup descriptions. Claude Code Saturdays is the closest to structured training. Formal curriculum development is Priority Action for ETPL eligibility.',
        status: 'gap',
      },
      {
        id: 'network',
        icon: Globe,
        title: 'National Network',
        metric: '35,000+ members',
        detail: 'Code & Coffee national network: 26+ chapters across the US. Philadelphia is the largest and most active chapter (~10% of national membership). Access to national resources, branding, and cross-chapter learning.',
        evidence: 'National GitHub: CodeandCoffeeCommunity (87 followers). Philadelphia chapter data confirmed via Meetup.',
        status: 'active',
      },
    ],
  },
  activities: {
    label: 'Activities',
    color: C.accent,
    description: 'What the program does',
    items: [
      {
        id: 'meetups',
        icon: Coffee,
        title: 'Weekly Meetups',
        metric: '3-4x/week',
        detail: 'The OG Code & Coffee (Saturdays 1pm, Turkish Brew), Coding on Localhost (Sundays 1pm, game lounge), Debug & Decaf (late evening, Ardmore). Regular peer coding sessions averaging 2.4 events per week since founding.',
        evidence: '217 events in under 2 years. 4.7/5.0 rating across 362 reviews. ~51 upcoming events at any time.',
        status: 'active',
      },
      {
        id: 'workshops',
        icon: Brain,
        title: 'AI/Tech Workshops',
        metric: 'Weekly',
        detail: 'Claude Code Saturdays (Anthropic partnership -- hands-on AI coding). Google Cloud/Gemini CLI workshops. AI Paper Discussion Sessions (biweekly deep-dives). Diffusion Paper Reading Group (Wednesdays on Discord).',
        evidence: 'Anthropic and Google confirmed as tech partners. Workshop content documented on Meetup event pages.',
        status: 'active',
      },
      {
        id: 'hackathons',
        icon: Code,
        title: 'Hackathons & Challenges',
        metric: 'Biweekly+',
        detail: 'LeetCode Wednesdays (biweekly coding challenges). HackerHouse Coding Nights (at Foundry startup hub). Hackathon-style build events. Raphael Namberd placed 2nd in a hackathon, leading directly to a job.',
        evidence: 'LeetCode Wednesdays confirmed on recurring Meetup schedule. Hackathon outcomes documented in success stories.',
        status: 'active',
      },
      {
        id: 'startup',
        icon: Mic,
        title: 'Startup Ecosystem',
        metric: 'Monthly',
        detail: 'Philly Founder Pitch Competition (277 RSVPs, 14 startups, judges from Ben Franklin, Wharton, MongoDB/Roblox). Founder Friday Coworking (all-day at Pennovation, 10am-6pm). Founder Demo Day (March 6, 2026). Startup mentoring and co-founder matching.',
        evidence: 'Pitch competition: 277 RSVPs, 28 applications, 14 pitchers, 4 industry judges. Documented on Meetup and in press coverage.',
        status: 'active',
      },
      {
        id: 'mentoring',
        icon: Heart,
        title: 'Mentoring & Networking',
        metric: 'Ongoing',
        detail: 'Peer mentoring embedded in all events. Senior engineers helping career changers. Founder-to-founder mentoring. Talent Matchboard connecting members to hiring sponsors. Ikechukwu Anude: "I get to pay it forward and help other young software designers."',
        evidence: '11 documented success stories explicitly reference mentoring and networking as career drivers. 4 jobs, 4 companies traced to community connections.',
        status: 'active',
      },
    ],
  },
  outputs: {
    label: 'Outputs',
    color: '#FF9800',
    description: 'Direct products of activities',
    items: [
      {
        id: 'events-held',
        icon: Calendar,
        title: 'Events Held',
        metric: '217',
        detail: '217 events delivered in under 2 years (March 2024 - February 2026). 12+ recurring formats across multiple venues. Average 2.4 events per week. More weekly programming than Per Scholas, LaunchCode, and Code for Philly combined.',
        evidence: 'Meetup.com event count: 217 past events. 51 upcoming at any time. Independently verifiable.',
        status: 'measured',
      },
      {
        id: 'participants',
        icon: Users,
        title: 'Participants Reached',
        metric: '3,562',
        detail: '3,562 Meetup members. Largest Code & Coffee chapter nationally (10% of 35,000+ national network). 4.7/5.0 satisfaction rating across 362 reviews. 988 LinkedIn followers. Pitch competition alone drew 277 RSVPs.',
        evidence: 'Meetup: 3,562 members (live count). LinkedIn: 988 followers. Rating: 4.7/5.0. All independently verifiable.',
        status: 'measured',
      },
      {
        id: 'skills-assessed',
        icon: BookOpen,
        title: 'Skills Assessed',
        metric: 'Not yet tracked',
        detail: 'No formal skill assessments implemented. LeetCode Wednesdays involve implicit skill measurement. Claude Code Saturdays involve hands-on skill building. 3 "leveled up" stories document qualitative skill growth.',
        evidence: 'Gap: No pre/post assessments. No completion certificates. No credential attainment. Identified as critical WIOA requirement.',
        status: 'gap',
      },
      {
        id: 'press',
        icon: Globe,
        title: 'Press & Visibility',
        metric: '5 features',
        detail: 'Technical.ly (Feb 2026): 3,500-member tech meetup feature. Tech Times (Feb 2026): Community-driven learning mission. International Business Times (Jan 2026): AI engineering profile. Technical.ly (Sept 2025): Top 10 meetup groups. Rolling Out (March 2025): Hottest tech events.',
        evidence: 'All articles published and accessible. Technical.ly is the primary Philadelphia tech media outlet.',
        status: 'measured',
      },
      {
        id: 'partnerships',
        icon: Building2,
        title: 'Partnerships Formed',
        metric: '12+',
        detail: '12 confirmed sponsors and partners. 3 community collaborators (Foundry, Blockspace, Data Philly). Institutional partners: Pennovation Center (UPenn), Ben Franklin Technology Partners. Tech partners: Google, Anthropic.',
        evidence: 'All sponsors documented on codephilly.com and in press coverage. Partnership level verified via event co-branding.',
        status: 'measured',
      },
    ],
  },
  outcomes: {
    label: 'Outcomes',
    color: '#4CAF50',
    description: 'Changes for participants (1-3 years)',
    items: [
      {
        id: 'jobs-placed',
        icon: Briefcase,
        title: 'Jobs Placed',
        metric: '4 documented',
        detail: 'Derek Meegan: Fastest-growing startup in San Francisco. Raphael Namberd: Hackathon 2nd place led to full-time job. Ikechukwu Anude: First internship led to career. Tony Siu: VC-backed startups in SF & LA.',
        evidence: 'All 4 cases documented with named testimonials and specific outcomes. Quotes published on website and in press.',
        status: 'measured',
      },
      {
        id: 'companies-started',
        icon: Lightbulb,
        title: 'Companies Started',
        metric: '4 documented',
        detail: 'Nolan Makatche: From solo builder to leading 3,000-engineer community. Oleh Savchuk: Prepin.ai using C&C as go-to-market strategy. Chris Crimi: Found co-founders at C&C. Christian Iosif: Maintained momentum on entrepreneurial ventures.',
        evidence: 'All 4 cases documented with named testimonials. Prepin.ai and Pennovation Center partnerships verifiable.',
        status: 'measured',
      },
      {
        id: 'salaries-increased',
        icon: TrendingUp,
        title: 'Salaries Increased',
        metric: 'Not yet tracked',
        detail: 'No pre/post salary data collected. Philadelphia average tech salary: $121,187. Resilient Coders reports salary tripling. Per Scholas: average $48K post-program. C&C members likely in $50K-$150K range but unverified.',
        evidence: 'Gap: No wage data. Required for WIOA Q2 median earnings indicator. Identified as critical tracking need.',
        status: 'gap',
      },
      {
        id: 'skills-gained',
        icon: Award,
        title: 'Skills Leveled Up',
        metric: '3 documented',
        detail: 'Drew Garraway: Strategy/design to building and validating ideas faster. Jason Cox: 15-year dev returning from sabbatical, caught up on AI. Jack Ciafardo: 2 years of growth, now hosts events at workplace.',
        evidence: 'All 3 documented with named testimonials and specific skill outcomes.',
        status: 'measured',
      },
      {
        id: 'network-growth',
        icon: Users,
        title: 'Professional Networks Expanded',
        metric: '3,562 connected',
        detail: 'Every success story explicitly cites networking as a primary driver. Chris Crimi: "met people I would consider founding companies with." Drew Garraway: "put me in a room with people who actually know what they are talking about."',
        evidence: '11 of 11 testimonials reference community connections as career-changing. 3,562 members cross-connected across 12+ event formats.',
        status: 'measured',
      },
    ],
  },
  impact: {
    label: 'Impact',
    color: '#CE93D8',
    description: 'Systemic change (3-5+ years)',
    items: [
      {
        id: 'economic-impact',
        icon: DollarSign,
        title: 'Economic Impact',
        metric: 'Projected $2M+',
        detail: 'Conservative estimate based on 4 job placements at Philadelphia average tech salary ($121,187): $484,748 in annual wages generated. Including 4 companies started and downstream effects (hiring, revenue), projected $2M+ in 3-year economic impact.',
        evidence: 'Calculation: 4 jobs x $121,187 avg salary = $484,748 direct wages. Company formation multiplier estimated at 3-5x per startup. Full economic impact model requires formal assessment.',
        status: 'projected',
      },
      {
        id: 'workforce-dev',
        icon: Target,
        title: 'Workforce Development',
        metric: 'Pipeline active',
        detail: 'Building the community talent pipeline for Philadelphia\'s $92B tech ecosystem. 3,562 members represent approximately 1.5% of the city\'s 235,000+ tech positions. Positioned as complementary feeder to Per Scholas, LaunchCode, and Year Up programs.',
        evidence: 'Philadelphia tech ecosystem: $92B value, 235K+ positions, #13 global startup ranking. C&C is the largest community-based tech org in the city.',
        status: 'projected',
      },
      {
        id: 'community-building',
        icon: Heart,
        title: 'Community Building',
        metric: 'Ecosystem anchor',
        detail: 'Established as the "third place" for Philadelphia\'s tech community. Bridges developers, founders, investors, and institutions. Only org that integrates community coding, AI training, and startup ecosystem in one platform. Tony Siu: "Philadelphia does more with less."',
        evidence: 'Press recognition (5 features). 12 institutional sponsors. Pennovation Center partnership (UPenn). National network connectivity (35K+ members, 26+ chapters).',
        status: 'active',
      },
      {
        id: 'diversity-equity',
        icon: Globe,
        title: 'Diversity & Equity',
        metric: 'Foundation laid',
        detail: 'Free programming removes financial barriers. Primary venue in LMI census tract (CRA-qualifying). Immigrant founder story. Programming accessible to career changers and non-traditional learners. Needs: demographic data collection to quantify diversity impact.',
        evidence: 'Turkish Brew located in LMI census tract near Temple University. All core events are free. No prerequisites for participation. Formal demographic tracking is a gap.',
        status: 'gap',
      },
      {
        id: 'innovation-ecosystem',
        icon: Lightbulb,
        title: 'Innovation Ecosystem',
        metric: '4 startups launched',
        detail: 'Contributing to Philadelphia\'s rise from #25 to #13 in global startup rankings. Pitch competition at Pennovation with institutional judges. Founder pipeline from idea to pitch to company. Demo Day (March 2026) continues ecosystem contribution.',
        evidence: 'Philadelphia: #13 globally (up 12 spots). $3.3B VC investment in 2024. C&C pitch competition: 277 RSVPs, 14 startups. 4 documented company formations.',
        status: 'projected',
      },
    ],
  },
};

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

function NodeCard({ item, columnColor, onClick, isSelected }) {
  const [hover, setHover] = useState(false);
  const Icon = item.icon;
  const statusBg = item.status === 'gap' ? 'rgba(244,67,54,0.08)' : item.status === 'projected' ? 'rgba(206,147,216,0.08)' : 'transparent';
  const statusBorder = item.status === 'gap' ? 'rgba(244,67,54,0.2)' : item.status === 'projected' ? 'rgba(206,147,216,0.2)' : C.border;

  return (
    <div
      onClick={() => onClick(item)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: isSelected ? `${columnColor}10` : statusBg || C.bgCard,
        border: `1px solid ${isSelected ? columnColor : hover ? `${columnColor}60` : statusBorder}`,
        borderRadius: 12, padding: 16, cursor: 'pointer',
        transition: 'all 0.3s ease',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hover ? `0 6px 20px rgba(0,0,0,0.2)` : 'none',
        marginBottom: 10,
      }}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
          background: `${columnColor}15`, border: `1px solid ${columnColor}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={columnColor} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{item.title}</div>
          <div style={{
            fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700,
            color: item.status === 'gap' ? C.error : columnColor,
          }}>
            {item.metric}
          </div>
        </div>
        <ChevronRight size={14} color={C.textFaint} style={{ flexShrink: 0, marginTop: 4 }} />
      </div>
    </div>
  );
}

function NodeDetail({ item, columnColor, onClose }) {
  if (!item) return null;
  const Icon = item.icon;
  const statusLabel = item.status === 'active' ? 'Active' : item.status === 'measured' ? 'Measured' : item.status === 'gap' ? 'Needs Development' : 'Projected';
  const statusColor = item.status === 'active' ? C.success : item.status === 'measured' ? C.accent : item.status === 'gap' ? C.error : '#CE93D8';

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(20px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      padding: 20,
    }} onClick={onClose}>
      <div
        style={{
          background: C.bg, border: `1px solid ${C.border}`, borderRadius: 20,
          maxWidth: 640, width: '100%', padding: 'clamp(24px, 4vw, 40px)',
          maxHeight: '90vh', overflow: 'auto',
          animation: 'slideUp 0.35s ease',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: `${columnColor}15`, border: `1px solid ${columnColor}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={24} color={columnColor} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, fontStyle: 'italic', margin: 0 }}>
                {item.title}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                <div style={{
                  fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: columnColor,
                }}>
                  {item.metric}
                </div>
                <span style={{
                  fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 1.5,
                  textTransform: 'uppercase', color: statusColor, fontWeight: 700,
                  padding: '2px 8px', borderRadius: 100,
                  background: `${statusColor}15`, border: `1px solid ${statusColor}30`,
                }}>
                  {statusLabel}
                </span>
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: `1px solid ${C.border}`, borderRadius: 100,
            color: C.textMuted, width: 36, height: 36, display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer',
          }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 10 }}>
            Detail
          </div>
          <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7, margin: 0 }}>{item.detail}</p>
        </div>

        <div style={{
          background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16,
        }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: item.status === 'gap' ? C.error : C.success, marginBottom: 10 }}>
            {item.status === 'gap' ? 'Gap -- Evidence Needed' : 'Evidence & Sources'}
          </div>
          <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>{item.evidence}</p>
        </div>
      </div>
    </div>
  );
}

export default function LogicModelVisualizer() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedColumnColor, setSelectedColumnColor] = useState(null);
  const [navVisible, setNavVisible] = useState(false);
  const [activeColumn, setActiveColumn] = useState(null);

  useEffect(() => {
    const handleScroll = () => setNavVisible(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const wrap = { maxWidth: 1400, margin: '0 auto', padding: '0 24px' };
  const narrowWrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  const columnKeys = Object.keys(COLUMNS);
  const allItems = columnKeys.flatMap(key => COLUMNS[key].items);
  const activeCount = allItems.filter(i => i.status === 'active' || i.status === 'measured').length;
  const gapCount = allItems.filter(i => i.status === 'gap').length;
  const projectedCount = allItems.filter(i => i.status === 'projected').length;

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', overflowX: 'hidden' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <style>{`
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 1024px) {
          .logic-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .logic-grid { grid-template-columns: 1fr !important; }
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
        <div style={{ ...narrowWrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontStyle: 'italic' }}>
            Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
          </div>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, letterSpacing: 2, textTransform: 'uppercase' }}>
            Program Logic Model
          </span>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
        padding: '120px 24px 60px',
      }}>
        <div style={narrowWrap}>
          <SectionLabel>Program Logic Model -- Grant Application Essential</SectionLabel>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: 400, fontStyle: 'italic', lineHeight: 1.08, marginBottom: 24, maxWidth: 800,
          }}>
            From inputs to <span style={{ color: C.accent }}>impact</span>
          </h1>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 680, lineHeight: 1.7, marginBottom: 40 }}>
            This interactive logic model maps how Code & Coffee Philadelphia transforms resources into community,
            workforce, and economic outcomes. Click any node to see detail, evidence, and data sources.
            Essential for grant applications (William Penn, NSF ExLENT, WIOA, CRA proposals).
          </p>

          {/* Flow Diagram Overview */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
            {columnKeys.map((key, i) => (
              <React.Fragment key={key}>
                <div style={{
                  padding: '10px 20px', borderRadius: 10,
                  background: `${COLUMNS[key].color}10`, border: `1px solid ${COLUMNS[key].color}30`,
                  fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700,
                  color: COLUMNS[key].color, letterSpacing: 1,
                }}>
                  {COLUMNS[key].label}
                  <span style={{ fontSize: 10, marginLeft: 6, opacity: 0.7 }}>({COLUMNS[key].items.length})</span>
                </div>
                {i < columnKeys.length - 1 && (
                  <ArrowRight size={18} color={C.textFaint} />
                )}
              </React.Fragment>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {[
              { count: activeCount, label: 'Active/Measured', color: C.success },
              { count: gapCount, label: 'Gaps to Fill', color: C.error },
              { count: projectedCount, label: 'Projected', color: '#CE93D8' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 10, height: 10, borderRadius: 3,
                  background: s.color,
                }} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: C.textMuted }}>
                  <span style={{ fontWeight: 700, color: s.color }}>{s.count}</span> {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logic Model Grid */}
      <Section id="model">
        <div style={wrap}>
          <div className="logic-grid" style={{
            display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16,
          }}>
            {columnKeys.map((key) => {
              const col = COLUMNS[key];
              return (
                <div key={key}>
                  {/* Column Header */}
                  <div style={{
                    background: `${col.color}10`, border: `1px solid ${col.color}25`,
                    borderRadius: 14, padding: 20, marginBottom: 12, textAlign: 'center',
                  }}>
                    <div style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700,
                      letterSpacing: 3, textTransform: 'uppercase', color: col.color, marginBottom: 6,
                    }}>
                      {col.label}
                    </div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.4 }}>{col.description}</div>
                  </div>

                  {/* Connector Arrow */}
                  {key !== 'impact' && (
                    <div style={{ textAlign: 'center', marginBottom: 12 }}>
                      <ChevronDown size={16} color={C.textFaint} />
                    </div>
                  )}

                  {/* Items */}
                  {col.items.map((item) => (
                    <NodeCard
                      key={item.id}
                      item={item}
                      columnColor={col.color}
                      onClick={(node) => {
                        setSelectedNode(node);
                        setSelectedColumnColor(col.color);
                      }}
                      isSelected={selectedNode?.id === item.id}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Summary Statistics */}
      <Section id="summary">
        <div style={narrowWrap}>
          <SectionLabel>Model Summary</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 32 }}>
            Evidence <span style={{ color: C.accent }}>at a glance</span>
          </h2>
          <div style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.06) 0%, ${C.bgCard} 70%)`,
            border: `1px solid ${C.borderHover}`, borderRadius: 20,
            padding: 'clamp(28px, 4vw, 48px)',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 24, marginBottom: 32 }}>
              {[
                { value: '5', label: 'Inputs', sub: 'Resources invested', color: '#64B5F6' },
                { value: '5', label: 'Activities', sub: '12+ event formats', color: C.accent },
                { value: '5', label: 'Outputs', sub: '217 events, 3,562 members', color: '#FF9800' },
                { value: '5', label: 'Outcomes', sub: '11 documented', color: '#4CAF50' },
                { value: '5', label: 'Impacts', sub: 'Projected $2M+', color: '#CE93D8' },
              ].map((col, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: col.color }}>{col.value}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{col.label}</div>
                  <div style={{ fontSize: 11, color: C.textMuted }}>{col.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 24 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.error, marginBottom: 16 }}>
                Critical Gaps for Grant Readiness
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
                {[
                  { gap: 'Formal Curriculum', impact: 'Required for ETPL, WIOA, all workforce grants', column: 'Inputs' },
                  { gap: 'Skill Assessments', impact: 'Required for WIOA measurable skill gains indicator', column: 'Outputs' },
                  { gap: 'Salary/Wage Data', impact: 'Required for WIOA Q2 median earnings indicator', column: 'Outcomes' },
                  { gap: 'Demographic Data', impact: 'Required for PHL Most Diverse Tech Hub, CRA', column: 'Impact' },
                ].map((g, i) => (
                  <div key={i} style={{
                    display: 'flex', gap: 12, padding: 14, background: 'rgba(244,67,54,0.04)',
                    border: '1px solid rgba(244,67,54,0.15)', borderRadius: 10, alignItems: 'flex-start',
                  }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%', background: C.error,
                      flexShrink: 0, marginTop: 5,
                    }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{g.gap}</div>
                      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.4 }}>{g.impact}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Grant Application Context */}
      <Section id="context">
        <div style={narrowWrap}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 20, padding: 'clamp(28px, 4vw, 48px)' }}>
            <SectionLabel>Logic Model in Grant Applications</SectionLabel>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
              How to use this model
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
              {[
                { grant: 'William Penn Foundation', use: 'Use Inputs-to-Outcomes chain to demonstrate "enterprise digital solutions" training pathway. Emphasize AI-forward positioning and Anthropic/Google partnerships.', relevance: 'HIGH' },
                { grant: 'NSF ExLENT', use: 'Present full 5-column model as research framework. Cross-sector partnership (industry + community + education) is the core requirement. Emphasize emerging technology focus.', relevance: 'HIGH' },
                { grant: 'WIOA / ETPL', use: 'Focus on Outputs-to-Outcomes measurement. Map to 6 WIOA primary indicators. Demonstrate pathway from activities to employment outcomes.', relevance: 'CRITICAL' },
                { grant: 'CRA Bank Proposals', use: 'Emphasize Inputs (LMI venue, free programming) to Impact (workforce development, economic impact). CRA officers need clear community development logic.', relevance: 'HIGH' },
                { grant: 'PHL Most Diverse Tech Hub', use: 'Highlight community scale (3,562 members), startup integration, and diversity/equity impact. City reviewers want ecosystem-level thinking.', relevance: 'HIGH' },
                { grant: 'Sponsor ROI Reports', use: 'Use Activities-to-Impact chain to demonstrate sponsor value. Quantify reach (3,562 members, 217 events) and outcomes (11 career impacts).', relevance: 'MEDIUM' },
              ].map((item, i) => (
                <div key={i} style={{ padding: 20, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.grant}</div>
                    <span style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 1,
                      textTransform: 'uppercase', fontWeight: 700,
                      color: item.relevance === 'CRITICAL' ? C.error : item.relevance === 'HIGH' ? C.accent : C.textMuted,
                    }}>
                      {item.relevance}
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, margin: 0 }}>{item.use}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <section style={{ padding: '40px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={narrowWrap}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic', marginBottom: 4 }}>
                Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
              </div>
              <div style={{ fontSize: 12, color: C.textFaint }}>
                Program Logic Model -- Essential for Grant Applications
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 1 }}>
              All data from organizational records -- February 2026
            </div>
          </div>
        </div>
      </section>

      {/* Node Detail Overlay */}
      {selectedNode && (
        <NodeDetail
          item={selectedNode}
          columnColor={selectedColumnColor}
          onClose={() => { setSelectedNode(null); setSelectedColumnColor(null); }}
        />
      )}
    </div>
  );
}
