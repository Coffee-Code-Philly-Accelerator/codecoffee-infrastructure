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

export default function AIDueDiligenceSignup() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', company: '', title: '',
    firmType: '', aum: '', aiExposure: '', goals: '', dietary: '', referral: '',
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
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0' }}>Registration Confirmed</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.7 }}>
              Thank you, {form.firstName}. A confirmation and preparation materials will be sent to {form.email} within 24 hours. For questions, contact workshops@codephilly.com.
            </p>
            <div style={{ marginTop: 32, padding: 20, background: BRAND.bgCard, borderRadius: 14, border: `1px solid ${BRAND.border}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.accent, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>NEXT STEPS</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.7, margin: 0 }}>
                1. Check your inbox for the pre-event preparation guide<br />
                2. Review the anonymized pitch deck materials (sent 48 hours before)<br />
                3. Bring your laptop with Claude Code access configured<br />
                4. Arrive 15 minutes early for networking and Turkish coffee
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
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 16 }}>
              CODE & COFFEE PHILADELPHIA
            </div>
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 12px 0' }}>
              AI Due Diligence for Investors
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.6 }}>
              The Turkish Brew | 1444 N 7th St, Philadelphia | 2.5 Hours
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 20 }}>
              {[['$5,000', 'Individual'], ['$10,000', 'Fund (up to 4 seats)']].map(([price, label]) => (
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
                <div key={field}>
                  <label style={labelStyle}>{label} *</label>
                  <input required style={{ ...inputStyle, borderColor: focused === field ? BRAND.accent : BRAND.border }}
                    value={form[field]} onChange={update(field)} onFocus={() => setFocused(field)} onBlur={() => setFocused(null)} />
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              {[['email', 'Email', 'email'], ['phone', 'Phone', 'tel']].map(([field, label, type]) => (
                <div key={field}>
                  <label style={labelStyle}>{label} *</label>
                  <input required type={type} style={{ ...inputStyle, borderColor: focused === field ? BRAND.accent : BRAND.border }}
                    value={form[field]} onChange={update(field)} onFocus={() => setFocused(field)} onBlur={() => setFocused(null)} />
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              {[['company', 'Firm / Organization'], ['title', 'Title / Role']].map(([field, label]) => (
                <div key={field}>
                  <label style={labelStyle}>{label} *</label>
                  <input required style={{ ...inputStyle, borderColor: focused === field ? BRAND.accent : BRAND.border }}
                    value={form[field]} onChange={update(field)} onFocus={() => setFocused(field)} onBlur={() => setFocused(null)} />
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div>
                <label style={labelStyle}>Firm Type *</label>
                <select required value={form.firmType} onChange={update('firmType')}
                  style={{ ...inputStyle, borderColor: focused === 'firmType' ? BRAND.accent : BRAND.border, appearance: 'auto' }}
                  onFocus={() => setFocused('firmType')} onBlur={() => setFocused(null)}>
                  <option value="">Select...</option>
                  <option value="vc">Venture Capital</option>
                  <option value="pe">Private Equity</option>
                  <option value="angel">Angel Investor / Family Office</option>
                  <option value="corporate">Corporate Ventures / M&A</option>
                  <option value="accelerator">Accelerator / Incubator</option>
                  <option value="lp">Limited Partner</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>AUM / Fund Size</label>
                <select value={form.aum} onChange={update('aum')}
                  style={{ ...inputStyle, borderColor: focused === 'aum' ? BRAND.accent : BRAND.border, appearance: 'auto' }}
                  onFocus={() => setFocused('aum')} onBlur={() => setFocused(null)}>
                  <option value="">Prefer not to say</option>
                  <option value="<10m">Under $10M</option>
                  <option value="10-50m">$10M - $50M</option>
                  <option value="50-250m">$50M - $250M</option>
                  <option value="250m-1b">$250M - $1B</option>
                  <option value=">1b">$1B+</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Current AI Portfolio Exposure</label>
              <select value={form.aiExposure} onChange={update('aiExposure')}
                style={{ ...inputStyle, borderColor: focused === 'aiExposure' ? BRAND.accent : BRAND.border, appearance: 'auto' }}
                onFocus={() => setFocused('aiExposure')} onBlur={() => setFocused(null)}>
                <option value="">Select...</option>
                <option value="none">No AI investments yet</option>
                <option value="1-3">1-3 AI companies in portfolio</option>
                <option value="4-10">4-10 AI companies</option>
                <option value="10+">10+ AI companies or AI-focused fund</option>
              </select>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>What specific diligence challenges do you face with AI startups?</label>
              <textarea rows={3} value={form.goals} onChange={update('goals')}
                style={{ ...inputStyle, resize: 'vertical', borderColor: focused === 'goals' ? BRAND.accent : BRAND.border }}
                onFocus={() => setFocused('goals')} onBlur={() => setFocused(null)}
                placeholder="e.g., Evaluating technical claims, assessing AI team quality, modeling compute costs..." />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Registration Tier *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[['individual', 'Individual Seat -- $5,000', 'Single attendee with full materials'], ['fund', 'Fund Package -- $10,000', 'Up to 4 seats + private follow-up session']].map(([value, title, desc]) => (
                  <label key={value} style={{
                    display: 'block', background: BRAND.bgCard, border: `1px solid ${form.tier === value ? BRAND.accent : BRAND.border}`,
                    borderRadius: 14, padding: 20, cursor: 'pointer', transition: 'border-color 0.2s',
                  }}>
                    <input type="radio" name="tier" value={value} checked={form.tier === value} onChange={update('tier')} style={{ display: 'none' }} />
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BRAND.text, marginBottom: 4 }}>{title}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted }}>{desc}</div>
                  </label>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div>
                <label style={labelStyle}>Dietary Restrictions</label>
                <input value={form.dietary} onChange={update('dietary')}
                  style={{ ...inputStyle, borderColor: focused === 'dietary' ? BRAND.accent : BRAND.border }}
                  placeholder="All catering is 100% halal" onFocus={() => setFocused('dietary')} onBlur={() => setFocused(null)} />
              </div>
              <div>
                <label style={labelStyle}>How did you hear about this?</label>
                <select value={form.referral} onChange={update('referral')}
                  style={{ ...inputStyle, borderColor: focused === 'referral' ? BRAND.accent : BRAND.border, appearance: 'auto' }}
                  onFocus={() => setFocused('referral')} onBlur={() => setFocused(null)}>
                  <option value="">Select...</option>
                  <option value="codecoffee">Code & Coffee Community</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="referral">Colleague Referral</option>
                  <option value="conference">Conference / Event</option>
                  <option value="press">Press / Media</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 32, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.agreeTerms} onChange={update('agreeTerms')}
                style={{ marginTop: 4, accentColor: BRAND.accent }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.6 }}>
                I agree to the workshop terms and conditions. I understand that all pitch deck materials shared during the workshop are confidential and anonymized. Cancellations 7+ days before receive a full refund; within 7 days, credit toward a future workshop.
              </span>
            </label>

            <button type="submit" disabled={!form.agreeTerms} style={{
              width: '100%', padding: '16px 32px', background: form.agreeTerms ? BRAND.accent : BRAND.textFaint,
              color: BRAND.bg, border: 'none', borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: 15,
              fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', cursor: form.agreeTerms ? 'pointer' : 'not-allowed',
              transition: 'background 0.2s',
            }}>
              Reserve Your Seat
            </button>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textFaint, textAlign: 'center', marginTop: 16 }}>
              Limited to 20 participants to ensure quality interaction. Invoice sent upon registration.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
