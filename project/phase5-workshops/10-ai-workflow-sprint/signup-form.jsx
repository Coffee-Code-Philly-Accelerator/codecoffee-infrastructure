import { useState } from 'react';

export default function WorkflowSprintSignup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    title: '',
    teamSize: '',
    workflow1: '',
    workflow2: '',
    workflow3: '',
    currentTools: '',
    budgetLevel: '',
    dietary: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Corporate Workshop Registration:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'DM Sans', sans-serif;
            background: #0A0A0A;
            color: #F5F0EB;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
          }

          .confirmation-container {
            max-width: 700px;
            background: rgba(245, 240, 235, 0.05);
            border: 1px solid rgba(232, 145, 58, 0.3);
            border-radius: 16px;
            padding: 60px;
            text-align: center;
          }

          .success-icon {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: rgba(232, 145, 58, 0.2);
            border: 2px solid #E8913A;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 30px;
            font-size: 40px;
          }

          .confirmation-title {
            font-family: 'Instrument Serif', serif;
            font-size: 42px;
            color: #E8913A;
            margin-bottom: 16px;
            line-height: 1.2;
          }

          .confirmation-subtitle {
            font-size: 20px;
            color: rgba(245, 240, 235, 0.8);
            margin-bottom: 40px;
            line-height: 1.6;
          }

          .next-steps {
            background: rgba(10, 10, 10, 0.5);
            border: 1px solid rgba(245, 240, 235, 0.1);
            border-radius: 12px;
            padding: 30px;
            text-align: left;
            margin-bottom: 30px;
          }

          .next-steps h3 {
            font-family: 'Instrument Serif', serif;
            font-size: 24px;
            color: #F5F0EB;
            margin-bottom: 20px;
          }

          .next-steps-list {
            list-style: none;
          }

          .next-steps-list li {
            padding-left: 28px;
            position: relative;
            margin-bottom: 16px;
            font-size: 16px;
            color: rgba(245, 240, 235, 0.8);
            line-height: 1.5;
          }

          .next-steps-list li:before {
            content: "→";
            position: absolute;
            left: 0;
            color: #E8913A;
            font-size: 18px;
          }

          .next-steps-list strong {
            color: #F5F0EB;
          }

          .contact-info {
            background: rgba(232, 145, 58, 0.1);
            border: 1px solid rgba(232, 145, 58, 0.3);
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 30px;
          }

          .contact-info h4 {
            font-family: 'Space Mono', monospace;
            font-size: 12px;
            color: #E8913A;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 12px;
          }

          .contact-info p {
            font-size: 16px;
            color: #F5F0EB;
            margin-bottom: 8px;
          }

          .footer-text {
            font-size: 14px;
            color: rgba(245, 240, 235, 0.6);
            line-height: 1.6;
          }

          .footer-text a {
            color: #E8913A;
            text-decoration: none;
          }

          .footer-text a:hover {
            text-decoration: underline;
          }
        `}</style>

        <div className="confirmation-container">
          <div className="success-icon">✓</div>
          <h1 className="confirmation-title">Registration Confirmed</h1>
          <p className="confirmation-subtitle">
            Thank you for registering for the Custom AI Workflow Design Sprint. We're excited to help {formData.company} transform your workflows with AI.
          </p>

          <div className="next-steps">
            <h3>What Happens Next</h3>
            <ul className="next-steps-list">
              <li>
                <strong>Within 24 hours:</strong> You'll receive a confirmation email with workshop details and a link to schedule your preferred date
              </li>
              <li>
                <strong>3 days before:</strong> We'll send a preparation guide with a workflow documentation template and pre-work instructions
              </li>
              <li>
                <strong>1 day before:</strong> Our team will reach out to confirm participant count, dietary restrictions, and finalize logistics
              </li>
              <li>
                <strong>Workshop day:</strong> Arrive 15 minutes early for setup and tool access verification
              </li>
            </ul>
          </div>

          <div className="contact-info">
            <h4>Questions or Need to Make Changes?</h4>
            <p>Email: workshops@codecoffeephilly.org</p>
            <p>Phone: (267) 555-TECH</p>
            <p>We typically respond within 4 business hours</p>
          </div>

          <p className="footer-text">
            Your registration details have been sent to {formData.email}.<br />
            We'll be redesigning these workflows: {formData.workflow1}, {formData.workflow2}, and {formData.workflow3}.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'DM Sans', sans-serif;
          background: #0A0A0A;
          color: #F5F0EB;
          min-height: 100vh;
          padding: 40px 20px;
        }

        .form-container {
          max-width: 900px;
          margin: 0 auto;
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 16px;
          padding: 60px;
        }

        .form-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .workshop-badge {
          display: inline-block;
          background: #E8913A;
          color: #0A0A0A;
          padding: 8px 24px;
          border-radius: 20px;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .form-title {
          font-family: 'Instrument Serif', serif;
          font-size: 48px;
          color: #F5F0EB;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .form-subtitle {
          font-size: 20px;
          color: rgba(245, 240, 235, 0.7);
          line-height: 1.5;
        }

        .pricing-note {
          background: rgba(232, 145, 58, 0.1);
          border: 1px solid rgba(232, 145, 58, 0.3);
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 40px;
          text-align: center;
        }

        .pricing-note p {
          font-size: 16px;
          color: #F5F0EB;
          margin-bottom: 8px;
        }

        .pricing-note .price-range {
          font-family: 'Instrument Serif', serif;
          font-size: 32px;
          color: #E8913A;
          margin-top: 8px;
        }

        .form-section {
          margin-bottom: 40px;
        }

        .section-title {
          font-family: 'Instrument Serif', serif;
          font-size: 28px;
          color: #E8913A;
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(232, 145, 58, 0.3);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 24px;
        }

        .form-row.full-width {
          grid-template-columns: 1fr;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-label {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: #E8913A;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }

        .required {
          color: #E8913A;
        }

        .form-input,
        .form-select,
        .form-textarea {
          background: rgba(10, 10, 10, 0.5);
          border: 1px solid rgba(245, 240, 235, 0.2);
          border-radius: 8px;
          padding: 14px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          color: #F5F0EB;
          transition: all 0.2s;
        }

        .form-input:focus,
        .form-select:focus,
        .form-textarea:focus {
          outline: none;
          border-color: #E8913A;
          background: rgba(10, 10, 10, 0.7);
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
          font-family: 'DM Sans', sans-serif;
          line-height: 1.6;
        }

        .form-hint {
          font-size: 13px;
          color: rgba(245, 240, 235, 0.5);
          margin-top: 6px;
          font-style: italic;
        }

        .workflow-inputs {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .workflow-input-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .workflow-number {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #E8913A;
          font-weight: 700;
          width: 30px;
          flex-shrink: 0;
        }

        .submit-section {
          margin-top: 50px;
          padding-top: 30px;
          border-top: 1px solid rgba(245, 240, 235, 0.1);
        }

        .submit-button {
          width: 100%;
          background: #E8913A;
          color: #0A0A0A;
          border: none;
          border-radius: 12px;
          padding: 18px 32px;
          font-family: 'Space Mono', monospace;
          font-size: 16px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .submit-button:hover {
          background: #FF9F4A;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(232, 145, 58, 0.4);
        }

        .submit-button:active {
          transform: translateY(0);
        }

        .privacy-note {
          text-align: center;
          font-size: 13px;
          color: rgba(245, 240, 235, 0.5);
          margin-top: 20px;
          line-height: 1.6;
        }

        .privacy-note a {
          color: #E8913A;
          text-decoration: none;
        }

        .privacy-note a:hover {
          text-decoration: underline;
        }

        .fiscal-info {
          text-align: center;
          font-size: 12px;
          color: rgba(245, 240, 235, 0.4);
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid rgba(245, 240, 235, 0.1);
        }
      `}</style>

      <div className="form-container">
        <div className="form-header">
          <div className="workshop-badge">Workshop 10 | Corporate Edition</div>
          <h1 className="form-title">Custom AI Workflow Design Sprint</h1>
          <p className="form-subtitle">
            Register your team for a 2.5-hour intensive session.<br />
            Walk out with 3 redesigned workflows and working AI prototypes.
          </p>
        </div>

        <div className="pricing-note">
          <p>Investment based on team size</p>
          <div className="price-range">$5,000 - $10,000</div>
          <p style={{ fontSize: '14px', color: 'rgba(245, 240, 235, 0.6)', marginTop: '8px' }}>
            Up to 5 participants: $5K | Up to 10: $8K | Up to 15: $10K
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h2 className="section-title">Contact Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  Full Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Jane Smith"
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="jane.smith@company.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  Company Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="company"
                  className="form-input"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  placeholder="Acme Inc."
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  Job Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  className="form-input"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="VP of Operations"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Workshop Details</h2>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  Expected Team Size <span className="required">*</span>
                </label>
                <select
                  name="teamSize"
                  className="form-select"
                  value={formData.teamSize}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select team size</option>
                  <option value="1-5">1-5 participants ($5,000)</option>
                  <option value="6-10">6-10 participants ($8,000)</option>
                  <option value="11-15">11-15 participants ($10,000)</option>
                </select>
                <p className="form-hint">Pricing adjusts based on participant count</p>
              </div>
              <div className="form-group">
                <label className="form-label">
                  Budget Authorization Level <span className="required">*</span>
                </label>
                <select
                  name="budgetLevel"
                  className="form-select"
                  value={formData.budgetLevel}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select authorization level</option>
                  <option value="authorized">I have budget authorization</option>
                  <option value="need-approval">Need VP/C-level approval</option>
                  <option value="exploring">Currently exploring options</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Top 3 Workflow Pain Points</h2>
            <p style={{ fontSize: '15px', color: 'rgba(245, 240, 235, 0.7)', marginBottom: '20px' }}>
              Identify the 3 workflows you want to redesign in the workshop. Be specific about the process (e.g., "Lead enrichment and outreach", "Weekly competitor analysis", "Invoice processing and reconciliation").
            </p>
            <div className="workflow-inputs">
              <div className="workflow-input-group">
                <span className="workflow-number">1.</span>
                <div className="form-group" style={{ flex: 1 }}>
                  <input
                    type="text"
                    name="workflow1"
                    className="form-input"
                    value={formData.workflow1}
                    onChange={handleChange}
                    required
                    placeholder="First workflow to redesign"
                  />
                </div>
              </div>
              <div className="workflow-input-group">
                <span className="workflow-number">2.</span>
                <div className="form-group" style={{ flex: 1 }}>
                  <input
                    type="text"
                    name="workflow2"
                    className="form-input"
                    value={formData.workflow2}
                    onChange={handleChange}
                    required
                    placeholder="Second workflow to redesign"
                  />
                </div>
              </div>
              <div className="workflow-input-group">
                <span className="workflow-number">3.</span>
                <div className="form-group" style={{ flex: 1 }}>
                  <input
                    type="text"
                    name="workflow3"
                    className="form-input"
                    value={formData.workflow3}
                    onChange={handleChange}
                    required
                    placeholder="Third workflow to redesign"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Current Tools & Setup</h2>
            <div className="form-row full-width">
              <div className="form-group">
                <label className="form-label">
                  Current Tools Used <span className="required">*</span>
                </label>
                <textarea
                  name="currentTools"
                  className="form-textarea"
                  value={formData.currentTools}
                  onChange={handleChange}
                  required
                  placeholder="List the tools your team currently uses for these workflows (e.g., Salesforce, HubSpot, Google Sheets, Slack, etc.)"
                />
                <p className="form-hint">
                  This helps us prepare integration strategies for the prototypes
                </p>
              </div>
            </div>

            <div className="form-row full-width">
              <div className="form-group">
                <label className="form-label">
                  Dietary Restrictions
                </label>
                <textarea
                  name="dietary"
                  className="form-textarea"
                  value={formData.dietary}
                  onChange={handleChange}
                  placeholder="Any dietary restrictions or preferences for workshop refreshments? (Optional)"
                  style={{ minHeight: '80px' }}
                />
              </div>
            </div>
          </div>

          <div className="submit-section">
            <button type="submit" className="submit-button">
              Register Team for Workshop
            </button>
            <p className="privacy-note">
              By registering, you agree to our terms of service and privacy policy.<br />
              We'll contact you within 24 hours to schedule your workshop date.<br />
              Questions? Email <a href="mailto:workshops@codecoffeephilly.org">workshops@codecoffeephilly.org</a>
            </p>
          </div>
        </form>

        <div className="fiscal-info">
          Code & Coffee Philadelphia | 3,500+ members | 204+ events<br />
          Fiscally sponsored by Hack Club (EIN: 81-2908499) | 501(c)(3) nonprofit
        </div>
      </div>
    </>
  );
}
