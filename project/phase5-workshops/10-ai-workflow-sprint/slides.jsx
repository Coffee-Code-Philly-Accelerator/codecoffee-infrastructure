import { useState } from 'react';

export default function WorkflowSprintSlides() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Custom AI Workflow Design Sprint",
      subtitle: "Redesign your team's top 3 workflows to be AI-native",
      content: (
        <div className="hero-content">
          <div className="workshop-badge">Workshop 10 | Corporate Edition</div>
          <p className="hero-subtext">
            Walk out with 3 redesigned workflows and working AI prototypes
          </p>
          <div className="meta-info">
            <div className="meta-item">
              <span className="label">Hosted by</span>
              <span className="value">Code & Coffee Philadelphia</span>
            </div>
            <div className="meta-item">
              <span className="label">Duration</span>
              <span className="value">2.5 hours intensive</span>
            </div>
            <div className="meta-item">
              <span className="label">Outcome</span>
              <span className="value">3 AI-native workflow prototypes</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "About Code & Coffee Philadelphia",
      subtitle: "Philadelphia's largest community-driven tech nonprofit",
      content: (
        <div className="about-grid">
          <div className="stat-card">
            <div className="stat-number">3,500+</div>
            <div className="stat-label">Active Members</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">204+</div>
            <div className="stat-label">Events Hosted</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">60+</div>
            <div className="stat-label">Corporate Partners</div>
          </div>
          <div className="bio-section">
            <h3>Led by Tony Siu</h3>
            <ul className="bio-list">
              <li>Self-taught engineer, ex-Google research</li>
              <li>a16z-backed startup founder</li>
              <li>204+ community events facilitated</li>
              <li>AI workflow optimization specialist</li>
            </ul>
          </div>
          <div className="location-info">
            <h3>Today's Venue</h3>
            <p>The Turkish Brew</p>
            <p className="address">1444 North 7th Street, Philadelphia, PA 19122</p>
          </div>
        </div>
      )
    },
    {
      title: "The Problem",
      subtitle: "Why most teams struggle with AI adoption",
      content: (
        <div className="problem-section">
          <div className="problem-item">
            <div className="problem-number">1</div>
            <div className="problem-text">
              <h3>Tool Fatigue</h3>
              <p>Teams adopt 5+ AI tools but see minimal productivity gains because workflows weren't redesigned</p>
            </div>
          </div>
          <div className="problem-item">
            <div className="problem-number">2</div>
            <div className="problem-text">
              <h3>Incremental Thinking</h3>
              <p>AI is bolted onto existing processes instead of reimagining workflows from scratch</p>
            </div>
          </div>
          <div className="problem-item">
            <div className="problem-number">3</div>
            <div className="problem-text">
              <h3>No Implementation Path</h3>
              <p>Strategy sessions produce slides, not working prototypes that teams can actually use</p>
            </div>
          </div>
          <div className="key-insight">
            <strong>Key Insight:</strong> You don't need more AI tools. You need AI-native workflows.
          </div>
        </div>
      )
    },
    {
      title: "Our Approach",
      subtitle: "The AI-Native Workflow Redesign Framework",
      content: (
        <div className="approach-section">
          <div className="framework-steps">
            <div className="framework-step">
              <div className="step-header">
                <span className="step-number">Phase 1</span>
                <span className="step-time">30 min</span>
              </div>
              <h3>Workflow Deconstruction</h3>
              <p>Map current state, identify bottlenecks, measure time costs</p>
            </div>
            <div className="framework-step">
              <div className="step-header">
                <span className="step-number">Phase 2</span>
                <span className="step-time">45 min</span>
              </div>
              <h3>AI-Native Redesign</h3>
              <p>Reimagine each workflow with AI-first principles, eliminate manual steps</p>
            </div>
            <div className="framework-step">
              <div className="step-header">
                <span className="step-number">Phase 3</span>
                <span className="step-time">60 min</span>
              </div>
              <h3>Rapid Prototyping</h3>
              <p>Build working prototypes using Claude Code, Cowork, and Manus AI</p>
            </div>
            <div className="framework-step">
              <div className="step-header">
                <span className="step-number">Phase 4</span>
                <span className="step-time">15 min</span>
              </div>
              <h3>Implementation Roadmap</h3>
              <p>30-day rollout plan with ROI projections and success metrics</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "AI Tools We'll Use Today",
      subtitle: "Enterprise-grade AI agents for workflow automation",
      content: (
        <div className="tools-section">
          <div className="tool-card">
            <h3>Claude Code</h3>
            <div className="tool-badge">Development Agent</div>
            <p className="tool-description">
              Autonomous coding agent for building custom automation scripts, APIs, and integrations
            </p>
            <ul className="tool-capabilities">
              <li>Automated code generation</li>
              <li>API integration building</li>
              <li>Custom script development</li>
            </ul>
          </div>
          <div className="tool-card">
            <h3>Claude Cowork</h3>
            <div className="tool-badge">Collaboration Agent</div>
            <p className="tool-description">
              Multi-agent orchestration for complex workflows requiring research, analysis, and coordination
            </p>
            <ul className="tool-capabilities">
              <li>Multi-step task automation</li>
              <li>Research and analysis</li>
              <li>Cross-functional coordination</li>
            </ul>
          </div>
          <div className="tool-card">
            <h3>Manus AI</h3>
            <div className="tool-badge">Browser Automation</div>
            <p className="tool-description">
              Browser-based automation for web workflows, data entry, and cross-platform integrations
            </p>
            <ul className="tool-capabilities">
              <li>Web scraping and monitoring</li>
              <li>Form automation</li>
              <li>Cross-platform data sync</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Case Study: Marketing Team",
      subtitle: "How we redesigned competitor analysis workflow",
      content: (
        <div className="case-study">
          <div className="before-after">
            <div className="before">
              <h3>Before (Manual Process)</h3>
              <ul className="process-list">
                <li><strong>8 hours/week:</strong> Manual competitor website checks</li>
                <li><strong>4 hours/week:</strong> Compiling data into spreadsheets</li>
                <li><strong>3 hours/week:</strong> Writing weekly summary reports</li>
                <li><strong>Total:</strong> 15 hours/week, always outdated</li>
              </ul>
            </div>
            <div className="after">
              <h3>After (AI-Native Workflow)</h3>
              <ul className="process-list">
                <li><strong>Manus AI:</strong> Automated daily competitor monitoring</li>
                <li><strong>Claude Cowork:</strong> Auto-analysis and insight generation</li>
                <li><strong>Claude Code:</strong> Custom Slack bot for alerts</li>
                <li><strong>Total:</strong> 30 min/week oversight, real-time updates</li>
              </ul>
            </div>
          </div>
          <div className="roi-metrics">
            <div className="roi-item">
              <div className="roi-number">97%</div>
              <div className="roi-label">Time Saved</div>
            </div>
            <div className="roi-item">
              <div className="roi-number">$47K</div>
              <div className="roi-label">Annual Labor Savings</div>
            </div>
            <div className="roi-item">
              <div className="roi-number">24/7</div>
              <div className="roi-label">Monitoring Coverage</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Case Study: Sales Operations",
      subtitle: "Lead enrichment and outreach automation",
      content: (
        <div className="case-study">
          <div className="before-after">
            <div className="before">
              <h3>Before (Manual Process)</h3>
              <ul className="process-list">
                <li><strong>6 hours/week:</strong> Manual LinkedIn research</li>
                <li><strong>4 hours/week:</strong> Company data enrichment</li>
                <li><strong>5 hours/week:</strong> Personalized email writing</li>
                <li><strong>Total:</strong> 15 hours/week, 20 leads/week</li>
              </ul>
            </div>
            <div className="after">
              <h3>After (AI-Native Workflow)</h3>
              <ul className="process-list">
                <li><strong>Manus AI:</strong> Automated LinkedIn data collection</li>
                <li><strong>Claude Cowork:</strong> Company analysis and personalization</li>
                <li><strong>Claude Code:</strong> CRM integration and email sequencing</li>
                <li><strong>Total:</strong> 2 hours/week oversight, 100 leads/week</li>
              </ul>
            </div>
          </div>
          <div className="roi-metrics">
            <div className="roi-item">
              <div className="roi-number">5x</div>
              <div className="roi-label">Lead Volume</div>
            </div>
            <div className="roi-item">
              <div className="roi-number">87%</div>
              <div className="roi-label">Time Reduction</div>
            </div>
            <div className="roi-item">
              <div className="roi-number">34%</div>
              <div className="roi-label">Reply Rate Increase</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Common Workflows We Redesign",
      subtitle: "High-impact opportunities across departments",
      content: (
        <div className="workflows-grid">
          <div className="workflow-category">
            <h3>Marketing</h3>
            <ul className="workflow-list">
              <li>Competitor monitoring and analysis</li>
              <li>Content research and brief creation</li>
              <li>Social media scheduling and reporting</li>
              <li>Campaign performance synthesis</li>
            </ul>
          </div>
          <div className="workflow-category">
            <h3>Sales</h3>
            <ul className="workflow-list">
              <li>Lead enrichment and research</li>
              <li>Personalized outreach generation</li>
              <li>Meeting prep and note-taking</li>
              <li>CRM data entry and updates</li>
            </ul>
          </div>
          <div className="workflow-category">
            <h3>Operations</h3>
            <ul className="workflow-list">
              <li>Invoice processing and reconciliation</li>
              <li>Vendor data management</li>
              <li>Report generation and distribution</li>
              <li>Compliance documentation</li>
            </ul>
          </div>
          <div className="workflow-category">
            <h3>Engineering</h3>
            <ul className="workflow-list">
              <li>Code review automation</li>
              <li>Documentation generation</li>
              <li>Bug triage and categorization</li>
              <li>Deployment and release notes</li>
            </ul>
          </div>
          <div className="workflow-category">
            <h3>Customer Success</h3>
            <ul className="workflow-list">
              <li>Ticket categorization and routing</li>
              <li>Response template personalization</li>
              <li>Customer health scoring</li>
              <li>Onboarding automation</li>
            </ul>
          </div>
          <div className="workflow-category">
            <h3>HR & Recruiting</h3>
            <ul className="workflow-list">
              <li>Resume screening and ranking</li>
              <li>Interview scheduling coordination</li>
              <li>Candidate follow-up automation</li>
              <li>Onboarding checklist management</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Today's Agenda",
      subtitle: "What we'll accomplish in 2.5 hours",
      content: (
        <div className="agenda-section">
          <div className="agenda-item">
            <div className="time-block">10 min</div>
            <div className="agenda-content">
              <h3>Introductions & Setup</h3>
              <p>Team introductions, tool access verification, workflow selection</p>
            </div>
          </div>
          <div className="agenda-item">
            <div className="time-block">30 min</div>
            <div className="agenda-content">
              <h3>Workflow Deconstruction (3 workflows)</h3>
              <p>Map current state, identify pain points, calculate time costs</p>
            </div>
          </div>
          <div className="agenda-item">
            <div className="time-block">45 min</div>
            <div className="agenda-content">
              <h3>AI-Native Redesign Session</h3>
              <p>Reimagine each workflow with AI-first principles</p>
            </div>
          </div>
          <div className="agenda-item">
            <div className="time-block">60 min</div>
            <div className="agenda-content">
              <h3>Rapid Prototyping Sprint</h3>
              <p>Build working prototypes for all 3 workflows</p>
            </div>
          </div>
          <div className="agenda-item">
            <div className="time-block">15 min</div>
            <div className="agenda-content">
              <h3>Demo & Implementation Planning</h3>
              <p>Present prototypes, create 30-day rollout plan, calculate ROI</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "What You'll Walk Away With",
      subtitle: "Tangible deliverables, not just slides",
      content: (
        <div className="deliverables-section">
          <div className="deliverable-card">
            <div className="deliverable-icon">1</div>
            <h3>3 Working Prototypes</h3>
            <p>Functional AI workflows you can use immediately, not mockups or concepts</p>
          </div>
          <div className="deliverable-card">
            <div className="deliverable-icon">2</div>
            <h3>Workflow Documentation</h3>
            <p>Step-by-step guides for each redesigned workflow with prompts and configurations</p>
          </div>
          <div className="deliverable-card">
            <div className="deliverable-icon">3</div>
            <h3>Implementation Roadmap</h3>
            <p>30-day rollout plan with week-by-week milestones and success metrics</p>
          </div>
          <div className="deliverable-card">
            <div className="deliverable-icon">4</div>
            <h3>ROI Calculator</h3>
            <p>Customized spreadsheet showing time savings, labor cost reduction, and productivity gains</p>
          </div>
          <div className="deliverable-card">
            <div className="deliverable-icon">5</div>
            <h3>AI Tool Comparison Matrix</h3>
            <p>Decision framework for choosing the right AI tools for different workflow types</p>
          </div>
          <div className="deliverable-card">
            <div className="deliverable-icon">6</div>
            <h3>Prompt Template Library</h3>
            <p>50+ tested prompts for common business workflows across departments</p>
          </div>
        </div>
      )
    },
    {
      title: "Investment & ROI",
      subtitle: "Workshop pricing and expected returns",
      content: (
        <div className="pricing-section">
          <div className="pricing-tiers">
            <div className="pricing-tier">
              <h3>Small Team</h3>
              <div className="price">$5,000</div>
              <div className="price-detail">Up to 5 participants</div>
              <ul className="pricing-features">
                <li>2.5 hour intensive session</li>
                <li>3 workflow redesigns</li>
                <li>Working prototypes</li>
                <li>30-day implementation support</li>
              </ul>
            </div>
            <div className="pricing-tier featured">
              <div className="popular-badge">Most Popular</div>
              <h3>Full Team</h3>
              <div className="price">$8,000</div>
              <div className="price-detail">Up to 10 participants</div>
              <ul className="pricing-features">
                <li>2.5 hour intensive session</li>
                <li>3 workflow redesigns</li>
                <li>Working prototypes</li>
                <li>60-day implementation support</li>
                <li>2 follow-up optimization sessions</li>
              </ul>
            </div>
            <div className="pricing-tier">
              <h3>Enterprise</h3>
              <div className="price">$10,000</div>
              <div className="price-detail">Up to 15 participants</div>
              <ul className="pricing-features">
                <li>2.5 hour intensive session</li>
                <li>3 workflow redesigns</li>
                <li>Working prototypes</li>
                <li>90-day implementation support</li>
                <li>4 follow-up optimization sessions</li>
                <li>Custom integration development</li>
              </ul>
            </div>
          </div>
          <div className="roi-projection">
            <h3>Typical ROI</h3>
            <p className="roi-stat">Teams save an average of <strong>20 hours/week</strong> across redesigned workflows</p>
            <p className="roi-stat">At $75/hour average labor cost: <strong>$78K annual savings</strong></p>
            <p className="roi-stat">Payback period: <strong>less than 1 week</strong></p>
          </div>
        </div>
      )
    },
    {
      title: "Prerequisites",
      subtitle: "What to bring and prepare",
      content: (
        <div className="prereqs-section">
          <div className="prereq-category">
            <h3>Before the Workshop</h3>
            <ul className="prereq-list">
              <li>Identify your team's top 3 workflow pain points</li>
              <li>Document current workflow steps (we'll provide template)</li>
              <li>Estimate time spent per week on each workflow</li>
              <li>Bring examples of workflow outputs (reports, emails, etc.)</li>
            </ul>
          </div>
          <div className="prereq-category">
            <h3>Technical Setup</h3>
            <ul className="prereq-list">
              <li>Laptop with internet connection</li>
              <li>Claude Pro account (we'll provide trial codes if needed)</li>
              <li>Access to your company's workflow tools (for integration testing)</li>
              <li>Authorization to install browser extensions (for Manus AI)</li>
            </ul>
          </div>
          <div className="prereq-category">
            <h3>Team Composition</h3>
            <ul className="prereq-list">
              <li>Include workflow owners who perform tasks daily</li>
              <li>At least one technical team member (for prototype handoff)</li>
              <li>Decision-maker who can approve workflow changes</li>
              <li>Cross-functional representation recommended</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Success Stories",
      subtitle: "Results from corporate workshop participants",
      content: (
        <div className="testimonials-section">
          <div className="testimonial-card">
            <p className="testimonial-quote">
              "We redesigned our customer onboarding workflow and reduced time-to-activation from 14 days to 3 days. The prototype we built in the workshop went into production the next week."
            </p>
            <div className="testimonial-author">
              <strong>Sarah Chen</strong>
              <span>VP of Customer Success, SaaS startup (Series B)</span>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-quote">
              "Our sales team was spending 40% of their time on administrative tasks. After the workshop, we automated lead enrichment, email personalization, and CRM updates. They're back to selling."
            </p>
            <div className="testimonial-author">
              <strong>Marcus Rodriguez</strong>
              <span>Head of Sales Operations, B2B consulting firm</span>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-quote">
              "Best workshop investment we've made. Unlike traditional consulting, we walked out with working code and our team knew how to maintain it. ROI was immediate."
            </p>
            <div className="testimonial-author">
              <strong>Jennifer Park</strong>
              <span>Director of Operations, Marketing agency</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Next Steps",
      subtitle: "Continue your AI transformation",
      content: (
        <div className="next-steps-section">
          <div className="next-workshop">
            <h3>Follow-Up Workshop</h3>
            <div className="workshop-card">
              <h4>Executive AI Strategy Briefing</h4>
              <p>90-minute session for leadership teams on AI governance, risk management, and organizational change management</p>
              <p className="workshop-price">$3,000 (discounted for workflow sprint participants)</p>
            </div>
          </div>
          <div className="ongoing-support">
            <h3>Ongoing Support Options</h3>
            <ul className="support-list">
              <li><strong>Monthly Office Hours:</strong> $1,500/month for 4 hours of implementation support</li>
              <li><strong>Quarterly Reviews:</strong> $2,000/quarter for workflow optimization and new redesigns</li>
              <li><strong>Custom Development:</strong> $150/hour for advanced integrations and automation</li>
            </ul>
          </div>
          <div className="community-access">
            <h3>Join Our Community</h3>
            <p>All workshop participants get access to:</p>
            <ul className="community-perks">
              <li>Private Slack channel for corporate teams</li>
              <li>Monthly AI workflow showcase events</li>
              <li>Prompt library and automation templates</li>
              <li>Early access to new workshop offerings</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Let's Transform Your Workflows",
      subtitle: "Ready to get started?",
      content: (
        <div className="closing-section">
          <div className="cta-content">
            <h3>Book Your Team's Workshop</h3>
            <p className="cta-text">
              Limited to 2 corporate workshops per month to ensure quality delivery
            </p>
            <div className="contact-options">
              <div className="contact-method">
                <h4>Email</h4>
                <p>workshops@codecoffeephilly.org</p>
              </div>
              <div className="contact-method">
                <h4>Schedule Call</h4>
                <p>calendly.com/tonysiu/workflow-sprint</p>
              </div>
              <div className="contact-method">
                <h4>Website</h4>
                <p>codecoffeephilly.org/workshops</p>
              </div>
            </div>
          </div>
          <div className="footer-info">
            <p className="org-info">Code & Coffee Philadelphia</p>
            <p className="org-details">3,500+ members | 204+ events | Philadelphia's largest tech nonprofit</p>
            <p className="venue-info">The Turkish Brew | 1444 North 7th Street, Philadelphia, PA 19122</p>
            <p className="fiscal-info">Fiscally sponsored by Hack Club (EIN: 81-2908499)</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Keyboard navigation
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    });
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
          overflow: hidden;
        }

        .slides-container {
          width: 100vw;
          height: 100vh;
          display: flex;
          flex-direction: column;
          background: #0A0A0A;
        }

        .slide {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 60px 80px;
          position: relative;
        }

        .slide-header {
          margin-bottom: 40px;
        }

        .slide-title {
          font-family: 'Instrument Serif', serif;
          font-size: 48px;
          color: #F5F0EB;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .slide-subtitle {
          font-size: 24px;
          color: #E8913A;
          font-weight: 400;
        }

        .slide-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* Hero Slide */
        .hero-content {
          text-align: center;
        }

        .workshop-badge {
          display: inline-block;
          background: #E8913A;
          color: #0A0A0A;
          padding: 8px 24px;
          border-radius: 20px;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 24px;
        }

        .hero-subtext {
          font-size: 28px;
          color: #F5F0EB;
          margin-bottom: 60px;
          line-height: 1.4;
        }

        .meta-info {
          display: flex;
          justify-content: center;
          gap: 60px;
          margin-top: 40px;
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .label {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: #E8913A;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .value {
          font-size: 18px;
          color: #F5F0EB;
          font-weight: 500;
        }

        /* About Grid */
        .about-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .stat-card {
          background: rgba(232, 145, 58, 0.1);
          border: 1px solid rgba(232, 145, 58, 0.3);
          border-radius: 12px;
          padding: 30px;
          text-align: center;
        }

        .stat-number {
          font-family: 'Instrument Serif', serif;
          font-size: 56px;
          color: #E8913A;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 16px;
          color: #F5F0EB;
        }

        .bio-section, .location-info {
          grid-column: span 3;
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 30px;
        }

        .bio-section h3, .location-info h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 24px;
          margin-bottom: 16px;
          color: #E8913A;
        }

        .bio-list {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .bio-list li {
          padding-left: 20px;
          position: relative;
        }

        .bio-list li:before {
          content: "→";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        .location-info p {
          margin: 4px 0;
        }

        .address {
          color: rgba(245, 240, 235, 0.7);
          font-size: 14px;
        }

        /* Problem Section */
        .problem-section {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .problem-item {
          display: flex;
          gap: 24px;
          align-items: flex-start;
        }

        .problem-number {
          font-family: 'Instrument Serif', serif;
          font-size: 64px;
          color: #E8913A;
          line-height: 1;
          flex-shrink: 0;
          width: 80px;
        }

        .problem-text h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 28px;
          margin-bottom: 8px;
          color: #F5F0EB;
        }

        .problem-text p {
          font-size: 18px;
          color: rgba(245, 240, 235, 0.8);
          line-height: 1.6;
        }

        .key-insight {
          background: rgba(232, 145, 58, 0.1);
          border-left: 4px solid #E8913A;
          padding: 20px 24px;
          font-size: 20px;
          margin-top: 20px;
        }

        /* Framework Steps */
        .framework-steps {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .framework-step {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .step-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .step-number {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #E8913A;
          font-weight: 700;
        }

        .step-time {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: rgba(245, 240, 235, 0.6);
        }

        .framework-step h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 24px;
          margin-bottom: 8px;
          color: #F5F0EB;
        }

        .framework-step p {
          font-size: 16px;
          color: rgba(245, 240, 235, 0.8);
          line-height: 1.5;
        }

        /* Tools Section */
        .tools-section {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .tool-card {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .tool-card h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 28px;
          color: #F5F0EB;
          margin-bottom: 8px;
        }

        .tool-badge {
          display: inline-block;
          background: rgba(232, 145, 58, 0.2);
          color: #E8913A;
          padding: 4px 12px;
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .tool-description {
          font-size: 16px;
          color: rgba(245, 240, 235, 0.8);
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .tool-capabilities {
          list-style: none;
        }

        .tool-capabilities li {
          padding-left: 20px;
          position: relative;
          margin-bottom: 8px;
          font-size: 14px;
          color: rgba(245, 240, 235, 0.7);
        }

        .tool-capabilities li:before {
          content: "•";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* Case Study */
        .case-study {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .before-after {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .before, .after {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .before h3 {
          color: rgba(232, 145, 58, 0.6);
          font-family: 'Instrument Serif', serif;
          font-size: 20px;
          margin-bottom: 16px;
        }

        .after h3 {
          color: #E8913A;
          font-family: 'Instrument Serif', serif;
          font-size: 20px;
          margin-bottom: 16px;
        }

        .process-list {
          list-style: none;
        }

        .process-list li {
          margin-bottom: 12px;
          font-size: 16px;
          line-height: 1.5;
          color: rgba(245, 240, 235, 0.8);
        }

        .process-list strong {
          color: #F5F0EB;
        }

        .roi-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .roi-item {
          text-align: center;
          background: rgba(232, 145, 58, 0.1);
          border: 1px solid rgba(232, 145, 58, 0.3);
          border-radius: 12px;
          padding: 24px;
        }

        .roi-number {
          font-family: 'Instrument Serif', serif;
          font-size: 48px;
          color: #E8913A;
          margin-bottom: 8px;
        }

        .roi-label {
          font-size: 16px;
          color: #F5F0EB;
        }

        /* Workflows Grid */
        .workflows-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .workflow-category {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .workflow-category h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 22px;
          color: #E8913A;
          margin-bottom: 16px;
        }

        .workflow-list {
          list-style: none;
        }

        .workflow-list li {
          padding-left: 16px;
          position: relative;
          margin-bottom: 10px;
          font-size: 14px;
          color: rgba(245, 240, 235, 0.8);
          line-height: 1.4;
        }

        .workflow-list li:before {
          content: "→";
          position: absolute;
          left: 0;
          color: #E8913A;
          font-size: 12px;
        }

        /* Agenda */
        .agenda-section {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .agenda-item {
          display: flex;
          gap: 24px;
          align-items: flex-start;
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 20px;
        }

        .time-block {
          font-family: 'Space Mono', monospace;
          font-size: 18px;
          color: #E8913A;
          font-weight: 700;
          flex-shrink: 0;
          width: 80px;
        }

        .agenda-content h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 22px;
          color: #F5F0EB;
          margin-bottom: 6px;
        }

        .agenda-content p {
          font-size: 16px;
          color: rgba(245, 240, 235, 0.7);
          line-height: 1.5;
        }

        /* Deliverables */
        .deliverables-section {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .deliverable-card {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
          text-align: center;
        }

        .deliverable-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(232, 145, 58, 0.2);
          color: #E8913A;
          font-family: 'Instrument Serif', serif;
          font-size: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .deliverable-card h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 20px;
          color: #F5F0EB;
          margin-bottom: 12px;
        }

        .deliverable-card p {
          font-size: 14px;
          color: rgba(245, 240, 235, 0.7);
          line-height: 1.5;
        }

        /* Pricing */
        .pricing-section {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .pricing-tiers {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .pricing-tier {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 30px;
          text-align: center;
          position: relative;
        }

        .pricing-tier.featured {
          background: rgba(232, 145, 58, 0.1);
          border: 2px solid #E8913A;
        }

        .popular-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: #E8913A;
          color: #0A0A0A;
          padding: 4px 16px;
          border-radius: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          font-weight: 700;
        }

        .pricing-tier h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 24px;
          color: #F5F0EB;
          margin-bottom: 12px;
        }

        .price {
          font-family: 'Instrument Serif', serif;
          font-size: 48px;
          color: #E8913A;
          margin-bottom: 8px;
        }

        .price-detail {
          font-size: 14px;
          color: rgba(245, 240, 235, 0.6);
          margin-bottom: 24px;
        }

        .pricing-features {
          list-style: none;
          text-align: left;
        }

        .pricing-features li {
          padding-left: 20px;
          position: relative;
          margin-bottom: 12px;
          font-size: 14px;
          color: rgba(245, 240, 235, 0.8);
        }

        .pricing-features li:before {
          content: "✓";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        .roi-projection {
          background: rgba(232, 145, 58, 0.1);
          border: 1px solid rgba(232, 145, 58, 0.3);
          border-radius: 12px;
          padding: 30px;
          text-align: center;
        }

        .roi-projection h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 28px;
          color: #E8913A;
          margin-bottom: 20px;
        }

        .roi-stat {
          font-size: 18px;
          color: #F5F0EB;
          margin-bottom: 12px;
        }

        .roi-stat strong {
          color: #E8913A;
        }

        /* Prerequisites */
        .prereqs-section {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .prereq-category {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .prereq-category h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 22px;
          color: #E8913A;
          margin-bottom: 16px;
        }

        .prereq-list {
          list-style: none;
        }

        .prereq-list li {
          padding-left: 20px;
          position: relative;
          margin-bottom: 12px;
          font-size: 14px;
          color: rgba(245, 240, 235, 0.8);
          line-height: 1.5;
        }

        .prereq-list li:before {
          content: "•";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* Testimonials */
        .testimonials-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .testimonial-card {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-left: 4px solid #E8913A;
          border-radius: 12px;
          padding: 24px;
        }

        .testimonial-quote {
          font-size: 18px;
          color: #F5F0EB;
          line-height: 1.6;
          margin-bottom: 16px;
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .testimonial-author strong {
          color: #E8913A;
          font-size: 16px;
        }

        .testimonial-author span {
          font-size: 14px;
          color: rgba(245, 240, 235, 0.6);
        }

        /* Next Steps */
        .next-steps-section {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .next-workshop {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .next-workshop h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 24px;
          color: #E8913A;
          margin-bottom: 16px;
        }

        .workshop-card h4 {
          font-family: 'Instrument Serif', serif;
          font-size: 20px;
          color: #F5F0EB;
          margin-bottom: 8px;
        }

        .workshop-card p {
          font-size: 16px;
          color: rgba(245, 240, 235, 0.8);
          line-height: 1.5;
          margin-bottom: 12px;
        }

        .workshop-price {
          color: #E8913A;
          font-weight: 600;
        }

        .ongoing-support {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .ongoing-support h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 24px;
          color: #E8913A;
          margin-bottom: 16px;
        }

        .support-list {
          list-style: none;
        }

        .support-list li {
          margin-bottom: 12px;
          font-size: 16px;
          color: rgba(245, 240, 235, 0.8);
          line-height: 1.5;
        }

        .support-list strong {
          color: #F5F0EB;
        }

        .community-access {
          background: rgba(232, 145, 58, 0.1);
          border: 1px solid rgba(232, 145, 58, 0.3);
          border-radius: 12px;
          padding: 24px;
        }

        .community-access h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 24px;
          color: #E8913A;
          margin-bottom: 12px;
        }

        .community-access > p {
          font-size: 16px;
          color: #F5F0EB;
          margin-bottom: 12px;
        }

        .community-perks {
          list-style: none;
        }

        .community-perks li {
          padding-left: 20px;
          position: relative;
          margin-bottom: 10px;
          font-size: 15px;
          color: rgba(245, 240, 235, 0.8);
        }

        .community-perks li:before {
          content: "✓";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* Closing Section */
        .closing-section {
          display: flex;
          flex-direction: column;
          gap: 40px;
          text-align: center;
        }

        .cta-content h3 {
          font-family: 'Instrument Serif', serif;
          font-size: 42px;
          color: #E8913A;
          margin-bottom: 16px;
        }

        .cta-text {
          font-size: 20px;
          color: rgba(245, 240, 235, 0.8);
          margin-bottom: 30px;
        }

        .contact-options {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-top: 30px;
        }

        .contact-method {
          background: rgba(245, 240, 235, 0.05);
          border: 1px solid rgba(245, 240, 235, 0.1);
          border-radius: 12px;
          padding: 24px;
        }

        .contact-method h4 {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #E8913A;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .contact-method p {
          font-size: 18px;
          color: #F5F0EB;
        }

        .footer-info {
          border-top: 1px solid rgba(245, 240, 235, 0.1);
          padding-top: 24px;
        }

        .footer-info p {
          margin: 6px 0;
          font-size: 14px;
          color: rgba(245, 240, 235, 0.6);
        }

        .org-info {
          font-family: 'Instrument Serif', serif;
          font-size: 18px;
          color: #F5F0EB;
        }

        /* Controls */
        .slide-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 80px;
          background: rgba(10, 10, 10, 0.95);
          border-top: 1px solid rgba(245, 240, 235, 0.1);
        }

        .nav-button {
          background: rgba(232, 145, 58, 0.2);
          border: 1px solid #E8913A;
          color: #E8913A;
          padding: 12px 24px;
          border-radius: 8px;
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .nav-button:hover {
          background: #E8913A;
          color: #0A0A0A;
        }

        .nav-button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .progress-dots {
          display: flex;
          gap: 8px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(245, 240, 235, 0.2);
          cursor: pointer;
          transition: all 0.2s;
        }

        .dot.active {
          background: #E8913A;
          width: 30px;
          border-radius: 5px;
        }

        .dot:hover {
          background: rgba(232, 145, 58, 0.5);
        }

        .slide-counter {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: rgba(245, 240, 235, 0.6);
        }
      `}</style>

      <div className="slides-container">
        <div className="slide">
          <div className="slide-header">
            <h1 className="slide-title">{slides[currentSlide].title}</h1>
            <p className="slide-subtitle">{slides[currentSlide].subtitle}</p>
          </div>
          <div className="slide-content">
            {slides[currentSlide].content}
          </div>
        </div>

        <div className="slide-controls">
          <button
            className="nav-button"
            onClick={prevSlide}
            disabled={currentSlide === 0}
          >
            Previous
          </button>

          <div className="progress-dots">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>

          <span className="slide-counter">
            {currentSlide + 1} / {slides.length}
          </span>

          <button
            className="nav-button"
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
