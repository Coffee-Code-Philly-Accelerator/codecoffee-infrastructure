import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Users, Eye, Image, Download, ChevronDown, Share2, TrendingUp, MapPin, Clock, CheckCircle, BarChart3, Star, ExternalLink } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip as ReTooltip, CartesianGrid } from 'recharts';

const FONTS_LINK = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  accentGlow: 'rgba(232,145,58,0.08)', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', warning: '#FF9800',
};

const tierBadges = {
  community: { label: 'Community Partner', color: C.textMuted, bg: 'rgba(245,240,235,0.06)' },
  growth: { label: 'Growth Partner', color: '#C0C0C0', bg: 'rgba(192,192,192,0.08)' },
  accelerator: { label: 'Accelerator Partner', color: C.accent, bg: C.accentGlow },
  presenting: { label: 'Presenting Partner', color: '#FFD700', bg: 'rgba(255,215,0,0.08)' },
};

const quarters = ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'];

const sampleMetrics = {
  'Q1 2026': {
    events: 14, attendees: 847, impressions: 42350, logoPlacement: 48,
    socialPosts: 12, socialImpressions: 15800, emailMentions: 4,
    newMembers: 312, rating: 4.8,
    eventTimeline: [
      { name: 'OG Code & Coffee Meetup', date: 'Jan 4, 2026', venue: 'Turkish Brew', attendees: 72, type: 'Weekly' },
      { name: 'Claude Code Saturdays', date: 'Jan 11, 2026', venue: 'Turkish Brew', attendees: 55, type: 'Workshop' },
      { name: 'Philly Founder Pitch Competition', date: 'Jan 16, 2026', venue: 'Pennovation Center', attendees: 277, type: 'Special', highlight: true },
      { name: 'LeetCode Wednesdays', date: 'Jan 22, 2026', venue: 'Online/In-person', attendees: 38, type: 'Biweekly' },
      { name: 'Founder Friday Coworking', date: 'Jan 31, 2026', venue: 'Pennovation Center', attendees: 44, type: 'Weekly' },
      { name: 'OG Code & Coffee Meetup', date: 'Feb 1, 2026', venue: 'Turkish Brew', attendees: 68, type: 'Weekly' },
      { name: 'AI Paper Discussion', date: 'Feb 5, 2026', venue: 'Discord', attendees: 32, type: 'Biweekly' },
      { name: 'Debug & Decaf', date: 'Feb 12, 2026', venue: 'Char & Stave Cafe', attendees: 28, type: 'Recurring' },
      { name: 'HackerHouse Coding Night', date: 'Feb 19, 2026', venue: 'Foundry', attendees: 35, type: 'Recurring' },
      { name: 'OG Code & Coffee Meetup', date: 'Mar 7, 2026', venue: 'Turkish Brew', attendees: 75, type: 'Weekly' },
      { name: 'Founder Demo Day', date: 'Mar 6, 2026', venue: 'Pennovation Center', attendees: 120, type: 'Special', highlight: true },
      { name: 'Claude Code Saturdays', date: 'Mar 14, 2026', venue: 'Turkish Brew', attendees: 60, type: 'Workshop' },
      { name: 'Coding on Localhost', date: 'Mar 22, 2026', venue: 'Localhost', attendees: 25, type: 'Weekly' },
      { name: 'Data Science Talk', date: 'Mar 28, 2026', venue: 'Online', attendees: 45, type: 'Recurring' },
    ],
    socialHighlights: [
      { platform: 'Instagram', content: 'Pitch Competition recap post', reach: 2400, engagement: '8.2%' },
      { platform: 'LinkedIn', content: 'Sponsor spotlight: Your Brand', reach: 4200, engagement: '5.6%' },
      { platform: 'Meetup', content: 'Event listing with sponsor branding', reach: 3500, engagement: '12.1%' },
      { platform: 'Substack', content: 'Newsletter feature: Partner highlight', reach: 1800, engagement: '22.4%' },
    ],
    attendanceByMonth: [
      { month: 'Jan', attendees: 310 },
      { month: 'Feb', attendees: 245 },
      { month: 'Mar', attendees: 292 },
    ],
  },
};

function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: C.accent, marginBottom: 16 }}>
      {children}
    </div>
  );
}

function StatCard({ icon: Icon, value, label, sub, trend }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: C.bgCard, border: `1px solid ${hover ? C.borderHover : C.border}`,
        borderRadius: 14, padding: 22, transition: 'all 0.3s ease',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8, background: C.accentGlow,
          border: `1px solid ${C.borderHover}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={C.accent} />
        </div>
        {trend && (
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.success,
            display: 'flex', alignItems: 'center', gap: 3,
          }}>
            <TrendingUp size={10} /> {trend}
          </span>
        )}
      </div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: C.text }}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: C.textMuted, marginTop: 4 }}>
        {label}
      </div>
      {sub && <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, marginTop: 4 }}>{sub}</div>}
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
        color: primary ? C.bg : (hover ? C.text : C.textMuted),
        border: primary ? 'none' : `1px solid ${hover ? 'rgba(245,240,235,0.25)' : C.border}`,
        borderRadius: 100,
        padding: '14px 32px',
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: 12,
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

function CustomBarTooltip({ active, payload, label }) {
  if (!active || !payload || !payload[0]) return null;
  return (
    <div style={{
      background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 8, padding: '8px 12px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
    }}>
      <div style={{ fontSize: 12, fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: C.accent }}>
        {payload[0].value} attendees
      </div>
    </div>
  );
}

export default function FulfillmentDashboard() {
  const [selectedQuarter, setSelectedQuarter] = useState('Q1 2026');
  const [selectedTier, setSelectedTier] = useState('accelerator');
  const [quarterDropdown, setQuarterDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setQuarterDropdown(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const data = sampleMetrics['Q1 2026'];
  const badge = tierBadges[selectedTier];

  const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif", minHeight: '100vh' }}>
      <link href={FONTS_LINK} rel="stylesheet" />
      <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200 }} />

      {/* HEADER */}
      <header style={{
        padding: '20px 0', borderBottom: `1px solid ${C.border}`,
        background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(20px)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 18, fontStyle: 'italic' }}>
              Sponsor Fulfillment Dashboard
            </div>
            <span style={{
              fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2,
              textTransform: 'uppercase', padding: '4px 12px', borderRadius: 100,
              color: badge.color, background: badge.bg, border: `1px solid ${badge.color}40`,
            }}>
              {badge.label}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {/* Quarter Selector */}
            <div ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setQuarterDropdown(!quarterDropdown)}
                style={{
                  background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10,
                  padding: '10px 16px', color: C.text, fontFamily: "'Space Mono', monospace",
                  fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                  transition: 'border-color 0.3s ease',
                }}
              >
                <Calendar size={14} color={C.accent} />
                {selectedQuarter}
                <ChevronDown size={12} color={C.textMuted} />
              </button>
              {quarterDropdown && (
                <div style={{
                  position: 'absolute', top: '100%', right: 0, zIndex: 50,
                  background: C.bgCard, border: `1px solid ${C.borderHover}`, borderRadius: 10,
                  marginTop: 4, overflow: 'hidden', boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                  minWidth: 160,
                }}>
                  {quarters.map(q => (
                    <button
                      key={q}
                      onClick={() => { setSelectedQuarter(q); setQuarterDropdown(false); }}
                      style={{
                        width: '100%', padding: '10px 16px', border: 'none',
                        background: q === selectedQuarter ? C.accentGlow : 'transparent',
                        color: q === selectedQuarter ? C.accent : C.text,
                        fontFamily: "'Space Mono', monospace", fontSize: 12, textAlign: 'left',
                        cursor: 'pointer', transition: 'background 0.2s',
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <HoverButton primary style={{ padding: '10px 20px', fontSize: 11 }}>
              <Download size={13} /> Download Report
            </HoverButton>
          </div>
        </div>
      </header>

      {/* SPONSOR HEADER */}
      <section style={{
        padding: '48px 24px',
        background: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 70%)`,
      }}>
        <div style={wrap}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <SectionLabel>Quarterly Impact Report</SectionLabel>
              <h1 style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: 'clamp(28px, 4vw, 42px)', fontStyle: 'italic', marginBottom: 8,
              }}>
                Your partnership impact: <span style={{ color: C.accent }}>{selectedQuarter}</span>
              </h1>
              <p style={{ fontSize: 15, color: C.textMuted, maxWidth: 560, lineHeight: 1.7 }}>
                This dashboard provides a complete view of your sponsorship fulfillment. Every metric
                is tracked and reported quarterly. This is the level of transparency you can expect
                as a Code & Coffee Philadelphia partner.
              </p>
            </div>
            <div style={{
              background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
              padding: 20, minWidth: 220, textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: C.textFaint, marginBottom: 8 }}>
                Partnership Status
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
                <CheckCircle size={16} color={C.success} />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700, color: C.success }}>
                  Active
                </span>
              </div>
              <div style={{ fontSize: 12, color: C.textMuted }}>
                Renewed through Q4 2026
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS GRID */}
      <section style={{ padding: '0 24px 40px' }}>
        <div style={wrap}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            <StatCard icon={Calendar} value={data.events} label="Events Sponsored" trend="+16% vs prev quarter" />
            <StatCard icon={Users} value={data.attendees} label="Total Attendees" trend="+22% vs prev quarter" />
            <StatCard icon={Eye} value={data.impressions} label="Total Impressions" sub="Event + social + digital" />
            <StatCard icon={BarChart3} value={data.logoPlacement} label="Logo Placements" sub="Signage + digital + merch" />
            <StatCard icon={Share2} value={data.socialImpressions} label="Social Impressions" sub="Instagram + LinkedIn + Meetup" />
            <StatCard icon={Star} value={data.rating} label="Avg Event Rating" sub="Across 362 reviews" />
          </div>
        </div>
      </section>

      {/* ATTENDANCE CHART */}
      <section style={{ padding: '0 24px 40px' }}>
        <div style={wrap}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28 }}>
            <SectionLabel>Monthly Attendance Trend</SectionLabel>
            <div style={{ height: 220, marginTop: 16 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.attendanceByMonth}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: C.textMuted, fontFamily: "'Space Mono', monospace", fontSize: 11 }}
                    axisLine={{ stroke: C.border }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: C.textFaint, fontFamily: "'Space Mono', monospace", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <ReTooltip content={<CustomBarTooltip />} cursor={{ fill: C.accentGlow }} />
                  <Bar dataKey="attendees" fill={C.accent} radius={[6, 6, 0, 0]} barSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* EVENT TIMELINE */}
      <section style={{ padding: '0 24px 40px' }}>
        <div style={wrap}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28 }}>
            <SectionLabel>Event Timeline</SectionLabel>
            <div style={{ marginTop: 12 }}>
              {data.eventTimeline.map((ev, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px 16px',
                    alignItems: 'center',
                    padding: '14px 0',
                    borderBottom: i < data.eventTimeline.length - 1 ? `1px solid ${C.border}` : 'none',
                  }}
                >
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint, minWidth: 100 }}>
                    {ev.date}
                  </div>
                  <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                    <div style={{
                      fontSize: 14, fontWeight: 600,
                      color: ev.highlight ? C.accent : C.text,
                    }}>
                      {ev.name}
                      {ev.highlight && <Star size={12} color={C.accent} style={{ marginLeft: 6, verticalAlign: 'middle' }} />}
                    </div>
                    <div style={{ fontSize: 12, color: C.textFaint, display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                      <MapPin size={10} /> {ev.venue}
                    </div>
                  </div>
                  <span style={{
                    fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2,
                    textTransform: 'uppercase', color: C.textMuted,
                    background: C.bg, padding: '4px 10px', borderRadius: 100, textAlign: 'center',
                    whiteSpace: 'nowrap',
                  }}>
                    {ev.type}
                  </span>
                  <div style={{ textAlign: 'right', minWidth: 60 }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700 }}>
                      {ev.attendees}
                    </span>
                    <span style={{ fontSize: 10, color: C.textFaint, display: 'block' }}>attendees</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA HIGHLIGHTS */}
      <section style={{ padding: '0 24px 40px' }}>
        <div style={wrap}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28 }}>
            <SectionLabel>Social Media Highlights</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginTop: 12 }}>
              {data.socialHighlights.map((s, i) => (
                <div key={i} style={{
                  background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: 18,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{
                      fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2,
                      textTransform: 'uppercase', color: C.accent,
                    }}>
                      {s.platform}
                    </span>
                    <ExternalLink size={12} color={C.textFaint} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12, lineHeight: 1.5 }}>
                    {s.content}
                  </div>
                  <div style={{ display: 'flex', gap: 20 }}>
                    <div>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700 }}>
                        {s.reach.toLocaleString()}
                      </div>
                      <div style={{ fontSize: 10, color: C.textFaint, textTransform: 'uppercase' }}>Reach</div>
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: C.success }}>
                        {s.engagement}
                      </div>
                      <div style={{ fontSize: 10, color: C.textFaint, textTransform: 'uppercase' }}>Engagement</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY PLACEHOLDER */}
      <section style={{ padding: '0 24px 40px' }}>
        <div style={wrap}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28 }}>
            <SectionLabel>Photo Gallery</SectionLabel>
            <p style={{ fontSize: 13, color: C.textMuted, marginBottom: 20 }}>
              Professional event photography included with every quarterly report. Photos show your branding in action.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
              {[
                'Pitch Competition @ Pennovation (277 attendees)',
                'Claude Code Saturday Workshop',
                'OG Meetup @ Turkish Brew',
                'Founder Demo Day @ Pennovation',
                'Sponsor Logo on Event Signage',
                'Community Networking Session',
              ].map((caption, i) => (
                <div key={i} style={{
                  aspectRatio: '4/3', background: `linear-gradient(135deg, ${C.bgCard}, rgba(232,145,58,0.04))`,
                  border: `1px solid ${C.border}`, borderRadius: 10,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  padding: 16, textAlign: 'center',
                }}>
                  <Image size={24} color={C.textFaint} />
                  <div style={{ fontSize: 11, color: C.textFaint, marginTop: 8, lineHeight: 1.4 }}>{caption}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING COMMITMENTS */}
      <section style={{ padding: '0 24px 40px' }}>
        <div style={wrap}>
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <SectionLabel>Upcoming Commitments (Q2 2026)</SectionLabel>
              <span style={{
                fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.success,
                letterSpacing: 2, textTransform: 'uppercase',
              }}>
                All on track
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
              {[
                { item: 'Logo placement at 12+ events', status: 'Confirmed', icon: CheckCircle },
                { item: 'Social media features (12 posts)', status: 'Scheduled', icon: Calendar },
                { item: 'Speaking slot at AI Workshop', status: 'Pending confirmation', icon: Clock },
                { item: 'Quarterly impact report delivery', status: 'June 30, 2026', icon: Download },
                { item: 'Press co-authorship: Technical.ly', status: 'Draft Q2', icon: ExternalLink },
                { item: 'Talent matchboard priority access', status: 'Active', icon: Users },
              ].map((c, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, alignItems: 'center', padding: 14,
                  background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10,
                }}>
                  <c.icon size={16} color={c.status === 'Active' || c.status === 'Confirmed' ? C.success : C.accent} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{c.item}</div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, marginTop: 2 }}>
                      {c.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '0 24px 60px' }}>
        <div style={wrap}>
          <div style={{
            background: `radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.1) 0%, ${C.bgCard} 70%)`,
            border: `1px solid ${C.borderHover}`, borderRadius: 14, padding: 40, textAlign: 'center',
          }}>
            <h3 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, fontStyle: 'italic', marginBottom: 12 }}>
              This is what transparency looks like
            </h3>
            <p style={{ fontSize: 14, color: C.textMuted, maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.7 }}>
              Every Code & Coffee sponsor receives this level of reporting -- quarterly,
              documented, and designed to prove ROI to your stakeholders. No guesswork.
              No vague promises. Just data.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <HoverButton primary>
                <Download size={14} /> Download Full Report (PDF)
              </HoverButton>
              <HoverButton primary={false}>
                View Sponsorship Prospectus
              </HoverButton>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '24px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>
            Code & Coffee Philadelphia | Sponsor Fulfillment Dashboard | {selectedQuarter}
          </span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, letterSpacing: 1 }}>
            codephilly.com | phillycodes.rsvp
          </span>
        </div>
      </footer>
    </div>
  );
}