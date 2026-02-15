import React, { useState, useEffect, useRef } from 'react';
import {
  Users, Calendar, Briefcase, Building2, Repeat, Heart,
  Newspaper, Star, UserCheck, Cpu, TrendingUp, DollarSign,
  ChevronRight, X
} from 'lucide-react';

const METRICS_DATA = [
  {
    id: 'members',
    label: 'Community Members',
    value: 3562,
    display: '3,500+',
    icon: Users,
    color: '#E8913A',
    detail: {
      title: 'Membership Growth',
      description: 'From 0 to 3,562 Meetup members in under two years since founding in March 2024. The fastest-growing tech community in Philadelphia, representing approximately 10% of the entire Code & Coffee national network of 35,000+ members across 26+ chapters.',
      breakdown: [
        { label: 'Meetup Members', value: '3,562' },
        { label: 'LinkedIn Followers', value: '988' },
        { label: 'Discord Members', value: 'Active Community' },
        { label: 'National Network', value: '35,000+ (26+ chapters)' },
        { label: 'Growth Rate', value: '~178 members/month' },
      ]
    }
  },
  {
    id: 'events',
    label: 'Events Hosted',
    value: 217,
    display: '204+',
    icon: Calendar,
    color: '#E8913A',
    detail: {
      title: 'Event Programming',
      description: '217 events in approximately 23 months -- an average of 2.4 events per week. More programming than Per Scholas Philly, LaunchCode Philly, and Code for Philly combined, with 12+ recurring formats and 51 upcoming events scheduled at any given time.',
      breakdown: [
        { label: 'Past Events', value: '217' },
        { label: 'Upcoming (at any time)', value: '~51' },
        { label: 'Recurring Formats', value: '12+' },
        { label: 'Events per Week', value: '~2.4' },
        { label: 'Active Venues', value: '5+' },
      ]
    }
  },
  {
    id: 'jobs',
    label: 'Jobs Landed',
    value: 4,
    display: '4',
    icon: Briefcase,
    color: '#4CAF50',
    detail: {
      title: 'Career Placements',
      description: 'Four documented cases of members landing tech jobs directly through Code & Coffee involvement -- from first internships to positions at the fastest-growing startups in San Francisco.',
      breakdown: [
        { label: 'Derek Meegan', value: 'SF Startup (fast-growing)' },
        { label: 'Raphael Namberd', value: 'Full-time (via hackathon)' },
        { label: 'Ikechukwu Anude', value: 'First internship to career' },
        { label: 'Tony Siu', value: 'VC-backed startups (SF/LA)' },
      ]
    }
  },
  {
    id: 'companies',
    label: 'Companies Started',
    value: 4,
    display: '4',
    icon: Building2,
    color: '#2196F3',
    detail: {
      title: 'Venture Creation',
      description: 'Four members have started or significantly advanced companies through Code & Coffee connections, mentorship, and resources. The Pitch Competition at Pennovation Center featured 14 startups from the community.',
      breakdown: [
        { label: 'Nolan Makatche', value: 'Community-driven venture' },
        { label: 'Oleh Savchuk', value: 'Prepin.ai (AI startup)' },
        { label: 'Chris Crimi', value: 'Found co-founders at C&C' },
        { label: 'Christian Iosif', value: 'Entrepreneurial ventures' },
        { label: 'Pitch Competition', value: '14 startups pitched' },
      ]
    }
  },
  {
    id: 'weekly',
    label: 'Weekly Event Types',
    value: 6,
    display: '6+',
    icon: Repeat,
    color: '#E8913A',
    detail: {
      title: 'Recurring Programming',
      description: '12+ recurring event formats per week/month, including Saturday and Sunday meetups, AI workshops, LeetCode sessions, paper reading groups, founder coworking, and more.',
      breakdown: [
        { label: 'OG Code & Coffee', value: 'Every Saturday 1pm' },
        { label: 'Coding on Localhost', value: 'Every Sunday 1pm' },
        { label: 'Claude Code Saturdays', value: 'Recurring Saturdays' },
        { label: 'LeetCode Wednesdays', value: 'Biweekly' },
        { label: 'Founder Fridays', value: 'Weekly at Pennovation' },
        { label: 'AI Paper Discussion', value: 'Biweekly' },
      ]
    }
  },
  {
    id: 'sponsors',
    label: 'Active Sponsors',
    value: 12,
    display: '12',
    icon: Heart,
    color: '#FF5722',
    detail: {
      title: 'Sponsor Partners',
      description: 'Twelve confirmed sponsors including major tech companies, investment firms, and venue partners. No other all-volunteer tech meetup in Philadelphia has this tier of institutional support.',
      breakdown: [
        { label: 'Google', value: 'Tech/Event Partner' },
        { label: 'Anthropic', value: 'AI Workshop Partner' },
        { label: 'Pennovation (UPenn)', value: 'Venue/Institutional' },
        { label: 'Ben Franklin Tech Partners', value: 'Investment/Ecosystem' },
        { label: 'Pinecone', value: 'Tech/Event Partner' },
        { label: '+7 More Partners', value: 'Tech, Finance, Recruiting' },
      ]
    }
  },
  {
    id: 'press',
    label: 'Press Features',
    value: 5,
    display: '5+',
    icon: Newspaper,
    color: '#9C27B0',
    detail: {
      title: 'Media Coverage',
      description: 'Five press features in 12 months across major technology and business publications, positioning Code & Coffee as Philadelphia\'s rising tech community.',
      breakdown: [
        { label: 'Technical.ly', value: 'Feb 2026 -- 3,500-member profile' },
        { label: 'Tech Times', value: 'Feb 2026 -- Mission feature' },
        { label: 'Intl Business Times', value: 'Jan 2026 -- Tony Siu profile' },
        { label: 'Technical.ly', value: 'Sept 2025 -- Top 10 meetups' },
        { label: 'Rolling Out', value: 'Mar 2025 -- Top 10 tech events' },
      ]
    }
  },
  {
    id: 'rating',
    label: 'Meetup Rating',
    value: 4.7,
    display: '4.7',
    suffix: '/5.0',
    icon: Star,
    color: '#FFC107',
    detail: {
      title: 'Community Satisfaction',
      description: 'A 4.7 out of 5.0 rating across 362 reviews on Meetup, demonstrating consistently high-quality programming and member experience. This satisfaction level is sustained across 217 events and 3,562 members.',
      breakdown: [
        { label: 'Overall Rating', value: '4.7 / 5.0' },
        { label: 'Total Reviews', value: '362' },
        { label: 'Events Rated', value: '217' },
        { label: 'Primary Venue (Turkish Brew)', value: '4.9 on Google' },
      ]
    }
  },
  {
    id: 'organizers',
    label: 'Active Organizers',
    value: 15,
    display: '15',
    icon: UserCheck,
    color: '#00BCD4',
    detail: {
      title: 'Leadership Team',
      description: 'Fifteen active volunteer organizers, each contributing specialized skills from engineering, finance, design, and community building. All-volunteer, zero paid staff -- every dollar goes directly to programs.',
      breakdown: [
        { label: 'Tony Siu', value: 'Founder, Ex-Google Research' },
        { label: 'Eve', value: 'Organizer' },
        { label: 'Vish', value: 'Organizer' },
        { label: 'Derek Meegan', value: 'Co-organizer, Event Host' },
        { label: 'Nolan Makatche', value: 'Pennovation Partnership' },
        { label: '+10 More Organizers', value: 'Active volunteers' },
      ]
    }
  },
  {
    id: 'technologies',
    label: 'Technologies Covered',
    value: 50,
    display: '50+',
    icon: Cpu,
    color: '#E8913A',
    detail: {
      title: 'Technology Coverage',
      description: 'From Python and JavaScript to cutting-edge AI frameworks, Code & Coffee workshops and discussions cover 50+ technologies across the full stack.',
      breakdown: [
        { label: 'AI/ML', value: 'Claude, GPT, Manus, Diffusion Models' },
        { label: 'Languages', value: 'Python, JS/TS, Rust, Go, Java' },
        { label: 'Frameworks', value: 'React, Next.js, FastAPI, Django' },
        { label: 'Data', value: 'Pinecone, PostgreSQL, Redis, Pandas' },
        { label: 'Cloud', value: 'AWS, GCP, Azure, Vercel' },
        { label: 'DevOps', value: 'Docker, K8s, CI/CD, Git' },
      ]
    }
  },
];

const TECH_TAGS = [
  'Python', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
  'Claude AI', 'GPT', 'Manus AI', 'LangChain', 'Pinecone', 'TensorFlow',
  'PyTorch', 'Rust', 'Go', 'Java', 'PostgreSQL', 'MongoDB', 'Redis',
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'FastAPI', 'Django',
  'Vue.js', 'Svelte', 'GraphQL', 'REST', 'Git', 'CI/CD', 'Vercel',
  'Figma', 'Tailwind', 'Three.js', 'WebGL', 'OpenCV', 'Pandas',
  'Scikit-learn', 'Jupyter', 'RAG', 'Vector DBs', 'Diffusion Models',
  'Transformers', 'Computer Vision', 'NLP', 'LLMs', 'Agents', 'MCP',
];

const ECONOMIC_IMPACT = {
  jobsLanded: 4,
  avgSalary: 121187,
  companiesStarted: 4,
  estimatedCompanyRevenue: 500000,
  memberUpskillValue: 3500 * 0.15 * 5000,
  taxMultiplier: 0.28,
};

export default function CommunityDashboard() {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [visibleMetrics, setVisibleMetrics] = useState(new Set());
  const [techCloudVisible, setTechCloudVisible] = useState(false);
  const [impactVisible, setImpactVisible] = useState(false);
  const metricRefs = useRef({});
  const techRef = useRef(null);
  const impactRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            if (id === 'techcloud') {
              setTechCloudVisible(true);
            } else if (id === 'impact') {
              setImpactVisible(true);
            } else if (id) {
              setVisibleMetrics((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    Object.values(metricRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    if (techRef.current) observer.observe(techRef.current);
    if (impactRef.current) observer.observe(impactRef.current);

    return () => observer.disconnect();
  }, []);

  const AnimatedCounter = ({ end, duration = 2200, visible, suffix = '' }) => {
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

  const totalDirectSalaryImpact = ECONOMIC_IMPACT.jobsLanded * ECONOMIC_IMPACT.avgSalary;
  const totalCompanyRevenue = ECONOMIC_IMPACT.companiesStarted * ECONOMIC_IMPACT.estimatedCompanyRevenue;
  const memberUpskillValue = ECONOMIC_IMPACT.memberUpskillValue;
  const totalEconomic = totalDirectSalaryImpact + totalCompanyRevenue + memberUpskillValue;
  const taxRevenue = totalEconomic * ECONOMIC_IMPACT.taxMultiplier;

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
          LIVE COMMUNITY METRICS
        </div>
        <h1 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 400,
          fontStyle: 'italic',
          lineHeight: 1.1,
          margin: '0 0 16px',
        }}>
          Built by the Community. Measured by Impact.
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: 'rgba(245,240,235,0.55)',
          maxWidth: 600,
          margin: '0 auto 16px',
          lineHeight: 1.6,
        }}>
          Every metric is real, documented, and independently verifiable.
          Click any card to explore the full breakdown.
        </p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '6px 14px',
          borderRadius: 100,
          background: 'rgba(76,175,80,0.1)',
          border: '1px solid rgba(76,175,80,0.2)',
        }}>
          <div style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#4CAF50',
            animation: 'pulse 2s ease-in-out infinite',
          }} />
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: '#4CAF50',
            letterSpacing: 1,
          }}>
            DATA AS OF FEBRUARY 2026
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 48px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 16,
      }}>
        {METRICS_DATA.map((metric, index) => {
          const Icon = metric.icon;
          const isVisible = visibleMetrics.has(metric.id);

          return (
            <div
              key={metric.id}
              ref={(el) => { metricRefs.current[metric.id] = el; }}
              data-id={metric.id}
              onClick={() => setSelectedMetric(metric)}
              style={{
                background: '#111111',
                border: '1px solid rgba(245,240,235,0.06)',
                borderRadius: 14,
                padding: '28px 20px',
                cursor: 'pointer',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                transitionDelay: `${index * 80}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(232,145,58,0.25)';
                e.currentTarget.style.transform = 'translateY(-4px) scale(1)';
                e.currentTarget.style.boxShadow = `0 12px 40px rgba(${metric.color === '#E8913A' ? '232,145,58' : metric.color === '#4CAF50' ? '76,175,80' : metric.color === '#2196F3' ? '33,150,243' : '232,145,58'},0.1)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245,240,235,0.06)';
                e.currentTarget.style.transform = isVisible ? 'translateY(0) scale(1)' : '';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Glow effect */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${metric.color}, transparent)`,
                opacity: 0.4,
              }} />

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: `${metric.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={20} color={metric.color} />
                </div>
                <ChevronRight size={16} color="rgba(245,240,235,0.2)" />
              </div>

              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 32,
                fontWeight: 700,
                color: metric.color,
                marginBottom: 4,
                lineHeight: 1,
              }}>
                <AnimatedCounter
                  end={metric.value}
                  visible={isVisible}
                  suffix={metric.value > 100 ? '+' : metric.suffix || ''}
                />
              </div>

              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                textTransform: 'uppercase',
                color: 'rgba(245,240,235,0.45)',
                letterSpacing: 0.5,
              }}>
                {metric.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Technology Tag Cloud */}
      <div
        ref={techRef}
        data-id="techcloud"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '48px 24px',
        }}
      >
        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          padding: 'clamp(32px, 5vw, 48px)',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            TECHNOLOGY ECOSYSTEM
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            50+ Technologies, One Community
          </h2>
          <p style={{
            fontSize: 15,
            color: 'rgba(245,240,235,0.45)',
            marginBottom: 32,
            maxWidth: 560,
          }}>
            From AI/ML to systems programming, from frontend frameworks to cloud infrastructure.
          </p>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            justifyContent: 'center',
          }}>
            {TECH_TAGS.map((tag, i) => {
              const sizes = [13, 14, 15, 16, 18, 20];
              const size = sizes[((i * 7 + 3) % sizes.length)];
              const isAI = ['Claude AI', 'GPT', 'Manus AI', 'LLMs', 'Agents', 'Transformers', 'RAG', 'Diffusion Models', 'NLP', 'Computer Vision', 'MCP'].includes(tag);

              return (
                <span
                  key={tag}
                  style={{
                    display: 'inline-block',
                    padding: `${size > 16 ? 8 : 6}px ${size > 16 ? 16 : 12}px`,
                    borderRadius: 100,
                    border: `1px solid ${isAI ? 'rgba(232,145,58,0.3)' : 'rgba(245,240,235,0.08)'}`,
                    background: isAI ? 'rgba(232,145,58,0.06)' : 'transparent',
                    color: isAI ? '#E8913A' : 'rgba(245,240,235,0.5)',
                    fontSize: size,
                    fontWeight: isAI ? 600 : 400,
                    transition: 'all 0.6s ease',
                    transitionDelay: `${i * 30}ms`,
                    opacity: techCloudVisible ? 1 : 0,
                    transform: techCloudVisible ? 'scale(1)' : 'scale(0.7)',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = '#E8913A';
                    e.target.style.color = '#E8913A';
                    e.target.style.background = 'rgba(232,145,58,0.08)';
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = isAI ? 'rgba(232,145,58,0.3)' : 'rgba(245,240,235,0.08)';
                    e.target.style.color = isAI ? '#E8913A' : 'rgba(245,240,235,0.5)';
                    e.target.style.background = isAI ? 'rgba(232,145,58,0.06)' : 'transparent';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Economic Impact Section */}
      <div
        ref={impactRef}
        data-id="impact"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '24px 24px 80px',
        }}
      >
        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          padding: 'clamp(32px, 5vw, 48px)',
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 70%)',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            ESTIMATED ECONOMIC IMPACT
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 8px',
          }}>
            Generating Real Value for Philadelphia
          </h2>
          <p style={{
            fontSize: 15,
            color: 'rgba(245,240,235,0.45)',
            marginBottom: 40,
            maxWidth: 620,
          }}>
            Conservative estimate based on documented outcomes, Philadelphia's average tech salary of $121,187,
            and member-reported career advancement.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
            marginBottom: 40,
          }}>
            {[
              {
                label: 'Direct Salary Impact',
                value: totalDirectSalaryImpact,
                formula: '4 jobs x $121,187 avg salary',
                icon: Briefcase,
              },
              {
                label: 'Venture Creation',
                value: totalCompanyRevenue,
                formula: '4 companies x $500K est. revenue',
                icon: Building2,
              },
              {
                label: 'Member Upskilling Value',
                value: memberUpskillValue,
                formula: '15% of 3,500 members x $5K skill premium',
                icon: TrendingUp,
              },
              {
                label: 'Est. Tax Revenue Generated',
                value: taxRevenue,
                formula: '28% effective rate on economic activity',
                icon: DollarSign,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{
                  background: 'rgba(245,240,235,0.03)',
                  borderRadius: 12,
                  padding: '24px 20px',
                  transition: 'all 0.6s ease',
                  transitionDelay: `${i * 150}ms`,
                  opacity: impactVisible ? 1 : 0,
                  transform: impactVisible ? 'translateY(0)' : 'translateY(20px)',
                }}>
                  <Icon size={20} color="#E8913A" style={{ marginBottom: 12 }} />
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#E8913A',
                    marginBottom: 4,
                  }}>
                    ${(item.value / 1000000).toFixed(1)}M
                  </div>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#F5F0EB',
                    marginBottom: 4,
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10,
                    color: 'rgba(245,240,235,0.35)',
                    letterSpacing: 0.5,
                  }}>
                    {item.formula}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Total Impact */}
          <div style={{
            textAlign: 'center',
            padding: '32px 24px',
            background: 'rgba(232,145,58,0.04)',
            borderRadius: 12,
            border: '1px solid rgba(232,145,58,0.15)',
            marginBottom: 20,
          }}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'rgba(245,240,235,0.45)',
              marginBottom: 8,
            }}>
              TOTAL ESTIMATED ECONOMIC IMPACT
            </div>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 'clamp(36px, 6vw, 56px)',
              fontWeight: 700,
              color: '#E8913A',
              marginBottom: 8,
              transition: 'all 1s ease',
              opacity: impactVisible ? 1 : 0,
            }}>
              ${(totalEconomic / 1000000).toFixed(1)}M+
            </div>
            <p style={{
              fontSize: 14,
              color: 'rgba(245,240,235,0.45)',
              maxWidth: 500,
              margin: '0 auto',
              lineHeight: 1.6,
            }}>
              in economic value generated for the Philadelphia region through career placements,
              venture creation, and workforce upskilling since March 2024.
            </p>
          </div>

          {/* Cost-Effectiveness Callout */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 12,
          }}>
            <div style={{
              padding: '16px',
              background: 'rgba(76,175,80,0.04)',
              borderRadius: 10,
              border: '1px solid rgba(76,175,80,0.12)',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: '#4CAF50' }}>$0</div>
              <div style={{ fontSize: 11, color: 'rgba(245,240,235,0.45)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Cost per member</div>
            </div>
            <div style={{
              padding: '16px',
              background: 'rgba(76,175,80,0.04)',
              borderRadius: 10,
              border: '1px solid rgba(76,175,80,0.12)',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: '#4CAF50' }}>~100%</div>
              <div style={{ fontSize: 11, color: 'rgba(245,240,235,0.45)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Program expense ratio</div>
            </div>
            <div style={{
              padding: '16px',
              background: 'rgba(76,175,80,0.04)',
              borderRadius: 10,
              border: '1px solid rgba(76,175,80,0.12)',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: '#4CAF50' }}>0</div>
              <div style={{ fontSize: 11, color: 'rgba(245,240,235,0.45)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Paid staff</div>
            </div>
          </div>
        </div>
      </div>

      {/* Philadelphia Ecosystem Context */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 80px',
      }}>
        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          padding: 'clamp(32px, 5vw, 48px)',
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#E8913A',
            marginBottom: 8,
          }}>
            PHILADELPHIA TECH ECOSYSTEM
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(24px, 4vw, 32px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 32px',
          }}>
            C&C in Context
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
          }}>
            {[
              { value: '$92B', label: 'Tech Ecosystem Value' },
              { value: '235K+', label: 'Tech Positions' },
              { value: '#13', label: 'Global Startup Ranking' },
              { value: '$121K', label: 'Avg Tech Salary' },
              { value: '$576M', label: 'AI Startup Funding (2024)' },
              { value: 'Top 10', label: 'VC Market (PitchBook)' },
            ].map((stat, i) => (
              <div key={i} style={{
                padding: '20px 16px',
                textAlign: 'center',
                background: 'rgba(245,240,235,0.02)',
                borderRadius: 10,
              }}>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#E8913A',
                  marginBottom: 4,
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  color: 'rgba(245,240,235,0.45)',
                  letterSpacing: 0.5,
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <p style={{
            fontSize: 13,
            color: 'rgba(245,240,235,0.35)',
            marginTop: 20,
            fontStyle: 'italic',
            textAlign: 'center',
          }}>
            Sources: Startup Genome 2024, PitchBook 2025, CompTIA, Philadelphia Dept. of Commerce
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 80px',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(28px, 4vw, 40px)',
          fontWeight: 400,
          fontStyle: 'italic',
          margin: '0 0 12px',
        }}>
          Be Part of the Growth
        </h2>
        <p style={{
          fontSize: 16,
          color: 'rgba(245,240,235,0.55)',
          maxWidth: 480,
          margin: '0 auto 28px',
          lineHeight: 1.6,
        }}>
          Join 3,500+ members building the future of Philadelphia's tech ecosystem.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <a
            href="https://meetup.com/code-coffee-philly"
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
            JOIN THE COMMUNITY
          </a>
          <a
            href="https://hcb.hackclub.com/donations/start/code-and-coffee-philadelphia"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '14px 36px',
              background: 'transparent',
              color: 'rgba(245,240,235,0.5)',
              borderRadius: 100,
              border: '1px solid rgba(245,240,235,0.12)',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'rgba(232,145,58,0.4)';
              e.target.style.color = '#E8913A';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'rgba(245,240,235,0.12)';
              e.target.style.color = 'rgba(245,240,235,0.5)';
            }}
          >
            SUPPORT OUR MISSION
          </a>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedMetric && (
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
          onClick={() => setSelectedMetric(null)}
        >
          <div
            style={{
              background: '#111111',
              borderRadius: 16,
              maxWidth: 560,
              width: '100%',
              maxHeight: '80vh',
              overflow: 'auto',
              border: '1px solid rgba(245,240,235,0.1)',
              animation: 'slideUp 0.3s ease',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ padding: '32px 32px 0' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 20,
              }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: `${selectedMetric.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {React.createElement(selectedMetric.icon, { size: 24, color: selectedMetric.color })}
                </div>
                <button
                  onClick={() => setSelectedMetric(null)}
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
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 40,
                fontWeight: 700,
                color: selectedMetric.color,
                marginBottom: 4,
              }}>
                {selectedMetric.display}{selectedMetric.suffix || (selectedMetric.value > 100 ? '+' : '')}
              </div>
              <h2 style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: 28,
                fontWeight: 400,
                margin: '0 0 16px',
              }}>
                {selectedMetric.detail.title}
              </h2>
              <p style={{
                fontSize: 15,
                color: 'rgba(245,240,235,0.6)',
                lineHeight: 1.65,
                marginBottom: 24,
              }}>
                {selectedMetric.detail.description}
              </p>
            </div>

            <div style={{
              padding: '0 32px 32px',
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: '#E8913A',
                marginBottom: 12,
              }}>
                BREAKDOWN
              </div>
              {selectedMetric.detail.breakdown.map((item, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: i < selectedMetric.detail.breakdown.length - 1
                    ? '1px solid rgba(245,240,235,0.06)'
                    : 'none',
                }}>
                  <span style={{ fontSize: 14, color: 'rgba(245,240,235,0.7)' }}>
                    {item.label}
                  </span>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 13,
                    fontWeight: 700,
                    color: selectedMetric.color,
                  }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 0 0 rgba(76,175,80,0.4); }
          50% { opacity: 0.5; transform: scale(0.85); box-shadow: 0 0 0 4px rgba(76,175,80,0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes shimmerText {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
}
