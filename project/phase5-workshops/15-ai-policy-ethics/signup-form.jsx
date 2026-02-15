import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB',
  textMuted: 'rgba(245,240,235,0.55)', textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', error: '#F44336',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const FIELDS = [
  { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Director Patricia Chen' },
  { name: 'email', label: 'Work Email', type: 'email', required: true, placeholder: 'pchen@cityofphiladelphia.gov' },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: false, placeholder: '(215) 555-0500' },
  { name: 'agency', label: 'Agency / Organization', type: 'text', required: true, placeholder: 'City of Philadelphia — Office of Innovation & Technology' },
  { name: 'title', label: 'Title and Level', type: 'text', required: true, placeholder: 'Deputy Director / Chief Information Officer / Commissioner' },
  { name: 'agencyType', label: 'Agency Type', type: 'select', required: true, options: ['City Government', 'County Government', 'State Agency', 'Regional Authority', 'Quasi-Governmental', 'Nonprofit (government-funded)', 'Educational Institution'] },
  { name: 'agencySize', label: 'Agency Staff Size', type: 'select', required: true, options: ['Under 50', '50-200', '200-1,000', '1,000-5,000', 'Over 5,000'] },
  { name: 'currentAIPolicy', label: 'Does your agency currently have an AI usage policy?', type: 'select', required: true, options: ['No policy exists', 'Informal guidelines only', 'Draft policy in progress', 'Formal policy adopted', 'Part of broader IT policy'] },
  { name: 'knownAIUsage', label: 'Are staff currently using AI tools in your agency?', type: 'select', required: true, options: ['Not aware of any AI usage', 'Suspect informal usage', 'Know staff use AI but no oversight', 'Some approved AI tools in use', 'Widespread adoption with governance'] },
  { name: 'primaryConcern', label: 'What is your primary concern regarding AI in your agency?', type: 'textarea', required: true, placeholder: 'e.g., Staff are using ChatGPT for constituent correspondence with no oversight. We need a policy framework before an incident occurs.' },
  { name: 'policyAuthority', label: 'Do you have authority to draft or approve AI policy for your agency?', type: 'select', required: true, options: ['Yes, I am the decision-maker', 'I can recommend and draft policy', 'I need to brief leadership for approval', 'I am exploring on behalf of my agency'] },
  { name: 'dietaryNeeds', label: 'Dietary Needs (Halal Turkish cuisine provided)', type: 'text', required: false, placeholder: 'Allergies or restrictions' },
  { name: 'accessibilityNeeds', label: 'Accessibility Requirements', type: 'text', required: false, placeholder: 'The venue is ADA accessible. Additional needs?' },
];

const InputField = ({ field, value, onChange, error }) => {
  const baseStyle = { width: '100%', fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.text, background: BRAND.bg, padding: '12px 16px', border: `1px solid ${error ? BRAND.error : BRAND.border}`, borderRadius: '10px', outline: 'none', boxSizing: 'border-box' };
  if (field.type === 'select') return (<select value={value || ''} onChange={e => onChange(field.name, e.target.value)} style={{ ...baseStyle, cursor: 'pointer', appearance: 'auto' }}><option value="" style={{ background: BRAND.bg }}>Select one...</option>{field.options.map(o => <option key={o} value={o} style={{ background: BRAND.bg }}>{o}</option>)}</select>);
  if (field.type === 'textarea') return <textarea value={value || ''} onChange={e => onChange(field.name, e.target.value)} placeholder={field.placeholder} rows={3} style={{ ...baseStyle, resize: 'vertical' }} />;
  return <input type={field.type} value={value || ''} onChange={e => onChange(field.name, e.target.value)} placeholder={field.placeholder} style={baseStyle} />;
};

export default function AIPolicyEthicsSignup() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (name, value) => { setForm(f => ({ ...f, [name]: value })); if (errors[name]) setErrors(e => ({ ...e, [name]: null })); };
  const validate = () => { const errs = {}; FIELDS.forEach(f => { if (f.required && !form[f.name]) errs[f.name] = 'Required'; if (f.name === 'email' && form.email && !form.email.includes('@')) errs.email = 'Valid email required'; }); return errs; };
  const handleSubmit = (e) => { e.preventDefault(); const errs = validate(); if (Object.keys(errs).length > 0) { setErrors(errs); return; } setSubmitted(true); };

  if (submitted) {
    return (
      <><link href={fontLink} rel="stylesheet" />
        <div style={{ minHeight: '100vh', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: '14px', padding: '48px', maxWidth: '560px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: `${BRAND.success}20`, margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', color: BRAND.success }}>OK</div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '32px', color: BRAND.text, marginBottom: '16px' }}>Registration Confirmed</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '24px' }}>
              Thank you, {form.fullName}. Your registration for AI Policy & Ethics for Government Leaders is confirmed. Preparation materials and reading list will be sent to {form.email} within 24 hours.
            </p>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: BRAND.textFaint }}>The Turkish Brew | 1444 N 7th St, Philadelphia, PA 19122</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <><link href={fontLink} rel="stylesheet" />
      <div style={{ minHeight: '100vh', background: BRAND.bg, padding: '40px 20px', backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 60%)` }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '16px' }}>CODE & COFFEE PHILADELPHIA</div>
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', color: BRAND.text, marginBottom: '12px', lineHeight: 1.2 }}>AI Policy & Ethics for Government Leaders</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: BRAND.textMuted, lineHeight: 1.6 }}>
              A 2.5-hour working session for government leaders. Draft an AI usage policy framework for your agency during the workshop.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '40px' }}>
            {[{ label: 'VENUE', value: 'The Turkish Brew' }, { label: 'DURATION', value: '2.5 Hours' }, { label: 'INVESTMENT', value: '$3,000 - $5,000' }].map((d, i) => (
              <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '3px', color: BRAND.accent, marginBottom: '4px' }}>{d.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: 600, color: BRAND.text }}>{d.value}</div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit}>
            {FIELDS.map(field => (
              <div key={field.name} style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: 600, color: BRAND.text, marginBottom: '8px' }}>{field.label}{field.required && <span style={{ color: BRAND.accent, marginLeft: '4px' }}>*</span>}</label>
                <InputField field={field} value={form[field.name]} onChange={handleChange} error={errors[field.name]} />
                {errors[field.name] && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: BRAND.error, marginTop: '6px' }}>{errors[field.name]}</div>}
              </div>
            ))}
            <button type="submit" style={{ width: '100%', padding: '16px', background: BRAND.accent, color: BRAND.bg, border: 'none', borderRadius: '100px', fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', cursor: 'pointer', marginTop: '16px' }}>Register for Workshop</button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: BRAND.textFaint, textAlign: 'center', marginTop: '16px' }}>This workshop is designed for senior staff with policy authority. Contact codephiladelphia.com with questions.</p>
          </form>
        </div>
      </div>
    </>
  );
}
