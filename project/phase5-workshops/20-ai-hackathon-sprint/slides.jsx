import { useState } from 'react';

export default function AIHackathonSlides() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "AI Hackathon Sprint",
      subtitle: "Build something real in 3 hours",
      content: (
        <div className="hero-content">
          <div className="event-meta">
            <div className="meta-item">
              <span className="label">Duration</span>
              <span className="value">3 hours</span>
            </div>
            <div className="meta-item">
              <span className="label">Tools</span>
              <span className="value">Claude Code, Claude Cowork, Manus AI, OpenClaw</span>
            </div>
            <div className="meta-item">
              <span className="label">Prizes</span>
              <span className="value">4 Categories</span>
            </div>
          </div>
          <p className="tagline">Win prizes. Learn AI tools. Ship fast.</p>
        </div>
      )
    },
    {
      title: "Today's Schedule",
      content: (
        <div className="timeline">
          <div className="timeline-item">
            <span className="time">0:00 - 0:30</span>
            <div className="timeline-content">
              <h3>Tool Introduction</h3>
              <p>Quick demos of Claude Code, Claude Cowork, Manus AI, and OpenClaw</p>
              <p className="sub">Get API keys, install tools, form teams</p>
            </div>
          </div>
          <div className="timeline-item highlight">
            <span className="time">0:30 - 2:30</span>
            <div className="timeline-content">
              <h3>Build Sprint</h3>
              <p>Ship your MVP with AI assistance</p>
              <p className="sub">Solo or teams up to 4 people</p>
            </div>
          </div>
          <div className="timeline-item">
            <span className="time">2:30 - 3:00</span>
            <div className="timeline-content">
              <h3>Demos & Judging</h3>
              <p>2 minutes per team + Q&A</p>
              <p className="sub">Winners announced, prizes distributed</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Prize Categories",
      content: (
        <div className="categories-grid">
          <div className="category-card">
            <div className="icon">🏆</div>
            <h3>Best MVP</h3>
            <p>Most complete, production-ready product</p>
            <ul>
              <li>Functional features</li>
              <li>User experience</li>
              <li>Technical execution</li>
            </ul>
          </div>
          <div className="category-card">
            <div className="icon">✨</div>
            <h3>Most Creative</h3>
            <p>Most innovative use case or approach</p>
            <ul>
              <li>Originality</li>
              <li>Unique AI integration</li>
              <li>Problem-solving creativity</li>
            </ul>
          </div>
          <div className="category-card">
            <div className="icon">⚡</div>
            <h3>Best Automation</h3>
            <p>Best workflow or process automation</p>
            <ul>
              <li>Time-saving potential</li>
              <li>Practical application</li>
              <li>Automation complexity</li>
            </ul>
          </div>
          <div className="category-card">
            <div className="icon">❤️</div>
            <h3>People's Choice</h3>
            <p>Voted by all participants</p>
            <ul>
              <li>Audience appeal</li>
              <li>Presentation quality</li>
              <li>Wow factor</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "The Tools",
      subtitle: "Your AI arsenal for today",
      content: (
        <div className="tools-overview">
          <div className="tool-row">
            <div className="tool-icon">🤖</div>
            <div className="tool-info">
              <h3>Claude Code</h3>
              <p className="tool-desc">AI pair programmer for rapid development</p>
              <p className="use-case">Best for: Full-stack apps, debugging, refactoring</p>
            </div>
          </div>
          <div className="tool-row">
            <div className="tool-icon">💼</div>
            <div className="tool-info">
              <h3>Claude Cowork</h3>
              <p className="tool-desc">Multi-agent workspace for complex projects</p>
              <p className="use-case">Best for: Planning, architecture, team coordination</p>
            </div>
          </div>
          <div className="tool-row">
            <div className="tool-icon">🎨</div>
            <div className="tool-info">
              <h3>Manus AI</h3>
              <p className="tool-desc">Visual-first AI for UI/UX and design</p>
              <p className="use-case">Best for: Prototyping, visual components, landing pages</p>
            </div>
          </div>
          <div className="tool-row">
            <div className="tool-icon">🔧</div>
            <div className="tool-info">
              <h3>OpenClaw</h3>
              <p className="tool-desc">Browser automation and web scraping</p>
              <p className="use-case">Best for: Data collection, testing, automation scripts</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Hackathon Rules",
      content: (
        <div className="rules-list">
          <div className="rule-item">
            <span className="rule-number">1</span>
            <div className="rule-content">
              <h3>Teams & Solo</h3>
              <p>Work solo or in teams up to 4 people. Form teams during intro session.</p>
            </div>
          </div>
          <div className="rule-item">
            <span className="rule-number">2</span>
            <div className="rule-content">
              <h3>Start from Scratch</h3>
              <p>All code must be written during the 2-hour sprint. No pre-built projects.</p>
            </div>
          </div>
          <div className="rule-item">
            <span className="rule-number">3</span>
            <div className="rule-content">
              <h3>Use AI Tools</h3>
              <p>Must use at least one of the four AI tools. Using multiple tools is encouraged.</p>
            </div>
          </div>
          <div className="rule-item">
            <span className="rule-number">4</span>
            <div className="rule-content">
              <h3>Submit on Time</h3>
              <p>Projects must be submitted by 2:30pm. Include GitHub link or live demo URL.</p>
            </div>
          </div>
          <div className="rule-item">
            <span className="rule-number">5</span>
            <div className="rule-content">
              <h3>2-Minute Demos</h3>
              <p>Show your project working. Focus on what you built and why it matters.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Judging Criteria",
      subtitle: "How we evaluate projects",
      content: (
        <div className="judging-grid">
          <div className="criteria-card">
            <h3>Functionality</h3>
            <div className="weight">30%</div>
            <ul>
              <li>Does it work?</li>
              <li>Core features implemented</li>
              <li>Technical execution</li>
            </ul>
          </div>
          <div className="criteria-card">
            <h3>AI Integration</h3>
            <div className="weight">25%</div>
            <ul>
              <li>Effective use of AI tools</li>
              <li>Leveraging AI capabilities</li>
              <li>Tool combination</li>
            </ul>
          </div>
          <div className="criteria-card">
            <h3>Impact</h3>
            <div className="weight">25%</div>
            <ul>
              <li>Problem being solved</li>
              <li>Potential user value</li>
              <li>Practicality</li>
            </ul>
          </div>
          <div className="criteria-card">
            <h3>Presentation</h3>
            <div className="weight">20%</div>
            <ul>
              <li>Clear explanation</li>
              <li>Demo quality</li>
              <li>Storytelling</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Project Ideas",
      subtitle: "Need inspiration? Start here",
      content: (
        <div className="ideas-grid">
          <div className="idea-category">
            <h3>Automation</h3>
            <ul>
              <li>Newsletter curator from RSS feeds</li>
              <li>Social media scheduler</li>
              <li>Invoice/receipt processor</li>
              <li>Meeting notes generator</li>
            </ul>
          </div>
          <div className="idea-category">
            <h3>Productivity</h3>
            <ul>
              <li>Personal CRM for networking</li>
              <li>Job application tracker</li>
              <li>Code snippet manager</li>
              <li>Reading list organizer</li>
            </ul>
          </div>
          <div className="idea-category">
            <h3>Creative</h3>
            <ul>
              <li>AI-powered meme generator</li>
              <li>Recipe creator from ingredients</li>
              <li>Workout plan builder</li>
              <li>Study flashcard maker</li>
            </ul>
          </div>
          <div className="idea-category">
            <h3>Tools</h3>
            <ul>
              <li>API testing dashboard</li>
              <li>GitHub repo analyzer</li>
              <li>Web scraper for deals</li>
              <li>Local event aggregator</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Getting Your API Keys",
      content: (
        <div className="api-keys-guide">
          <div className="key-section">
            <h3>Claude (Code & Cowork)</h3>
            <div className="steps">
              <p className="url">console.anthropic.com</p>
              <ol>
                <li>Sign up or log in</li>
                <li>Go to API Keys section</li>
                <li>Create new key</li>
                <li>Copy and save securely</li>
              </ol>
              <p className="note">Free tier: $5 credit included</p>
            </div>
          </div>
          <div className="key-section">
            <h3>Manus AI</h3>
            <div className="steps">
              <p className="url">manus.ai</p>
              <ol>
                <li>Create account</li>
                <li>Verify email</li>
                <li>Access dashboard</li>
                <li>Get API key from settings</li>
              </ol>
              <p className="note">Free tier available</p>
            </div>
          </div>
          <div className="key-section">
            <h3>OpenClaw</h3>
            <div className="steps">
              <p className="url">openclaw.ai</p>
              <ol>
                <li>Sign up for beta</li>
                <li>Install browser extension</li>
                <li>Generate API token</li>
                <li>Configure in extension</li>
              </ol>
              <p className="note">Beta access required</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Submission Requirements",
      content: (
        <div className="submission-checklist">
          <h3>What You Need to Submit</h3>
          <div className="checklist">
            <div className="check-item">
              <div className="checkbox">✓</div>
              <div className="check-content">
                <strong>GitHub Repository</strong>
                <p>Public repo with all code. Include README with setup instructions.</p>
              </div>
            </div>
            <div className="check-item">
              <div className="checkbox">✓</div>
              <div className="check-content">
                <strong>Live Demo (if applicable)</strong>
                <p>Deployed version or localhost URL. Should be accessible during judging.</p>
              </div>
            </div>
            <div className="check-item">
              <div className="checkbox">✓</div>
              <div className="check-content">
                <strong>Project Description</strong>
                <p>What it does, what AI tools you used, why it matters.</p>
              </div>
            </div>
            <div className="check-item">
              <div className="checkbox">✓</div>
              <div className="check-content">
                <strong>Team Names</strong>
                <p>List all team members who contributed.</p>
              </div>
            </div>
          </div>
          <div className="submit-info">
            <p className="deadline">Deadline: 2:30pm</p>
            <p className="method">Submit via: Google Form (link shared during event)</p>
          </div>
        </div>
      )
    },
    {
      title: "Demo Format",
      subtitle: "You have 2 minutes per team",
      content: (
        <div className="demo-structure">
          <div className="demo-section">
            <span className="time-badge">30 sec</span>
            <div className="demo-content">
              <h3>The Problem</h3>
              <p>What problem are you solving? Why does it matter?</p>
            </div>
          </div>
          <div className="demo-section">
            <span className="time-badge">60 sec</span>
            <div className="demo-content">
              <h3>The Demo</h3>
              <p>Show it working. Focus on core functionality. No slides needed.</p>
            </div>
          </div>
          <div className="demo-section">
            <span className="time-badge">30 sec</span>
            <div className="demo-content">
              <h3>The Tech</h3>
              <p>Which AI tools did you use? How did they help? Any challenges?</p>
            </div>
          </div>
          <div className="tips">
            <h4>Demo Tips</h4>
            <ul>
              <li>Test your demo before presenting</li>
              <li>Have a backup plan (video recording)</li>
              <li>Focus on what works, not what's missing</li>
              <li>Be ready for 1-2 questions from judges</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Support During Sprint",
      content: (
        <div className="support-info">
          <div className="support-card">
            <h3>Mentors Available</h3>
            <p>Stuck? Raise your hand. We have experienced developers circulating to help with:</p>
            <ul>
              <li>Tool troubleshooting</li>
              <li>API integration issues</li>
              <li>Debugging assistance</li>
              <li>Architecture questions</li>
            </ul>
          </div>
          <div className="support-card">
            <h3>Slack Channel</h3>
            <p className="channel-name">#hackathon-sprint</p>
            <ul>
              <li>Ask questions</li>
              <li>Share resources</li>
              <li>Find team members</li>
              <li>Post updates</li>
            </ul>
          </div>
          <div className="support-card">
            <h3>Resources</h3>
            <ul>
              <li>Documentation links in handout</li>
              <li>Sample code snippets</li>
              <li>API reference guides</li>
              <li>Tool quick-start templates</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Code & Coffee Precedent",
      subtitle: "We've done this before",
      content: (
        <div className="precedent-showcase">
          <div className="stat-row">
            <div className="stat-box">
              <div className="stat-number">3,500+</div>
              <div className="stat-label">Community Members</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">204+</div>
              <div className="stat-label">Events Hosted</div>
            </div>
          </div>
          <div className="event-highlight">
            <h3>Recent Success: Pitch Competition</h3>
            <div className="highlight-stats">
              <span className="highlight-stat">277 RSVPs</span>
              <span className="highlight-stat">14 Startups</span>
              <span className="highlight-stat">$50K+ in prizes</span>
            </div>
            <p>Philadelphia's largest community-driven tech nonprofit</p>
          </div>
          <div className="sponsors-section">
            <h4>Supported By</h4>
            <div className="sponsor-tags">
              <span>Google</span>
              <span>Anthropic</span>
              <span>Pinecone</span>
              <span>Ben Franklin Technology Partners</span>
              <span>Pennovation Center</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "About Code & Coffee",
      content: (
        <div className="about-content">
          <div className="founder-section">
            <h3>Founded by Tony Siu</h3>
            <p>Self-taught engineer, ex-Google research, a16z-backed startup founder</p>
          </div>
          <div className="mission-section">
            <h3>Our Mission</h3>
            <p>Build Philadelphia's most inclusive tech community through hands-on workshops, networking, and real-world projects.</p>
          </div>
          <div className="venue-section">
            <h3>Today's Venue</h3>
            <p className="venue-name">The Turkish Brew</p>
            <p className="venue-address">1444 North 7th Street, Philadelphia, PA 19122</p>
            <p className="venue-capacity">60 seated / 100 standing</p>
          </div>
          <div className="fiscal-section">
            <h3>Fiscal Sponsor</h3>
            <p>Hack Club (EIN 81-2908499)</p>
          </div>
          <div className="connect-section">
            <h3>Stay Connected</h3>
            <p>Join our Slack, follow on social media, attend weekly events</p>
          </div>
        </div>
      )
    },
    {
      title: "Tips for Success",
      content: (
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">🎯</div>
            <h3>Start Small</h3>
            <p>Ship a working MVP with one core feature rather than an incomplete app with many features.</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">⚡</div>
            <h3>Leverage AI</h3>
            <p>Let AI handle boilerplate, styling, and debugging. Focus your time on the unique logic.</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🤝</div>
            <h3>Divide & Conquer</h3>
            <p>If in a team, split tasks clearly. Have one person focus on demo preparation early.</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🚀</div>
            <h3>Deploy Early</h3>
            <p>Use Vercel, Netlify, or Replit for instant deployment. Don't wait until the last minute.</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">📹</div>
            <h3>Record Backup</h3>
            <p>Take a screen recording of your working demo in case of technical issues during presentation.</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">💡</div>
            <h3>Solve Real Problems</h3>
            <p>Build something you'd actually use. Judges value practical solutions over complexity.</p>
          </div>
        </div>
      )
    },
    {
      title: "Let's Build!",
      subtitle: "Good luck everyone",
      content: (
        <div className="final-slide">
          <div className="countdown-section">
            <h3>2 Hours to Ship</h3>
            <p className="sprint-time">0:30 - 2:30</p>
          </div>
          <div className="final-reminders">
            <div className="reminder-item">
              <strong>Submit by 2:30pm</strong>
              <p>GitHub link + demo URL</p>
            </div>
            <div className="reminder-item">
              <strong>2-minute demos</strong>
              <p>Problem → Demo → Tech</p>
            </div>
            <div className="reminder-item">
              <strong>Have fun!</strong>
              <p>Network, learn, ship fast</p>
            </div>
          </div>
          <div className="final-cta">
            <h4>Questions before we start?</h4>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  };

  return (
    <div
      className="slides-container"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      style={{ outline: 'none' }}
    >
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
        }

        .slides-container {
          width: 100vw;
          height: 100vh;
          background: #0A0A0A;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .slide {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 4rem 6rem;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        .slide-header {
          margin-bottom: 3rem;
        }

        .slide-header h1 {
          font-family: 'Instrument Serif', serif;
          font-size: 4rem;
          color: #F5F0EB;
          margin-bottom: 0.5rem;
          line-height: 1.1;
        }

        .slide-header .subtitle {
          font-size: 1.5rem;
          color: #E8913A;
          font-weight: 500;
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

        .event-meta {
          display: flex;
          justify-content: center;
          gap: 4rem;
          margin-bottom: 3rem;
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .label {
          font-family: 'Space Mono', monospace;
          font-size: 0.875rem;
          color: #E8913A;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .value {
          font-size: 1.25rem;
          font-weight: 600;
          color: #F5F0EB;
        }

        .tagline {
          font-size: 2rem;
          color: #F5F0EB;
          opacity: 0.9;
        }

        /* Timeline */
        .timeline {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .timeline-item {
          display: flex;
          gap: 2rem;
          padding: 1.5rem;
          border-left: 3px solid #333;
          transition: all 0.3s;
        }

        .timeline-item.highlight {
          border-left-color: #E8913A;
          background: rgba(232, 145, 58, 0.05);
        }

        .time {
          font-family: 'Space Mono', monospace;
          font-size: 1.125rem;
          color: #E8913A;
          min-width: 150px;
          font-weight: 700;
        }

        .timeline-content h3 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .timeline-content p {
          font-size: 1.125rem;
          color: #F5F0EB;
          opacity: 0.9;
        }

        .timeline-content .sub {
          font-size: 1rem;
          opacity: 0.7;
          margin-top: 0.5rem;
        }

        /* Categories Grid */
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .category-card {
          padding: 2rem;
          border: 2px solid #222;
          background: #111;
          transition: all 0.3s;
        }

        .category-card:hover {
          border-color: #E8913A;
          transform: translateY(-4px);
        }

        .category-card .icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .category-card h3 {
          font-size: 1.75rem;
          margin-bottom: 0.75rem;
          color: #E8913A;
        }

        .category-card p {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        .category-card ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .category-card li {
          font-size: 1rem;
          opacity: 0.8;
          padding-left: 1.5rem;
          position: relative;
        }

        .category-card li:before {
          content: "•";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* Tools Overview */
        .tools-overview {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .tool-row {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
          padding: 1.5rem;
          border: 2px solid #222;
          background: #111;
          transition: all 0.3s;
        }

        .tool-row:hover {
          border-color: #E8913A;
        }

        .tool-icon {
          font-size: 3rem;
        }

        .tool-info h3 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
          color: #E8913A;
        }

        .tool-desc {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
          opacity: 0.9;
        }

        .use-case {
          font-size: 1rem;
          opacity: 0.7;
          font-style: italic;
        }

        /* Rules List */
        .rules-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .rule-item {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
        }

        .rule-number {
          font-family: 'Space Mono', monospace;
          font-size: 2.5rem;
          color: #E8913A;
          font-weight: 700;
          min-width: 60px;
        }

        .rule-content h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .rule-content p {
          font-size: 1.125rem;
          opacity: 0.85;
        }

        /* Judging Grid */
        .judging-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .criteria-card {
          padding: 2rem;
          border: 2px solid #222;
          background: #111;
          position: relative;
        }

        .criteria-card h3 {
          font-size: 1.75rem;
          margin-bottom: 1rem;
          color: #E8913A;
        }

        .weight {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          font-family: 'Space Mono', monospace;
          font-size: 1.5rem;
          font-weight: 700;
          color: #E8913A;
        }

        .criteria-card ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .criteria-card li {
          font-size: 1.125rem;
          opacity: 0.85;
          padding-left: 1.5rem;
          position: relative;
        }

        .criteria-card li:before {
          content: "→";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* Ideas Grid */
        .ideas-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .idea-category h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #E8913A;
        }

        .idea-category ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .idea-category li {
          font-size: 1.125rem;
          opacity: 0.85;
          padding-left: 1.5rem;
          position: relative;
        }

        .idea-category li:before {
          content: "→";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* API Keys Guide */
        .api-keys-guide {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .key-section {
          padding: 1.5rem;
          border: 2px solid #222;
          background: #111;
        }

        .key-section h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #E8913A;
        }

        .url {
          font-family: 'Space Mono', monospace;
          font-size: 1rem;
          color: #F5F0EB;
          margin-bottom: 1rem;
          padding: 0.5rem;
          background: #0A0A0A;
        }

        .steps ol {
          margin-bottom: 1rem;
          padding-left: 1.5rem;
        }

        .steps li {
          font-size: 1rem;
          margin-bottom: 0.5rem;
          opacity: 0.85;
        }

        .note {
          font-size: 0.875rem;
          opacity: 0.7;
          font-style: italic;
        }

        /* Submission Checklist */
        .submission-checklist h3 {
          font-size: 2rem;
          margin-bottom: 2rem;
          color: #E8913A;
        }

        .checklist {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .check-item {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
        }

        .checkbox {
          font-size: 2rem;
          color: #E8913A;
          min-width: 40px;
        }

        .check-content strong {
          font-size: 1.25rem;
          display: block;
          margin-bottom: 0.25rem;
        }

        .check-content p {
          font-size: 1rem;
          opacity: 0.85;
        }

        .submit-info {
          padding: 1.5rem;
          border: 2px solid #E8913A;
          background: rgba(232, 145, 58, 0.05);
        }

        .deadline {
          font-size: 1.5rem;
          font-weight: 700;
          color: #E8913A;
          margin-bottom: 0.5rem;
        }

        .method {
          font-size: 1.125rem;
          opacity: 0.9;
        }

        /* Demo Structure */
        .demo-structure {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .demo-section {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
        }

        .time-badge {
          font-family: 'Space Mono', monospace;
          font-size: 1.125rem;
          color: #0A0A0A;
          background: #E8913A;
          padding: 0.5rem 1rem;
          font-weight: 700;
          min-width: 100px;
          text-align: center;
        }

        .demo-content h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .demo-content p {
          font-size: 1.125rem;
          opacity: 0.85;
        }

        .tips {
          margin-top: 2rem;
          padding: 1.5rem;
          border: 2px solid #222;
          background: #111;
        }

        .tips h4 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: #E8913A;
        }

        .tips ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .tips li {
          font-size: 1rem;
          opacity: 0.85;
          padding-left: 1.5rem;
          position: relative;
        }

        .tips li:before {
          content: "•";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* Support Info */
        .support-info {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .support-card {
          padding: 2rem;
          border: 2px solid #222;
          background: #111;
        }

        .support-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #E8913A;
        }

        .support-card p {
          font-size: 1rem;
          margin-bottom: 1rem;
          opacity: 0.85;
        }

        .channel-name {
          font-family: 'Space Mono', monospace;
          font-size: 1.125rem;
          color: #F5F0EB;
          background: #0A0A0A;
          padding: 0.5rem;
        }

        .support-card ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .support-card li {
          font-size: 1rem;
          opacity: 0.85;
          padding-left: 1.5rem;
          position: relative;
        }

        .support-card li:before {
          content: "→";
          position: absolute;
          left: 0;
          color: #E8913A;
        }

        /* Precedent Showcase */
        .precedent-showcase {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .stat-row {
          display: flex;
          gap: 2rem;
          justify-content: center;
        }

        .stat-box {
          padding: 2rem;
          border: 2px solid #E8913A;
          background: rgba(232, 145, 58, 0.05);
          text-align: center;
          min-width: 300px;
        }

        .stat-number {
          font-family: 'Instrument Serif', serif;
          font-size: 4rem;
          color: #E8913A;
          font-weight: 700;
          line-height: 1;
        }

        .stat-label {
          font-size: 1.25rem;
          margin-top: 0.5rem;
          opacity: 0.9;
        }

        .event-highlight {
          padding: 2rem;
          border: 2px solid #222;
          background: #111;
          text-align: center;
        }

        .event-highlight h3 {
          font-size: 1.75rem;
          margin-bottom: 1rem;
          color: #E8913A;
        }

        .highlight-stats {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 1rem;
        }

        .highlight-stat {
          font-size: 1.25rem;
          font-weight: 600;
          color: #F5F0EB;
        }

        .sponsors-section {
          text-align: center;
        }

        .sponsors-section h4 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          opacity: 0.7;
        }

        .sponsor-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
        }

        .sponsor-tags span {
          padding: 0.5rem 1rem;
          background: #222;
          font-size: 1rem;
          border: 1px solid #333;
        }

        /* About Content */
        .about-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .about-content h3 {
          font-size: 1.5rem;
          color: #E8913A;
          margin-bottom: 0.5rem;
        }

        .about-content p {
          font-size: 1.125rem;
          opacity: 0.85;
        }

        .venue-name {
          font-weight: 600;
          font-size: 1.25rem !important;
        }

        /* Tips Grid */
        .tips-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .tip-card {
          padding: 1.5rem;
          border: 2px solid #222;
          background: #111;
          text-align: center;
        }

        .tip-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .tip-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          color: #E8913A;
        }

        .tip-card p {
          font-size: 1rem;
          opacity: 0.85;
        }

        /* Final Slide */
        .final-slide {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .countdown-section h3 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .sprint-time {
          font-family: 'Space Mono', monospace;
          font-size: 2.5rem;
          color: #E8913A;
          font-weight: 700;
        }

        .final-reminders {
          display: flex;
          justify-content: center;
          gap: 3rem;
        }

        .reminder-item {
          max-width: 250px;
        }

        .reminder-item strong {
          font-size: 1.5rem;
          display: block;
          margin-bottom: 0.5rem;
          color: #E8913A;
        }

        .reminder-item p {
          font-size: 1.125rem;
          opacity: 0.85;
        }

        .final-cta h4 {
          font-size: 2rem;
          opacity: 0.9;
        }

        /* Navigation */
        .navigation {
          position: fixed;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 1rem;
          align-items: center;
          background: #111;
          padding: 1rem 2rem;
          border: 1px solid #333;
        }

        .nav-button {
          background: #222;
          border: 1px solid #444;
          color: #F5F0EB;
          padding: 0.5rem 1rem;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          transition: all 0.3s;
        }

        .nav-button:hover:not(:disabled) {
          background: #E8913A;
          border-color: #E8913A;
          color: #0A0A0A;
        }

        .nav-button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .progress-dots {
          display: flex;
          gap: 0.5rem;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #333;
          transition: all 0.3s;
        }

        .dot.active {
          background: #E8913A;
          width: 24px;
          border-radius: 4px;
        }

        .slide-counter {
          font-family: 'Space Mono', monospace;
          font-size: 0.875rem;
          color: #F5F0EB;
          opacity: 0.7;
        }
      `}</style>

      <div className="slide">
        <div className="slide-header">
          <h1>{slides[currentSlide].title}</h1>
          {slides[currentSlide].subtitle && (
            <div className="subtitle">{slides[currentSlide].subtitle}</div>
          )}
        </div>
        <div className="slide-content">
          {slides[currentSlide].content}
        </div>
      </div>

      <div className="navigation">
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
              onClick={() => setCurrentSlide(index)}
              style={{ cursor: 'pointer' }}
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
  );
}
