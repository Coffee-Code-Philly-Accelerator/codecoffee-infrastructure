import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const EXEC_TITLES = ['CEO', 'COO', 'CFO', 'CTO/CIO', 'CMO', 'CRO', 'VP/SVP', 'Director', 'Board Member', 'Founder', 'Other C-Suite'];
const INDUSTRIES = ['Technology/SaaS', 'Financial Services', 'Healthcare', 'Manufacturing', 'Professional Services', 'Retail/E-commerce', 'Real Estate', 'Education', 'Legal', 'Media/Entertainment', 'Non-profit', 'Other'];
const AI_MATURITY = ['Level 1: Exploring (ad-hoc employee use)', 'Level 2: Experimenting (departmental pilots)', 'Level 3: Scaling (org-wide strategy)', 'Level 4: Transforming (AI-native operations)'];
const STRATEGIC_GOALS = ['Reduce operational costs', 'Accelerate revenue growth', 'Improve decision-making speed', 'Enhance customer experience', 'Competitive differentiation', 'Talent attraction/retention', 'Risk reduction', 'New product/service development'];

const inputStyle = { width: '100%', padding: '14px 16px', fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.text, background: BRAND.bg, border: `1px solid ${BRAND.border}`, borderRadius: 10, outline: 'none', boxSizing: 'border-box' };
const labelStyle = { fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: BRAND.text, display: 'block', marginBottom: 8 };
const sectionStyle = { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20, marginTop: 40 };

export default function ExecutiveAIStrategySignup() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', title: '', company: '',
    companySize: '', industry: '', revenue: '', attendeeCount: '', attendeeTitles: '',
    aiMaturity: '', strategicGoals: [], biggestConcern: '', currentAISpend: '',
    previousAIExperience: '', competitorAIAdoption: '', boardAIDiscussion: '',
    desiredOutcome: '', dietaryNeeds: '', accessibilityNeeds: '', howHeard: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const toggleGoal = (g) => {
    const goals = form.strategicGoals.includes(g) ? form.strategicGoals.filter(x => x !== g) : [...form.strategicGoals, g];
    setForm({ ...form, strategicGoals: goals });
  };

  if (submitted) {
    return (
      <>
        <link href={fontLink} rel="stylesheet" />
        <div style={{ minHeight: '100vh', background: BRAND.bg, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 32 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 48, textAlign: 'center', maxWidth: 560 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>&#10003;</div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36, fontStyle: 'italic', color: BRAND.text, marginBottom: 16 }}>Registration Confirmed</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 16 }}>
              {form.firstName}, your executive briefing is confirmed. Our team will contact you within 1 business day to:
            </p>
            <div style={{ textAlign: 'left', marginBottom: 24 }}>
              {['Schedule a 15-minute pre-briefing call to customize the session', 'Finalize date, time, and attendee details', 'Discuss any confidentiality requirements', 'Share the pre-briefing questionnaire for your leadership team'].map((item, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, marginBottom: 8, paddingLeft: 16, borderLeft: `2px solid ${BRAND.accent}` }}>{item}</div>
              ))}
            </div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent }}>tony@codephiladelphia.com | Direct: available upon confirmation</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <link href={fontLink} rel="stylesheet" />
      <div style={{ minHeight: '100vh', background: BRAND.bg, backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.05) 0%, transparent 60%)`, padding: '48px 24px' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 12 }}>CODE & COFFEE PHILADELPHIA</div>
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 12px' }}>Executive AI Strategy Briefing</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted }}>Confidential Executive Session | $5,000 - $15,000</p>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textFaint, marginTop: 8 }}>The Turkish Brew (Private Room) | 2.5 Hours | Customized for Your Organization</div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            <div style={sectionStyle}>PRIMARY CONTACT</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>First Name *</label><input style={inputStyle} value={form.firstName} onChange={update('firstName')} required placeholder="Jane" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
                <div><label style={labelStyle}>Last Name *</label><input style={inputStyle} value={form.lastName} onChange={update('lastName')} required placeholder="Smith" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Executive Email *</label><input type="email" style={inputStyle} value={form.email} onChange={update('email')} required placeholder="jane@company.com" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div><label style={labelStyle}>Phone *</label><input type="tel" style={inputStyle} value={form.phone} onChange={update('phone')} required placeholder="(215) 555-0123" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
                <div><label style={labelStyle}>Title *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.title} onChange={update('title')} required>
                    <option value="">Select...</option>{EXEC_TITLES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div style={sectionStyle}>ORGANIZATION PROFILE</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Company Name *</label><input style={inputStyle} value={form.company} onChange={update('company')} required placeholder="Acme Corp" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Industry *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.industry} onChange={update('industry')} required>
                    <option value="">Select...</option>{INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div><label style={labelStyle}>Company Size *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.companySize} onChange={update('companySize')} required>
                    <option value="">Select...</option><option value="10-50">10-50</option><option value="51-200">51-200</option><option value="201-1000">201-1,000</option><option value="1001-5000">1,001-5,000</option><option value="5001+">5,001+</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Annual Revenue Range</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.revenue} onChange={update('revenue')}>
                    <option value="">Prefer not to say</option><option value="<1M">Under $1M</option><option value="1-10M">$1M - $10M</option><option value="10-50M">$10M - $50M</option><option value="50-250M">$50M - $250M</option><option value="250M+">$250M+</option>
                  </select>
                </div>
                <div><label style={labelStyle}>Executives Attending *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.attendeeCount} onChange={update('attendeeCount')} required>
                    <option value="">Select...</option><option value="2-3">2-3</option><option value="4-6">4-6</option><option value="7-10">7-10</option><option value="11-15">11-15</option>
                  </select>
                </div>
              </div>
              <div><label style={labelStyle}>Titles of Attendees *</label>
                <textarea style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} value={form.attendeeTitles} onChange={update('attendeeTitles')} required placeholder="e.g., CEO, CFO, VP Engineering, VP Sales, Director of Operations" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
            </div>

            <div style={sectionStyle}>AI READINESS & STRATEGIC CONTEXT</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Current AI Maturity Level *</label>
                <select style={{ ...inputStyle, appearance: 'none' }} value={form.aiMaturity} onChange={update('aiMaturity')} required>
                  <option value="">Select your level...</option>{AI_MATURITY.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Strategic Goals for AI (select all that apply) *</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {STRATEGIC_GOALS.map(g => (
                    <button key={g} type="button" onClick={() => toggleGoal(g)}
                      style={{ padding: '8px 14px', borderRadius: 100, border: `1px solid ${form.strategicGoals.includes(g) ? BRAND.accent : BRAND.border}`, background: form.strategicGoals.includes(g) ? BRAND.accent : 'transparent', color: form.strategicGoals.includes(g) ? BRAND.bg : BRAND.textMuted, fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: 'pointer' }}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Biggest Concern About AI Adoption *</label>
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.biggestConcern} onChange={update('biggestConcern')} required placeholder="What keeps you up at night about AI? Data security, job displacement, competitive pressure, compliance, etc." onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Current AI/Tech Spend (annual)</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.currentAISpend} onChange={update('currentAISpend')}>
                    <option value="">Select...</option><option value="<10K">Under $10K</option><option value="10-50K">$10K - $50K</option><option value="50-250K">$50K - $250K</option><option value="250K+">$250K+</option><option value="unknown">Unknown</option>
                  </select>
                </div>
                <div><label style={labelStyle}>Board Discussed AI?</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.boardAIDiscussion} onChange={update('boardAIDiscussion')}>
                    <option value="">Select...</option><option value="yes-priority">Yes, it is a priority</option><option value="yes-exploratory">Yes, exploratory</option><option value="no">Not yet</option><option value="no-board">No board</option>
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Competitor AI Adoption (your perception)</label>
                <textarea style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} value={form.competitorAIAdoption} onChange={update('competitorAIAdoption')} placeholder="Are your competitors using AI? How? What are you seeing in the market?" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
              <div><label style={labelStyle}>Desired Outcome from This Briefing *</label>
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.desiredOutcome} onChange={update('desiredOutcome')} required placeholder="What would make this briefing worth $10K+ to you? What decision do you want to be able to make after this session?" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
            </div>

            <div style={sectionStyle}>LOGISTICS</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div><label style={labelStyle}>Dietary Needs</label><input style={inputStyle} value={form.dietaryNeeds} onChange={update('dietaryNeeds')} placeholder="For all attendees" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
                <div><label style={labelStyle}>Accessibility Needs</label><input style={inputStyle} value={form.accessibilityNeeds} onChange={update('accessibilityNeeds')} placeholder="Any accommodations" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
            </div>

            <div style={{ marginTop: 32, marginBottom: 24 }}><label style={labelStyle}>Confidential Notes</label>
              <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.notes} onChange={update('notes')} placeholder="Any additional context, NDA requirements, or specific topics you want covered" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
            </div>

            <button type="submit" style={{ width: '100%', padding: '16px 32px', background: BRAND.accent, color: BRAND.bg, fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', border: 'none', borderRadius: 100, cursor: 'pointer' }}
              onMouseEnter={e => e.target.style.background = BRAND.accentDark} onMouseLeave={e => e.target.style.background = BRAND.accent}>
              REQUEST EXECUTIVE BRIEFING
            </button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textFaint, textAlign: 'center', marginTop: 16, lineHeight: 1.6 }}>
              A senior team member will contact you within 1 business day. All information shared is treated as confidential. NDA available upon request.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
