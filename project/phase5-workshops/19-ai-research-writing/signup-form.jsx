import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50',
};
const inputStyle = { width: '100%', padding: '14px 16px', background: 'rgba(245,240,235,0.03)', border: `1px solid ${BRAND.border}`, borderRadius: 10, color: BRAND.text, fontFamily: "'DM Sans', sans-serif", fontSize: 15, outline: 'none', boxSizing: 'border-box' };
const labelStyle = { fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: BRAND.textMuted, display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 };

export default function AIResearchWritingSignup() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', institution: '', department: '', role: '', researchArea: '', researchStage: '', paperCount: '', goals: '', dietary: '', referral: '', tier: 'individual', agreeTerms: false });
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
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36, fontStyle: 'italic', color: BRAND.text, margin: '0 0 16px 0' }}>Registration Confirmed</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.7 }}>
              {form.firstName}, you will process 50+ papers and generate a structured literature review outline during the session. Preparation materials sent to {form.email}.
            </p>
            <div style={{ marginTop: 32, padding: 20, background: BRAND.bgCard, borderRadius: 14, border: `1px solid ${BRAND.border}` }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: BRAND.accent, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>BEFORE YOU ARRIVE</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.7, margin: 0 }}>
                1. Define your research topic in 1-2 sentences<br />
                2. List 5-10 papers you already know are relevant<br />
                3. Identify 3-5 key search terms for your area<br />
                4. Bring your laptop with Claude AI access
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
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 12px 0' }}>AI for Research & Academic Writing</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted }}>The Turkish Brew | 1444 N 7th St | 2.5 Hours | Process 50+ Papers</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 20 }}>
              {[['$1,000', 'Individual'], ['$2,000', 'Lab Group (up to 3)']].map(([p, l]) => (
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
              <div><label style={labelStyle}>Institution *</label><input required style={{ ...inputStyle, borderColor: focused === 'institution' ? BRAND.accent : BRAND.border }} value={form.institution} onChange={update('institution')} placeholder="e.g., University of Pennsylvania" onFocus={() => setFocused('institution')} onBlur={() => setFocused(null)} /></div>
              <div><label style={labelStyle}>Department</label><input style={inputStyle} value={form.department} onChange={update('department')} placeholder="e.g., Computer Science" /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div><label style={labelStyle}>Role *</label>
                <select required value={form.role} onChange={update('role')} style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option><option value="phd">PhD Student</option><option value="postdoc">Postdoctoral Researcher</option>
                  <option value="professor">Assistant/Associate Professor</option><option value="full-prof">Full Professor</option>
                  <option value="researcher">Industry Researcher</option><option value="masters">Masters Student</option>
                  <option value="other">Other</option>
                </select></div>
              <div><label style={labelStyle}>Research Stage</label>
                <select value={form.researchStage} onChange={update('researchStage')} style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option><option value="proposal">Writing proposal / defining topic</option>
                  <option value="litreview">Active literature review</option><option value="data">Data collection / analysis</option>
                  <option value="writing">Writing / revising manuscript</option><option value="ongoing">Ongoing research program</option>
                </select></div>
            </div>
            <div style={{ marginBottom: 20 }}><label style={labelStyle}>Research Area / Topic *</label>
              <textarea required rows={2} value={form.researchArea} onChange={update('researchArea')} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Describe your research area and the specific topic you want to explore during the workshop" /></div>
            <div style={{ marginBottom: 20 }}><label style={labelStyle}>What do you hope to accomplish? *</label>
              <textarea required rows={2} value={form.goals} onChange={update('goals')} style={{ ...inputStyle, resize: 'vertical' }} placeholder="e.g., Build a comprehensive lit review for my dissertation proposal, survey a new research area..." /></div>
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Registration Tier *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[['individual', 'Individual -- $1,000', '1 seat + all materials and templates'],
                  ['lab', 'Lab Group -- $2,000', 'Up to 3 seats + shared workspace']].map(([v, t, d]) => (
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
              <div><label style={labelStyle}>How did you hear about this?</label>
                <select value={form.referral} onChange={update('referral')} style={{ ...inputStyle, appearance: 'auto' }}>
                  <option value="">Select...</option><option value="codecoffee">Code & Coffee Community</option>
                  <option value="university">University department</option><option value="colleague">Colleague</option>
                  <option value="linkedin">LinkedIn</option><option value="other">Other</option>
                </select></div>
            </div>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 32, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.agreeTerms} onChange={update('agreeTerms')} style={{ marginTop: 4, accentColor: BRAND.accent }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textMuted, lineHeight: 1.6 }}>
                I agree to the workshop terms. I understand that AI tools are used as research assistants and I am responsible for verifying all outputs. Cancellations 7+ days before receive full refund.
              </span>
            </label>
            <button type="submit" disabled={!form.agreeTerms} style={{
              width: '100%', padding: '16px 32px', background: form.agreeTerms ? BRAND.accent : BRAND.textFaint, color: BRAND.bg,
              border: 'none', borderRadius: 100, fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700,
              letterSpacing: 1.5, textTransform: 'uppercase', cursor: form.agreeTerms ? 'pointer' : 'not-allowed',
            }}>Register Now</button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: BRAND.textFaint, textAlign: 'center', marginTop: 16 }}>
              Limited to 20 researchers. All academic disciplines welcome.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
