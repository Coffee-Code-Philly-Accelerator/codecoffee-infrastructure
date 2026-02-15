import { useState } from 'react';

export default function HackathonSignupForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experienceLevel: '',
    participationType: '',
    teamName: '',
    projectIdea: '',
    toolsExperience: {
      claudeCode: false,
      claudeCowork: false,
      manusAI: false,
      openClaw: false,
      none: false
    },
    tshirtSize: '',
    dietary: '',
    isMember: true
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleToolChange = (tool) => {
    setFormData(prev => ({
      ...prev,
      toolsExperience: {
        ...prev.toolsExperience,
        [tool]: !prev.toolsExperience[tool]
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  const price = formData.isMember ? 'Free' : '$25';

  if (submitted) {
    return (
      <div className="container">
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
        <style>{styles}</style>

        <div className="confirmation-container">
          <div className="success-icon">✓</div>
          <h1>You're Registered!</h1>
          <div className="confirmation-details">
            <p className="confirmation-name">Welcome, {formData.name}</p>
            <p className="confirmation-email">Confirmation sent to {formData.email}</p>
          </div>

          <div className="event-details-box">
            <h2>Workshop Details</h2>
            <div className="detail-row">
              <span className="detail-label">Event</span>
              <span className="detail-value">AI Hackathon Sprint</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Date</span>
              <span className="detail-value">TBD - Check your email</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Location</span>
              <span className="detail-value">The Turkish Brew, 1444 N 7th St, Philadelphia</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Duration</span>
              <span className="detail-value">3 hours</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Price</span>
              <span className="detail-value">{price}</span>
            </div>
          </div>

          <div className="next-steps">
            <h3>What to Do Before the Event</h3>
            <div className="step-list">
              <div className="step-item">
                <span className="step-number">1</span>
                <div className="step-content">
                  <strong>Get API Keys</strong>
                  <p>Sign up for Claude, Manus AI, and OpenClaw. Free tiers available.</p>
                </div>
              </div>
              <div className="step-item">
                <span className="step-number">2</span>
                <div className="step-content">
                  <strong>Install Tools</strong>
                  <p>Download Claude Code and any other tools you want to use.</p>
                </div>
              </div>
              <div className="step-item">
                <span className="step-number">3</span>
                <div className="step-content">
                  <strong>Think of Ideas</strong>
                  <p>Come with 2-3 project ideas you'd like to build.</p>
                </div>
              </div>
              <div className="step-item">
                <span className="step-number">4</span>
                <div className="step-content">
                  <strong>Join Slack</strong>
                  <p>Connect with other participants in #hackathon-sprint channel.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <p>You'll receive a detailed pre-event email 3 days before the hackathon.</p>
            <a href="https://codecoffeephilly.com" className="button-secondary">Visit Code & Coffee</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      <style>{styles}</style>

      <div className="header">
        <h1>AI Hackathon Sprint</h1>
        <p className="tagline">Build something real in 3 hours with AI tools</p>
        <div className="event-info">
          <span className="info-item">The Turkish Brew</span>
          <span className="separator">•</span>
          <span className="info-item">3 Hours</span>
          <span className="separator">•</span>
          <span className="info-item">Win Prizes</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="section">
          <h2>Basic Information</h2>

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        <div className="section">
          <h2>Experience & Participation</h2>

          <div className="form-group">
            <label htmlFor="experienceLevel">Experience Level *</label>
            <select
              id="experienceLevel"
              name="experienceLevel"
              value={formData.experienceLevel}
              onChange={handleChange}
              required
            >
              <option value="">Select your experience level</option>
              <option value="beginner">Beginner - Learning to code</option>
              <option value="intermediate">Intermediate - 1-3 years experience</option>
              <option value="advanced">Advanced - 3+ years experience</option>
              <option value="expert">Expert - 5+ years, professional developer</option>
              <option value="non-technical">Non-technical - Designer/PM/Founder</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="participationType">Participation Type *</label>
            <select
              id="participationType"
              name="participationType"
              value={formData.participationType}
              onChange={handleChange}
              required
            >
              <option value="">How will you participate?</option>
              <option value="solo">Solo - I'll build alone</option>
              <option value="team-have">Team - I have a team</option>
              <option value="team-looking">Team - Looking for teammates</option>
            </select>
          </div>

          {(formData.participationType === 'team-have' || formData.participationType === 'team-looking') && (
            <div className="form-group">
              <label htmlFor="teamName">Team Name (Optional)</label>
              <input
                type="text"
                id="teamName"
                name="teamName"
                value={formData.teamName}
                onChange={handleChange}
                placeholder="Enter your team name if you have one"
              />
            </div>
          )}
        </div>

        <div className="section">
          <h2>Project & Tools</h2>

          <div className="form-group">
            <label htmlFor="projectIdea">Project Idea (Optional)</label>
            <textarea
              id="projectIdea"
              name="projectIdea"
              value={formData.projectIdea}
              onChange={handleChange}
              rows="4"
              placeholder="Have an idea already? Share it here. If not, no worries - we'll provide inspiration at the event!"
            />
          </div>

          <div className="form-group">
            <label>AI Tools Experience</label>
            <p className="field-description">Select all tools you've used before (optional)</p>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.toolsExperience.claudeCode}
                  onChange={() => handleToolChange('claudeCode')}
                />
                <span>Claude Code</span>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.toolsExperience.claudeCowork}
                  onChange={() => handleToolChange('claudeCowork')}
                />
                <span>Claude Cowork</span>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.toolsExperience.manusAI}
                  onChange={() => handleToolChange('manusAI')}
                />
                <span>Manus AI</span>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.toolsExperience.openClaw}
                  onChange={() => handleToolChange('openClaw')}
                />
                <span>OpenClaw</span>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.toolsExperience.none}
                  onChange={() => handleToolChange('none')}
                />
                <span>None - I'm new to all of them</span>
              </label>
            </div>
          </div>
        </div>

        <div className="section">
          <h2>Event Logistics</h2>

          <div className="form-group">
            <label htmlFor="tshirtSize">T-Shirt Size *</label>
            <select
              id="tshirtSize"
              name="tshirtSize"
              value={formData.tshirtSize}
              onChange={handleChange}
              required
            >
              <option value="">Select your size</option>
              <option value="xs">XS</option>
              <option value="s">S</option>
              <option value="m">M</option>
              <option value="l">L</option>
              <option value="xl">XL</option>
              <option value="2xl">2XL</option>
              <option value="3xl">3XL</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dietary">Dietary Restrictions (Optional)</label>
            <input
              type="text"
              id="dietary"
              name="dietary"
              value={formData.dietary}
              onChange={handleChange}
              placeholder="Vegetarian, vegan, gluten-free, allergies, etc."
            />
          </div>
        </div>

        <div className="section pricing-section">
          <h2>Membership & Pricing</h2>

          <div className="membership-toggle">
            <label className="toggle-option">
              <input
                type="radio"
                name="membershipType"
                checked={formData.isMember}
                onChange={() => setFormData(prev => ({ ...prev, isMember: true }))}
              />
              <div className="toggle-card">
                <div className="toggle-header">
                  <span className="toggle-title">Member</span>
                  <span className="toggle-price">Free</span>
                </div>
                <p className="toggle-description">Active Code & Coffee community member</p>
              </div>
            </label>

            <label className="toggle-option">
              <input
                type="radio"
                name="membershipType"
                checked={!formData.isMember}
                onChange={() => setFormData(prev => ({ ...prev, isMember: false }))}
              />
              <div className="toggle-card">
                <div className="toggle-header">
                  <span className="toggle-title">Non-Member</span>
                  <span className="toggle-price">$25</span>
                </div>
                <p className="toggle-description">First time or guest participant</p>
              </div>
            </label>
          </div>

          {!formData.isMember && (
            <div className="payment-note">
              <p>Payment details will be sent via email after registration.</p>
              <p className="sub">All proceeds support Code & Coffee Philadelphia's community programs.</p>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="button-primary">
            Register for Hackathon ({price})
          </button>
          <p className="terms">
            By registering, you agree to Code & Coffee Philadelphia's community guidelines and code of conduct.
          </p>
        </div>
      </form>

      <div className="footer-info">
        <div className="info-card">
          <h3>What to Expect</h3>
          <ul>
            <li>30-minute tool introduction and setup</li>
            <li>2-hour build sprint with AI assistance</li>
            <li>30-minute demo presentations and judging</li>
            <li>Prizes in 4 categories</li>
            <li>Free food, drinks, and swag</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>What to Bring</h3>
          <ul>
            <li>Laptop with charger</li>
            <li>API keys (we'll send setup guide)</li>
            <li>Project ideas (optional)</li>
            <li>Enthusiasm and creativity</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>Questions?</h3>
          <p>Email us at hello@codecoffeephilly.com or join our Slack workspace.</p>
        </div>
      </div>
    </div>
  );
}

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0A0A0A;
    color: #F5F0EB;
    line-height: 1.6;
  }

  .container {
    max-width: 800px;
    margin: 0 auto;
    padding: 4rem 2rem;
  }

  .header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .header h1 {
    font-family: 'Instrument Serif', serif;
    font-size: 3.5rem;
    color: #F5F0EB;
    margin-bottom: 1rem;
  }

  .tagline {
    font-size: 1.25rem;
    color: #E8913A;
    margin-bottom: 1.5rem;
  }

  .event-info {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    font-size: 1rem;
    opacity: 0.8;
  }

  .separator {
    color: #E8913A;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }

  .section {
    background: #111;
    padding: 2rem;
    border: 1px solid #222;
  }

  .section h2 {
    font-family: 'Instrument Serif', serif;
    font-size: 2rem;
    color: #E8913A;
    margin-bottom: 2rem;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-group:last-child {
    margin-bottom: 0;
  }

  label {
    display: block;
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #F5F0EB;
  }

  .field-description {
    font-size: 0.875rem;
    opacity: 0.7;
    margin-bottom: 1rem;
    margin-top: -0.25rem;
  }

  input[type="text"],
  input[type="email"],
  select,
  textarea {
    width: 100%;
    padding: 0.875rem;
    background: #0A0A0A;
    border: 1px solid #333;
    color: #F5F0EB;
    font-family: 'DM Sans', sans-serif;
    font-size: 1rem;
    transition: all 0.3s;
  }

  input[type="text"]:focus,
  input[type="email"]:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: #E8913A;
  }

  input::placeholder,
  textarea::placeholder {
    color: #666;
  }

  select {
    cursor: pointer;
  }

  textarea {
    resize: vertical;
  }

  .checkbox-group {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;
    padding: 0.75rem;
    background: #0A0A0A;
    border: 1px solid #222;
    transition: all 0.3s;
  }

  .checkbox-label:hover {
    border-color: #E8913A;
  }

  .checkbox-label input[type="checkbox"] {
    width: 20px;
    height: 20px;
    cursor: pointer;
    accent-color: #E8913A;
  }

  .checkbox-label span {
    font-size: 1rem;
  }

  .pricing-section {
    background: #0A0A0A;
    border: 2px solid #E8913A;
  }

  .membership-toggle {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .toggle-option {
    cursor: pointer;
  }

  .toggle-option input[type="radio"] {
    display: none;
  }

  .toggle-card {
    padding: 1.5rem;
    background: #111;
    border: 2px solid #222;
    transition: all 0.3s;
    height: 100%;
  }

  .toggle-option input[type="radio"]:checked + .toggle-card {
    border-color: #E8913A;
    background: rgba(232, 145, 58, 0.05);
  }

  .toggle-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .toggle-title {
    font-size: 1.25rem;
    font-weight: 700;
  }

  .toggle-price {
    font-family: 'Space Mono', monospace;
    font-size: 1.5rem;
    color: #E8913A;
    font-weight: 700;
  }

  .toggle-description {
    font-size: 0.875rem;
    opacity: 0.8;
  }

  .payment-note {
    margin-top: 1.5rem;
    padding: 1rem;
    background: #111;
    border: 1px solid #333;
  }

  .payment-note p {
    font-size: 0.875rem;
    opacity: 0.8;
  }

  .payment-note .sub {
    margin-top: 0.5rem;
    font-size: 0.8125rem;
    opacity: 0.6;
  }

  .form-actions {
    text-align: center;
  }

  .button-primary {
    background: #E8913A;
    color: #0A0A0A;
    border: none;
    padding: 1.25rem 3rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 1.125rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s;
    width: 100%;
    max-width: 500px;
  }

  .button-primary:hover {
    background: #F5A954;
    transform: translateY(-2px);
  }

  .terms {
    margin-top: 1rem;
    font-size: 0.875rem;
    opacity: 0.7;
  }

  .footer-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-top: 4rem;
  }

  .info-card {
    padding: 1.5rem;
    background: #111;
    border: 1px solid #222;
  }

  .info-card h3 {
    font-size: 1.25rem;
    color: #E8913A;
    margin-bottom: 1rem;
  }

  .info-card ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .info-card li {
    font-size: 0.9375rem;
    opacity: 0.85;
    padding-left: 1.25rem;
    position: relative;
  }

  .info-card li:before {
    content: "→";
    position: absolute;
    left: 0;
    color: #E8913A;
  }

  .info-card p {
    font-size: 0.9375rem;
    opacity: 0.85;
  }

  /* Confirmation Page */
  .confirmation-container {
    text-align: center;
    max-width: 600px;
    margin: 0 auto;
  }

  .success-icon {
    width: 100px;
    height: 100px;
    background: #E8913A;
    color: #0A0A0A;
    font-size: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    margin: 0 auto 2rem;
    font-weight: 700;
  }

  .confirmation-container h1 {
    font-family: 'Instrument Serif', serif;
    font-size: 3rem;
    margin-bottom: 2rem;
  }

  .confirmation-details {
    margin-bottom: 3rem;
  }

  .confirmation-name {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .confirmation-email {
    font-size: 1rem;
    opacity: 0.7;
  }

  .event-details-box {
    background: #111;
    padding: 2rem;
    border: 2px solid #E8913A;
    margin-bottom: 3rem;
    text-align: left;
  }

  .event-details-box h2 {
    font-family: 'Instrument Serif', serif;
    font-size: 1.75rem;
    color: #E8913A;
    margin-bottom: 1.5rem;
  }

  .detail-row {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0;
    border-bottom: 1px solid #222;
  }

  .detail-row:last-child {
    border-bottom: none;
  }

  .detail-label {
    font-weight: 600;
    opacity: 0.7;
  }

  .detail-value {
    text-align: right;
  }

  .next-steps {
    margin-bottom: 3rem;
    text-align: left;
  }

  .next-steps h3 {
    font-size: 1.5rem;
    color: #E8913A;
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .step-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .step-item {
    display: flex;
    gap: 1.5rem;
    align-items: flex-start;
  }

  .step-number {
    font-family: 'Space Mono', monospace;
    font-size: 1.5rem;
    color: #E8913A;
    font-weight: 700;
    min-width: 40px;
  }

  .step-content strong {
    font-size: 1.125rem;
    display: block;
    margin-bottom: 0.25rem;
  }

  .step-content p {
    font-size: 0.9375rem;
    opacity: 0.85;
  }

  .cta-section p {
    margin-bottom: 1.5rem;
    opacity: 0.85;
  }

  .button-secondary {
    display: inline-block;
    padding: 1rem 2rem;
    background: #111;
    border: 2px solid #E8913A;
    color: #E8913A;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s;
  }

  .button-secondary:hover {
    background: #E8913A;
    color: #0A0A0A;
  }

  @media (max-width: 768px) {
    .header h1 {
      font-size: 2.5rem;
    }

    .event-info {
      flex-direction: column;
      gap: 0.5rem;
    }

    .separator {
      display: none;
    }

    .membership-toggle {
      grid-template-columns: 1fr;
    }

    .footer-info {
      grid-template-columns: 1fr;
    }

    .confirmation-container h1 {
      font-size: 2rem;
    }
  }
`;
