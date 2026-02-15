import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar, MapPin, Users, Coffee, Mic, Code, Laptop, BookOpen, Rocket,
  Trophy, Zap, ArrowRight, Quote, X
} from 'lucide-react';

const FILTERS = ['All', 'Weekly Meetups', 'Workshops', 'Hackathons', 'Pitch Competitions', 'Networking', 'Study Groups'];

const EVENTS = [
  {
    name: 'The OG Code & Coffee Meetup',
    format: 'Weekly Meetup',
    category: 'Weekly Meetups',
    venue: 'The Turkish Brew',
    venueAddress: '1444 North 7th Street, Philadelphia, PA 19122',
    schedule: 'Every Saturday, 1:00 PM',
    attendance: '40-80 per session',
    avgAttendance: 55,
    totalSessions: 90,
    icon: Coffee,
    outcomes: [
      'Flagship event since founding in March 2024',
      'Peer coding, portfolio reviews, and project collaboration',
      'Gateway event for 70%+ of new members'
    ],
    quote: {
      text: "It's a great space to collaborate, stay focused, and work alongside other like-minded people -- whether you're just learning to code, building a startup idea, or simply want a productive place to work.",
      author: 'Jack Ciafardo'
    },
    details: 'The original Code & Coffee format that started it all. Members bring laptops, order Turkish coffee, and work alongside fellow developers. Informal mentoring happens organically -- a junior dev sits next to a senior engineer, and conversations turn into code reviews. The low-barrier format (just show up) has made this the primary community on-ramp, converting casual attendees into regular members and eventually organizers.'
  },
  {
    name: 'Coding on Localhost',
    format: 'Weekly Meetup',
    category: 'Weekly Meetups',
    venue: 'Localhost Game Lounge',
    venueAddress: '401 N Broad Street, Philadelphia',
    schedule: 'Every Sunday, 1:00 PM',
    attendance: '20-40 per session',
    avgAttendance: 30,
    totalSessions: 45,
    icon: Laptop,
    outcomes: [
      'Unique coding-meets-gaming format',
      'Attracts younger, diverse tech talent',
      '$5.40 tabletop fee supports venue partnership'
    ],
    quote: {
      text: 'Code and Coffee took me from a basement solo builder to leading a community of 3,000 engineers. Connecting with like-minded founders replaced isolation with growth.',
      author: 'Nolan Makatche'
    },
    details: 'A unique hybrid format that combines coding sessions with a gaming lounge atmosphere. The relaxed, social setting attracts members who might not attend a traditional meetup. The $5.40 tabletop fee goes directly to the venue, keeping the partnership sustainable. Particularly popular with career changers and students from nearby universities who find the environment less intimidating than corporate-style tech events.'
  },
  {
    name: 'Claude Code Saturdays',
    format: 'AI Workshop',
    category: 'Workshops',
    venue: 'The Turkish Brew',
    venueAddress: '1444 North 7th Street, Philadelphia, PA 19122',
    schedule: 'Recurring Saturdays',
    attendance: '30-60 per session',
    avgAttendance: 45,
    totalSessions: 20,
    icon: Zap,
    outcomes: [
      'Official Anthropic partnership -- hands-on Claude Code training',
      'Members build full-stack apps with AI pair programming',
      'Positions C&C as Philadelphia\'s AI learning hub'
    ],
    quote: {
      text: "AI training, job hunting help, and entrepreneurial funding resources are something that the current tech scene is missing.",
      author: 'Jason Cox'
    },
    details: 'Powered by a direct partnership with Anthropic, these workshops teach participants to use Claude Code for real-world development tasks -- from building full-stack applications to debugging complex codebases. Participants leave with hands-on experience using AI tools that Fortune 500 companies are adopting. The workshop format bridges the gap between AI hype and practical skill-building, making enterprise-grade AI tools accessible to developers at every level.'
  },
  {
    name: 'Philly Founder Pitch Competition',
    format: 'Pitch Competition',
    category: 'Pitch Competitions',
    venue: 'Pennovation Center (UPenn)',
    venueAddress: '3401 Grays Ferry Ave, Philadelphia',
    schedule: 'January 16, 2026 (Inaugural)',
    attendance: '277 RSVPs',
    avgAttendance: 277,
    totalSessions: 1,
    icon: Trophy,
    outcomes: [
      'Largest single event in organizational history',
      '28 applications, 14 startups pitched live',
      'Judges from Ben Franklin, Wharton, Microsoft/Roblox, LBC Small Cap'
    ],
    quote: {
      text: "Code & Coffee Philly has been instrumental in connecting me with the local startup ecosystem during the early stages of building Prepin.ai. Events like their pitch competitions have given me real opportunities to test my ideas and build relationships that directly impact my business development.",
      author: 'Oleh Savchuk'
    },
    details: 'The inaugural Philly Founder Pitch Competition at the UPenn Pennovation Center drew 277 RSVPs and featured 14 startups delivering 3-minute pitches with 3-5 minutes of Q&A from a panel of elite judges: Jack Weiss (retired CEO, Wharton MBA Lecturer), Grace Francisco (ex-Microsoft/Roblox/MongoDB, angel investor), Jonathon Beschen (MD Investments, Ben Franklin Technology Partners), and Rocco Christino (MD, LBC Small Cap). Partners included Google, Ionos, Ben Franklin Partners, Pinecone, SaaS Talent, Pilot, and Pennovation.'
  },
  {
    name: 'Founder Friday Startup Coworking',
    format: 'Coworking / Networking',
    category: 'Networking',
    venue: 'Pennovation Center (UPenn)',
    venueAddress: '3401 Grays Ferry Ave, Philadelphia',
    schedule: 'Fridays, 10:00 AM - 6:00 PM',
    attendance: '15-30 founders',
    avgAttendance: 22,
    totalSessions: 25,
    icon: Rocket,
    outcomes: [
      'All-day coworking at UPenn\'s $37.5M innovation hub',
      'Founders meet co-founders and early team members',
      'Access to 70+ companies in robotics, life sciences, and software'
    ],
    quote: {
      text: "As a solopreneur, I was building and problem solving alone, cooped up in my studio apartment. At my first meetup, I was inspired by all the passionate, positive, and knowledgeable people I'd met.",
      author: 'Chris Crimi'
    },
    details: 'Full-day coworking sessions at the Pennovation Center, UPenn\'s 58,000 sq ft innovation hub. Founders work alongside 70+ resident companies in robotics, life sciences, and software. The format naturally facilitates connections between solo founders who would otherwise build in isolation. Multiple companies have found co-founders and early team members through these sessions. The partnership with Pennovation (managed by organizer Nolan Makatche) gives C&C members access to an institutional environment typically reserved for funded startups.'
  },
  {
    name: 'LeetCode Wednesdays',
    format: 'Study Group',
    category: 'Study Groups',
    venue: 'Online / In-Person Hybrid',
    venueAddress: 'Discord + rotating venues',
    schedule: 'Biweekly Wednesdays, Evening',
    attendance: '15-30 per session',
    avgAttendance: 20,
    totalSessions: 25,
    icon: Code,
    outcomes: [
      'Interview prep for FAANG and top-tier tech companies',
      'Members practice coding challenges collaboratively',
      'Direct contribution to job placement outcomes'
    ],
    quote: {
      text: "Through regular meetups and hackathons, I connected with developers across Philadelphia, learned by building alongside others, and pushed myself to improve my craft.",
      author: 'Raphael Namberd'
    },
    details: 'Biweekly coding challenge sessions where members tackle LeetCode problems together. The collaborative format transforms solitary interview prep into a social experience -- members explain their approaches, debug each other\'s solutions, and share strategies for technical interviews. Several members have credited these sessions with helping them pass interviews at top-tier companies. The hybrid format (Discord + in-person) ensures accessibility for members across the greater Philadelphia region.'
  },
  {
    name: 'AI Paper Discussion Sessions',
    format: 'Study Group',
    category: 'Study Groups',
    venue: 'Discord / In-Person',
    venueAddress: 'Discord + rotating venues',
    schedule: 'Biweekly',
    attendance: '10-25 per session',
    avgAttendance: 15,
    totalSessions: 20,
    icon: BookOpen,
    outcomes: [
      'Deep-dives into cutting-edge AI/ML research',
      'Bridges gap between academia and practitioner community',
      'Members publish implementations of discussed papers'
    ],
    quote: {
      text: "Code & Coffee Philly put me in a room with people who actually know what they're talking about. Being around builders changed how I think about tradeoffs and what's worth building.",
      author: 'Drew Garraway'
    },
    details: 'The AI Paper Discussion Sessions and Diffusion Paper Reading Group are among the most intellectually rigorous events in Philadelphia\'s tech scene. Members read and discuss recent research papers from NeurIPS, ICML, and arXiv, breaking down complex concepts into actionable knowledge. Led by members with research backgrounds (including founder Tony Siu, who led computer vision research at Google), these sessions attract PhDs, ML engineers, and curious developers alike. The format positions C&C as Philadelphia\'s premier AI learning community -- a distinction that drove the Anthropic and Google partnerships.'
  },
  {
    name: 'HackerHouse Coding Night',
    format: 'Hackathon / Coding Session',
    category: 'Hackathons',
    venue: 'Foundry Startup Hub',
    venueAddress: 'Philadelphia, PA',
    schedule: 'Recurring evenings',
    attendance: '20-40 per session',
    avgAttendance: 30,
    totalSessions: 15,
    icon: Laptop,
    outcomes: [
      'Intensive coding sessions at a startup incubator',
      'Members ship MVPs and side projects in single sessions',
      'Hackathon participant placed 2nd and landed a full-time job'
    ],
    quote: {
      text: "One of the most impactful experiences was competing in a hackathon with fellow members, where we placed second. This opportunity ultimately helped me land a full-time job.",
      author: 'Raphael Namberd'
    },
    details: 'Evening coding sessions held at Foundry, Philadelphia\'s startup incubator. The hackathon-style environment pushes members to ship real code in compressed timeframes. Teams form organically around project ideas, and the competitive energy drives higher-quality output than typical meetup coding sessions. The Foundry venue provides access to startup resources and mentors. Multiple members have used hackathon projects as portfolio pieces that directly led to job offers.'
  },
  {
    name: 'Debug & Decaf',
    format: 'Evening Meetup',
    category: 'Networking',
    venue: 'Char & Stave Cafe',
    venueAddress: 'Ardmore, PA (Main Line)',
    schedule: 'Various late evenings',
    attendance: '10-20 per session',
    avgAttendance: 15,
    totalSessions: 12,
    icon: Coffee,
    outcomes: [
      'Expands C&C reach to suburban Main Line communities',
      'Late-evening format attracts working professionals',
      'Intimate debugging and mentoring sessions'
    ],
    quote: {
      text: "Code & Coffee is the only community that provides a space to sit down in an intimate space, with our laptops out, and share what we're working on with other people in detail.",
      author: 'Christian Iosif'
    },
    details: 'Late-evening sessions at Char & Stave Cafe in Ardmore, PA extend Code & Coffee\'s reach beyond Center City into the affluent Main Line suburbs. The intimate format (10-20 people) creates a focused debugging environment where members get hands-on help with specific technical challenges. Working professionals who can\'t attend Saturday afternoon meetups find this evening format accessible. The suburban location also introduces C&C to developers who might never attend a Center City event.'
  },
  {
    name: 'Founder Demo Day',
    format: 'Demo / Showcase',
    category: 'Pitch Competitions',
    venue: 'Pennovation Center (UPenn)',
    venueAddress: '3401 Grays Ferry Ave, Philadelphia',
    schedule: 'March 6, 2026',
    attendance: '150+ expected',
    avgAttendance: 150,
    totalSessions: 1,
    icon: Mic,
    outcomes: [
      'Follow-up to the Pitch Competition for deeper product showcases',
      'Founders demo working products to investors and community',
      'Bridges the gap from pitch to product-market fit'
    ],
    quote: {
      text: "Code & Coffee has also given me agency to help the Philadelphia startup community.",
      author: 'Chris Crimi'
    },
    details: 'Scheduled for March 6, 2026, at the Pennovation Center, Founder Demo Day gives startups the opportunity to showcase working products (not just pitch decks). This event builds on the momentum of the January 2026 Pitch Competition, moving founders from idea validation to product demonstration. Investors, potential customers, and community members provide direct feedback on live demos. The format emphasizes building over pitching -- aligned with C&C\'s core identity as a builder community.'
  },
  {
    name: 'Statistical & Data Science Talks',
    format: 'Online Workshop',
    category: 'Workshops',
    venue: 'Online (Discord / Zoom)',
    venueAddress: 'Virtual',
    schedule: 'Various',
    attendance: '20-50 per session',
    avgAttendance: 30,
    totalSessions: 10,
    icon: BookOpen,
    outcomes: [
      'Online-first format expands reach beyond Philadelphia',
      'Expert speakers share industry-relevant data science practices',
      'Collaboration with Data Philly community'
    ],
    quote: {
      text: "The conversations are direct, opinionated, and honest -- people care about the build, not the posturing.",
      author: 'Drew Garraway'
    },
    details: 'Online presentations covering statistical methods, data engineering, and data science applications. These virtual events extend C&C\'s reach beyond the Philadelphia metro area, attracting data professionals from across the Code & Coffee national network. The format features practitioners sharing real-world case studies rather than academic lectures, keeping content immediately applicable. Collaboration with the Data Philly community (dataphilly.com) brings additional expertise and audience cross-pollination.'
  },
  {
    name: 'Manus AI Ambassador Talk',
    format: 'Special Event',
    category: 'Workshops',
    venue: 'The Turkish Brew',
    venueAddress: '1444 North 7th Street, Philadelphia, PA 19122',
    schedule: 'Special events',
    attendance: '40-70 per session',
    avgAttendance: 55,
    totalSessions: 3,
    icon: Zap,
    outcomes: [
      'Hands-on demos of autonomous AI agents',
      'Positions C&C at the bleeding edge of AI adoption',
      'Attendees learn to build custom AI workflows'
    ],
    quote: {
      text: "I had opportunities to meet engineers and researchers of many different backgrounds as well as work in many VC-backed startups in SF and LA.",
      author: 'Tony Siu'
    },
    details: 'Special events featuring live demonstrations and hands-on workshops with Manus AI, the autonomous AI agent platform. These sessions position C&C members at the cutting edge of the AI agent revolution, teaching practical skills for automating complex knowledge work. The partnership demonstrates C&C\'s ability to attract and deliver enterprise-grade AI education in a community setting -- a capability that differentiates it from every other tech meetup in Philadelphia.'
  }
];

const METRICS = {
  totalEvents: '204+',
  uniqueAttendees: '3,500+',
  avgSatisfaction: '4.7',
  eventsPerMonth: '~10',
  eventFormats: '12+',
  venues: '5+'
};

export default function EventPortfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedCard, setExpandedCard] = useState(null);
  const [modalEvent, setModalEvent] = useState(null);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [metricsVisible, setMetricsVisible] = useState(false);
  const metricsRef = useRef(null);
  const cardRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            if (id === 'metrics') {
              setMetricsVisible(true);
            } else {
              setVisibleCards((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    if (metricsRef.current) observer.observe(metricsRef.current);
    Object.values(cardRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [activeFilter]);

  const filteredEvents = activeFilter === 'All'
    ? EVENTS
    : EVENTS.filter((e) => e.category === activeFilter);

  const AnimatedCounter = ({ end, suffix = '', duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const numericEnd = parseFloat(end.replace(/[^0-9.]/g, ''));
    const hasPlus = end.includes('+');
    const hasTilde = end.includes('~');

    useEffect(() => {
      if (!metricsVisible) return;
      let startTime = null;
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * numericEnd));
        if (progress < 1) requestAnimationFrame(animate);
        else setCount(numericEnd);
      };
      requestAnimationFrame(animate);
    }, [metricsVisible, numericEnd, duration]);

    const display = Number.isInteger(count) ? count.toLocaleString() : count.toFixed(1);
    return (
      <span>
        {hasTilde ? '~' : ''}{display}{hasPlus ? '+' : ''}{suffix}
      </span>
    );
  };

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

      {/* Hero */}
      <div style={{
        padding: '80px 24px 40px',
        maxWidth: 1200,
        margin: '0 auto',
        textAlign: 'center',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)',
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: '#E8913A',
          marginBottom: 16,
        }}>
          EVENT EXECUTION PORTFOLIO
        </div>
        <h1 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 400,
          fontStyle: 'italic',
          lineHeight: 1.1,
          margin: '0 0 16px',
        }}>
          204+ Events. 12 Formats. Zero Cost.
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: 'rgba(245,240,235,0.55)',
          maxWidth: 640,
          margin: '0 auto 40px',
          lineHeight: 1.6,
        }}>
          From Saturday coffee sessions to 277-person pitch competitions at UPenn's Pennovation Center --
          every event is free, volunteer-run, and designed to help Philadelphia's builders learn, ship, and grow.
        </p>
      </div>

      {/* Metrics Bar */}
      <div
        ref={metricsRef}
        data-id="metrics"
        style={{
          maxWidth: 1200,
          margin: '0 auto 48px',
          padding: '0 24px',
        }}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 1,
          background: 'rgba(245,240,235,0.06)',
          borderRadius: 14,
          overflow: 'hidden',
        }}>
          {[
            { label: 'Total Events', value: METRICS.totalEvents },
            { label: 'Unique Attendees', value: METRICS.uniqueAttendees },
            { label: 'Avg. Rating', value: METRICS.avgSatisfaction, suffix: '/5.0' },
            { label: 'Events / Month', value: METRICS.eventsPerMonth },
            { label: 'Event Formats', value: METRICS.eventFormats },
            { label: 'Active Venues', value: METRICS.venues },
          ].map((metric, i) => (
            <div key={i} style={{
              background: '#111111',
              padding: '24px 16px',
              textAlign: 'center',
              transition: 'all 0.6s ease',
              opacity: metricsVisible ? 1 : 0,
              transform: metricsVisible ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: `${i * 100}ms`,
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 28,
                fontWeight: 700,
                color: '#E8913A',
                marginBottom: 6,
              }}>
                <AnimatedCounter end={metric.value} suffix={metric.suffix || ''} />
              </div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                color: 'rgba(245,240,235,0.55)',
                letterSpacing: 1,
              }}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto 32px',
        padding: '0 24px',
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          justifyContent: 'center',
        }}>
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setExpandedCard(null);
              }}
              style={{
                padding: '10px 20px',
                borderRadius: 100,
                border: activeFilter === filter
                  ? '1px solid #E8913A'
                  : '1px solid rgba(245,240,235,0.12)',
                background: activeFilter === filter ? '#E8913A' : 'transparent',
                color: activeFilter === filter ? '#0A0A0A' : 'rgba(245,240,235,0.5)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: activeFilter === filter ? 700 : 500,
                letterSpacing: activeFilter === filter ? 1.5 : 0.5,
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== filter) {
                  e.target.style.borderColor = 'rgba(232,145,58,0.25)';
                  e.target.style.color = 'rgba(245,240,235,0.8)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== filter) {
                  e.target.style.borderColor = 'rgba(245,240,235,0.12)';
                  e.target.style.color = 'rgba(245,240,235,0.5)';
                }
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto 24px',
        padding: '0 24px',
        textAlign: 'center',
      }}>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 12,
          color: 'rgba(245,240,235,0.35)',
          letterSpacing: 2,
          textTransform: 'uppercase',
        }}>
          Showing {filteredEvents.length} of {EVENTS.length} event types
        </span>
      </div>

      {/* Event Grid */}
      <div className="ep-event-grid" style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 80px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: 20,
      }}>
        {filteredEvents.map((event, index) => {
          const Icon = event.icon;
          const isExpanded = expandedCard === index;
          const isVisible = visibleCards.has(String(index));

          return (
            <div
              key={event.name}
              ref={(el) => { cardRefs.current[index] = el; }}
              data-id={String(index)}
              style={{
                background: '#111111',
                border: '1px solid rgba(245,240,235,0.06)',
                borderRadius: 14,
                overflow: 'hidden',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                transitionDelay: `${(index % 3) * 100}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(232,145,58,0.25)';
                e.currentTarget.style.transform = isVisible ? 'translateY(-4px)' : '';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(232,145,58,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245,240,235,0.06)';
                e.currentTarget.style.transform = isVisible ? 'translateY(0)' : '';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onClick={() => setModalEvent(event)}
            >
              {/* Card Header */}
              <div style={{ padding: '24px 24px 16px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(232,145,58,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={22} color="#E8913A" />
                  </div>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                    color: '#E8913A',
                    background: 'rgba(232,145,58,0.08)',
                    padding: '4px 10px',
                    borderRadius: 100,
                  }}>
                    {event.format}
                  </span>
                </div>

                <h3 style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 22,
                  fontWeight: 400,
                  margin: '0 0 12px',
                  lineHeight: 1.2,
                }}>
                  {event.name}
                </h3>

                {/* Venue & Schedule */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <MapPin size={14} color="rgba(245,240,235,0.35)" />
                    <span style={{
                      fontSize: 13,
                      color: 'rgba(245,240,235,0.55)',
                    }}>
                      {event.venue}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Calendar size={14} color="rgba(245,240,235,0.35)" />
                    <span style={{
                      fontSize: 13,
                      color: 'rgba(245,240,235,0.55)',
                    }}>
                      {event.schedule}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Users size={14} color="rgba(245,240,235,0.35)" />
                    <span style={{
                      fontSize: 13,
                      color: 'rgba(245,240,235,0.55)',
                    }}>
                      {event.attendance}
                    </span>
                  </div>
                </div>

                {/* Key Outcomes */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10,
                    letterSpacing: 3,
                    textTransform: 'uppercase',
                    color: 'rgba(245,240,235,0.35)',
                    marginBottom: 8,
                  }}>
                    KEY OUTCOMES
                  </div>
                  {event.outcomes.map((outcome, oi) => (
                    <div key={oi} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      marginBottom: 4,
                    }}>
                      <div style={{
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        background: '#E8913A',
                        marginTop: 7,
                        flexShrink: 0,
                      }} />
                      <span style={{
                        fontSize: 13,
                        color: 'rgba(245,240,235,0.7)',
                        lineHeight: 1.5,
                      }}>
                        {outcome}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Quote */}
                <div style={{
                  background: 'rgba(232,145,58,0.04)',
                  borderLeft: '2px solid rgba(232,145,58,0.3)',
                  padding: '12px 16px',
                  borderRadius: '0 8px 8px 0',
                }}>
                  <p style={{
                    fontSize: 13,
                    fontStyle: 'italic',
                    color: 'rgba(245,240,235,0.6)',
                    lineHeight: 1.5,
                    margin: '0 0 6px',
                  }}>
                    "{event.quote.text.length > 140
                      ? event.quote.text.substring(0, 140) + '...'
                      : event.quote.text}"
                  </p>
                  <span style={{
                    fontSize: 12,
                    color: '#E8913A',
                    fontWeight: 600,
                  }}>
                    -- {event.quote.author}
                  </span>
                </div>
              </div>

              {/* Expand Button */}
              <div style={{
                padding: '12px 24px',
                borderTop: '1px solid rgba(245,240,235,0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                color: 'rgba(245,240,235,0.35)',
                fontSize: 12,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: 1,
                transition: 'color 0.2s ease',
              }}>
                View Full Details
                <ArrowRight size={14} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modalEvent && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            animation: 'fadeIn 0.3s ease',
          }}
          onClick={() => setModalEvent(null)}
        >
          <div
            style={{
              background: '#111111',
              borderRadius: 16,
              maxWidth: 700,
              width: '100%',
              maxHeight: '85vh',
              overflow: 'auto',
              border: '1px solid rgba(245,240,235,0.1)',
              animation: 'slideUp 0.3s ease',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              padding: '32px 32px 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}>
              <div>
                <span style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                  color: '#E8913A',
                }}>
                  {modalEvent.format}
                </span>
                <h2 style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 'clamp(28px, 4vw, 36px)',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  margin: '8px 0 0',
                  lineHeight: 1.15,
                }}>
                  {modalEvent.name}
                </h2>
              </div>
              <button
                onClick={() => setModalEvent(null)}
                style={{
                  background: 'rgba(245,240,235,0.06)',
                  border: 'none',
                  borderRadius: 8,
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#F5F0EB',
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Info Bar */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              padding: '20px 32px',
              borderBottom: '1px solid rgba(245,240,235,0.06)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={14} color="#E8913A" />
                <span style={{ fontSize: 14, color: 'rgba(245,240,235,0.7)' }}>
                  {modalEvent.venue}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Calendar size={14} color="#E8913A" />
                <span style={{ fontSize: 14, color: 'rgba(245,240,235,0.7)' }}>
                  {modalEvent.schedule}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Users size={14} color="#E8913A" />
                <span style={{ fontSize: 14, color: 'rgba(245,240,235,0.7)' }}>
                  {modalEvent.attendance}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px 32px 32px' }}>
              {/* Description */}
              <p style={{
                fontSize: 16,
                color: 'rgba(245,240,235,0.7)',
                lineHeight: 1.7,
                margin: '0 0 24px',
              }}>
                {modalEvent.details}
              </p>

              {/* Key Outcomes */}
              <div style={{ marginBottom: 24 }}>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  letterSpacing: 4,
                  textTransform: 'uppercase',
                  color: '#E8913A',
                  marginBottom: 12,
                }}>
                  KEY OUTCOMES
                </div>
                {modalEvent.outcomes.map((outcome, oi) => (
                  <div key={oi} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    marginBottom: 8,
                  }}>
                    <div style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: '#E8913A',
                      marginTop: 7,
                      flexShrink: 0,
                    }} />
                    <span style={{
                      fontSize: 15,
                      color: 'rgba(245,240,235,0.7)',
                      lineHeight: 1.5,
                    }}>
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>

              {/* Full Quote */}
              <div style={{
                background: 'rgba(232,145,58,0.04)',
                borderLeft: '3px solid #E8913A',
                padding: '20px 24px',
                borderRadius: '0 12px 12px 0',
              }}>
                <Quote size={20} color="rgba(232,145,58,0.3)" style={{ marginBottom: 8 }} />
                <p style={{
                  fontSize: 15,
                  fontStyle: 'italic',
                  color: 'rgba(245,240,235,0.7)',
                  lineHeight: 1.65,
                  margin: '0 0 12px',
                }}>
                  "{modalEvent.quote.text}"
                </p>
                <span style={{
                  fontSize: 13,
                  color: '#E8913A',
                  fontWeight: 700,
                }}>
                  -- {modalEvent.quote.author}
                </span>
              </div>

              {/* Venue Details */}
              <div style={{
                marginTop: 24,
                padding: '16px 20px',
                background: 'rgba(245,240,235,0.03)',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}>
                <MapPin size={18} color="rgba(245,240,235,0.35)" />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{modalEvent.venue}</div>
                  <div style={{ fontSize: 13, color: 'rgba(245,240,235,0.4)' }}>
                    {modalEvent.venueAddress}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 80px',
        textAlign: 'center',
      }}>
        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          padding: 'clamp(32px, 5vw, 56px)',
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 70%)',
        }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 12px',
          }}>
            Join the Next Event
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.55)',
            maxWidth: 480,
            margin: '0 auto 28px',
            lineHeight: 1.6,
          }}>
            Over 51 upcoming events are scheduled at any given time. Find the format that fits you.
          </p>
          <a
            className="ep-cta-btn"
            href="https://phillycodes.rsvp"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '14px 36px',
              background: '#E8913A',
              color: '#0A0A0A',
              borderRadius: 100,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(232,145,58,0.25)',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 30px rgba(232,145,58,0.35)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#E8913A';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 20px rgba(232,145,58,0.25)';
            }}
          >
            BROWSE EVENTS
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .ep-cta-btn:hover {
          background: linear-gradient(90deg, #E8913A, #C4722C, #E8913A) !important;
          background-size: 200% auto !important;
          animation: shimmer 2s linear infinite !important;
        }
        @media (max-width: 768px) {
          .ep-event-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
