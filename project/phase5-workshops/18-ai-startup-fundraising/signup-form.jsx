import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50',
};
const inputStyle = {
  width: '100%', padding: '14px 16px', background: 'rgba(245,240,235,0.03)', border: `1px solid ${BRAND.border}`,
  borderRadius: 10, color: BRAND.text, fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: 'none', boxSizing: 'border-box',
};
const labelStyle = { fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: BRAND.textMuted, display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 };

export default function AIFundraisingSignup() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', company: '', companyUrl: '', stage: '', sector: '', raising: '', pitch: '', dietary: '', referral: '', tier: 'founder', agreeTerms: false });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);
  const update = (f) => (e) => setForm({ ...form, [f]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); if (form.agreeTerms) setSubmitted(true); };

  if (submitted) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
        <div style={{ minHeight: '100vh', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 560, textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(76,175,80,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 28, color: BRAND.success }}>+</div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0' }}>You Are Registered</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.7 }}>
              {form.firstName}, you will leave with a complete fundraising package for {form.company || 'your startup'}. Preparation instructions sent to {form.email}.
            </p>
            <div style={{ marginTop: 32, padding: 20, background: BRAND.bgCard, borderRadius: 14, border: `1px solid ${BRAND.border}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.accent, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>PREPARE BEFORE ARRIVING</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.7, margin: 0 }}>
                1. Write a 2-3 sentence description of your startup<br />
                2. Know your current traction numbers (users, revenue, growth)<br />
                3. Bring founding team bios (LinkedIn URLs work)<br />
                4. Have a rough idea of how much you want to raise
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
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 12px 0' }}>AI for Startup Fundraising</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted }}>The Turkish Brew | 1444 N 7th St | 3 Hours | Leave With a Complete Package</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 20 }}>
              {[['$1,000', 'Solo Founder'], ['$2,000', 'Founding Team (2)'], ['$3,000', 'Founding Team (3)']].map(([p, l]) => (
                <div key={l} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 10, padding: '10px 20px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: BRAND.accent }}>{p}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: BRAND.textMuted, marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              {[['firstName', 'First Name'], ['lastName', 'Last Name']].map(([f, l]) => (
                <div key={f}><label style={labelStyle}>{l} *</label><input required style={{ ...inputStyle, borderColor: focused === f ? BRAND.accent : BRAND.border }} value={form[f]} onChange={update(f)} onFocus={() => setFocused(f)} onBlur={() => setFocused(null)} /></div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div><label style={labelStyle}>Email *</label><input required type="email" style={{ ...inputStyle, borderColor: focused === 'email' ? BRAND.accent : BRAND.border }} value={form.email} onChange={update('email')} onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} /></div>
              <div><label style={labelStyle}>Phone</label><input type="tel" style={inputStyle} value={form.phone} onChange={update('phone')} /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div><label style={labelStyle}>Startup Name *</label><input required style={{ ...inputStyle, borderColor: focused === 'company' ? BRAND.accent : BRAND.border }} value={form.company} onChange={update('company')} onFocus={() => setFocused('company')} onBlur={() => setFocused(null)} /></div>
              <div><label style={labelStyle}>Website / Landing Page</label><input style={inputStyle} value={form.companyUrl} onChange={update('companyUrl')} placeholder="https://" /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div><label style={labelStyle}>Stage *</label>
                <select required value={form.stage} onChange={update('stage')} style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option><option value="idea">Idea Stage</option><option value="mvp">MVP / Pre-Revenue</option>
                  <option value="revenue">Revenue ($1-$50K MRR)</option><option value="growth">Growth ($50K+ MRR)</option>
                </select></div>
              <div><label style={labelStyle}>Sector</label>
                <select value={form.sector} onChange={update('sector')} style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option><option value="ai">AI / ML</option><option value="saas">SaaS</option>
                  <option value="fintech">Fintech</option><option value="health">Healthcare</option><option value="consumer">Consumer</option>
                  <option value="other">Other</option>
                </select></div>
            </div>
            <div style={{ marginBottom: 20 }}><label style={labelStyle}>How much are you looking to raise?</label>
              <select value={form.raising} onChange={update('raising')} style={{ ...inputStyle, appearance: 'auto' }}>
                <option value="">Select...</option><option value="<250k">Under $250K (Pre-seed)</option>
                <option value="250k-1m">$250K - $1M (Seed)</option><option value="1-5m">$1M - $5M (Seed+/Series A)</option>
                <option value="5m+">$5M+ (Series A+)</option><option value="unsure">Not sure yet</option>
              </select></div>
            <div style={{ marginBottom: 20 }}><label style={labelStyle}>Describe your startup in 2-3 sentences *</label>
              <textarea required rows={3} value={form.pitch} onChange={update('pitch')} style={{ ...inputStyle, resize: 'vertical' }} placeholder="What do you do, for whom, and why now?" /></div>
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Registration Tier *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                {[['founder', 'Solo Founder -- $1,000', '1 seat + full package'], ['team2', 'Team of 2 -- $2,000', '2 seats + shared package'], ['team3', 'Team of 3 -- $3,000', '3 seats + shared package']].map(([v, t, d]) => (
                  <label key={v} style={{ display: 'block', background: BRAND.bgCard, border: `1px solid ${form.tier === v ? BRAND.accent : BRAND.border}`, borderRadius: 14, padding: 16, cursor: 'pointer' }}>
                    <input type="radio" name="tier" value={v} checked={form.tier === v} onChange={update('tier')} style={{ display: 'none' }} />
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{t}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textMuted }}>{d}</div>
                  </label>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div><label style={labelStyle}>Dietary Restrictions</label><input value={form.dietary} onChange={update('dietary')} style={inputStyle} placeholder="All catering is 100% halal" /></div>
              <div><label style={labelStyle}>Referral Source</label>
                <select value={form.referral} onChange={update('referral')} style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option><option value="codecoffee">Code & Coffee Community</option>
                  <option value="pitch">Pitch Competition Alumni</option><option value="linkedin">LinkedIn</option>
                  <option value="referral">Friend / Colleague</option><option value="other">Other</option>
                </select></div>
            </div>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 32, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.agreeTerms} onChange={update('agreeTerms')} style={{ marginTop: 4, accentColor: BRAND.accent }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.6 }}>
                I agree to the workshop terms. All materials generated during the workshop are mine to keep and use. Cancellations 7+ days before receive full refund; within 7 days, credit toward a future workshop.
              </span>
            </label>
            <button type="submit" disabled={!form.agreeTerms} style={{
              width: '100%', padding: '16px 32px', background: form.agreeTerms ? BRAND.accent : BRAND.textFaint, color: BRAND.bg,
              border: 'none', borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700,
              letterSpacing: 1.5, textTransform: 'uppercase', cursor: form.agreeTerms ? 'pointer' : 'not-allowed',
            }}>Register Now</button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textFaint, textAlign: 'center', marginTop: 16 }}>
              Limited to 25 founders. Priority given to startups actively raising.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
