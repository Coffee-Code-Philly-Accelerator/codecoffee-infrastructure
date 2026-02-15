import React, { useState } from 'react';

const BRAND = {
  bg: '#0A0A0A', bgCard: '#111111', text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)',
  textFaint: 'rgba(245,240,235,0.25)', accent: '#E8913A', accentDark: '#C4722C',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
};

const fontLink = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";

const ROLES = ['Financial Analyst', 'Controller', 'CFO/VP Finance', 'Accountant', 'FP&A Manager', 'Operations Manager', 'COO/VP Ops', 'Data Analyst', 'Bookkeeper', 'Other'];
const REPORT_TYPES = ['Monthly close reports', 'Budget vs. actual variance', 'Cash flow forecasts', 'Expense reports', 'Revenue dashboards', 'P&L statements', 'Board decks', 'Operational KPIs', 'Other'];
const SPREADSHEET_TOOLS = ['Excel', 'Google Sheets', 'Both', 'Other'];
const DATA_SENSITIVITY = ['Non-sensitive (public data OK)', 'Mildly sensitive (internal only)', 'Highly sensitive (financial data, PII)', 'Regulated (SOX, HIPAA, etc.)'];

const inputStyle = { width: '100%', padding: '14px 16px', fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BRAND.text, background: BRAND.bg, border: `1px solid ${BRAND.border}`, borderRadius: 10, outline: 'none', boxSizing: 'border-box' };
const labelStyle = { fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: BRAND.text, display: 'block', marginBottom: 8 };
const sectionStyle = { fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: BRAND.accent, marginBottom: 20, marginTop: 40 };

export default function AIFinanceOpsSignup() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', jobTitle: '', company: '',
    companySize: '', industry: '', teamSize: '', role: '', aiExperience: '',
    spreadsheetTool: '', reportTypes: [], biggestPainPoint: '', ugliestSpreadsheet: '',
    dataSensitivity: '', currentAutomation: '', laptopType: '', dietaryNeeds: '',
    accessibilityNeeds: '', howHeard: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const toggleReport = (r) => {
    const reports = form.reportTypes.includes(r) ? form.reportTypes.filter(x => x !== r) : [...form.reportTypes, r];
    setForm({ ...form, reportTypes: reports });
  };

  if (submitted) {
    return (
      <>
        <link href={fontLink} rel="stylesheet" />
        <div style={{ minHeight: '100vh', background: BRAND.bg, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 32 }}>
          <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.borderHover}`, borderRadius: 14, padding: 48, textAlign: 'center', maxWidth: 520 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>&#10003;</div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36, fontStyle: 'italic', color: BRAND.text, marginBottom: 16 }}>Registration Complete</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 16 }}>
              {form.firstName}, your {form.company} finance team is registered. You will receive preparation instructions including how to anonymize your spreadsheet data for the workshop.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BRAND.textMuted, lineHeight: 1.6, marginBottom: 24 }}>
              Remember: bring your ugliest spreadsheet. The worse it looks, the more impressive the transformation.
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
            <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 42, fontStyle: 'italic', color: BRAND.text, margin: '0 0 12px' }}>AI for Finance & Operations</h1>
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
                <div><label style={labelStyle}>Job Title *</label><input style={inputStyle} value={form.jobTitle} onChange={update('jobTitle')} required placeholder="Controller" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
            </div>

            <div style={sectionStyle}>COMPANY & TEAM</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Company *</label><input style={inputStyle} value={form.company} onChange={update('company')} required placeholder="Acme Corp" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
                <div><label style={labelStyle}>Industry</label><input style={inputStyle} value={form.industry} onChange={update('industry')} placeholder="Financial Services, etc." onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Team Size (attending) *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.teamSize} onChange={update('teamSize')} required>
                    <option value="">Select...</option><option value="2-5">2-5</option><option value="6-10">6-10</option><option value="11-20">11-20</option><option value="21-30">21-30</option>
                  </select>
                </div>
                <div><label style={labelStyle}>Primary Role *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.role} onChange={update('role')} required>
                    <option value="">Select...</option>{ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div style={sectionStyle}>FINANCE & OPS PROFILE</div>
            <div style={{ background: BRAND.bgCard, border: `1px solid ${BRAND.border}`, borderRadius: 14, padding: 28, marginBottom: 8 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>Primary Spreadsheet Tool *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.spreadsheetTool} onChange={update('spreadsheetTool')} required>
                    <option value="">Select...</option>{SPREADSHEET_TOOLS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div><label style={labelStyle}>Data Sensitivity Level *</label>
                  <select style={{ ...inputStyle, appearance: 'none' }} value={form.dataSensitivity} onChange={update('dataSensitivity')} required>
                    <option value="">Select...</option>{DATA_SENSITIVITY.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Reports You Build Regularly (select all)</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {REPORT_TYPES.map(r => (
                    <button key={r} type="button" onClick={() => toggleReport(r)}
                      style={{ padding: '8px 14px', borderRadius: 100, border: `1px solid ${form.reportTypes.includes(r) ? BRAND.accent : BRAND.border}`, background: form.reportTypes.includes(r) ? BRAND.accent : 'transparent', color: form.reportTypes.includes(r) ? BRAND.bg : BRAND.textMuted, fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: 'pointer' }}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Biggest Spreadsheet Pain Point *</label>
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.biggestPainPoint} onChange={update('biggestPainPoint')} required placeholder="What report or spreadsheet task takes the most time or causes the most frustration?" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Describe Your Ugliest Spreadsheet</label>
                <textarea style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} value={form.ugliestSpreadsheet} onChange={update('ugliestSpreadsheet')} placeholder="The one everyone dreads. How many rows? What is wrong with it? What do you need from it?" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
              </div>
              <div><label style={labelStyle}>Current Automation (if any)</label><input style={inputStyle} value={form.currentAutomation} onChange={update('currentAutomation')} placeholder="Macros, Power Query, Python scripts, etc." onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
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
              <div><label style={labelStyle}>Accessibility Needs</label><input style={inputStyle} value={form.accessibilityNeeds} onChange={update('accessibilityNeeds')} placeholder="Any accommodations needed" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} /></div>
            </div>

            <div style={{ marginTop: 32, marginBottom: 24 }}><label style={labelStyle}>Additional Notes</label>
              <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.notes} onChange={update('notes')} placeholder="Compliance requirements, specific reports to focus on, or other requests" onFocus={e => e.target.style.borderColor = BRAND.accent} onBlur={e => e.target.style.borderColor = BRAND.border} />
            </div>

            <button type="submit" style={{ width: '100%', padding: '16px 32px', background: BRAND.accent, color: BRAND.bg, fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', border: 'none', borderRadius: 100, cursor: 'pointer' }}
              onMouseEnter={e => e.target.style.background = BRAND.accentDark} onMouseLeave={e => e.target.style.background = BRAND.accent}>
              REGISTER YOUR TEAM
            </button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: BRAND.textFaint, textAlign: 'center', marginTop: 16 }}>
              We will send data anonymization guidelines before the workshop to protect sensitive information.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
