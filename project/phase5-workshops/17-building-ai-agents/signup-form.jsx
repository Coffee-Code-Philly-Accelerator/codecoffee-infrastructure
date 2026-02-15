import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50',
};

const inputStyle = {
  width: '100%', padding: '14px 16px', background: 'rgba(245,240,235,0.03)', border: `1px solid ${BRAND.border}`,
  borderRadius: 10, color: BRAND.text, fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: 'none',
  boxSizing: 'border-box', transition: 'border-color 0.2s',
};
const labelStyle = {
  fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: BRAND.textMuted,
  display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5,
};

export default function BuildingAIAgentsSignup() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', company: '', role: '',
    experience: '', languages: '', agentInterest: '', goals: '', dietary: '', referral: '',
    tier: 'individual', agreeTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); if (form.agreeTerms) setSubmitted(true); };

  if (submitted) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
        <div style={{ minHeight: '100vh', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 560, textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(76,175,80,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 28, color: BRAND.success }}>+</div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0' }}>You Are In</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.7 }}>
              {form.firstName}, your seat for Building with AI Agents is confirmed. Check {form.email} for setup instructions -- you will need Claude Code ready before arriving.
            </p>
            <div style={{ marginTop: 32, padding: 20, background: BRAND.bgCard, borderRadius: 14, border: `1px solid ${BRAND.border}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.accent, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>BEFORE YOU ARRIVE</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.7, margin: 0 }}>
                1. Install Claude Code CLI (instructions in email)<br />
                2. Clone the workshop starter repo<br />
                3. Verify your API keys are working<br />
                4. Bring a laptop with a code editor and terminal
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      <div style={{ minHeight: '100vh', background: BRAND.bg, color: BRAND.text, padding: '48px 24px' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>CODE & COFFEE PHILADELPHIA</div>
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 12px 0' }}>Building with AI Agents</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.6 }}>
              The Turkish Brew | 1444 N 7th St, Philadelphia | 3 Hours | Hands-On Build
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 20 }}>
              {[['$3,000', 'Individual'], ['$7,000', 'Team (up to 3)']].map(([price, label]) => (
                <div key={label} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 10, padding: '12px 24px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: BRAND.accent }}>{price}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted, marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              {[['firstName', 'First Name'], ['lastName', 'Last Name']].map(([field, label]) => (
                <div key={field}><label style={labelStyle}>{label} *</label>
                  <input required style={{ ...inputStyle, borderColor: focused === field ? BRAND.accent : BRAND.border }}
                    value={form[field]} onChange={update(field)} onFocus={() => setFocused(field)} onBlur={() => setFocused(null)} /></div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              {[['email', 'Email', 'email'], ['phone', 'Phone', 'tel']].map(([field, label, type]) => (
                <div key={field}><label style={labelStyle}>{label} *</label>
                  <input required type={type} style={{ ...inputStyle, borderColor: focused === field ? BRAND.accent : BRAND.border }}
                    value={form[field]} onChange={update(field)} onFocus={() => setFocused(field)} onBlur={() => setFocused(null)} /></div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              {[['company', 'Company / Organization'], ['role', 'Role / Title']].map(([field, label]) => (
                <div key={field}><label style={labelStyle}>{label}</label>
                  <input style={{ ...inputStyle, borderColor: focused === field ? BRAND.accent : BRAND.border }}
                    value={form[field]} onChange={update(field)} onFocus={() => setFocused(field)} onBlur={() => setFocused(null)} /></div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div>
                <label style={labelStyle}>Development Experience *</label>
                <select required value={form.experience} onChange={update('experience')}
                  style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option>
                  <option value="2-5">2-5 years</option>
                  <option value="5-10">5-10 years</option>
                  <option value="10+">10+ years</option>
                  <option value="lead">Tech Lead / Architect</option>
                  <option value="founder">Technical Founder / CTO</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Primary Languages</label>
                <input value={form.languages} onChange={update('languages')}
                  style={{ ...inputStyle, borderColor: focused === 'languages' ? BRAND.accent : BRAND.border }}
                  placeholder="e.g., Python, TypeScript, Go" onFocus={() => setFocused('languages')} onBlur={() => setFocused(null)} />
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>What agent system do you want to build? *</label>
              <textarea required rows={3} value={form.agentInterest} onChange={update('agentInterest')}
                style={{ ...inputStyle, resize: 'vertical' }}
                placeholder="e.g., Code review pipeline, content generation system, automated testing..." />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Registration Tier *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[['individual', 'Individual -- $3,000', 'One seat with full materials and code repo access'],
                  ['team', 'Team Package -- $7,000', 'Up to 3 seats + private architecture review session']].map(([value, title, desc]) => (
                  <label key={value} style={{ display: 'block', background: BRAND.bgCard, border: `1px solid ${form.tier === value ? BRAND.accent : BRAND.border}`, borderRadius: 14, padding: 20, cursor: 'pointer' }}>
                    <input type="radio" name="tier" value={value} checked={form.tier === value} onChange={update('tier')} style={{ display: 'none' }} />
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{title}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted }}>{desc}</div>
                  </label>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div><label style={labelStyle}>Dietary Restrictions</label>
                <input value={form.dietary} onChange={update('dietary')} style={inputStyle} placeholder="All catering is 100% halal" /></div>
              <div><label style={labelStyle}>How did you hear about this?</label>
                <select value={form.referral} onChange={update('referral')} style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option>
                  <option value="codecoffee">Code & Coffee Community</option>
                  <option value="github">GitHub / Technical Blog</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="referral">Colleague Referral</option>
                  <option value="other">Other</option>
                </select></div>
            </div>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 32, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.agreeTerms} onChange={update('agreeTerms')} style={{ marginTop: 4, accentColor: BRAND.accent }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.6 }}>
                I agree to the workshop terms. I understand I must have Claude Code installed and API keys configured before arriving. Cancellations 7+ days before receive full refund; within 7 days, credit toward a future workshop.
              </span>
            </label>
            <button type="submit" disabled={!form.agreeTerms} style={{
              width: '100%', padding: '16px 32px', background: form.agreeTerms ? BRAND.accent : BRAND.textFaint,
              color: BRAND.bg, border: 'none', borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: 15,
              fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', cursor: form.agreeTerms ? 'pointer' : 'not-allowed',
            }}>
              Reserve Your Build Seat
            </button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textFaint, textAlign: 'center', marginTop: 16 }}>
              Limited to 15 participants. Advanced developers only -- minimum 2 years experience required.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
