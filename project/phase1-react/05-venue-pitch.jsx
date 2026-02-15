import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Users, Camera, Share2, Globe, Wifi, Zap, Monitor, Star, ArrowRight, ChevronRight, CheckCircle, Coffee, Award, Building2 } from 'lucide-react';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800',
};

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

function StatBlock({ value, label, sub }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: C.accent }}>
        {value}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: C.textMuted, marginTop: 4 }}>
        {label}
      </div>
      {sub && <div style={{ fontSize: 10, color: C.textFaint, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

export default function VenuePitch() {
  const [activeCase, setActiveCase] = useState(0);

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
            <MapPin size={18} color={C.accent} />
            <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic' }}>
              Code & Coffee <span style={{ color: C.accent }}>Philadelphia</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 2, textTransform: 'uppercase' }}>
              Venue Partnership
            </span>
            <HoverButton primary style={{ padding: '10px 24px', fontSize: 11 }}>Become a Venue Partner</HoverButton>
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
          <SectionLabel>Venue Partnership Opportunity</SectionLabel>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(38px, 6vw, 72px)', fontWeight: 400, fontStyle: 'italic',
            lineHeight: 1.08, marginBottom: 28, maxWidth: 850,
          }}>
            Guaranteed foot traffic.<br />
            Press coverage.<br />
            <span style={{ color: C.accent }}>Social media exposure.</span>
          </h1>
          <p style={{ fontSize: 18, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            Code & Coffee Philadelphia brings 3,500+ members, 12+ weekly event formats, and press coverage
            from Technical.ly, Tech Times, and International Business Times directly to your venue.
            We have done it at Turkish Brew. We have done it at Pennovation Center. Your space is next.
          </p>
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', marginBottom: 48 }}>
            {[
              { num: 3500, suffix: '+', label: 'Active Members' },
              { num: 204, suffix: '+', label: 'Events Hosted' },
              { num: 277, suffix: '', label: 'Largest Single Event' },
              { num: 5, suffix: '', label: 'Press Features' },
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
            <HoverButton primary>Become a Venue Partner <ChevronRight size={16} /></HoverButton>
            <HoverButton primary={false}>View Our Events</HoverButton>
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <Section id="value">
        <div style={wrap}>
          <SectionLabel>The Value Proposition</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16 }}>
            What your venue gets from <span style={{ color: C.accent }}>hosting us</span>
          </h2>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            We are not a one-off meetup that books once and disappears. Code & Coffee delivers
            consistent, recurring foot traffic with a professional tech audience that spends money,
            leaves reviews, and tells their networks.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              {
                icon: Users, title: 'Guaranteed Recurring Traffic',
                desc: 'Weekly and biweekly events bring 30-100+ attendees on a predictable schedule. Our Turkish Brew partnership generates consistent Saturday afternoon traffic that extends into evening dining.',
              },
              {
                icon: Camera, title: 'Press Coverage',
                desc: 'Featured in Technical.ly, Tech Times, International Business Times, and Rolling Out. Your venue appears in our press materials and event coverage, reaching Philadelphia\'s tech media ecosystem.',
              },
              {
                icon: Share2, title: 'Social Media Exposure',
                desc: 'Every event is promoted across Meetup (3,500+ members), LinkedIn (988 followers), Instagram (@philly_codes), Discord, and Substack. Your venue is tagged, mentioned, and visually featured.',
              },
              {
                icon: Star, title: 'High-Quality Audience',
                desc: 'Software engineers, startup founders, data scientists, and tech professionals. Average tech salary in Philadelphia: $121,187. These are high-spending, community-minded professionals.',
              },
              {
                icon: Globe, title: 'National Network',
                desc: 'Part of the Code & Coffee national network spanning 26+ chapters and 35,000+ members. National visitors frequently attend Philadelphia events when traveling.',
              },
              {
                icon: Award, title: 'Community Reputation',
                desc: '4.7/5.0 rating across 362 reviews. Our members are respectful, professional, and community-oriented. We leave venues better than we found them.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Card key={i}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 10, background: C.accentGlow,
                    border: `1px solid ${C.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16,
                  }}>
                    <Icon size={20} color={C.accent} />
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{item.title}</div>
                  <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7 }}>{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </Section>

      {/* CASE STUDIES */}
      <Section id="case-studies">
        <div style={wrap}>
          <SectionLabel>Proven Track Record</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 32 }}>
            Two venue partnerships, <span style={{ color: C.accent }}>two success stories</span>
          </h2>

          <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
            {['The Turkish Brew', 'Pennovation Center'].map((name, i) => (
              <button
                key={i}
                onClick={() => setActiveCase(i)}
                style={{
                  background: activeCase === i ? C.accent : 'transparent',
                  color: activeCase === i ? C.bg : C.textMuted,
                  border: `1px solid ${activeCase === i ? C.accent : C.border}`,
                  borderRadius: 100, padding: '10px 24px',
                  fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {name}
              </button>
            ))}
          </div>

          {/* Turkish Brew Case Study */}
          <div style={{
            opacity: activeCase === 0 ? 1 : 0,
            maxHeight: activeCase === 0 ? '2000px' : '0',
            overflow: 'hidden',
            transition: 'opacity 0.5s ease, max-height 0.5s ease',
            pointerEvents: activeCase === 0 ? 'auto' : 'none',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
              <Card style={{ borderLeft: `3px solid ${C.accent}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <Coffee size={22} color={C.accent} />
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 600 }}>The Turkish Brew</div>
                    <div style={{ fontSize: 13, color: C.textMuted }}>Primary Home Venue since 2024</div>
                  </div>
                </div>
                <div style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
                  1444 North 7th Street, Philadelphia, PA 19122. A 100% halal Turkish restaurant and cafe
                  that became our home base. What started as a Saturday afternoon coding meetup has turned
                  into a consistent revenue driver and community anchor for the venue.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                  {['4.9 Google Rating', '290+ Reviews', '2,000 sq ft', '100-person capacity'].map((tag, i) => (
                    <span key={i} style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 1,
                      padding: '4px 12px', borderRadius: 100, border: `1px solid ${C.border}`, color: C.textMuted,
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>

              <Card>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 20 }}>
                  Partnership Impact
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <StatBlock value="100+" label="Weekly Attendees" sub="Every Saturday afternoon" />
                  <StatBlock value="50+" label="Events Hosted" sub="Since partnership began" />
                  <StatBlock value="3,500+" label="Members Exposed" sub="To Turkish Brew brand" />
                  <StatBlock value="5" label="Press Features" sub="Mentioning Turkish Brew" />
                </div>
                <div style={{ marginTop: 20, padding: 16, background: C.bg, borderRadius: 10, border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Revenue Impact</div>
                  <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>
                    Event hire starting at $175 per session, plus significant F&B revenue from attendees
                    purchasing Turkish coffee, meals, and snacks during events. Many members return as
                    regular customers throughout the week.
                  </p>
                </div>
              </Card>
            </div>

            <div style={{
              marginTop: 20, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24,
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
                What Turkish Brew Gets From Us
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12 }}>
                {[
                  'Consistent Saturday foot traffic (100+ weekly)',
                  'Featured on codephilly.com as home venue',
                  'Tagged in all social media event posts',
                  'Mentioned in Technical.ly and Tech Times press',
                  'Listed as venue partner in Meetup descriptions',
                  'Included in Sponsorship Prospectus as partner',
                  'F&B revenue from event attendees',
                  'Google/Yelp reviews from community members',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <CheckCircle size={14} color={C.success} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: C.textMuted }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pennovation Case Study */}
          <div style={{
            opacity: activeCase === 1 ? 1 : 0,
            maxHeight: activeCase === 1 ? '2000px' : '0',
            overflow: 'hidden',
            transition: 'opacity 0.5s ease, max-height 0.5s ease',
            pointerEvents: activeCase === 1 ? 'auto' : 'none',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
              <Card style={{ borderLeft: `3px solid ${C.accent}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <Building2 size={22} color={C.accent} />
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 600 }}>Pennovation Center</div>
                    <div style={{ fontSize: 13, color: C.textMuted }}>UPenn's $37.5M Innovation Hub</div>
                  </div>
                </div>
                <div style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7, marginBottom: 20 }}>
                  3401 Grays Ferry Ave, Philadelphia. A 58,000 sq ft innovation hub that is part
                  of the 23-acre Pennovation Works campus. Houses 70+ companies in robotics, life sciences,
                  and software. Our partnership brings the broader Philadelphia tech community directly into
                  their ecosystem.
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                  {['58,000 sq ft', '70+ Companies', '$37.5M Investment', 'UPenn-backed'].map((tag, i) => (
                    <span key={i} style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 1,
                      padding: '4px 12px', borderRadius: 100, border: `1px solid ${C.border}`, color: C.textMuted,
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>

              <Card>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 20 }}>
                  Marquee Event Impact
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <StatBlock value="277" label="Pitch Competition RSVPs" sub="January 16, 2026" />
                  <StatBlock value="14" label="Startups Pitched" sub="From 28 applications" />
                  <StatBlock value="4" label="Industry Judges" sub="Ben Franklin, Wharton, MongoDB" />
                  <StatBlock value="8" label="Corporate Partners" sub="Google, Pinecone, Ben Franklin" />
                </div>
                <div style={{ marginTop: 20, padding: 16, background: C.bg, borderRadius: 10, border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Event Types Hosted</div>
                  <p style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>
                    Philly Founder Pitch Competition (277 RSVPs), Founder Demo Day (March 2026),
                    Founder Friday Startup Coworking (weekly, 10am-6pm). Pennovation gets direct
                    exposure to Philadelphia's most active startup community.
                  </p>
                </div>
              </Card>
            </div>

            <div style={{
              marginTop: 20, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24,
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
                What Pennovation Gets From Us
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12 }}>
                {[
                  'Largest single community event in Pennovation history (277 RSVPs)',
                  'Direct pipeline of startup founders to their coworking spaces',
                  'Featured as official sponsor on codephilly.com',
                  'Press coverage mentioning Pennovation as venue',
                  'Weekly Founder Friday foot traffic (10am-6pm)',
                  'Exposure to 3,500+ tech professionals and founders',
                  'Co-branded events with Google, Anthropic, Ben Franklin',
                  'Community programming that strengthens their innovation hub identity',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <CheckCircle size={14} color={C.success} style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: C.textMuted }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* WHAT WE NEED */}
      <Section id="requirements">
        <div style={wrap}>
          <SectionLabel>What We Need</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16 }}>
            Simple requirements, <span style={{ color: C.accent }}>big returns</span>
          </h2>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            We are flexible and professional. Our organizers handle all event logistics, setup, and cleanup.
            Here is what we need from a venue to deliver a great experience.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {[
              {
                icon: Building2, title: 'Space', priority: 'Required',
                desc: '30-150 person capacity depending on event format. Indoor seating preferred. Tables for laptops are essential for coding events.',
              },
              {
                icon: Wifi, title: 'WiFi', priority: 'Required',
                desc: 'Reliable internet connection that can handle 30-100+ simultaneous devices. Our members are developers who need active internet access.',
              },
              {
                icon: Zap, title: 'Power Outlets', priority: 'Required',
                desc: 'Multiple accessible power outlets or power strips. Our members bring laptops and need to charge during 2-4 hour sessions.',
              },
              {
                icon: Monitor, title: 'Projector / Screen', priority: 'Preferred',
                desc: 'For presentations, workshops, and pitch events. We can bring our own if needed, but built-in AV is a significant plus.',
              },
              {
                icon: MapPin, title: 'Transit Access', priority: 'Preferred',
                desc: 'Accessible by SEPTA or near parking. Our members come from across the Philadelphia metro area. Walkability and transit access increase attendance.',
              },
              {
                icon: Coffee, title: 'F&B Options', priority: 'Bonus',
                desc: 'On-site food and beverage service is a major plus. Our members love to eat and drink while coding. This is direct revenue for your business.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Card key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 10, background: C.accentGlow,
                      border: `1px solid ${C.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={20} color={C.accent} />
                    </div>
                    <span style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: 'uppercase',
                      padding: '4px 10px', borderRadius: 100,
                      color: item.priority === 'Required' ? C.accent : item.priority === 'Preferred' ? C.textMuted : C.textFaint,
                      background: item.priority === 'Required' ? C.accentGlow : C.bg,
                      border: `1px solid ${item.priority === 'Required' ? C.borderHover : C.border}`,
                    }}>
                      {item.priority}
                    </span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{item.title}</div>
                  <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7 }}>{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </Section>

      {/* WHAT VENUES GET */}
      <Section id="benefits">
        <div style={wrap}>
          <SectionLabel>Your Benefits</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 40 }}>
            What you get as a <span style={{ color: C.accent }}>venue partner</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            <Card style={{ borderTop: `3px solid ${C.accent}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 20 }}>
                Foot Traffic & Revenue
              </div>
              {[
                { metric: '30-100+', desc: 'Attendees per event, on a predictable recurring schedule' },
                { metric: 'Weekly', desc: 'Recurring bookings create steady, reliable venue revenue' },
                { metric: 'F&B Sales', desc: 'Attendees purchase food, coffee, and drinks during 2-4 hour sessions' },
                { metric: 'Return Visits', desc: 'Members discover your venue and return as regular customers' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 16, alignItems: 'flex-start' }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: C.accent, minWidth: 80 }}>
                    {item.metric}
                  </div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </Card>

            <Card style={{ borderTop: `3px solid ${C.success}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.success, marginBottom: 20 }}>
                Marketing & Exposure
              </div>
              {[
                { metric: '3,500+', desc: 'Members see your venue name in every event listing on Meetup' },
                { metric: '988', desc: 'LinkedIn followers exposed to your venue in event posts' },
                { metric: 'Press', desc: 'Venue featured in Technical.ly, Tech Times, and IBTimes coverage' },
                { metric: 'Website', desc: 'Permanent logo placement on codephilly.com as venue partner' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 16, alignItems: 'flex-start' }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: C.success, minWidth: 80 }}>
                    {item.metric}
                  </div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </Card>
          </div>

          <div style={{
            marginTop: 24, background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28,
          }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
              Full Benefits Summary
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
              {[
                'Recurring weekly or monthly bookings with predictable revenue',
                'Logo on codephilly.com and all digital event materials',
                'Social media features across Meetup, LinkedIn, Instagram, and Discord',
                'Press mention inclusion in all media outreach',
                'Community reviews on Google, Yelp, and Meetup',
                'Featured in our Sponsorship Prospectus as venue partner',
                'Access to co-branded events with Google, Anthropic, and other sponsors',
                'Direct exposure to 3,500+ Philadelphia tech professionals',
                'Quarterly venue impact report showing foot traffic and impressions',
                'Priority partnership for special events (Pitch Competitions, Demo Days)',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <CheckCircle size={14} color={C.success} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: C.textMuted }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* EVENT FORMAT OPTIONS */}
      <Section id="formats">
        <div style={wrap}>
          <SectionLabel>Event Formats for Your Venue</SectionLabel>
          <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16 }}>
            Choose the formats that fit <span style={{ color: C.accent }}>your space</span>
          </h2>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 640, lineHeight: 1.7, marginBottom: 40 }}>
            We match event formats to venue strengths. A cafe gets weekly coding sessions.
            A conference space gets pitch competitions. A coworking space gets Founder Fridays.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {[
              { name: 'Weekly Coding Meetup', capacity: '30-100', freq: 'Weekly', ideal: 'Cafes, restaurants, coworking spaces' },
              { name: 'AI / Claude Code Workshop', capacity: '30-60', freq: 'Weekly/Biweekly', ideal: 'Spaces with AV and WiFi' },
              { name: 'LeetCode Challenge Night', capacity: '20-40', freq: 'Biweekly', ideal: 'Quiet cafes, bars with WiFi' },
              { name: 'Debug & Decaf (Evening)', capacity: '15-30', freq: 'Weekly', ideal: 'Late-night cafes, bars' },
              { name: 'Founder Friday Coworking', capacity: '20-50', freq: 'Weekly', ideal: 'Coworking spaces, innovation hubs' },
              { name: 'Pitch Competition / Demo Day', capacity: '100-300', freq: 'Quarterly', ideal: 'Event venues, conference centers' },
            ].map((fmt, i) => (
              <Card key={i} style={{ padding: 22 }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>{fmt.name}</div>
                <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                  <span style={{
                    fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 1, color: C.accent,
                    background: C.accentGlow, padding: '3px 10px', borderRadius: 100,
                  }}>
                    {fmt.capacity} people
                  </span>
                  <span style={{
                    fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 1, color: C.textMuted,
                    background: C.bg, padding: '3px 10px', borderRadius: 100, border: `1px solid ${C.border}`,
                  }}>
                    {fmt.freq}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: C.textFaint }}>
                  <span style={{ color: C.textMuted, fontWeight: 600 }}>Ideal for:</span> {fmt.ideal}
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
            border: `1px solid ${C.borderHover}`, borderRadius: 20,
            padding: 'clamp(40px, 6vw, 72px)', textAlign: 'center',
          }}>
            <SectionLabel>Partner With Us</SectionLabel>
            <h2 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 'clamp(28px, 4vw, 44px)', fontStyle: 'italic', marginBottom: 16,
            }}>
              Become a venue partner
            </h2>
            <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 560, margin: '0 auto 20px', lineHeight: 1.7 }}>
              Turkish Brew became the home of Philadelphia's fastest-growing tech community.
              Pennovation hosted the city's largest grassroots pitch competition with 277 attendees.
              Your venue is next.
            </p>
            <p style={{ fontSize: 14, color: C.textFaint, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.6 }}>
              We handle everything: promotion, RSVPs, event logistics, setup, and cleanup.
              You provide the space. We provide the community.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <HoverButton primary style={{ padding: '16px 40px' }}>Become a Venue Partner <ArrowRight size={16} /></HoverButton>
              <HoverButton primary={false} style={{ padding: '16px 40px' }}>View Sponsorship Prospectus</HoverButton>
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
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            {['codephilly.com', 'phillycodes.rsvp', '@philly_codes'].map((link, i) => (
              <span key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textMuted, letterSpacing: 1 }}>
                {link}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}