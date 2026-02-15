import React, { useState, useEffect, useRef } from 'react';
import { Building2, Users, Award, Target, CheckCircle2, Globe, Phone, Mail, MapPin, FileText, Briefcase, Star, TrendingUp, Zap, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800', error: '#F44336',
};

const coreCompetencies = [
  {
    title: 'AI/ML Workforce Training',
    description: 'Hands-on training in AI engineering, machine learning, and large language model applications. Partnership with Anthropic (Claude Code Saturdays) and Google for AI curriculum delivery.',
    evidence: 'Weekly Claude Code workshops, AI Paper Discussion Sessions, Google Cloud/Gemini workshops. Community includes ML engineers, data scientists, and AI researchers.',
  },
  {
    title: 'Software Development Education',
    description: 'Full-stack development training through peer learning, coding challenges, and project-based workshops covering modern web technologies, cloud architecture, and DevOps.',
    evidence: '217 events covering coding fundamentals to advanced systems. LeetCode Wednesdays (biweekly). HackerHouse Coding Nights at Foundry startup hub.',
  },
  {
    title: 'Tech Entrepreneurship & Startup Development',
    description: 'Startup ecosystem integration including pitch competitions, founder coworking, demo days, and mentorship connecting aspiring entrepreneurs to investors and advisors.',
    evidence: 'Philly Founder Pitch Competition (277 RSVPs, 14 startups, judges from Ben Franklin, Wharton, MongoDB). Founder Friday Coworking at Pennovation Center (UPenn). 4 companies started through community.',
  },
  {
    title: 'Community-Based Workforce Development',
    description: 'Low-barrier, high-frequency community programming that serves as a talent pipeline and career accelerator for tech professionals at all levels, from career changers to senior engineers.',
    evidence: '3,562 members in under 2 years. 12+ recurring event formats. 4 members placed in tech jobs. 11 documented career outcomes. 4.7/5.0 satisfaction rating (362 reviews).',
  },
  {
    title: 'Digital Equity & Inclusion',
    description: 'Free, accessible tech education and community building in LMI neighborhoods. Primary venue in CRA-qualifying census tract near Temple University serving diverse Philadelphia communities.',
    evidence: 'All core programming is free. Turkish Brew (1444 N 7th St) located in LMI census tract. ADA accessible venue. No prerequisites for participation.',
  },
];

const pastPerformance = [
  { metric: '3,562', label: 'Community Members', sub: 'Largest Code & Coffee chapter nationally (of 26+ chapters, 35,000+ network)' },
  { metric: '217', label: 'Events Delivered', sub: 'In under 2 years (March 2024 - February 2026)' },
  { metric: '12+', label: 'Recurring Event Formats', sub: 'More weekly programming than Per Scholas, LaunchCode, and Code for Philly combined' },
  { metric: '11', label: 'Documented Career Outcomes', sub: '4 jobs landed, 4 companies started, 3 careers leveled up' },
  { metric: '4.7/5.0', label: 'Satisfaction Rating', sub: '362 reviews across 217 events' },
  { metric: '12', label: 'Active Sponsors & Partners', sub: 'Google, Anthropic, Pinecone, Ben Franklin Tech Partners, Pennovation (UPenn)' },
  { metric: '5', label: 'Press Features', sub: 'Technical.ly, TechTimes, International Business Times, Rolling Out' },
  { metric: '277', label: 'Pitch Competition RSVPs', sub: 'Largest single event -- 14 startups, 4 industry judges' },
];

const differentiators = [
  {
    title: 'Community-First Model',
    detail: 'Unlike traditional bootcamps (Per Scholas, Year Up, LaunchCode), C&C builds community before training. Members come for connections; skills and career outcomes emerge organically through peer learning and mentorship. Low-barrier, self-selecting, high-frequency.',
  },
  {
    title: 'AI-Forward Positioning',
    detail: 'The only Philadelphia tech community with direct partnerships with Anthropic and Google for AI programming. Claude Code Saturdays, AI Paper Discussion Sessions, and Google Cloud workshops position C&C as the city\'s AI learning hub.',
  },
  {
    title: 'Startup Ecosystem Integration',
    detail: 'The only workforce development-adjacent org that also functions as a startup ecosystem. Pitch competitions at Pennovation with Ben Franklin and Wharton judges, Founder Fridays, Demo Days bridge learning and company building.',
  },
  {
    title: 'Near-Zero Overhead',
    detail: 'All-volunteer, no office lease, venue partners provide space. Every dollar raised goes to programs. Program expense ratio would be exceptional once formalized.',
  },
  {
    title: 'National Network Scale',
    detail: 'Part of Code & Coffee national network (35,000+ members, 26+ chapters). Philadelphia is the largest and most active chapter, representing approximately 10% of national membership.',
  },
];

const naicsCodes = [
  { code: '611420', description: 'Computer Training', detail: 'Software development, AI/ML, data science, cybersecurity training programs' },
  { code: '611430', description: 'Professional and Management Development Training', detail: 'Leadership, entrepreneurship, and professional skills development' },
  { code: '611710', description: 'Educational Support Services', detail: 'Community-based educational programming, mentorship, career counseling' },
];

const certifications = [
  { status: 'active', label: 'Fiscal Sponsorship: The Hack Foundation, 501(c)(3)' },
  { status: 'pending', label: 'Independent 501(c)(3) status (filing in progress)' },
  { status: 'pending', label: 'SAM.gov registration (initiating February 2026)' },
  { status: 'planned', label: 'PA ETPL listing (target: Q3-Q4 2026)' },
  { status: 'planned', label: 'DUNS/UEI number (obtained through SAM.gov)' },
];

const keyPersonnel = [
  { name: 'Tony Siu', title: 'Founder & Executive Director', credentials: 'Ex-Google University Research (Computer Vision), a16z Speedrun cohort (Variant Inc Labs), published AI researcher, Temple University' },
  { name: 'Nolan Makatche', title: 'Co-Organizer, Pennovation Liaison', credentials: 'Pennovation Center community programming partner, startup ecosystem builder' },
  { name: 'Chris Crimi, CFA', title: 'Co-Organizer, Finance Lead', credentials: 'CFA charterholder, finance background, Pitch Competition co-organizer' },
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
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(30px)',
      transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
    }}>
      {children}
    </section>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
      {children}
    </div>
  );
}

function ExpandableCard({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${open ? C.borderHover : C.border}`,
      borderRadius: 14, overflow: 'hidden', transition: 'border-color 0.3s ease', marginBottom: 12,
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '20px 24px', background: 'transparent', border: 'none', color: C.text,
          cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600,
          textAlign: 'left',
        }}
      >
        {title}
        {open ? <ChevronUp size={18} color={C.accent} /> : <ChevronDown size={18} color={C.textMuted} />}
      </button>
      {open && (
        <div style={{ padding: '0 24px 20px', animation: 'fadeIn 0.3s ease' }}>
          {children}
        </div>
      )}
    </div>
  );
}

export default function CapabilityStatement() {
  const [navVisible, setNavVisible] = useState(false);
  const [printMode, setPrintMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => setNavVisible(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const wrap = { maxWidth: 900, margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{
      background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif",
      minHeight: '100vh', overflowX: 'hidden',
    }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @media print {
          body { background: white !important; color: black !important; }
          nav { display: none !important; }
        }
        @media (max-width: 640px) {
          .perf-grid { grid-template-columns: 1fr !important; }
          .naics-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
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
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, letterSpacing: 2, textTransform: 'uppercase' }}>
              Capability Statement
            </span>
          </div>
        </div>
      </nav>

      {/* PAGE 1 -- Header + Core Competencies + Past Performance */}
      <div style={{ padding: '100px 24px 0' }}>
        <div style={wrap}>

          {/* Organization Header */}
          <Section id="header">
            <div style={{
              background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, ${C.bgCard} 70%)`,
              border: `1px solid ${C.border}`, borderRadius: 20, padding: 'clamp(28px, 4vw, 48px)',
              marginBottom: 48,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24, marginBottom: 32 }}>
                <div>
                  <SectionLabel>Capability Statement</SectionLabel>
                  <h1 style={{
                    fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 52px)',
                    fontWeight: 400, fontStyle: 'italic', lineHeight: 1.1, margin: 0, marginBottom: 8,
                  }}>
                    Code & Coffee Philadelphia
                  </h1>
                  <p style={{ fontSize: 15, color: C.textMuted, margin: 0, maxWidth: 500 }}>
                    Community-driven technology workforce development and startup ecosystem programming serving 3,562+ members in the Philadelphia metro area.
                  </p>
                </div>
                <div style={{
                  background: C.bg, border: `1px solid ${C.border}`, borderRadius: 14,
                  padding: 20, minWidth: 220,
                }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
                    Organization Data
                  </div>
                  {[
                    { label: 'Legal Entity', value: 'The Hack Foundation' },
                    { label: 'EIN', value: '81-2908499' },
                    { label: 'Status', value: '501(c)(3) Fiscal Sponsor' },
                    { label: 'DUNS/UEI', value: 'Pending (SAM.gov)' },
                    { label: 'Founded', value: 'March 4, 2024' },
                    { label: 'Cage Code', value: 'Pending' },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: i < 5 ? 8 : 0 }}>
                      <span style={{ fontSize: 11, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 0.5 }}>{item.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, textAlign: 'right' }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mission */}
              <div style={{
                background: C.accentGlow, border: `1px solid ${C.borderHover}`, borderRadius: 12,
                padding: 20,
              }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 8 }}>
                  Mission
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.7, margin: 0, fontStyle: 'italic', fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18 }}>
                  Where developers, designers, and tech enthusiasts come together to learn, build, and grow. Code & Coffee Philadelphia is the community layer of Philadelphia's $92 billion tech ecosystem.
                </p>
              </div>
            </div>
          </Section>

          {/* Core Competencies */}
          <Section id="competencies">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>Core Competencies</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
                Areas of <span style={{ color: C.accent }}>expertise</span>
              </h2>
              {coreCompetencies.map((comp, i) => (
                <ExpandableCard key={i} title={comp.title} defaultOpen={i === 0}>
                  <p style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 12, marginTop: 0 }}>
                    {comp.description}
                  </p>
                  <div style={{
                    background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10,
                    padding: 14,
                  }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.accent, marginBottom: 6 }}>
                      Evidence
                    </div>
                    <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, margin: 0 }}>{comp.evidence}</p>
                  </div>
                </ExpandableCard>
              ))}
            </div>
          </Section>

          {/* Past Performance */}
          <Section id="performance">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>Past Performance</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
                Demonstrated <span style={{ color: C.accent }}>results</span>
              </h2>
              <div className="perf-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
                {pastPerformance.map((item, i) => (
                  <div key={i} style={{
                    background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
                    padding: 24, transition: 'border-color 0.3s ease',
                  }}>
                    <div style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700,
                      color: C.accent, marginBottom: 6,
                    }}>
                      {item.metric}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Key Outcomes */}
          <Section id="outcomes">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>Key Outcomes</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
                Documented <span style={{ color: C.accent }}>impact</span>
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                {[
                  {
                    category: 'Jobs Landed',
                    count: 4,
                    color: C.success,
                    names: ['Derek Meegan (SF startup)', 'Raphael Namberd (hackathon to hired)', 'Ikechukwu Anude (first internship to career)', 'Tony Siu (VC-backed startups)'],
                  },
                  {
                    category: 'Companies Built',
                    count: 4,
                    color: C.accent,
                    names: ['Nolan Makatche (community to 3,000 engineers)', 'Oleh Savchuk (Prepin.ai -- go-to-market via C&C)', 'Chris Crimi (found co-founders)', 'Christian Iosif (venture building)'],
                  },
                  {
                    category: 'Careers Leveled',
                    count: 3,
                    color: C.warning,
                    names: ['Drew Garraway (strategy to building)', 'Jason Cox (15-year dev comeback)', 'Jack Ciafardo (now hosts events at workplace)'],
                  },
                ].map((cat, i) => (
                  <div key={i} style={{
                    background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24,
                  }}>
                    <div style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 32, fontWeight: 700,
                      color: cat.color, marginBottom: 4,
                    }}>
                      {cat.count}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>{cat.category}</div>
                    {cat.names.map((name, j) => (
                      <div key={j} style={{
                        fontSize: 12, color: C.textMuted, lineHeight: 1.5, marginBottom: 4,
                        paddingLeft: 12, position: 'relative',
                      }}>
                        <span style={{ position: 'absolute', left: 0, color: cat.color }}>-</span>
                        {name}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* PAGE 2 -- Differentiators + NAICS + Certifications + Contact */}

          {/* Differentiators */}
          <Section id="differentiators">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>Differentiators</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
                Why Code & Coffee is <span style={{ color: C.accent }}>different</span>
              </h2>
              {differentiators.map((diff, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 16, padding: '20px 0',
                  borderBottom: i < differentiators.length - 1 ? `1px solid ${C.border}` : 'none',
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: C.accentGlow, border: `1px solid ${C.borderHover}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700, color: C.accent,
                  }}>
                    {i + 1}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{diff.title}</div>
                    <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7 }}>{diff.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* NAICS Codes */}
          <Section id="naics">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>NAICS Codes</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
                Industry classifications
              </h2>
              <div className="naics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
                {naicsCodes.map((naics, i) => (
                  <div key={i} style={{
                    background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24,
                  }}>
                    <div style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700,
                      color: C.accent, marginBottom: 8,
                    }}>
                      {naics.code}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{naics.description}</div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{naics.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Certifications & Registrations */}
          <Section id="certifications">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>Certifications & Registrations</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
                Compliance status
              </h2>
              <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
                {certifications.map((cert, i) => {
                  const statusColor = cert.status === 'active' ? C.success : cert.status === 'pending' ? C.warning : C.textFaint;
                  const statusLabel = cert.status === 'active' ? 'Active' : cert.status === 'pending' ? 'Pending' : 'Planned';
                  return (
                    <div key={i} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '14px 0', gap: 16,
                      borderBottom: i < certifications.length - 1 ? `1px solid ${C.border}` : 'none',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <CheckCircle2 size={16} color={statusColor} />
                        <span style={{ fontSize: 14 }}>{cert.label}</span>
                      </div>
                      <span style={{
                        fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2,
                        textTransform: 'uppercase', color: statusColor, fontWeight: 700,
                        padding: '3px 10px', borderRadius: 100,
                        background: `${statusColor}15`, border: `1px solid ${statusColor}30`,
                      }}>
                        {statusLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Section>

          {/* Key Personnel */}
          <Section id="personnel">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>Key Personnel</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 24 }}>
                Leadership team
              </h2>
              {keyPersonnel.map((person, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 16, padding: '16px 0',
                  borderBottom: i < keyPersonnel.length - 1 ? `1px solid ${C.border}` : 'none',
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: C.accentGlow, border: `1px solid ${C.borderHover}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: C.accent,
                  }}>
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{person.name}</div>
                    <div style={{ color: C.accent, marginBottom: 4, fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 0.5 }}>{person.title}</div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{person.credentials}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Sponsors & Partners */}
          <Section id="partners">
            <div style={{ marginBottom: 48 }}>
              <SectionLabel>Current Sponsors & Partners</SectionLabel>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {[
                  'Google', 'Anthropic', 'Pinecone', 'Ben Franklin Technology Partners',
                  'Pennovation Center (UPenn)', 'The Turkish Brew', 'Ionos', 'Pilot.com',
                  'SaaS Talent', 'One Six One Ventures', 'Brio', 'Long View Partners',
                ].map((name, i) => (
                  <span key={i} style={{
                    padding: '8px 16px', borderRadius: 100, border: `1px solid ${C.border}`,
                    fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.textMuted,
                    background: C.bgCard,
                  }}>
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </Section>

          {/* Contact Information */}
          <Section id="contact">
            <div style={{
              background: `radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.06) 0%, ${C.bgCard} 70%)`,
              border: `1px solid ${C.borderHover}`, borderRadius: 20,
              padding: 'clamp(28px, 4vw, 48px)', marginBottom: 48,
            }}>
              <SectionLabel>Contact Information</SectionLabel>
              <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(24px, 4vw, 36px)', fontStyle: 'italic', marginBottom: 32 }}>
                Get in touch
              </h2>
              <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <Building2 size={16} color={C.accent} />
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.accent }}>Organization</span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Code & Coffee Philadelphia</div>
                  <div style={{ fontSize: 13, color: C.textMuted }}>Operating as CodePhilly</div>
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <MapPin size={16} color={C.accent} />
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.accent }}>Primary Venue</span>
                  </div>
                  <div style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.6 }}>
                    The Turkish Brew<br />
                    1444 North 7th Street<br />
                    Philadelphia, PA 19122
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <Globe size={16} color={C.accent} />
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.accent }}>Digital</span>
                  </div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.8 }}>
                    <div>codephilly.com</div>
                    <div>phillycodes.rsvp</div>
                    <div>meetup.com/code-coffee-philly</div>
                    <div>@philly_codes</div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 32, paddingTop: 24, borderTop: `1px solid ${C.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 4 }}>
                      Legal Entity
                    </div>
                    <div style={{ fontSize: 13, color: C.textMuted }}>
                      The Hack Foundation (dba Hack Club) | 501(c)(3) | EIN 81-2908499
                    </div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 4 }}>
                      Donations
                    </div>
                    <div style={{ fontSize: 13, color: C.textMuted }}>
                      hcb.hackclub.com/donations/start/code-and-coffee-philadelphia
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

        </div>
      </div>

      {/* Footer */}
      <section style={{ padding: '40px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={wrap}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic', marginBottom: 4 }}>
                Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
              </div>
              <div style={{ fontSize: 12, color: C.textFaint }}>
                Federal Capability Statement -- Adapted for Screen Sharing
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.textFaint, fontFamily: "'Space Mono', monospace", letterSpacing: 1 }}>
              February 2026
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
