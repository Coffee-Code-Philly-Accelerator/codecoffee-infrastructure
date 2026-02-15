import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight, User, GraduationCap, Building2,
  Rocket, Code, Users, Trophy, Lightbulb, UserCheck,
  ChevronRight, Star, Zap, Target, Coffee, Quote
} from 'lucide-react';

const STARTING_POINTS = [
  {
    id: 'career-changer',
    label: 'Career Changer',
    description: 'Transitioning from a non-tech field into software development',
    icon: ArrowRight,
    color: '#E8913A',
    connectedActivities: ['meetups', 'workshops', 'connections'],
    connectedOutcomes: ['startup-job', 'skills-up'],
  },
  {
    id: 'junior-dev',
    label: 'Junior Developer',
    description: 'Early-career dev looking to level up skills and network',
    icon: Code,
    color: '#2196F3',
    connectedActivities: ['meetups', 'hackathons', 'workshops'],
    connectedOutcomes: ['startup-job', 'fortune500', 'skills-up'],
  },
  {
    id: 'student',
    label: 'Student',
    description: 'University student seeking internships and first jobs',
    icon: GraduationCap,
    color: '#9C27B0',
    connectedActivities: ['meetups', 'hackathons', 'connections'],
    connectedOutcomes: ['startup-job', 'fortune500'],
  },
  {
    id: 'unemployed',
    label: 'Career Comeback',
    description: 'Returning to tech after a sabbatical or period of unemployment',
    icon: User,
    color: '#FF9800',
    connectedActivities: ['meetups', 'workshops', 'connections'],
    connectedOutcomes: ['startup-job', 'skills-up'],
  },
  {
    id: 'senior-engineer',
    label: 'Senior Engineer',
    description: 'Experienced dev looking to build or lead something new',
    icon: Star,
    color: '#4CAF50',
    connectedActivities: ['pitch-comp', 'connections', 'hackathons'],
    connectedOutcomes: ['company-started', 'organizer'],
  },
];

const ACTIVITIES = [
  {
    id: 'meetups',
    label: 'Weekly Meetups',
    description: 'Saturday coding at Turkish Brew, Sunday sessions at Localhost',
    icon: Coffee,
    stat: '204+ events hosted',
  },
  {
    id: 'hackathons',
    label: 'Hackathons',
    description: 'HackerHouse nights at Foundry, team-based build sprints',
    icon: Trophy,
    stat: 'Placed 2nd -> Full-time job',
  },
  {
    id: 'workshops',
    label: 'AI Workshops',
    description: 'Claude Code Saturdays, AI Paper Discussion, Manus AI demos',
    icon: Zap,
    stat: 'Powered by Anthropic',
  },
  {
    id: 'pitch-comp',
    label: 'Pitch Competitions',
    description: 'Philly Founder Pitch at Pennovation, Demo Days',
    icon: Target,
    stat: '277 RSVPs, 14 startups',
  },
  {
    id: 'connections',
    label: 'Connections',
    description: 'Founders, engineers, investors, and mentors in one room',
    icon: Users,
    stat: '3,500+ members',
  },
];

const OUTCOMES = [
  {
    id: 'startup-job',
    label: 'Startup Job',
    description: 'Landed a role at a high-growth startup',
    icon: Rocket,
    color: '#E8913A',
    stories: ['derek', 'tony'],
  },
  {
    id: 'fortune500',
    label: 'Tech Industry Job',
    description: 'Secured a position at an established tech company',
    icon: Building2,
    color: '#2196F3',
    stories: ['raphael', 'ikechukwu'],
  },
  {
    id: 'company-started',
    label: 'Company Started',
    description: 'Founded or co-founded a startup',
    icon: Lightbulb,
    color: '#4CAF50',
    stories: ['oleh', 'chris', 'nolan', 'christian'],
  },
  {
    id: 'skills-up',
    label: 'Skills Leveled Up',
    description: 'Gained new technical skills and professional confidence',
    icon: Star,
    color: '#FF9800',
    stories: ['drew', 'jason', 'jack'],
  },
  {
    id: 'organizer',
    label: 'Became Organizer',
    description: 'Grew into a community leadership role',
    icon: UserCheck,
    color: '#9C27B0',
    stories: ['derek', 'nolan', 'jack'],
  },
];

const STORIES = {
  derek: {
    name: 'Derek Meegan',
    tag: 'Career Transformation',
    headline: 'Joined C&C -> Now works at one of the fastest growing startups in San Francisco',
    quote: 'Code and Coffee Philadelphia is responsible for transforming my career. Not only are you surrounded by an awesome group of professionals and technologists, but the group is very encouraging and empowering for those who wish to contribute. In just a few months after joining I became a co-organizer, helped run events, and even hosted virtual events myself. Code and Coffee opened many doors for me professionally. When I joined, I wanted to land a job in tech. Today, I work in one of the fastest growing startups in San Francisco.',
    path: ['junior-dev', 'meetups', 'connections', 'startup-job'],
    category: 'landed',
  },
  raphael: {
    name: 'Raphael Namberd',
    tag: 'Hackathon to Hired',
    headline: 'Competed in a hackathon -> Placed 2nd -> Landed a full-time job',
    quote: 'Through regular meetups and hackathons, I connected with developers across Philadelphia, learned by building alongside others, and pushed myself to improve my craft. One of the most impactful experiences was competing in a hackathon with fellow members, where we placed second. This opportunity ultimately helped me land a full-time job.',
    path: ['junior-dev', 'hackathons', 'meetups', 'fortune500'],
    category: 'landed',
  },
  ikechukwu: {
    name: 'Ikechukwu Anude',
    tag: 'First Job',
    headline: 'Got first internship through C&C -> Launched entire career',
    quote: "I don't say this lightly, but I owe a lot of my career to Code & Coffee meetups. They helped me get my first internship, which led to my first job and my career off the ground. At Code & Coffee Philly, I get to pay it forward and help other young software designers, programmers, and founders find internships and jumpstart their careers.",
    path: ['student', 'meetups', 'connections', 'fortune500'],
    category: 'landed',
  },
  tony: {
    name: 'Tony Siu',
    tag: 'Startup Career',
    headline: 'From foreigner in a new country -> Working at VC-backed startups in SF & LA',
    quote: "I am a foreigner in a foreign land in the US. Code & Coffee Philly gave me the sanity to continue satiating my thirst for novelty and technology advancement and further propelled me to new heights. I had opportunities to meet engineers and researchers of many different backgrounds as well as work in many VC-backed startups in SF and LA.",
    path: ['career-changer', 'meetups', 'connections', 'startup-job'],
    category: 'landed',
  },
  nolan: {
    name: 'Nolan Makatche',
    tag: 'Community Builder',
    headline: 'Basement solo builder -> Leading a community of 3,000 engineers',
    quote: 'Code and Coffee took me from a basement solo builder to leading a community of 3,000 engineers. Connecting with like-minded founders replaced isolation with growth, turning my quiet projects into a thriving, high-impact success story.',
    path: ['senior-engineer', 'connections', 'meetups', 'company-started'],
    category: 'built',
  },
  oleh: {
    name: 'Oleh Savchuk',
    tag: 'Startup Founder',
    headline: 'Used C&C as go-to-market strategy for his AI startup',
    quote: "Code & Coffee Philly has been instrumental in connecting me with the local startup ecosystem during the early stages of building Prepin.ai. Events like their pitch competitions have given me real opportunities to test my ideas, get feedback from fellow entrepreneurs, and build relationships that directly impact my business development -- it's become part of my go-to-market strategy as a solo founder.",
    path: ['senior-engineer', 'pitch-comp', 'connections', 'company-started'],
    category: 'built',
  },
  chris: {
    name: 'Chris Crimi',
    tag: 'Entrepreneur',
    headline: 'Solopreneur working alone -> Met co-founders & hosted first pitch competition',
    quote: "As a solopreneur, I was building and problem solving alone, cooped up in my studio apartment. At my first meetup, I was inspired by all the passionate, positive, and knowledgeable people I'd met. I've made many new friends and met people whom I would consider founding companies with. Code & Coffee has also given me agency to help the Philadelphia startup community.",
    path: ['senior-engineer', 'meetups', 'connections', 'company-started'],
    category: 'built',
  },
  christian: {
    name: 'Christian Iosif',
    tag: 'Venture Builder',
    headline: '3 years of networking -> Found the only community that actually moves the needle',
    quote: "Code & Coffee is the only community that provides a space to sit down in an intimate space, with our laptops out, and share what we're working on with other people in detail. This has made it possible to discover blockers that I haven't yet realized, receive critical feedback, and maintain momentum on my own entrepreneurial ventures.",
    path: ['senior-engineer', 'meetups', 'connections', 'company-started'],
    category: 'built',
  },
  drew: {
    name: 'Drew Garraway',
    tag: 'Skills Leveled Up',
    headline: 'Strategy & design background -> Now validates ideas faster and builds more confidently',
    quote: "Code & Coffee Philly put me in a room with people who actually know what they're talking about. As someone who came up through strategy and design, being around builders changed how I think about tradeoffs and what's worth building. The conversations are direct, opinionated, and honest -- people care about the build, not the posturing.",
    path: ['career-changer', 'meetups', 'workshops', 'skills-up'],
    category: 'leveled',
  },
  jason: {
    name: 'Jason Cox',
    tag: 'Career Comeback',
    headline: '15-year dev returning from sabbatical -> Found the community to catch up on AI',
    quote: "I took a 2-year sabbatical from tech due to overwork. As I'm ramping up, relearning, and this whole AI thing exploded while I was AFK, it has been extremely rewarding to be a participant here. AI training, job hunting help, and entrepreneurial funding resources are something that the current tech scene is missing.",
    path: ['unemployed', 'workshops', 'meetups', 'skills-up'],
    category: 'leveled',
  },
  jack: {
    name: 'Jack Ciafardo',
    tag: 'Community Leader',
    headline: '2 years of consistent growth -> Now hosts events at his own workplace',
    quote: "It's a great space to collaborate, stay focused, and work alongside other like-minded people -- whether you're just learning to code, building a startup idea, or simply want a productive place to work. Through Code & Coffee, I've made great connections and even had the opportunity to help host events at my workplace.",
    path: ['junior-dev', 'meetups', 'connections', 'organizer'],
    category: 'leveled',
  },
};

const CATEGORY_COLORS = {
  landed: '#4CAF50',
  built: '#2196F3',
  leveled: '#FF9800',
};

const CATEGORY_LABELS = {
  landed: 'Job Landed',
  built: 'Company Built',
  leveled: 'Skills Leveled Up',
};

export default function CareerOutcomes() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleSections, setVisibleSections] = useState(new Set());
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
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const filteredStories = activeCategory === 'all'
    ? Object.entries(STORIES)
    : Object.entries(STORIES).filter(([, s]) => s.category === activeCategory);

  const getNodeHighlight = (nodeId) => {
    if (!selectedStory) return false;
    const story = STORIES[selectedStory];
    return story && story.path.includes(nodeId);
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
        padding: '80px 24px 48px',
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
          CAREER OUTCOMES TRACKER
        </div>
        <h1 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 400,
          fontStyle: 'italic',
          lineHeight: 1.1,
          margin: '0 0 16px',
        }}>
          Every Career Has a Starting Point
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: 'rgba(245,240,235,0.55)',
          maxWidth: 640,
          margin: '0 auto 32px',
          lineHeight: 1.6,
        }}>
          11 documented success stories. 4 jobs landed. 4 companies started.
          3 members leveled up. No two paths are the same -- but they all started with a single meetup.
        </p>

        {/* Summary Stats */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 32,
          flexWrap: 'wrap',
        }}>
          {[
            { value: '4', label: 'Jobs Landed', color: '#4CAF50' },
            { value: '4', label: 'Companies Started', color: '#2196F3' },
            { value: '3', label: 'Skills Leveled Up', color: '#FF9800' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 32,
                fontWeight: 700,
                color: stat.color,
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                textTransform: 'uppercase',
                color: 'rgba(245,240,235,0.45)',
                letterSpacing: 1,
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flow Diagram */}
      <div
        ref={(el) => { sectionRefs.current.flow = el; }}
        data-section="flow"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '48px 24px',
        }}
      >
        <div className="co-flow-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
          opacity: visibleSections.has('flow') ? 1 : 0,
          transform: visibleSections.has('flow') ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          {/* Column 1: Starting Points */}
          <div>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#E8913A',
              marginBottom: 16,
              textAlign: 'center',
            }}>
              STARTING POINT
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {STARTING_POINTS.map((point, i) => {
                const Icon = point.icon;
                const isHighlighted = getNodeHighlight(point.id);
                const isHovered = hoveredNode === point.id;

                return (
                  <div
                    key={point.id}
                    onMouseEnter={() => setHoveredNode(point.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => setSelectedNode(selectedNode === point.id ? null : point.id)}
                    style={{
                      background: isHighlighted ? `${point.color}12` : '#111111',
                      border: `1px solid ${isHighlighted ? point.color : isHovered ? 'rgba(232,145,58,0.25)' : 'rgba(245,240,235,0.06)'}`,
                      borderRadius: 14,
                      padding: '16px 16px',
                      cursor: 'pointer',
                      transition: 'all 0.4s ease',
                      transitionDelay: `${i * 80}ms`,
                      opacity: visibleSections.has('flow') ? 1 : 0,
                      transform: visibleSections.has('flow')
                        ? (isHovered ? 'translateX(4px)' : 'translateX(0)')
                        : 'translateX(-30px)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: `${point.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={18} color={point.color} />
                    </div>
                    <div>
                      <div style={{
                        fontSize: 14,
                        fontWeight: 600,
                        marginBottom: 2,
                      }}>
                        {point.label}
                      </div>
                      <div style={{
                        fontSize: 11,
                        color: 'rgba(245,240,235,0.4)',
                        lineHeight: 1.4,
                      }}>
                        {point.description}
                      </div>
                    </div>
                    <ChevronRight size={16} color="rgba(245,240,235,0.2)" style={{ flexShrink: 0 }} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: C&C Activities */}
          <div>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#E8913A',
              marginBottom: 16,
              textAlign: 'center',
            }}>
              C&C ACTIVITIES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ACTIVITIES.map((activity, i) => {
                const Icon = activity.icon;
                const isHighlighted = getNodeHighlight(activity.id);
                const isHovered = hoveredNode === activity.id;

                return (
                  <div
                    key={activity.id}
                    onMouseEnter={() => setHoveredNode(activity.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{
                      background: isHighlighted ? 'rgba(232,145,58,0.08)' : '#111111',
                      border: `1px solid ${isHighlighted ? '#E8913A' : isHovered ? 'rgba(232,145,58,0.25)' : 'rgba(245,240,235,0.06)'}`,
                      borderRadius: 14,
                      padding: '16px 16px',
                      transition: 'all 0.4s ease',
                      transitionDelay: `${i * 80 + 200}ms`,
                      opacity: visibleSections.has('flow') ? 1 : 0,
                      transform: visibleSections.has('flow')
                        ? 'translateY(0)'
                        : 'translateY(30px)',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 6,
                    }}>
                      <Icon size={18} color="#E8913A" />
                      <div style={{ fontSize: 14, fontWeight: 600 }}>
                        {activity.label}
                      </div>
                    </div>
                    <div style={{
                      fontSize: 12,
                      color: 'rgba(245,240,235,0.4)',
                      lineHeight: 1.4,
                      marginBottom: 6,
                    }}>
                      {activity.description}
                    </div>
                    <div style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      color: '#E8913A',
                      letterSpacing: 1,
                    }}>
                      {activity.stat}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 3: Outcomes */}
          <div>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#E8913A',
              marginBottom: 16,
              textAlign: 'center',
            }}>
              OUTCOMES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {OUTCOMES.map((outcome, i) => {
                const Icon = outcome.icon;
                const isHighlighted = getNodeHighlight(outcome.id);
                const isHovered = hoveredNode === outcome.id;

                return (
                  <div
                    key={outcome.id}
                    onMouseEnter={() => setHoveredNode(outcome.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => {
                      if (outcome.stories.length > 0) {
                        setSelectedStory(outcome.stories[0]);
                      }
                    }}
                    style={{
                      background: isHighlighted ? `${outcome.color}12` : '#111111',
                      border: `1px solid ${isHighlighted ? outcome.color : isHovered ? 'rgba(232,145,58,0.25)' : 'rgba(245,240,235,0.06)'}`,
                      borderRadius: 14,
                      padding: '16px 16px',
                      cursor: 'pointer',
                      transition: 'all 0.4s ease',
                      transitionDelay: `${i * 80 + 400}ms`,
                      opacity: visibleSections.has('flow') ? 1 : 0,
                      transform: visibleSections.has('flow')
                        ? (isHovered ? 'translateX(-4px)' : 'translateX(0)')
                        : 'translateX(30px)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <ChevronRight size={16} color="rgba(245,240,235,0.2)" style={{ flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: 14,
                        fontWeight: 600,
                        marginBottom: 2,
                      }}>
                        {outcome.label}
                      </div>
                      <div style={{
                        fontSize: 11,
                        color: 'rgba(245,240,235,0.4)',
                        lineHeight: 1.4,
                      }}>
                        {outcome.description}
                      </div>
                      <div style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 10,
                        color: outcome.color,
                        marginTop: 4,
                        letterSpacing: 1,
                      }}>
                        {outcome.stories.length} {outcome.stories.length === 1 ? 'STORY' : 'STORIES'}
                      </div>
                    </div>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: `${outcome.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={18} color={outcome.color} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile hint */}
        <div style={{
          textAlign: 'center',
          marginTop: 24,
          display: 'none',
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: 'rgba(245,240,235,0.3)',
            letterSpacing: 1,
          }}>
            SCROLL HORIZONTALLY TO SEE FULL FLOW
          </span>
        </div>
      </div>

      {/* Success Stories Grid */}
      <div
        ref={(el) => { sectionRefs.current.stories = el; }}
        data-section="stories"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '48px 24px 80px',
        }}
      >
        <div style={{
          textAlign: 'center',
          marginBottom: 32,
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
            margin: '0 0 24px',
          }}>
            Real People, Real Outcomes
          </h2>

          {/* Category Filters */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}>
            {[
              { id: 'all', label: 'All Stories', color: '#E8913A' },
              { id: 'landed', label: 'Jobs Landed', color: '#4CAF50' },
              { id: 'built', label: 'Companies Built', color: '#2196F3' },
              { id: 'leveled', label: 'Skills Leveled Up', color: '#FF9800' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 100,
                  border: `1px solid ${activeCategory === cat.id ? cat.color : 'rgba(245,240,235,0.12)'}`,
                  background: activeCategory === cat.id ? `${cat.color}15` : 'transparent',
                  color: activeCategory === cat.id ? cat.color : 'rgba(245,240,235,0.5)',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: activeCategory === cat.id ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  letterSpacing: activeCategory === cat.id ? 1 : 0,
                  textTransform: 'uppercase',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stories Grid */}
        <div className="co-stories-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 16,
        }}>
          {filteredStories.map(([key, story], index) => {
            const categoryColor = CATEGORY_COLORS[story.category];
            const isSelected = selectedStory === key;
            const isVisible = visibleSections.has('stories');

            return (
              <div
                key={key}
                onClick={() => setSelectedStory(isSelected ? null : key)}
                style={{
                  background: isSelected ? `${categoryColor}08` : '#111111',
                  border: `1px solid ${isSelected ? categoryColor : 'rgba(245,240,235,0.06)'}`,
                  borderRadius: 14,
                  padding: 24,
                  cursor: 'pointer',
                  transition: 'all 0.5s ease',
                  transitionDelay: `${(index % 3) * 100}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.borderColor = 'rgba(232,145,58,0.25)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.borderColor = 'rgba(245,240,235,0.06)';
                    e.currentTarget.style.transform = isVisible ? 'translateY(0)' : '';
                  }
                }}
              >
                {/* Tag & Category */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 12,
                }}>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                    color: categoryColor,
                    background: `${categoryColor}12`,
                    padding: '4px 10px',
                    borderRadius: 100,
                  }}>
                    {CATEGORY_LABELS[story.category]}
                  </span>
                  <span style={{
                    fontSize: 11,
                    color: 'rgba(245,240,235,0.3)',
                  }}>
                    {story.tag}
                  </span>
                </div>

                {/* Name */}
                <h3 style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 22,
                  fontWeight: 400,
                  margin: '0 0 8px',
                  lineHeight: 1.2,
                }}>
                  {story.name}
                </h3>

                {/* Headline */}
                <p style={{
                  fontSize: 14,
                  color: 'rgba(245,240,235,0.6)',
                  lineHeight: 1.5,
                  margin: '0 0 16px',
                }}>
                  {story.headline}
                </p>

                {/* Path Visualization */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  flexWrap: 'wrap',
                  marginBottom: isSelected ? 16 : 0,
                }}>
                  {story.path.map((nodeId, pi) => {
                    const node =
                      STARTING_POINTS.find((s) => s.id === nodeId) ||
                      ACTIVITIES.find((a) => a.id === nodeId) ||
                      OUTCOMES.find((o) => o.id === nodeId);
                    const nodeColor = node?.color || '#E8913A';

                    return (
                      <React.Fragment key={pi}>
                        <span style={{
                          fontSize: 10,
                          fontFamily: "'Space Mono', monospace",
                          color: nodeColor,
                          background: `${nodeColor}12`,
                          padding: '3px 8px',
                          borderRadius: 6,
                          whiteSpace: 'nowrap',
                          letterSpacing: 0.5,
                        }}>
                          {node?.label || nodeId}
                        </span>
                        {pi < story.path.length - 1 && (
                          <ArrowRight size={12} color="rgba(245,240,235,0.2)" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Expanded Quote */}
                {isSelected && (
                  <div style={{
                    background: 'rgba(245,240,235,0.03)',
                    borderLeft: `3px solid ${categoryColor}`,
                    padding: '16px 20px',
                    borderRadius: '0 10px 10px 0',
                    animation: 'fadeIn 0.4s ease',
                  }}>
                    <Quote size={16} color={`${categoryColor}60`} style={{ marginBottom: 8 }} />
                    <p style={{
                      fontSize: 14,
                      fontStyle: 'italic',
                      color: 'rgba(245,240,235,0.65)',
                      lineHeight: 1.6,
                      margin: 0,
                    }}>
                      "{story.quote}"
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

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
            Your Story Starts This Saturday
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.55)',
            maxWidth: 480,
            margin: '0 auto 28px',
            lineHeight: 1.6,
          }}>
            Derek, Raphael, Oleh, and every other success story started the same way --
            showing up to a single meetup. No application. No membership fee. Just bring your laptop.
          </p>
          <a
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
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#C4722C';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#E8913A';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            ATTEND YOUR FIRST EVENT
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 900px) {
          .co-flow-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 768px) {
          .co-stories-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
