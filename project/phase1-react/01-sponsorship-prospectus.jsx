import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Zap, ArrowRight, TrendingUp, Monitor, Mic, BookOpen, Coffee, Code, Brain, Laptop, Building2 } from 'lucide-react';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50',
};

const sponsorsList = [
  { name: 'Google', type: 'Tech/Event' },
  { name: 'Anthropic', type: 'Tech/Event' },
  { name: 'Pinecone', type: 'Tech/Event' },
  { name: 'Ben Franklin Technology Partners', type: 'Investment' },
  { name: 'Pennovation Center (UPenn)', type: 'Venue' },
  { name: 'The Turkish Brew', type: 'Venue' },
  { name: 'Ionos', type: 'Tech' },
  { name: 'Pilot.com', type: 'Fintech' },
  { name: 'SaaS Talent', type: 'Recruiting' },
  { name: 'One Six One Ventures', type: 'VC' },
  { name: 'Brio', type: 'Tech' },
  { name: 'Long View Partners', type: 'Finance' },
];

const eventFormats = [
  { name: 'The OG Code & Coffee Meetup', desc: 'Saturdays 1pm at Turkish Brew', icon: Coffee, tag: 'Weekly' },
  { name: 'Claude Code Saturdays', desc: 'Hands-on AI coding with Anthropic', icon: Brain, tag: 'Weekly' },
  { name: 'Coding on Localhost', desc: 'Sundays at Localhost game lounge', icon: Laptop, tag: 'Weekly' },
  { name: 'LeetCode Wednesdays', desc: 'Biweekly coding challenges', icon: Code, tag: 'Biweekly' },
  { name: 'Diffusion Paper Reading Group', desc: 'ML/AI paper discussions on Discord', icon: BookOpen, tag: 'Weekly' },
  { name: 'AI Paper Discussion Sessions', desc: 'Deep-dives into AI research', icon: Brain, tag: 'Biweekly' },
  { name: 'Debug & Decaf', desc: 'Late-evening at Char & Stave Cafe', icon: Coffee, tag: 'Recurring' },
  { name: 'HackerHouse Coding Night', desc: 'Coding at Foundry startup hub', icon: Monitor, tag: 'Recurring' },
  { name: 'Founder Friday Coworking', desc: 'All-day at Pennovation Center', icon: Building2, tag: 'Weekly' },
  { name: 'Philly Founder Pitch Competition', desc: '277 RSVPs, 14 startups pitched', icon: Mic, tag: 'Special' },
  { name: 'Founder Demo Day', desc: 'Startup showcases at Pennovation', icon: Zap, tag: 'Special' },
  { name: 'Data Science Talks', desc: 'Online presentations and panels', icon: TrendingUp, tag: 'Recurring' },
];

const successStories = [
  { name: 'Derek Meegan', tag: 'Career Transformation', quote: 'Code and Coffee Philadelphia is responsible for transforming my career. When I joined, I wanted to land a job in tech. Today, I work in one of the fastest growing startups in San Francisco.', category: 'landed' },
  { name: 'Raphael Namberd', tag: 'Hackathon to Hired', quote: 'Competing in a hackathon with fellow members, where we placed second, ultimately helped me land a full-time job.', category: 'landed' },
  { name: 'Ikechukwu Anude', tag: 'First Job', quote: 'I owe a lot of my career to Code & Coffee meetups. They helped me get my first internship, which led to my first job.', category: 'landed' },
  { name: 'Nolan Makatche', tag: 'Community Builder', quote: 'Code and Coffee took me from a basement solo builder to leading a community of 3,000 engineers.', category: 'built' },
  { name: 'Oleh Savchuk', tag: 'Startup Founder', quote: 'Events like their pitch competitions have given me real opportunities to test my ideas and build relationships that directly impact my business development.', category: 'built' },
  { name: 'Christian Iosif', tag: 'Venture Builder', quote: 'Code & Coffee is the only community that provides a space to sit down in an intimate space, with our laptops out, and share what we are working on.', category: 'built' },
  { name: 'Drew Garraway', tag: 'Skills Leveled Up', quote: 'Being around builders changed how I think about tradeoffs and what is worth building. People care about the build, not the posturing.', category: 'leveled' },
  { name: 'Jason Cox', tag: 'Career Comeback', quote: 'AI training, job hunting help, and entrepreneurial funding resources are something that the current tech scene is missing.', category: 'leveled' },
];

const tierData = [
  {
    name: 'Community', price: '$1,000', period: '/quarter', color: C.textMuted,
    features: [
      'Logo on event signage and website',
      'Meetup group sponsor listing',
      'Social media mention (1x/month)',
      'Access to talent matchboard',
      '1 branded event supply (stickers, swag)',
    ],
    impressions: '15,000+',
    events: '12+',
  },
  {
    name: 'Growth', price: '$2,500', period: '/quarter', color: '#C0C0C0',
    features: [
      'Everything in Community, plus:',
      'Speaking slot at 1 event per quarter',
      'Social media features (2x/month)',
      'Logo on all printed/digital materials',
      'Quarterly impact report with your branding',
      'Priority talent matchboard access',
    ],
    impressions: '40,000+',
    events: '24+',
    popular: false,
  },
  {
    name: 'Accelerator', price: '$5,000', period: '/quarter', color: C.accent,
    features: [
      'Everything in Growth, plus:',
      'Named sponsor of 1 event series per quarter',
      'Dedicated social media campaign (4x/month)',
      'Speaking slot or workshop hosting (2x/quarter)',
      'Press mention inclusion',
      'Access to founder/startup pipeline',
      'Custom impact metrics dashboard',
    ],
    impressions: '85,000+',
    events: '48+',
    popular: true,
  },
  {
    name: 'Presenting', price: '$10,000', period: '/quarter', color: '#FFD700',
    features: [
      'Everything in Accelerator, plus:',
      'Title sponsor of pitch competition or demo day',
      'Exclusive workshop series (your tools/products)',
      'Direct CRA compliance reporting (for banks)',
      'Press release co-authorship',
      'Dedicated recruiter access to 3,500+ members',
      'Board advisory seat (annual commitment)',
      'Custom content + co-branded events',
    ],
    impressions: '200,000+',
    events: 'All',
  },
];

const pressFeatures = [
  { outlet: 'Technical.ly', date: 'Feb 2026', title: '3,500-member tech meetup feature' },
  { outlet: 'Tech Times', date: 'Feb 2026', title: 'Community-driven learning mission' },
  { outlet: 'International Business Times', date: 'Jan 2026', title: 'AI engineering profile' },
  { outlet: 'Technical.ly', date: 'Sept 2025', title: 'Top 10 tech meetup groups' },
  { outlet: 'Rolling Out', date: 'March 2025', title: 'Hottest tech events in 2025' },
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
  const [ref, inView] = useInView(0.08);
  return (
    <section
      ref={ref}
      id={id}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        padding: '80px 0',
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

function PrimaryButton({ children, onClick, style = {} }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? C.accentDark : C.accent,
        color: C.bg,
        border: 'none',
        borderRadius: 100,
        padding: '16px 36px',
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: 13,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hover ? `0 8px 30px rgba(232,145,58,0.3)` : 'none',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function ProgressCard() {
  const [ref, inView] = useInView(0.3);
  const profiles = [
    { label: 'Software Engineers & Developers', pct: 45 },
    { label: 'Startup Founders & Entrepreneurs', pct: 25 },
    { label: 'Data Scientists & ML Engineers', pct: 15 },
    { label: 'Designers, PMs & Career Changers', pct: 15 },
  ];
  return (
    <div ref={ref}>
      <Card>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, color: C.accent, textTransform: 'uppercase', marginBottom: 20 }}>Member Profile</div>
        {profiles.map((item, i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>{item.label}</span>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700, color: C.accent }}>{item.pct}%</span>
            </div>
            <div style={{ height: 4, background: C.border, borderRadius: 2, overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: inView ? `${item.pct}%` : '0%',
                background: `linear-gradient(90deg, ${C.accent}, ${C.accentDark})`,
                borderRadius: 2,
                transition: `width 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s`,
              }} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function SecondaryButton({ children, onClick, style = {} }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? 'rgba(245,240,235,0.06)' : 'transparent',
        border: `1px solid ${hover ? 'rgba(245,240,235,0.25)' : 'rgba(245,240,235,0.12)'}`,
        color: hover ? C.text : 'rgba(245,240,235,0.5)',
        borderRadius: 100,
        padding: '16px 36px',
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 600,
        fontSize: 13,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function Card({ children, style = {}, hoverEffect = true }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => hoverEffect && setHover(true)}
      onMouseLeave={() => hoverEffect && setHover(false)}
      style={{
        background: C.bgCard,
        border: `1px solid ${hover ? C.borderHover : C.border}`,
        borderRadius: 14,
        padding: 28,
        transition: 'all 0.35s ease',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hover ? `0 12px 40px rgba(0,0,0,0.3)` : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function PressItem({ outlet, date }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, cursor: 'default',
        transition: 'all 0.3s ease',
        opacity: hover ? 1 : 0.7,
      }}
    >
      <div style={{
        fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 16, fontStyle: 'italic',
        color: hover ? C.accent : C.textMuted, transition: 'color 0.3s ease',
      }}>
        {outlet}
      </div>
      <span style={{ width: 1, height: 16, background: C.border }} />
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>
        {date}
      </span>
    </div>
  );
}

export default function SponsorshipProspectus() {
  const [activeStory, setActiveStory] = useState(0);
  const [tierView, setTierView] = useState('annual');
  const [navVisible, setNavVisible] = useState(false);
  const [storyFilter, setStoryFilter] = useState('all');

  const filteredStories = storyFilter === 'all'
    ? successStories
    : successStories.filter(s => s.category === storyFilter);

  useEffect(() => {
    setActiveStory(0);
  }, [storyFilter]);

  useEffect(() => {
    if (filteredStories.length === 0) return;
    const timer = setInterval(() => {
      setActiveStory(prev => (prev + 1) % filteredStories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [filteredStories.length]);

  useEffect(() => {
    const handleScroll = () => setNavVisible(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', overflowX: 'hidden' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      {/* Top accent bar */}
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200 }} />

      {/* Sticky Nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: navVisible ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: navVisible ? 'blur(20px)' : 'none',
        borderBottom: navVisible ? `1px solid ${C.border}` : 'none',
        padding: '16px 24px',
        transition: 'all 0.4s ease',
      }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, fontStyle: 'italic' }}>
            Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, letterSpacing: 2, textTransform: 'uppercase', marginRight: 12 }}>
              Partnership Prospectus 2026
            </span>
            <PrimaryButton style={{ padding: '10px 24px', fontSize: 11 }}>Request Details</PrimaryButton>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)`,
        padding: '120px 24px 80px',
      }}>
        <div style={wrap}>
          <SectionLabel>Partnership Prospectus 2026</SectionLabel>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(42px, 7vw, 80px)',
            fontWeight: 400,
            fontStyle: 'italic',
            lineHeight: 1.05,
            marginBottom: 32,
            maxWidth: 900,
          }}>
            Partner with Philadelphia's<br />
            <span style={{ color: C.accent }}>fastest-growing</span> tech community
          </h1>
          <p style={{ fontSize: 18, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 48 }}>
            Code & Coffee Philadelphia connects 3,500+ developers, designers, and founders through
            12+ weekly event formats -- more programming than any other tech meetup in the city.
            We are the community layer of Philadelphia's $92 billion tech ecosystem.
          </p>

          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', marginBottom: 56 }}>
            {[
              { num: 3500, suffix: '+', label: 'Community Members' },
              { num: 204, suffix: '+', label: 'Events Hosted' },
              { num: 12, suffix: '', label: 'Active Sponsors' },
              { num: 5, suffix: '', label: 'Press Features' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, color: C.accent }}>
                  <AnimatedCounter end={s.num} suffix={s.suffix} />
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: C.textMuted, marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <PrimaryButton>Request Partnership Details <ChevronRight size={16} style={{ marginLeft: 8, verticalAlign: 'middle' }} /></PrimaryButton>
            <SecondaryButton>View ROI Calculator</SecondaryButton>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, animation: 'fadeInBounce 2s ease infinite' }}>
          <style>{`
            @keyframes fadeInBounce {
              0%, 100% { opacity: 0.4; transform: translateY(0); }
              50% { opacity: 1; transform: translateY(6px); }
            }
          `}</style>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: C.textFaint }}>Scroll to explore</span>
          <div style={{ width: 1, height: 40, background: `linear-gradient(${C.textFaint}, transparent)` }} />
        </div>
      </section>

      {/* PHILLY ECOSYSTEM */}
      <Section id="ecosystem">
        <div style={wrap}>
          <SectionLabel>The Opportunity</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: 'italic', marginBottom: 16 }}>
            Philadelphia's $92B tech ecosystem
          </h2>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 48 }}>
            Philadelphia is ranked #13 globally for startup ecosystems, up 12 spots in two years. The city attracted
            $3.3B in VC investment in 2024 alone, with $576M flowing to AI startups. Code & Coffee sits at the center.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {[
              { value: '$92B', label: 'Tech Ecosystem Value', sub: 'Source: Startup Genome 2024' },
              { value: '235K+', label: 'Tech Positions', sub: '18th largest US market' },
              { value: '$121K', label: 'Average Tech Salary', sub: '11.8% increase since 2022' },
              { value: '#13', label: 'Global Startup Ranking', sub: 'Up 12 spots in 2 years' },
              { value: '$3.3B', label: '2024 VC Investment', sub: '37.5% year-over-year increase' },
              { value: '$576M', label: 'AI Startup Funding', sub: 'AI equity funding in 2024' },
            ].map((item, i) => (
              <Card key={i}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: C.accent, marginBottom: 8 }}>
                  {item.value}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
                  {item.label}
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>
                  {item.sub}
                </div>
              </Card>
            ))}
          </div>
          <div style={{ marginTop: 40, padding: 24, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, color: C.accent, textTransform: 'uppercase', marginBottom: 12 }}>
              Major Employers in Philadelphia
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              {['Comcast/NBCUniversal (HQ)', 'Susquehanna International Group', 'Vanguard', 'Capital One', 'SAP America', 'Independence Blue Cross', 'GSK', 'Bentley Systems'].map((name, i) => (
                <span key={i} style={{
                  padding: '8px 16px', borderRadius: 100, border: `1px solid ${C.border}`,
                  fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.textMuted,
                }}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* COMMUNITY DEMOGRAPHICS */}
      <Section id="community">
        <div style={wrap}>
          <SectionLabel>Our Community</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: 'italic', marginBottom: 16 }}>
            3,500+ engaged tech professionals
          </h2>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 48 }}>
            Our members are active developers, designers, founders, and career changers. They come weekly, they build real projects,
            and they make career decisions based on community recommendations.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            <ProgressCard />
            <Card>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, color: C.accent, textTransform: 'uppercase', marginBottom: 20 }}>Engagement Metrics</div>
              {[
                { stat: '4.7/5.0', label: 'Average event rating across 362 reviews' },
                { stat: '~51', label: 'Upcoming events at any given time' },
                { stat: '12+', label: 'Recurring event formats per week/month' },
                { stat: '12', label: 'Active volunteer organizers and hosts' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 18 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: C.accent, minWidth: 60 }}>{item.stat}</div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5, paddingTop: 4 }}>{item.label}</div>
                </div>
              ))}
            </Card>
            <Card>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, color: C.accent, textTransform: 'uppercase', marginBottom: 20 }}>Network Reach</div>
              {[
                { stat: '3,500+', label: 'Meetup members (largest chapter nationally)' },
                { stat: '988', label: 'LinkedIn professional followers' },
                { stat: '35,000+', label: 'National Code & Coffee network' },
                { stat: '26+', label: 'Chapters across the United States' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 18 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: C.accent, minWidth: 80 }}>{item.stat}</div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5, paddingTop: 4 }}>{item.label}</div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </Section>

      {/* EVENT FORMATS */}
      <Section id="events">
        <div style={wrap}>
          <SectionLabel>Event Programming</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: 'italic', marginBottom: 16 }}>
            12+ event formats, every week
          </h2>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 48 }}>
            More weekly programming than Per Scholas, LaunchCode, and Code for Philly combined.
            Every format is a sponsorship opportunity with a distinct audience.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 16 }}>
            {eventFormats.map((ev, i) => {
              const Icon = ev.icon;
              return (
                <Card key={i} style={{ padding: 22, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: C.accentGlow, border: `1px solid ${C.borderHover}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Icon size={18} color={C.accent} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{ev.name}</div>
                      <span style={{
                        fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: 'uppercase',
                        color: C.accent, background: C.accentGlow, padding: '3px 8px', borderRadius: 100, whiteSpace: 'nowrap',
                      }}>{ev.tag}</span>
                    </div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{ev.desc}</div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </Section>

      {/* SUCCESS STORIES CAROUSEL */}
      <Section id="stories">
        <div style={wrap}>
          <SectionLabel>Impact Stories</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: 'italic', marginBottom: 48 }}>
            Real careers, real companies,<br />
            <span style={{ color: C.accent }}>real outcomes</span>
          </h2>

          <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
            {[
              { label: 'All', value: 'all' },
              { label: 'Jobs Landed', value: 'landed' },
              { label: 'Companies Built', value: 'built' },
              { label: 'Skills Leveled', value: 'leveled' },
            ].map((cat) => (
              <button
                key={cat.value}
                onClick={() => setStoryFilter(cat.value)}
                style={{
                  background: storyFilter === cat.value ? C.accent : 'transparent',
                  color: storyFilter === cat.value ? C.bg : C.textMuted,
                  border: `1px solid ${storyFilter === cat.value ? C.accent : C.border}`,
                  borderRadius: 100, padding: '8px 20px',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 14 }}>
            {filteredStories.map((story, i) => (
              <div key={story.name} style={{
                opacity: i === activeStory ? 1 : 0,
                position: i === activeStory ? 'relative' : 'absolute',
                top: 0, left: 0, right: 0,
                transition: 'opacity 0.6s ease',
                pointerEvents: i === activeStory ? 'auto' : 'none',
              }}>
                <Card style={{ padding: 'clamp(28px, 4vw, 48px)' }} hoverEffect={false}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 20 }}>
                    <span style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase',
                      color: C.accent, background: C.accentGlow, padding: '4px 12px', borderRadius: 100,
                    }}>
                      {story.category === 'landed' ? 'Job Landed' : story.category === 'built' ? 'Company Built' : 'Skills Leveled'}
                    </span>
                  </div>
                  <p style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: 'clamp(20px, 3vw, 28px)',
                    fontStyle: 'italic',
                    lineHeight: 1.5,
                    marginBottom: 24,
                    color: C.text,
                  }}>
                    "{story.quote}"
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600 }}>{story.name}</div>
                      <div style={{ fontSize: 13, color: C.textMuted }}>{story.tag}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {filteredStories.map((_, j) => (
                        <button
                          key={j}
                          onClick={() => setActiveStory(j)}
                          style={{
                            width: j === activeStory ? 24 : 8, height: 8, borderRadius: 4,
                            background: j === activeStory ? C.accent : C.border,
                            border: 'none', cursor: 'pointer', transition: 'all 0.3s ease', padding: 0,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginTop: 32 }}>
            {[
              { num: '4', label: 'Members landed tech jobs' },
              { num: '4', label: 'Companies founded' },
              { num: '3', label: 'Careers leveled up' },
              { num: '11', label: 'Documented success stories' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: 20 }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: C.accent }}>{s.num}</div>
                <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SPONSORSHIP TIERS */}
      <Section id="tiers">
        <div style={wrap}>
          <SectionLabel>Sponsorship Tiers</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: 'italic', marginBottom: 16 }}>
            Four ways to <span style={{ color: C.accent }}>partner</span>
          </h2>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 32 }}>
            Every tier includes quarterly impact reports, brand visibility across our community, and direct access
            to Philadelphia's most engaged tech talent pipeline.
          </p>

          <div style={{ display: 'flex', gap: 8, marginBottom: 40 }}>
            {['quarterly', 'annual'].map(v => (
              <button
                key={v}
                onClick={() => setTierView(v)}
                style={{
                  background: tierView === v ? C.accent : 'transparent',
                  color: tierView === v ? C.bg : C.textMuted,
                  border: `1px solid ${tierView === v ? C.accent : C.border}`,
                  borderRadius: 100, padding: '10px 24px',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  textTransform: 'uppercase', letterSpacing: 1, transition: 'all 0.3s ease',
                }}
              >
                {v === 'quarterly' ? 'Per Quarter' : 'Annual (Save 15%)'}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 20 }}>
            {tierData.map((tier, i) => {
              const priceNum = parseInt(tier.price.replace(/[$,]/g, ''));
              const annualPrice = tierView === 'annual' ? Math.round(priceNum * 4 * 0.85) : priceNum;
              const displayPrice = tierView === 'annual' ? `$${annualPrice.toLocaleString()}` : tier.price;
              const displayPeriod = tierView === 'annual' ? '/year' : tier.period;

              return (
                <Card
                  key={i}
                  style={{
                    position: 'relative',
                    border: tier.popular ? `2px solid ${C.accent}` : `1px solid ${C.border}`,
                    padding: 0,
                    overflow: 'hidden',
                  }}
                >
                  {tier.popular && (
                    <div style={{
                      background: C.accent, color: C.bg, textAlign: 'center', padding: '6px 0',
                      fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700,
                    }}>
                      Most Popular
                    </div>
                  )}
                  <div style={{ padding: 28 }}>
                    <div style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3,
                      textTransform: 'uppercase', color: tier.color, marginBottom: 12,
                    }}>
                      {tier.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700 }}>
                        {displayPrice}
                      </span>
                      <span style={{ fontSize: 14, color: C.textMuted }}>{displayPeriod}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 16, marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${C.border}` }}>
                      <div>
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: C.accent }}>{tier.impressions}</div>
                        <div style={{ fontSize: 10, color: C.textFaint, textTransform: 'uppercase', letterSpacing: 1 }}>Impressions</div>
                      </div>
                      <div>
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: C.accent }}>{tier.events}</div>
                        <div style={{ fontSize: 10, color: C.textFaint, textTransform: 'uppercase', letterSpacing: 1 }}>Events</div>
                      </div>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {tier.features.map((f, j) => (
                        <li key={j} style={{
                          fontSize: 13, color: C.textMuted, lineHeight: 1.6, marginBottom: 8,
                          paddingLeft: 20, position: 'relative',
                        }}>
                          <span style={{ position: 'absolute', left: 0, color: C.accent }}>+</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <PrimaryButton style={{
                      width: '100%', marginTop: 24, padding: '14px 24px',
                      background: tier.popular ? C.accent : 'transparent',
                      color: tier.popular ? C.bg : C.textMuted,
                      border: tier.popular ? 'none' : `1px solid ${C.border}`,
                    }}>
                      Get Started <ArrowRight size={14} style={{ marginLeft: 8, verticalAlign: 'middle' }} />
                    </PrimaryButton>
                  </div>
                </Card>
              );
            })}
          </div>
          <p style={{ textAlign: 'center', fontSize: 13, color: C.textFaint, marginTop: 24 }}>
            CRA-qualifying bank partnerships available at $20K-$50K/year with dedicated compliance reporting.
            <br />Contact us for custom enterprise and multi-year partnership structures.
          </p>
        </div>
      </Section>

      {/* CURRENT SPONSORS */}
      <Section id="sponsors">
        <div style={wrap}>
          <SectionLabel>Current Partners</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: 'italic', marginBottom: 16 }}>
            Trusted by <span style={{ color: C.accent }}>12 organizations</span>
          </h2>
          <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 48 }}>
            From Google and Anthropic to Philadelphia's leading VC firms and institutional partners.
            No other all-volunteer tech meetup in Philadelphia has this caliber of sponsor roster.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
            {sponsorsList.map((sp, i) => (
              <Card key={i} style={{ padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{sp.name}</div>
                  <span style={{
                    fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2,
                    textTransform: 'uppercase', color: C.textFaint,
                  }}>{sp.type}</span>
                </div>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, background: C.accentGlow,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: C.accent,
                }}>
                  {sp.name.charAt(0)}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section id="cta">
        <div style={wrap}>
          <div style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.12) 0%, ${C.bgCard} 70%)`,
            border: `1px solid ${C.borderHover}`,
            borderRadius: 20,
            padding: 'clamp(40px, 6vw, 80px)',
            textAlign: 'center',
          }}>
            <SectionLabel>Let's Build Together</SectionLabel>
            <h2 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontStyle: 'italic',
              marginBottom: 20,
            }}>
              Request partnership details
            </h2>
            <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 560, margin: '0 auto 24px', lineHeight: 1.7 }}>
              Get the full prospectus, schedule a call with our partnerships team,
              or explore our ROI Calculator to see projected impact for your organization.
            </p>
            <p style={{ fontSize: 14, color: C.accent, maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.6 }}>
              Q2 2026 sponsorship slots are filling -- we are limiting each tier to ensure
              meaningful visibility for every partner. Contact us to reserve your position.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <PrimaryButton>
                Request Partnership Details <ArrowRight size={16} style={{ marginLeft: 8, verticalAlign: 'middle' }} />
              </PrimaryButton>
              <SecondaryButton>Open ROI Calculator</SecondaryButton>
            </div>
          </div>
        </div>
      </Section>

      {/* PRESS FOOTER */}
      <section style={{ padding: '60px 0 40px', borderTop: `1px solid ${C.border}` }}>
        <div style={wrap}>
          <SectionLabel>Press & Media</SectionLabel>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 20, marginBottom: 40 }}>
            {pressFeatures.map((p, i) => (
              <PressItem key={i} outlet={p.outlet} date={p.date} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, paddingTop: 24, borderTop: `1px solid ${C.border}` }}>
            <div>
              <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic', marginBottom: 4 }}>
                Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
              </div>
              <div style={{ fontSize: 12, color: C.textFaint }}>
                Fiscally sponsored by The Hack Foundation (EIN 81-2908499)
              </div>
            </div>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              {['codephilly.com', 'phillycodes.rsvp', '@philly_codes'].map((link, i) => (
                <span key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, letterSpacing: 1 }}>
                  {link}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}