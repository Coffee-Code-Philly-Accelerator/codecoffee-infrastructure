import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const TEAM_ROLES = ['Marketing Manager', 'Content Creator', 'Sales Rep/AE', 'Sales Manager/Director', 'SDR/BDR', 'CMO/VP Marketing', 'CRO/VP Sales', 'Growth Lead', 'Social Media Manager', 'Demand Gen', 'Other'];
const CONTENT_CHANNELS = ['LinkedIn', 'Email campaigns', 'Blog/Website', 'Instagram', 'Twitter/X', 'YouTube', 'Paid ads', 'Webinars', 'Podcasts', 'Other'];
const CRM_TOOLS = ['Salesforce', 'HubSpot', 'Pipedrive', 'Zoho', 'Monday.com', 'None', 'Other'];

const inputStyle = {
  width: '100%', padding: '14px 16px', fontFamily: "'DM Sans', sans-serif", fontSize: 15,
  color: BRAND.text, background: BRAND.bg, border: `1px solid ${BRAND.border}`,
  borderRadius: 10, outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s',
};
const labelStyle = { fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: BRAND.text, display: 'block', marginBottom: 8 };
const sectionStyle = { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20, marginTop: 40 };

export default function AISalesMarketingSignup() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', jobTitle: '', company: '',
    companySize: '', industry: '', teamRole: '', teamSize: '', aiExperience: '',
    primaryContentChannels: [], crmTool: '', monthlyContentVolume: '',
    biggestChallenge: '', targetAudience: '', currentContentProcess: '',
    laptopType: '', dietaryNeeds: '', accessibilityNeeds: '', howHeard: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const toggleChannel = (ch) => {
    const channels = form.primaryContentChannels.includes(ch)
      ? form.primaryContentChannels.filter(c => c !== ch)
      : [...form.primaryContentChannels, ch];
    setForm({ ...form, primaryContentChannels: channels });
  };

  if (submitted) {
    return (
      <>
        <link href={fontLink} rel="stylesheet" />
        <div style={{ minHeight: '100vh', background: BRAND.bg, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 32 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 48, textAlign: 'center', maxWidth: 520 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>&#10003;</div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36, fontStyle: 'italic', color: BRAND.text, marginBottom: 16 }}>You're Registered</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 24 }}>
              {form.firstName}, your {form.company} team is registered for the AI for Sales & Marketing workshop. Expect a confirmation email with your prep guide within 24 hours. Start thinking about your content pillars and ideal customer profile -- you will need them.
            </p>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: BRAND.accent }}>tony@codephiladelphia.com</div>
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
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 12px' }}>AI for Sales & Marketing Teams</h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted }}>Corporate Workshop Registration | $3,000 - $7,000</p>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textFaint, marginTop: 8 }}>The Turkish Brew | 1444 N 7th St, Philadelphia | 2-3 Hours</div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            <div style={sectionStyle}>CONTACT INFORMATION</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>First Name *</label><input style={inputStyle} value={form.firstName} onChange={update('firstName')} required placeholder="Jane" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
                <div><label style={labelStyle}>Last Name *</label><input style={inputStyle} value={form.lastName} onChange={update('lastName')} required placeholder="Smith" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Work Email *</label><input type="email" style={inputStyle} value={form.email} onChange={update('email')} required placeholder="jane@company.com" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div><label style={labelStyle}>Phone</label><input type="tel" style={inputStyle} value={form.phone} onChange={update('phone')} placeholder="(215) 555-0123" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
                <div><label style={labelStyle}>Job Title *</label><input style={inputStyle} value={form.jobTitle} onChange={update('jobTitle')} required placeholder="Marketing Director" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
            </div>

            <div style={sectionStyle}>COMPANY & TEAM</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Company *</label><input style={inputStyle} value={form.company} onChange={update('company')} required placeholder="Acme Corp" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
                <div><label style={labelStyle}>Industry *</label><input style={inputStyle} value={form.industry} onChange={update('industry')} required placeholder="SaaS, Healthcare, etc." onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Company Size</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.companySize} onChange={update('companySize')}>
                    <option value="">Select...</option><option value="1-10">1-10</option><option value="11-50">11-50</option><option value="51-200">51-200</option><option value="201-1000">201-1,000</option><option value="1001+">1,001+</option>
                  </select>
                </div>
                <div><label style={labelStyle}>Team Size (attending) *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.teamSize} onChange={update('teamSize')} required>
                    <option value="">Select...</option><option value="2-5">2-5</option><option value="6-10">6-10</option><option value="11-20">11-20</option><option value="21-30">21-30</option>
                  </select>
                </div>
              </div>
              <div><label style={labelStyle}>Primary Team Function *</label>
                <select style={{ ...inputStyle, appearance: 'none' }} value={form.teamRole} onChange={update('teamRole')} required>
                  <option value="">Select role mix...</option>{TEAM_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div style={sectionStyle}>SALES & MARKETING PROFILE</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Primary Content Channels (select all that apply) *</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {CONTENT_CHANNELS.map(ch => (
                    <button key={ch} type="button" onClick={() => toggleChannel(ch)}
                      style={{ padding: '8px 16px', borderRadius: 100, border: `1px solid ${form.primaryContentChannels.includes(ch) ? BRAND.accent : BRAND.border}`, background: form.primaryContentChannels.includes(ch) ? BRAND.accent : 'transparent', color: form.primaryContentChannels.includes(ch) ? BRAND.bg : BRAND.textMuted, fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>CRM Tool</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.crmTool} onChange={update('crmTool')}>
                    <option value="">Select...</option>{CRM_TOOLS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div><label style={labelStyle}>Monthly Content Volume</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.monthlyContentVolume} onChange={update('monthlyContentVolume')}>
                    <option value="">Select...</option><option value="1-5">1-5 pieces</option><option value="6-15">6-15 pieces</option><option value="16-30">16-30 pieces</option><option value="30+">30+ pieces</option>
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Biggest Content/Sales Challenge *</label>
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.biggestChallenge} onChange={update('biggestChallenge')} required placeholder="What is your team's biggest bottleneck in creating content or reaching prospects?" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Target Audience / ICP Description</label>
                <textarea style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} value={form.targetAudience} onChange={update('targetAudience')} placeholder="Describe your ideal customer: industry, role, company size, pain points" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
              <div><label style={labelStyle}>Current Content Creation Process</label>
                <textarea style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} value={form.currentContentProcess} onChange={update('currentContentProcess')} placeholder="How does your team currently create content? (e.g., one person writes everything, agency, freelancers)" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
            </div>

            <div style={sectionStyle}>LOGISTICS</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Laptop Type</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.laptopType} onChange={update('laptopType')}>
                    <option value="">Select...</option><option value="mac">Mac</option><option value="windows">Windows</option><option value="linux">Linux</option><option value="none">Need one provided</option>
                  </select>
                </div>
                <div><label style={labelStyle}>Dietary Needs</label><input style={inputStyle} value={form.dietaryNeeds} onChange={update('dietaryNeeds')} placeholder="Vegetarian, allergies, etc." onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Accessibility Needs</label><input style={inputStyle} value={form.accessibilityNeeds} onChange={update('accessibilityNeeds')} placeholder="Any accommodations needed" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              <div><label style={labelStyle}>How Did You Hear About Us?</label>
                <select style={{ ...inputStyle, appearance: 'none' }} value={form.howHeard} onChange={update('howHeard')}>
                  <option value="">Select...</option><option value="referral">Colleague/Referral</option><option value="meetup">Code & Coffee Meetup</option><option value="linkedin">LinkedIn</option><option value="google">Google Search</option><option value="event">Previous Workshop</option><option value="press">Press/Media</option><option value="other">Other</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: 32, marginBottom: 24 }}><label style={labelStyle}>Additional Notes</label>
              <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.notes} onChange={update('notes')} placeholder="Specific content types you want to focus on? Products/services to create content around?" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
            </div>

            <button type="submit" style={{ width: '100%', padding: '16px 32px', background: BRAND.accent, color: BRAND.bg, fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', border: 'none', borderRadius: 100, cursor: 'pointer' }}
              onMouseEnter={e => e.target.style.background = BRAND.accentDark} onMouseLeave={e => e.target.style.background = BRAND.accent}>
              REGISTER YOUR TEAM
            </button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textFaint, textAlign: 'center', marginTop: 16 }}>
              Our team will contact you within 2 business days to finalize scheduling and customization.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
