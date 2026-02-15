import React, { useState, useEffect, useRef } from 'react';
import {
  Users, Calendar, Briefcase, Building2, Star, Heart,
  Newspaper, TrendingUp, ChevronDown, Coffee,
  Zap, Target, Award, Globe, DollarSign
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

const GROWTH_DATA = [
  { month: 'Mar 24', members: 50, events: 4 },
  { month: 'May 24', members: 250, events: 18 },
  { month: 'Jul 24', members: 600, events: 35 },
  { month: 'Sep 24', members: 1100, events: 56 },
  { month: 'Nov 24', members: 1600, events: 80 },
  { month: 'Jan 25', members: 2100, events: 105 },
  { month: 'Mar 25', members: 2500, events: 128 },
  { month: 'May 25', members: 2800, events: 148 },
  { month: 'Jul 25', members: 3000, events: 165 },
  { month: 'Sep 25', members: 3200, events: 182 },
  { month: 'Nov 25', members: 3350, events: 198 },
  { month: 'Feb 26', members: 3562, events: 217 },
];

const EVENT_BREAKDOWN = [
  { name: 'Weekly Meetups', count: 135, color: '#E8913A' },
  { name: 'AI Workshops', count: 23, color: '#2196F3' },
  { name: 'Study Groups', count: 30, color: '#4CAF50' },
  { name: 'Hackathons', count: 12, color: '#9C27B0' },
  { name: 'Pitch/Demo', count: 5, color: '#FF9800' },
  { name: 'Networking', count: 12, color: '#00BCD4' },
];

const SUCCESS_STORIES = [
  {
    name: 'Derek Meegan',
    tag: 'Career Transformation',
    category: 'landed',
    headline: 'Joined C&C, became co-organizer, now works at one of the fastest growing startups in San Francisco',
    quote: 'Code and Coffee Philadelphia is responsible for transforming my career. When I joined, I wanted to land a job in tech. Today, I work in one of the fastest growing startups in San Francisco.',
    color: '#4CAF50',
  },
  {
    name: 'Oleh Savchuk',
    tag: 'Startup Founder',
    category: 'built',
    headline: 'Used C&C pitch competitions as go-to-market strategy for Prepin.ai',
    quote: "Events like their pitch competitions have given me real opportunities to test my ideas, get feedback from fellow entrepreneurs, and build relationships that directly impact my business development -- it's become part of my go-to-market strategy as a solo founder.",
    color: '#2196F3',
  },
  {
    name: 'Raphael Namberd',
    tag: 'Hackathon to Hired',
    category: 'landed',
    headline: 'Competed in a hackathon, placed 2nd, and landed a full-time job',
    quote: 'One of the most impactful experiences was competing in a hackathon with fellow members, where we placed second. This opportunity ultimately helped me land a full-time job.',
    color: '#4CAF50',
  },
  {
    name: 'Jason Cox',
    tag: 'Career Comeback',
    category: 'leveled',
    headline: '15-year dev used C&C to catch up on AI after a 2-year sabbatical',
    quote: "I took a 2-year sabbatical from tech due to overwork. It has been extremely rewarding to be a participant here. AI training, job hunting help, and entrepreneurial funding resources are something that the current tech scene is missing.",
    color: '#FF9800',
  },
];

const SPONSORS = [
  { name: 'Google', tier: 'platinum', type: 'Tech/Event Partner' },
  { name: 'Anthropic', tier: 'platinum', type: 'AI Workshop Partner' },
  { name: 'Pennovation Center (UPenn)', tier: 'platinum', type: 'Venue/Institutional' },
  { name: 'Ben Franklin Technology Partners', tier: 'gold', type: 'Investment/Ecosystem' },
  { name: 'Pinecone', tier: 'gold', type: 'Tech/Event Partner' },
  { name: 'The Turkish Brew', tier: 'gold', type: 'Venue/Primary' },
  { name: 'Ionos', tier: 'silver', type: 'Web Hosting' },
  { name: 'Pilot.com', tier: 'silver', type: 'Accounting' },
  { name: 'SaaS Talent', tier: 'silver', type: 'Recruiting Partner' },
  { name: 'One Six One Ventures', tier: 'silver', type: 'Venture Capital' },
  { name: 'Brio', tier: 'silver', type: 'Technology' },
  { name: 'Long View Partners', tier: 'silver', type: 'Financial Services' },
];

const GOALS_2026 = [
  {
    goal: 'Achieve independent 501(c)(3) status',
    description: 'File for independent nonprofit status to unlock foundation grants, CRA bank partnerships, and tax-deductible donations.',
    icon: Award,
    timeline: 'Q1 2026',
    impact: 'Unlocks $500K+ in annual funding opportunities',
  },
  {
    goal: 'Launch paid corporate AI workshops',
    description: 'Package Claude Code, AI productivity, and data science workshops for corporate clients at $2K-$15K per session.',
    icon: Zap,
    timeline: 'Q1 2026',
    impact: 'Target: $15K-$120K workshop revenue',
  },
  {
    goal: 'Close first CRA bank partnership',
    description: 'Secure Community Reinvestment Act partnerships with Philadelphia banks for workforce development funding.',
    icon: Building2,
    timeline: 'Q2 2026',
    impact: 'Target: $20K-$50K per bank',
  },
  {
    goal: 'Implement outcome tracking system',
    description: 'Launch member intake forms and quarterly outcome surveys to systematically document career advancement.',
    icon: TrendingUp,
    timeline: 'Q1 2026',
    impact: 'Enables evidence-based grant applications',
  },
  {
    goal: 'Reach 5,000 community members',
    description: 'Continue organic growth through high-quality programming, press coverage, and member referrals.',
    icon: Users,
    timeline: 'Q4 2026',
    impact: 'Strengthens position as #1 Philly tech community',
  },
  {
    goal: 'Hire first paid staff member',
    description: 'Convert from all-volunteer to sustainable organization with a dedicated operations or revenue lead.',
    icon: Heart,
    timeline: 'Q3-Q4 2026',
    impact: 'Reduces volunteer burnout, enables scaling',
  },
];

const PRESS = [
  { outlet: 'Technical.ly', date: 'Feb 2026', title: 'Tony Siu shares how he built Code and Coffee Philadelphia into a 3,500-member tech meetup' },
  { outlet: 'Tech Times', date: 'Feb 2026', title: "Code & Coffee Philadelphia's Mission: Revive Community-Driven Learning and Strengthen the City's Tech Culture" },
  { outlet: 'International Business Times', date: 'Jan 2026', title: 'Tony Siu AI engineering and community profile' },
  { outlet: 'Technical.ly', date: 'Sep 2025', title: '10 tech meetup groups in Philadelphia' },
  { outlet: 'Rolling Out', date: 'Mar 2025', title: "Philly's 10 hottest tech events you can't miss in 2025" },
];

export default function AnnualImpactReport() {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [activeStory, setActiveStory] = useState(0);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.section]));
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStory((prev) => (prev + 1) % SUCCESS_STORIES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const AnimatedCounter = ({ end, suffix = '', visible, duration = 2200 }) => {
    const [count, setCount] = useState(0);
    const numericEnd = typeof end === 'number' ? end : parseFloat(String(end).replace(/[^0-9.]/g, ''));
    const isFloat = !Number.isInteger(numericEnd);

    useEffect(() => {
      if (!visible) return;
      let startTime = null;
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setCount(eased * numericEnd);
        if (progress < 1) requestAnimationFrame(animate);
        else setCount(numericEnd);
      };
      requestAnimationFrame(animate);
    }, [visible, numericEnd, duration]);

    const display = isFloat ? count.toFixed(1) : Math.floor(count).toLocaleString();
    return <>{display}{suffix}</>;
  };

  const SectionWrapper = ({ id, children, style = {} }) => (
    <div
      ref={(el) => { sectionRefs.current[id] = el; }}
      data-section={id}
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '64px 24px',
        ...style,
      }}
    >
      {children}
    </div>
  );

  const vis = (id) => visibleSections.has(id);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0A0A0A',
      color: '#F5F0EB',
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* ============================================ */}
      {/* SECTION 1: HERO / TITLE CARD */}
      {/* ============================================ */}
      <div style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 24px',
        background: 'radial-gradient(ellipse at 50% 30%, rgba(232,145,58,0.1) 0%, transparent 60%)',
        position: 'relative',
      }}>
        <div style={{ maxWidth: 800 }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 24,
            animation: 'fadeInDown 1s ease',
          }}>
            CODE & COFFEE PHILADELPHIA
          </div>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(40px, 8vw, 80px)',
            fontWeight: 400,
            fontStyle: 'italic',
            lineHeight: 1.05,
            margin: '0 0 24px',
            animation: 'fadeInUp 1s ease 0.2s both',
          }}>
            Annual Impact Report
          </h1>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 'clamp(14px, 2vw, 18px)',
            color: 'rgba(245,240,235,0.55)',
            letterSpacing: 2,
            marginBottom: 32,
            animation: 'fadeInUp 1s ease 0.4s both',
          }}>
            MARCH 2024 -- FEBRUARY 2026
          </div>
          <p style={{
            fontSize: 'clamp(16px, 2.5vw, 20px)',
            color: 'rgba(245,240,235,0.5)',
            maxWidth: 560,
            margin: '0 auto 48px',
            lineHeight: 1.65,
            animation: 'fadeInUp 1s ease 0.6s both',
          }}>
            In under two years, a single coffee shop meetup became Philadelphia's largest tech community.
            3,500+ members. 217 events. Partnerships with Google, Anthropic, and UPenn.
            Zero paid staff. Zero membership fees. This is the full story.
          </p>
          <div style={{
            animation: 'fadeInUp 1s ease 0.8s both',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              color: 'rgba(245,240,235,0.3)',
              fontSize: 13,
            }}>
              <ChevronDown size={18} style={{ animation: 'bounce 2s ease-in-out infinite' }} />
              <span>Scroll to explore</span>
            </div>
          </div>
        </div>

        {/* Decorative tagline */}
        <div style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          letterSpacing: 6,
          color: 'rgba(245,240,235,0.15)',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>
          YOUR SPACE TO BUILD & BREW
        </div>
      </div>

      {/* ============================================ */}
      {/* SECTION 2: YEAR AT A GLANCE */}
      {/* ============================================ */}
      <SectionWrapper id="glance">
        <div style={{
          textAlign: 'center',
          marginBottom: 48,
          opacity: vis('glance') ? 1 : 0,
          transform: vis('glance') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            YEAR AT A GLANCE
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: 0,
          }}>
            The Numbers Tell the Story
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 16,
        }}>
          {[
            { value: 3562, suffix: '+', label: 'Community Members', icon: Users, color: '#E8913A' },
            { value: 217, suffix: '', label: 'Events Hosted', icon: Calendar, color: '#E8913A' },
            { value: 4, suffix: '', label: 'Jobs Landed', icon: Briefcase, color: '#4CAF50' },
            { value: 4, suffix: '', label: 'Companies Started', icon: Building2, color: '#2196F3' },
            { value: 12, suffix: '', label: 'Active Sponsors', icon: Heart, color: '#FF5722' },
            { value: 5, suffix: '+', label: 'Press Features', icon: Newspaper, color: '#9C27B0' },
            { value: 4.7, suffix: '/5', label: 'Meetup Rating', icon: Star, color: '#FFC107' },
            { value: 15, suffix: '', label: 'Organizers', icon: Award, color: '#00BCD4' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} style={{
                background: '#111111',
                border: '1px solid rgba(245,240,235,0.06)',
                borderRadius: 14,
                padding: '28px 16px',
                textAlign: 'center',
                transition: 'all 0.6s ease',
                transitionDelay: `${i * 80}ms`,
                opacity: vis('glance') ? 1 : 0,
                transform: vis('glance') ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
              }}>
                <Icon size={22} color={stat.color} style={{ marginBottom: 12 }} />
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 28,
                  fontWeight: 700,
                  color: stat.color,
                  marginBottom: 4,
                }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} visible={vis('glance')} />
                </div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  color: 'rgba(245,240,235,0.45)',
                  letterSpacing: 0.5,
                }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 3: COMMUNITY GROWTH */}
      {/* ============================================ */}
      <SectionWrapper id="growth">
        <div style={{
          opacity: vis('growth') ? 1 : 0,
          transform: vis('growth') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            COMMUNITY GROWTH
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            From 0 to 3,562 in 23 Months
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.45)',
            maxWidth: 600,
            marginBottom: 40,
            lineHeight: 1.6,
          }}>
            The fastest-growing tech community in Philadelphia, and the largest chapter in the
            Code & Coffee national network of 35,000+ members across 26+ cities.
          </p>
        </div>

        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          padding: 'clamp(24px, 4vw, 40px)',
          opacity: vis('growth') ? 1 : 0,
          transition: 'opacity 1s ease 0.4s',
        }}>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <AreaChart data={GROWTH_DATA} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="memberGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E8913A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#E8913A" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="eventGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2196F3" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2196F3" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="month"
                  tick={{ fill: 'rgba(245,240,235,0.4)', fontSize: 11, fontFamily: 'Space Mono' }}
                  axisLine={{ stroke: 'rgba(245,240,235,0.08)' }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: 'rgba(245,240,235,0.35)', fontSize: 11, fontFamily: 'Space Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: 'rgba(245,240,235,0.35)', fontSize: 11, fontFamily: 'Space Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: '#1a1a1a',
                    border: '1px solid rgba(245,240,235,0.1)',
                    borderRadius: 8,
                    fontFamily: 'Space Mono',
                    fontSize: 12,
                    color: '#F5F0EB',
                  }}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="members"
                  stroke="#E8913A"
                  strokeWidth={2}
                  fill="url(#memberGrad)"
                  name="Members"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="events"
                  stroke="#2196F3"
                  strokeWidth={2}
                  fill="url(#eventGrad)"
                  name="Events"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 24,
            marginTop: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 12, height: 3, background: '#E8913A', borderRadius: 2 }} />
              <span style={{ fontSize: 12, color: 'rgba(245,240,235,0.5)' }}>Members</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 12, height: 3, background: '#2196F3', borderRadius: 2 }} />
              <span style={{ fontSize: 12, color: 'rgba(245,240,235,0.5)' }}>Cumulative Events</span>
            </div>
          </div>
        </div>

        {/* Growth Milestones */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginTop: 24,
        }}>
          {[
            { milestone: 'March 2024', event: 'Founded by Tony Siu -- first meetup at a coffee shop' },
            { milestone: 'September 2024', event: 'Crossed 1,000 Meetup members in under 7 months' },
            { milestone: 'January 2026', event: 'Hosted 277-person Pitch Competition at Pennovation' },
            { milestone: 'February 2026', event: 'Featured in Technical.ly, Tech Times, and IBTimes' },
          ].map((m, i) => (
            <div key={i} style={{
              background: '#111111',
              border: '1px solid rgba(245,240,235,0.06)',
              borderRadius: 12,
              padding: '20px',
              transition: 'all 0.5s ease',
              transitionDelay: `${i * 150}ms`,
              opacity: vis('growth') ? 1 : 0,
              transform: vis('growth') ? 'translateY(0)' : 'translateY(20px)',
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                color: '#E8913A',
                letterSpacing: 2,
                marginBottom: 6,
              }}>
                {m.milestone}
              </div>
              <div style={{
                fontSize: 14,
                color: 'rgba(245,240,235,0.65)',
                lineHeight: 1.5,
              }}>
                {m.event}
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 4: EVENTS & PROGRAMS */}
      {/* ============================================ */}
      <SectionWrapper id="events">
        <div style={{
          opacity: vis('events') ? 1 : 0,
          transform: vis('events') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            EVENTS & PROGRAMS
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            12+ Formats. Every Week.
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.45)',
            maxWidth: 600,
            marginBottom: 40,
            lineHeight: 1.6,
          }}>
            More programming than Per Scholas Philly, LaunchCode Philly, and Code for Philly
            combined -- all delivered by volunteers, all free for attendees.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {/* Bar Chart */}
          <div style={{
            background: '#111111',
            border: '1px solid rgba(245,240,235,0.06)',
            borderRadius: 14,
            padding: 'clamp(24px, 4vw, 32px)',
            opacity: vis('events') ? 1 : 0,
            transition: 'opacity 0.8s ease 0.3s',
          }}>
            <h3 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 22,
              fontWeight: 400,
              margin: '0 0 24px',
            }}>
              Events by Type
            </h3>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={EVENT_BREAKDOWN} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 80 }}>
                  <XAxis
                    type="number"
                    tick={{ fill: 'rgba(245,240,235,0.35)', fontSize: 11, fontFamily: 'Space Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fill: 'rgba(245,240,235,0.55)', fontSize: 12, fontFamily: 'DM Sans' }}
                    axisLine={false}
                    tickLine={false}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#1a1a1a',
                      border: '1px solid rgba(245,240,235,0.1)',
                      borderRadius: 8,
                      fontFamily: 'Space Mono',
                      fontSize: 12,
                      color: '#F5F0EB',
                    }}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} maxBarSize={24}>
                    {EVENT_BREAKDOWN.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} opacity={0.85} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Event Highlights */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}>
            {[
              {
                icon: Coffee,
                title: 'OG Saturday Meetups',
                sub: 'Every Saturday at Turkish Brew -- the heartbeat of the community',
                stat: '90+ sessions',
              },
              {
                icon: Zap,
                title: 'Claude Code Saturdays',
                sub: 'Official Anthropic partnership -- hands-on AI development workshops',
                stat: 'Powered by Anthropic',
              },
              {
                icon: Target,
                title: 'Pitch Competition',
                sub: '277 RSVPs, 14 startups, judges from Ben Franklin & Wharton',
                stat: 'Jan 16, 2026',
              },
              {
                icon: Globe,
                title: 'Founder Fridays',
                sub: 'All-day coworking at UPenn Pennovation -- 70+ companies on campus',
                stat: 'Every Friday',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{
                  background: '#111111',
                  border: '1px solid rgba(245,240,235,0.06)',
                  borderRadius: 14,
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  transition: 'all 0.5s ease',
                  transitionDelay: `${i * 120}ms`,
                  opacity: vis('events') ? 1 : 0,
                  transform: vis('events') ? 'translateX(0)' : 'translateX(20px)',
                }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(232,145,58,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={22} color="#E8913A" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 13, color: 'rgba(245,240,235,0.45)', lineHeight: 1.4 }}>
                      {item.sub}
                    </div>
                  </div>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10,
                    color: '#E8913A',
                    letterSpacing: 1,
                    whiteSpace: 'nowrap',
                    textAlign: 'right',
                  }}>
                    {item.stat}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 5: FEATURED SUCCESS STORIES */}
      {/* ============================================ */}
      <SectionWrapper id="stories">
        <div style={{
          textAlign: 'center',
          marginBottom: 48,
          opacity: vis('stories') ? 1 : 0,
          transform: vis('stories') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            SUCCESS STORIES
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            Careers Transformed
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.45)',
            maxWidth: 500,
            margin: '0 auto',
          }}>
            11 documented success stories -- and counting
          </p>
        </div>

        {/* Story Carousel */}
        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          padding: 'clamp(32px, 5vw, 48px)',
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.04) 0%, transparent 70%)',
          opacity: vis('stories') ? 1 : 0,
          transition: 'opacity 0.8s ease 0.3s',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 20,
          }}>
            <span style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: SUCCESS_STORIES[activeStory].color,
              background: `${SUCCESS_STORIES[activeStory].color}15`,
              padding: '4px 10px',
              borderRadius: 100,
            }}>
              {SUCCESS_STORIES[activeStory].tag}
            </span>
          </div>

          <h3 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(20px, 3vw, 28px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
            color: '#F5F0EB',
          }}>
            {SUCCESS_STORIES[activeStory].name}
          </h3>

          <p style={{
            fontSize: 15,
            color: 'rgba(245,240,235,0.6)',
            marginBottom: 20,
            lineHeight: 1.5,
          }}>
            {SUCCESS_STORIES[activeStory].headline}
          </p>

          <div style={{
            borderLeft: `3px solid ${SUCCESS_STORIES[activeStory].color}`,
            padding: '16px 24px',
            background: `${SUCCESS_STORIES[activeStory].color}06`,
            borderRadius: '0 10px 10px 0',
            marginBottom: 32,
          }}>
            <p style={{
              fontSize: 15,
              fontStyle: 'italic',
              color: 'rgba(245,240,235,0.6)',
              lineHeight: 1.65,
              margin: 0,
            }}>
              "{SUCCESS_STORIES[activeStory].quote}"
            </p>
          </div>

          {/* Story Navigation Dots */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 8,
          }}>
            {SUCCESS_STORIES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveStory(i)}
                style={{
                  width: i === activeStory ? 32 : 10,
                  height: 10,
                  borderRadius: 100,
                  border: 'none',
                  background: i === activeStory ? '#E8913A' : 'rgba(245,240,235,0.15)',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                }}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 6: SPONSORS & PARTNERS */}
      {/* ============================================ */}
      <SectionWrapper id="sponsors">
        <div style={{
          textAlign: 'center',
          marginBottom: 40,
          opacity: vis('sponsors') ? 1 : 0,
          transform: vis('sponsors') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            SPONSORS & PARTNERS
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            12 Partners. One Mission.
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.45)',
            maxWidth: 540,
            margin: '0 auto',
          }}>
            No other all-volunteer tech meetup in Philadelphia has this tier of institutional support.
          </p>
        </div>

        {/* Sponsor Tiers */}
        {['platinum', 'gold', 'silver'].map((tier) => {
          const tierSponsors = SPONSORS.filter((s) => s.tier === tier);
          const tierLabel = tier.charAt(0).toUpperCase() + tier.slice(1);

          return (
            <div key={tier} style={{ marginBottom: 24 }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: tier === 'platinum' ? '#E8913A' : tier === 'gold' ? '#FFC107' : 'rgba(245,240,235,0.35)',
                marginBottom: 12,
                textAlign: 'center',
              }}>
                {tierLabel} PARTNERS
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(auto-fit, minmax(${tier === 'platinum' ? '260px' : '200px'}, 1fr))`,
                gap: 12,
              }}>
                {tierSponsors.map((sponsor, si) => (
                  <div key={si} style={{
                    background: '#111111',
                    border: `1px solid ${tier === 'platinum' ? 'rgba(232,145,58,0.15)' : 'rgba(245,240,235,0.06)'}`,
                    borderRadius: 12,
                    padding: tier === 'platinum' ? '24px 20px' : '16px',
                    textAlign: 'center',
                    transition: 'all 0.5s ease',
                    transitionDelay: `${si * 80}ms`,
                    opacity: vis('sponsors') ? 1 : 0,
                    transform: vis('sponsors') ? 'translateY(0)' : 'translateY(15px)',
                  }}>
                    <div style={{
                      fontSize: tier === 'platinum' ? 18 : 15,
                      fontWeight: 700,
                      marginBottom: 4,
                    }}>
                      {sponsor.name}
                    </div>
                    <div style={{
                      fontSize: 12,
                      color: 'rgba(245,240,235,0.4)',
                    }}>
                      {sponsor.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Collaborators */}
        <div style={{
          textAlign: 'center',
          marginTop: 32,
          padding: '20px',
          background: 'rgba(245,240,235,0.02)',
          borderRadius: 12,
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: 'rgba(245,240,235,0.35)',
            marginBottom: 8,
          }}>
            COMMUNITY COLLABORATORS
          </div>
          <div style={{
            fontSize: 14,
            color: 'rgba(245,240,235,0.5)',
          }}>
            Foundry (foundryphl.org) -- Blockspace Community (blockspacephl.com) -- Data Philly (dataphilly.com)
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 7: PRESS & RECOGNITION */}
      {/* ============================================ */}
      <SectionWrapper id="press">
        <div style={{
          opacity: vis('press') ? 1 : 0,
          transform: vis('press') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            PRESS & RECOGNITION
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 32px',
          }}>
            In the News
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {PRESS.map((item, i) => (
            <div key={i} style={{
              background: '#111111',
              border: '1px solid rgba(245,240,235,0.06)',
              borderRadius: 14,
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              transition: 'all 0.5s ease',
              transitionDelay: `${i * 100}ms`,
              opacity: vis('press') ? 1 : 0,
              transform: vis('press') ? 'translateX(0)' : 'translateX(-20px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(232,145,58,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(245,240,235,0.06)';
            }}
            >
              <Newspaper size={20} color="#E8913A" style={{ flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 15,
                  fontWeight: 500,
                  marginBottom: 4,
                  lineHeight: 1.4,
                }}>
                  {item.title}
                </div>
                <div style={{
                  display: 'flex',
                  gap: 16,
                  fontSize: 12,
                  color: 'rgba(245,240,235,0.4)',
                }}>
                  <span style={{ fontWeight: 600, color: '#E8913A' }}>{item.outlet}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 8: FINANCIAL SUMMARY */}
      {/* ============================================ */}
      <SectionWrapper id="financials">
        <div style={{
          opacity: vis('financials') ? 1 : 0,
          transform: vis('financials') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            FINANCIAL SUMMARY
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            Near-Zero Overhead. Maximum Impact.
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.45)',
            maxWidth: 600,
            marginBottom: 40,
            lineHeight: 1.6,
          }}>
            As an all-volunteer organization fiscally sponsored by The Hack Foundation (EIN 81-2908499),
            Code & Coffee operates with near-zero overhead. Every dollar raised goes directly to community
            programs. All donations are tax-deductible under 501(c)(3).
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
        }}>
          {[
            { label: 'Operating Cost per Member', value: '$0', sub: 'Free events, volunteer organizers', icon: DollarSign },
            { label: 'Paid Staff', value: '0', sub: 'All 15 organizers are volunteers', icon: Users },
            { label: 'Program Expense Ratio', value: '~100%', sub: 'Near-zero administrative overhead', icon: TrendingUp },
            { label: 'Fiscal Sponsor', value: 'Hack Club', sub: 'EIN 81-2908499 (501(c)(3))', icon: Award },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} style={{
                background: '#111111',
                border: '1px solid rgba(245,240,235,0.06)',
                borderRadius: 14,
                padding: '28px 20px',
                textAlign: 'center',
                transition: 'all 0.5s ease',
                transitionDelay: `${i * 100}ms`,
                opacity: vis('financials') ? 1 : 0,
                transform: vis('financials') ? 'translateY(0)' : 'translateY(20px)',
              }}>
                <Icon size={22} color="#E8913A" style={{ marginBottom: 12 }} />
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#E8913A',
                  marginBottom: 4,
                }}>
                  {item.value}
                </div>
                <div style={{
                  fontSize: 13,
                  fontWeight: 600,
                  marginBottom: 4,
                }}>
                  {item.label}
                </div>
                <div style={{
                  fontSize: 12,
                  color: 'rgba(245,240,235,0.4)',
                }}>
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 9: 2026 GOALS */}
      {/* ============================================ */}
      <SectionWrapper id="goals">
        <div style={{
          textAlign: 'center',
          marginBottom: 40,
          opacity: vis('goals') ? 1 : 0,
          transform: vis('goals') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            LOOKING AHEAD
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            2026 Goals & Roadmap
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.45)',
            maxWidth: 560,
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            From community hub to sustainable nonprofit -- the next chapter.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 16,
        }}>
          {GOALS_2026.map((goal, i) => {
            const Icon = goal.icon;
            return (
              <div key={i} style={{
                background: '#111111',
                border: '1px solid rgba(245,240,235,0.06)',
                borderRadius: 14,
                padding: '24px',
                transition: 'all 0.5s ease',
                transitionDelay: `${i * 100}ms`,
                opacity: vis('goals') ? 1 : 0,
                transform: vis('goals') ? 'translateY(0)' : 'translateY(20px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(232,145,58,0.2)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245,240,235,0.06)';
                e.currentTarget.style.transform = vis('goals') ? 'translateY(0)' : '';
              }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}>
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'rgba(232,145,58,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={20} color="#E8913A" />
                  </div>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10,
                    color: '#E8913A',
                    letterSpacing: 2,
                    background: 'rgba(232,145,58,0.06)',
                    padding: '4px 10px',
                    borderRadius: 100,
                  }}>
                    {goal.timeline}
                  </span>
                </div>

                <h3 style={{
                  fontSize: 16,
                  fontWeight: 700,
                  margin: '0 0 8px',
                  lineHeight: 1.3,
                }}>
                  {goal.goal}
                </h3>
                <p style={{
                  fontSize: 13,
                  color: 'rgba(245,240,235,0.5)',
                  lineHeight: 1.5,
                  margin: '0 0 12px',
                }}>
                  {goal.description}
                </p>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  color: '#4CAF50',
                  background: 'rgba(76,175,80,0.08)',
                  padding: '6px 10px',
                  borderRadius: 6,
                  display: 'inline-block',
                }}>
                  {goal.impact}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 10: GET INVOLVED CTA */}
      {/* ============================================ */}
      <SectionWrapper id="cta" style={{ padding: '64px 24px 100px' }}>
        <div style={{
          background: '#111111',
          border: '1px solid rgba(232,145,58,0.15)',
          borderRadius: 14,
          padding: 'clamp(40px, 6vw, 72px)',
          textAlign: 'center',
          backgroundImage: 'radial-gradient(ellipse at 50% 30%, rgba(232,145,58,0.08) 0%, transparent 60%)',
          opacity: vis('cta') ? 1 : 0,
          transform: vis('cta') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 16,
          }}>
            GET INVOLVED
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 16px',
            lineHeight: 1.1,
          }}>
            Help Us Build the Future of Philadelphia Tech
          </h2>
          <p style={{
            fontSize: 'clamp(16px, 2.5vw, 18px)',
            color: 'rgba(245,240,235,0.55)',
            maxWidth: 560,
            margin: '0 auto 40px',
            lineHeight: 1.65,
          }}>
            Whether you are a developer looking for community, a sponsor seeking measurable impact,
            or a grant-maker invested in workforce development -- there is a high-impact
            partnership waiting for you at Code & Coffee.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
            maxWidth: 700,
            margin: '0 auto 40px',
          }}>
            {[
              { action: 'Attend an Event', url: 'https://phillycodes.rsvp', icon: Calendar },
              { action: 'Become a Sponsor', url: 'https://codephilly.com', icon: Heart },
              { action: 'Donate', url: 'https://hcb.hackclub.com/donations/start/code-and-coffee-philadelphia', icon: DollarSign },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    padding: '16px 24px',
                    borderRadius: 100,
                    background: i === 0 ? '#E8913A' : 'transparent',
                    color: i === 0 ? '#0A0A0A' : 'rgba(245,240,235,0.5)',
                    border: i === 0 ? 'none' : '1px solid rgba(245,240,235,0.12)',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (i === 0) {
                      e.currentTarget.style.background = '#C4722C';
                    } else {
                      e.currentTarget.style.borderColor = 'rgba(232,145,58,0.4)';
                      e.currentTarget.style.color = '#E8913A';
                    }
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    if (i === 0) {
                      e.currentTarget.style.background = '#E8913A';
                    } else {
                      e.currentTarget.style.borderColor = 'rgba(245,240,235,0.12)';
                      e.currentTarget.style.color = 'rgba(245,240,235,0.5)';
                    }
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={16} />
                  {item.action}
                </a>
              );
            })}
          </div>

          {/* Contact Info */}
          <div style={{
            fontSize: 13,
            color: 'rgba(245,240,235,0.35)',
            lineHeight: 1.8,
          }}>
            <div>codephiladelphia.com -- codephilly.com -- phillycodes.rsvp</div>
            <div>meetup.com/code-coffee-philly -- @philly_codes -- discord.gg/5Vev8Ur3HX</div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: 40,
          fontSize: 12,
          color: 'rgba(245,240,235,0.2)',
          lineHeight: 1.8,
        }}>
          <div>Code & Coffee Philadelphia</div>
          <div>Fiscally sponsored by The Hack Foundation (501(c)(3), EIN 81-2908499)</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, marginTop: 8, letterSpacing: 2 }}>
            YOUR SPACE TO BUILD & BREW
          </div>
        </div>
      </SectionWrapper>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
        * { scrollbar-width: thin; scrollbar-color: rgba(232,145,58,0.3) transparent; }
        *::-webkit-scrollbar { width: 6px; }
        *::-webkit-scrollbar-track { background: transparent; }
        *::-webkit-scrollbar-thumb { background: rgba(232,145,58,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}
