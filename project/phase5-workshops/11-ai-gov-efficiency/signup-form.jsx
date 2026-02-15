import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB',
  textMuted: 'rgba(245,240,235,0.55)', textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A', accentDark: '#C4722C', border: 'rgba(245,240,235,0.06)',
  borderHover: 'rgba(232,145,58,0.25)', success: '#4CAF50', error: '#F44336',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const FIELDS = [
  { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Jane Smith' },
  { name: 'email', label: 'Work Email', type: 'email', required: true, placeholder: 'jane.smith@agency.gov' },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: false, placeholder: '(215) 555-0100' },
  { name: 'agency', label: 'Agency / Department', type: 'text', required: true, placeholder: 'City of Philadelphia — Office of Innovation & Technology' },
  { name: 'title', label: 'Job Title', type: 'text', required: true, placeholder: 'Program Manager' },
  { name: 'teamSize', label: 'Team Size', type: 'select', required: true, options: ['1-5', '6-15', '16-50', '50+'] },
  { name: 'reportType', label: 'What is your most time-consuming monthly report?', type: 'textarea', required: true, placeholder: 'e.g., Monthly performance dashboard consolidating data from 4 divisions, currently takes 2 staff members 3 days each month' },
  { name: 'aiExperience', label: 'Current AI Experience', type: 'select', required: true, options: ['No experience', 'Tried ChatGPT / Claude casually', 'Use AI tools regularly in personal work', 'Have used AI in professional workflows'] },
  { name: 'primaryGoal', label: 'Primary Goal for This Workshop', type: 'select', required: true, options: ['Reduce time spent on reporting', 'Automate repetitive administrative tasks', 'Understand AI capabilities for my agency', 'Build a business case for AI adoption', 'Other'] },
  { name: 'laptopConfirm', label: 'I will bring a laptop with internet access', type: 'checkbox', required: true },
  { name: 'dietaryNeeds', label: 'Dietary Needs (Halal Turkish cuisine provided)', type: 'text', required: false, placeholder: 'Allergies or restrictions' },
  { name: 'accessibilityNeeds', label: 'Accessibility Requirements', type: 'text', required: false, placeholder: 'The venue is ADA accessible. Any additional needs?' },
];

const InputField = ({ field, value, onChange, error }) => {
  const baseStyle = {
    width: '100%', fontFamily: "'DM Sans', sans-serif", fontSize: '15px',
    color: BRAND.text, background: BRAND.bg, padding: '12px 16px',
    border: `1px solid ${error ? BRAND.error : BRAND.border}`, borderRadius: '10px',
    outline: 'none', transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  };

  if (field.type === 'select') {
    return (
      <select value={value || ''} onChange={e => onChange(field.name, e.target.value)}
        style={{ ...baseStyle, cursor: 'pointer', appearance: 'auto' }}>
        <option value="" style={{ background: BRAND.bg }}>Select one...</option>
        {field.options.map(o => <option key={o} value={o} style={{ background: BRAND.bg }}>{o}</option>)}
      </select>
    );
  }
  if (field.type === 'textarea') {
    return <textarea value={value || ''} onChange={e => onChange(field.name, e.target.value)}
      placeholder={field.placeholder} rows={3} style={{ ...baseStyle, resize: 'vertical' }} />;
  }
  if (field.type === 'checkbox') {
    return (
      <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
        <input type="checkbox" checked={!!value} onChange={e => onChange(field.name, e.target.checked)}
          style={{ width: '18px', height: '18px', accentColor: BRAND.accent }} />
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: BRAND.textMuted }}>{field.label}</span>
      </label>
    );
  }
  return <input type={field.type} value={value || ''} onChange={e => onChange(field.name, e.target.value)}
    placeholder={field.placeholder} style={baseStyle} />;
};

export default function GovEfficiencySignup() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name, value) => {
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: null }));
  };

  const validate = () => {
    const errs = {};
    FIELDS.forEach(f => {
      if (f.required && !form[f.name]) errs[f.name] = 'This field is required';
      if (f.name === 'email' && form.email && !form.email.includes('@')) errs.email = 'Please enter a valid email';
    });
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <link href={fontLink} rel="stylesheet" />
        <div style={{ minHeight: '100vh', background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: '14px', padding: '48px', maxWidth: '560px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: `${BRAND.success}20`, margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', color: BRAND.success }}>OK</div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '32px', color: BRAND.text, marginBottom: '16px' }}>Registration Confirmed</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: BRAND.textMuted, lineHeight: 1.6, marginBottom: '24px' }}>
              Thank you, {form.fullName}. We have received your registration for AI for Government Efficiency.
              A confirmation email with preparation materials will be sent to {form.email} within 24 hours.
            </p>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: BRAND.textFaint }}>
              The Turkish Brew | 1444 N 7th St, Philadelphia, PA 19122
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <link href={fontLink} rel="stylesheet" />
      <div style={{ minHeight: '100vh', background: BRAND.bg, padding: '40px 20px',
        backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 60%)` }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: BRAND.accent, marginBottom: '16px' }}>CODE & COFFEE PHILADELPHIA</div>
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '36px', color: BRAND.text, marginBottom: '12px', lineHeight: 1.2 }}>AI for Government Efficiency</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: BRAND.textMuted, lineHeight: 1.6 }}>
              A 2.5-hour hands-on workshop for government professionals. Learn to automate monthly reports
              from 2 days to 30 minutes using AI tools designed for public sector operations.
            </p>
          </div>

          {/* Details Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '40px' }}>
            {[
              { label: 'VENUE', value: 'The Turkish Brew' },
              { label: 'DURATION', value: '2.5 Hours' },
              { label: 'INVESTMENT', value: '$1,500 - $3,000' },
            ].map((d, i) => (
              <div key={i} style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: '14px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '10px', letterSpacing: '3px', color: BRAND.accent, marginBottom: '4px' }}>{d.label}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: 600, color: BRAND.text }}>{d.value}</div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {FIELDS.map(field => (
              <div key={field.name} style={{ marginBottom: '24px' }}>
                {field.type !== 'checkbox' && (
                  <label style={{ display: 'block', fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: 600, color: BRAND.text, marginBottom: '8px' }}>
                    {field.label}{field.required && <span style={{ color: BRAND.accent, marginLeft: '4px' }}>*</span>}
                  </label>
                )}
                <InputField field={field} value={form[field.name]} onChange={handleChange} error={errors[field.name]} />
                {errors[field.name] && (
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: BRAND.error, marginTop: '6px' }}>{errors[field.name]}</div>
                )}
              </div>
            ))}

            <button type="submit" style={{
              width: '100%', padding: '16px', background: BRAND.accent, color: BRAND.bg,
              border: 'none', borderRadius: '100px', fontFamily: "'DM Sans', sans-serif",
              fontSize: '14px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase',
              cursor: 'pointer', marginTop: '16px',
            }}>
              Register for Workshop
            </button>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: BRAND.textFaint, textAlign: 'center', marginTop: '16px', lineHeight: 1.5 }}>
              Registration data is handled in accordance with applicable privacy requirements.
              Contact us at codephiladelphia.com for questions.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
