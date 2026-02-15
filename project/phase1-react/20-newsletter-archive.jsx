import { useState, useEffect, useRef } from "react";
import {
  Mail,
  Calendar,
  ChevronDown,
  TrendingUp,
  Users,
  Star,
  ExternalLink,
  ArrowRight,
  BookOpen,
  Coffee,
  Zap,
} from "lucide-react";

const NEWSLETTER_ISSUES = [
  {
    id: "2026-03",
    month: "March 2026",
    date: "March 1, 2026",
    issue: "Issue #03",
    subject: "Founder Demo Day, AI Adoption Surges, and 3 New Sponsors",
    headline: "Philadelphia's AI Moment Is Now",
    metrics: {
      members: "3,680+",
      events: "22 this month",
      rsvps: "1,840 total RSVPs",
      newMembers: "118",
    },
    featuredStory: {
      title: "Founder Demo Day at Pennovation Center",
      body: "On March 6, eight startups from the C&C ecosystem presented working demos to a packed room at UPenn's Pennovation Center. Unlike our January pitch competition (which focused on ideas), Demo Day was about products -- shipping code, acquiring users, and building real businesses. Highlights included Prepin.ai's live interview simulation, a blockchain analytics dashboard from BlockForge, and a surprise announcement from HealthBridge Connect about their partnership with a local community health center. Over 180 people attended, making it our second-largest event ever.",
      quote: {
        text: "Six months ago, half these founders didn't know each other. Now they're building companies together. That's what community does.",
        author: "Tony Siu",
        role: "Founder, Code & Coffee Philadelphia",
      },
    },
    sections: [
      {
        label: "AI PULSE",
        title: "67% of Philly Devs Now Use AI Coding Assistants Daily",
        body: "Our quarterly Tech Pulse survey (n=412) found that AI coding assistant usage has jumped from 42% to 67% in just six months. Claude Code Saturdays -- our Anthropic-partnered workshops -- consistently sell out with 60+ attendees. The most-requested follow-up topic: building production RAG pipelines. We're launching a 4-week RAG intensive in April.",
      },
      {
        label: "JOBS BOARD",
        title: "3 Members Landed Jobs This Month",
        body: "Congratulations to the three community members who accepted offers in March: two software engineering roles (one at a Center City fintech, one remote for a Series B startup) and one ML engineering position at a healthcare AI company. Our Talent Matchboard now has 28 active employer listings. If your company is hiring, post for free at codephilly.com.",
      },
      {
        label: "WHAT'S COMING",
        title: "April Programming Preview",
        body: "April is stacked: Google Cloud Workshop featuring Gemini CLI (April 12), the launch of our 4-week RAG Pipeline Intensive (starts April 15), LeetCode Wednesdays resume biweekly, and a special Earth Day hackathon focused on CleanTech solutions for Philadelphia neighborhoods.",
      },
    ],
    sponsorSpotlight: {
      name: "Anthropic",
      description: "Anthropic powers our Claude Code Saturdays series, providing hands-on access to Claude for AI-assisted development. Their partnership has made C&C the go-to place in Philadelphia for learning practical AI coding -- and they just renewed for another six months.",
      cta: "Try Claude Code at your next Saturday session",
    },
    communityWin: "We crossed 3,600 Meetup members this month -- 100 new members in 28 days. Philadelphia, you're building something special.",
  },
  {
    id: "2026-02",
    month: "February 2026",
    date: "February 1, 2026",
    issue: "Issue #02",
    subject: "Technical.ly Feature, $92B Ecosystem, and the Philly Tech Pulse Report",
    headline: "Philadelphia Noticed Us",
    metrics: {
      members: "3,562",
      events: "19 this month",
      rsvps: "1,620 total RSVPs",
      newMembers: "97",
    },
    featuredStory: {
      title: "Technical.ly Feature: 'How Tony Siu Built a 3,500-Member Tech Meetup'",
      body: "Technical.ly published a deep-dive feature on Code & Coffee Philadelphia on February 12, covering our growth from coffee shop coding sessions to the city's largest tech community. The story highlighted our 204+ events, sponsor roster (Google, Anthropic, UPenn), and the January pitch competition that drew 277 RSVPs. Tech Times and International Business Times followed with their own coverage the same week. Three features in two weeks -- the media is paying attention to what we're building.",
      quote: {
        text: "Philadelphia is very risk-averse, but the talent is there. Philadelphia does more with less.",
        author: "Tony Siu",
        role: "Founder, Code & Coffee Philadelphia",
      },
    },
    sections: [
      {
        label: "DATA DROP",
        title: "Introducing the Philadelphia Tech Pulse Report",
        body: "We published our first quarterly Tech Pulse Report, drawing on community survey data and industry benchmarks. Key findings: $92 billion ecosystem value, $121K average tech salary (up 11.8%), and Philadelphia rising to #13 globally for startups (up from #25). The full report is available on our website and positions C&C as a primary data source for the city's tech landscape.",
      },
      {
        label: "FOUNDER SPOTLIGHT",
        title: "Oleh Savchuk and the Prepin.ai Journey",
        body: "Oleh Savchuk, founder of Prepin.ai, shared his story of using Code & Coffee as his go-to-market strategy. Since pitching at our January competition, he's gained 200+ beta users, connected with two potential advisors, and was introduced to One Six One Ventures through the C&C network. 'Events like their pitch competitions have given me real opportunities to test my ideas,' he told us.",
      },
      {
        label: "COMMUNITY",
        title: "Debug & Decaf Expands to Tuesdays",
        body: "Due to popular demand, our late-evening coding session at Char & Stave Cafe in Ardmore is now running twice monthly instead of monthly. Perfect for suburban members and night owls who can't make Saturday sessions.",
      },
    ],
    sponsorSpotlight: {
      name: "Pennovation Center (UPenn)",
      description: "UPenn's $37.5 million innovation hub continues to be our home for major events. Founder Friday Startup Coworking runs every Friday from 10am to 6pm, and the upcoming Founder Demo Day (March 6) will showcase startups building at the intersection of tech and community impact.",
      cta: "RSVP for Founder Friday at phillycodes.rsvp",
    },
    communityWin: "Our 4.7 Meetup rating now sits on 362 reviews. The consistency of this score across 200+ events is something we're genuinely proud of.",
  },
  {
    id: "2026-01",
    month: "January 2026",
    date: "January 1, 2026",
    issue: "Issue #01",
    subject: "Pitch Competition Breaks Records, 14 Startups, and 277 RSVPs",
    headline: "The Biggest Event in Our History",
    metrics: {
      members: "3,465",
      events: "17 this month",
      rsvps: "1,480 total RSVPs",
      newMembers: "83",
    },
    featuredStory: {
      title: "Philly Founder Pitch Competition: 277 RSVPs, 14 Startups",
      body: "On January 16, we hosted the inaugural Philly Founder Pitch Competition at Pennovation Center -- and it became the largest single event in Code & Coffee history. 277 people RSVP'd. 28 startups applied. 14 were selected to pitch. Each founder had 3 minutes to present followed by 3-5 minutes of Q&A from our expert panel. The energy in the room was electric -- standing room only in Pennovation's stadium-seating lobby. This wasn't just a meetup anymore. This was a startup ecosystem event.",
      quote: {
        text: "As a solopreneur, I was building and problem solving alone. At my first meetup, I was inspired by all the passionate, positive, and knowledgeable people I'd met.",
        author: "Chris Crimi",
        role: "Co-Organizer & Pitch Competition Lead",
      },
    },
    sections: [
      {
        label: "THE JUDGES",
        title: "Wharton, Ben Franklin, and Angel Investors at the Table",
        body: "Our judge panel featured Jack Weiss (retired CEO of WAM Systems, Wharton MBA Lecturer), Grace Francisco (ex-Microsoft/Roblox/MongoDB, angel investor), Jonathon Beschen (MD Investments at Ben Franklin Technology Partners), and Rocco Christino (MD at LBC Small Cap). These are people who write checks. Several judges expressed interest in follow-up meetings with pitching founders.",
      },
      {
        label: "PARTNERSHIPS",
        title: "Google, Pinecone, and Ben Franklin Join as Pitch Competition Partners",
        body: "Eight organizations officially partnered on the pitch competition: Google, Ionos, Technically, Ben Franklin Partners, Pinecone, SaaS Talent, Pilot, and Pennovation. This level of institutional support for a community-organized event is unprecedented in Philadelphia's meetup scene.",
      },
      {
        label: "CAREER WINS",
        title: "Derek Meegan's Story Goes Viral in the Community",
        body: "Derek Meegan, one of our earliest members, shared his career transformation story: he joined C&C, became a co-organizer, hosted virtual events, and ultimately landed a role at one of the fastest-growing startups in San Francisco. 'Code and Coffee Philadelphia is responsible for transforming my career,' he wrote. His story has become the template for what's possible.",
      },
    ],
    sponsorSpotlight: {
      name: "Google",
      description: "Google served as our headline partner for the inaugural pitch competition, providing visibility and credibility that helped attract 277 RSVPs. Tony Siu's prior connection to Google University Research made this partnership a natural fit. Next up: a Google Cloud Workshop featuring Gemini CLI.",
      cta: "Stay tuned for the Gemini CLI workshop announcement",
    },
    communityWin: "We ended January with 3,465 Meetup members and officially passed 200 lifetime events. The trajectory is clear: Philadelphia wants this community.",
  },
];

export default function NewsletterArchive() {
  const [expandedIssue, setExpandedIssue] = useState("2026-03");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.08 }
    );
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, [expandedIssue]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const anim = (id, children) => (
    <div
      ref={(el) => (sectionRefs.current[id] = el)}
      style={{
        opacity: 0,
        transform: "translateY(24px)",
        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );

  const st = {
    page: { minHeight: "100vh", background: "#0A0A0A", color: "#F5F0EB", fontFamily: "'DM Sans', sans-serif" },
    section: { maxWidth: 1200, margin: "0 auto", padding: "60px 24px" },
    label: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 11,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: 16,
      display: "block",
    },
    h2: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(28px, 4vw, 44px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.15,
      margin: "0 0 12px",
    },
    card: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: 14,
      transition: "all 0.3s ease",
      overflow: "hidden",
    },
    primaryBtn: {
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: 100,
      padding: "14px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
    },
    statNum: {
      fontFamily: "'Space Mono', monospace",
      fontSize: 28,
      fontWeight: 700,
      color: "#E8913A",
    },
    statLbl: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 11,
      fontWeight: 600,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      letterSpacing: 1,
      marginTop: 4,
    },
  };

  const MetricBar = ({ label, value }) => (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700, color: "#E8913A" }}>
        {value}
      </div>
      <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: "rgba(245,240,235,0.45)", marginTop: 4 }}>
        {label}
      </div>
    </div>
  );

  return (
    <div style={st.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <div
        style={{
          padding: "80px 24px 48px",
          maxWidth: 1200,
          margin: "0 auto",
          textAlign: "center",
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)",
        }}
      >
        <span style={st.label}>NEWSLETTER</span>
        <h1
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: "clamp(36px, 6vw, 60px)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.08,
            margin: "0 0 16px",
          }}
        >
          Community Pulse
        </h1>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.7,
            color: "rgba(245,240,235,0.55)",
            maxWidth: 600,
            margin: "0 auto 32px",
          }}
        >
          Monthly dispatches from Philadelphia's most active tech community. Jobs landed,
          companies started, events that mattered, and the data behind the movement. Read by
          3,500+ builders across Philadelphia and beyond.
        </p>

        {/* Subscribe CTA */}
        <form
          onSubmit={handleSubscribe}
          style={{
            display: "flex",
            gap: 8,
            maxWidth: 460,
            margin: "0 auto",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={{
              flex: 1,
              minWidth: 220,
              background: "#111111",
              border: "1px solid rgba(245,240,235,0.06)",
              borderRadius: 100,
              padding: "14px 20px",
              color: "#F5F0EB",
              fontSize: 14,
              fontFamily: "'DM Sans', sans-serif",
              outline: "none",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(232,145,58,0.25)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.06)")}
          />
          <button
            type="submit"
            style={st.primaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {subscribed ? (
              <>
                <Star size={16} /> Subscribed
              </>
            ) : (
              <>
                <Mail size={16} /> Subscribe
              </>
            )}
          </button>
        </form>
        {subscribed && (
          <div
            style={{
              marginTop: 12,
              fontSize: 13,
              color: "#4CAF50",
              fontFamily: "'Space Mono', monospace",
            }}
          >
            Welcome to the community. First digest drops next month.
          </div>
        )}
      </div>

      {/* Archive Stats */}
      <div style={{ ...st.section, paddingTop: 20, paddingBottom: 40 }}>
        {anim("stats",
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 16,
            }}
          >
            {[
              { n: "3", l: "ISSUES PUBLISHED", icon: BookOpen },
              { n: "3,680+", l: "COMMUNITY SIZE", icon: Users },
              { n: "58", l: "EVENTS COVERED", icon: Calendar },
              { n: "298", l: "NEW MEMBERS TRACKED", icon: TrendingUp },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  style={{
                    background: "#111111",
                    border: "1px solid rgba(245,240,235,0.06)",
                    borderRadius: 14,
                    padding: "20px 16px",
                    textAlign: "center",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Icon size={18} color="#E8913A" style={{ marginBottom: 8 }} />
                  <div style={st.statNum}>{stat.n}</div>
                  <div style={st.statLbl}>{stat.l}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Timeline */}
      <div style={st.section}>
        <span style={st.label}>ARCHIVE</span>
        <h2 style={st.h2}>Past Issues</h2>
        <p style={{ fontSize: 14, color: "rgba(245,240,235,0.5)", marginBottom: 40, maxWidth: 560 }}>
          Every month we capture what happened, who it helped, and where the community is headed.
          Click any issue to read the full digest.
        </p>

        {/* Timeline Line */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 0,
              bottom: 0,
              width: 2,
              background: "rgba(245,240,235,0.06)",
              display: "none",
            }}
          />

          {NEWSLETTER_ISSUES.map((issue, idx) => {
            const isExpanded = expandedIssue === issue.id;
            return (
              <div key={issue.id} style={{ marginBottom: 20 }}>
                {anim(`issue-${issue.id}`,
                  <div style={st.card}>
                    {/* Issue Header -- always visible */}
                    <button
                      onClick={() => setExpandedIssue(isExpanded ? null : issue.id)}
                      style={{
                        width: "100%",
                        background: "none",
                        border: "none",
                        padding: "24px 28px",
                        cursor: "pointer",
                        display: "grid",
                        gridTemplateColumns: "auto 1fr auto",
                        alignItems: "center",
                        gap: 20,
                        textAlign: "left",
                        color: "#F5F0EB",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 12,
                            background: isExpanded
                              ? "linear-gradient(135deg, #E8913A, #C4722C)"
                              : "rgba(232,145,58,0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.3s ease",
                          }}
                        >
                          <Mail size={20} color={isExpanded ? "#0A0A0A" : "#E8913A"} />
                        </div>
                      </div>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, flexWrap: "wrap" }}>
                          <span
                            style={{
                              fontFamily: "'Space Mono', monospace",
                              fontSize: 11,
                              fontWeight: 700,
                              color: "#E8913A",
                              textTransform: "uppercase",
                              letterSpacing: 1,
                            }}
                          >
                            {issue.issue}
                          </span>
                          <span style={{ fontSize: 12, color: "rgba(245,240,235,0.3)" }}>{issue.month}</span>
                        </div>
                        <h3
                          style={{
                            fontFamily: "'Instrument Serif', Georgia, serif",
                            fontSize: "clamp(18px, 2.5vw, 24px)",
                            fontWeight: 400,
                            fontStyle: "italic",
                            margin: "0 0 4px",
                          }}
                        >
                          {issue.headline}
                        </h3>
                        <p style={{ fontSize: 13, color: "rgba(245,240,235,0.45)", margin: 0, lineHeight: 1.5 }}>
                          {issue.subject}
                        </p>
                        <a
                          href="https://codecoffeephilly.substack.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            fontSize: 11,
                            color: "rgba(245,240,235,0.25)",
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            marginTop: 4,
                            transition: "color 0.2s ease",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#E8913A")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,235,0.25)")}
                        >
                          Read on Substack <ExternalLink size={9} />
                        </a>
                      </div>
                      <div
                        style={{
                          transition: "transform 0.3s ease",
                          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        <ChevronDown size={20} color="rgba(245,240,235,0.3)" />
                      </div>
                    </button>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div
                        style={{
                          borderTop: "1px solid rgba(245,240,235,0.06)",
                          animation: "slideDown 0.4s ease",
                        }}
                      >
                        {/* Metrics Bar */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                            gap: 0,
                            borderBottom: "1px solid rgba(245,240,235,0.06)",
                          }}
                        >
                          {[
                            { l: "Members", v: issue.metrics.members },
                            { l: "Events", v: issue.metrics.events },
                            { l: "RSVPs", v: issue.metrics.rsvps },
                            { l: "New Members", v: issue.metrics.newMembers },
                          ].map((m, i) => (
                            <div
                              key={i}
                              style={{
                                textAlign: "center",
                                padding: "18px 12px",
                                borderRight: "1px solid rgba(245,240,235,0.04)",
                              }}
                            >
                              <div
                                style={{
                                  fontFamily: "'Space Mono', monospace",
                                  fontSize: 18,
                                  fontWeight: 700,
                                  color: "#E8913A",
                                }}
                              >
                                {m.v}
                              </div>
                              <div
                                style={{
                                  fontSize: 10,
                                  fontWeight: 600,
                                  textTransform: "uppercase",
                                  letterSpacing: 1,
                                  color: "rgba(245,240,235,0.4)",
                                  marginTop: 4,
                                }}
                              >
                                {m.l}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div style={{ padding: "28px 28px 20px" }}>
                          {/* Featured Story */}
                          <div style={{ marginBottom: 32 }}>
                            <div
                              style={{
                                fontFamily: "'Space Mono', monospace",
                                fontSize: 10,
                                letterSpacing: 3,
                                textTransform: "uppercase",
                                color: "#E8913A",
                                marginBottom: 10,
                              }}
                            >
                              FEATURED STORY
                            </div>
                            <h4
                              style={{
                                fontFamily: "'Instrument Serif', Georgia, serif",
                                fontSize: 22,
                                fontWeight: 400,
                                fontStyle: "italic",
                                margin: "0 0 12px",
                              }}
                            >
                              {issue.featuredStory.title}
                            </h4>
                            <p
                              style={{
                                fontSize: 14,
                                lineHeight: 1.8,
                                color: "rgba(245,240,235,0.7)",
                                margin: "0 0 16px",
                              }}
                            >
                              {issue.featuredStory.body}
                            </p>
                            <div
                              style={{
                                borderLeft: "2px solid #E8913A",
                                paddingLeft: 16,
                                marginTop: 16,
                              }}
                            >
                              <p
                                style={{
                                  fontStyle: "italic",
                                  fontSize: 14,
                                  lineHeight: 1.7,
                                  color: "rgba(245,240,235,0.55)",
                                  margin: "0 0 6px",
                                }}
                              >
                                "{issue.featuredStory.quote.text}"
                              </p>
                              <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)" }}>
                                -- {issue.featuredStory.quote.author}, {issue.featuredStory.quote.role}
                              </div>
                            </div>
                          </div>

                          {/* Content Sections */}
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 28 }}>
                            {issue.sections.map((section, i) => (
                              <div
                                key={i}
                                style={{
                                  background: "rgba(245,240,235,0.02)",
                                  border: "1px solid rgba(245,240,235,0.04)",
                                  borderRadius: 12,
                                  padding: 20,
                                }}
                              >
                                <div
                                  style={{
                                    fontFamily: "'Space Mono', monospace",
                                    fontSize: 10,
                                    letterSpacing: 2,
                                    textTransform: "uppercase",
                                    color: "#E8913A",
                                    marginBottom: 8,
                                  }}
                                >
                                  {section.label}
                                </div>
                                <h5
                                  style={{
                                    fontFamily: "'Instrument Serif', Georgia, serif",
                                    fontSize: 17,
                                    fontWeight: 400,
                                    margin: "0 0 8px",
                                  }}
                                >
                                  {section.title}
                                </h5>
                                <p
                                  style={{
                                    fontSize: 13,
                                    lineHeight: 1.7,
                                    color: "rgba(245,240,235,0.6)",
                                    margin: 0,
                                  }}
                                >
                                  {section.body}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Sponsor Spotlight */}
                          <div
                            style={{
                              background: "linear-gradient(135deg, rgba(232,145,58,0.08) 0%, rgba(232,145,58,0.02) 100%)",
                              border: "1px solid rgba(232,145,58,0.12)",
                              borderRadius: 12,
                              padding: 24,
                              marginBottom: 20,
                            }}
                          >
                            <div
                              style={{
                                fontFamily: "'Space Mono', monospace",
                                fontSize: 10,
                                letterSpacing: 3,
                                textTransform: "uppercase",
                                color: "#E8913A",
                                marginBottom: 8,
                              }}
                            >
                              SPONSOR SPOTLIGHT
                            </div>
                            <h5
                              style={{
                                fontFamily: "'Instrument Serif', Georgia, serif",
                                fontSize: 20,
                                fontWeight: 400,
                                fontStyle: "italic",
                                margin: "0 0 10px",
                              }}
                            >
                              {issue.sponsorSpotlight.name}
                            </h5>
                            <p
                              style={{
                                fontSize: 13,
                                lineHeight: 1.7,
                                color: "rgba(245,240,235,0.65)",
                                margin: "0 0 12px",
                              }}
                            >
                              {issue.sponsorSpotlight.description}
                            </p>
                            <span
                              style={{
                                fontSize: 12,
                                color: "#E8913A",
                                fontWeight: 600,
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                              }}
                            >
                              {issue.sponsorSpotlight.cta} <ArrowRight size={12} />
                            </span>
                          </div>

                          {/* Community Win */}
                          <div
                            style={{
                              background: "rgba(76,175,80,0.06)",
                              border: "1px solid rgba(76,175,80,0.15)",
                              borderRadius: 12,
                              padding: "16px 20px",
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 12,
                            }}
                          >
                            <Zap size={18} color="#4CAF50" style={{ flexShrink: 0, marginTop: 2 }} />
                            <div>
                              <div
                                style={{
                                  fontFamily: "'Space Mono', monospace",
                                  fontSize: 10,
                                  letterSpacing: 2,
                                  textTransform: "uppercase",
                                  color: "#4CAF50",
                                  marginBottom: 4,
                                }}
                              >
                                COMMUNITY WIN
                              </div>
                              <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(245,240,235,0.7)", margin: 0 }}>
                                {issue.communityWin}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Subscribe CTA */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 100px" }}>
        {anim("cta-bottom",
          <div
            style={{
              background: "linear-gradient(135deg, rgba(232,145,58,0.12) 0%, rgba(232,145,58,0.03) 100%)",
              border: "1px solid rgba(232,145,58,0.2)",
              borderRadius: 14,
              padding: "48px 32px",
              textAlign: "center",
            }}
          >
            <Coffee size={32} color="#E8913A" style={{ marginBottom: 16 }} />
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(24px, 3.5vw, 36px)",
                fontWeight: 400,
                fontStyle: "italic",
                margin: "0 0 12px",
              }}
            >
              Never miss a Community Pulse
            </h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,235,0.55)", marginBottom: 28, lineHeight: 1.7, maxWidth: 480, margin: "0 auto 28px" }}>
              One email per month. No spam. Just the data, stories, and opportunities that
              matter from Philadelphia's largest developer community. Join 3,500+ members who
              are building the future of Philly tech.
            </p>
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                gap: 8,
                maxWidth: 420,
                margin: "0 auto",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                style={{
                  flex: 1,
                  minWidth: 200,
                  background: "rgba(10,10,10,0.5)",
                  border: "1px solid rgba(245,240,235,0.1)",
                  borderRadius: 100,
                  padding: "14px 20px",
                  color: "#F5F0EB",
                  fontSize: 14,
                  fontFamily: "'DM Sans', sans-serif",
                  outline: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#E8913A")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(245,240,235,0.1)")}
              />
              <button
                type="submit"
                style={st.primaryBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,145,58,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Mail size={16} />
                Subscribe
              </button>
            </form>
            <div style={{ marginTop: 16, display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="https://codecoffeephilly.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 12,
                  color: "rgba(245,240,235,0.35)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E8913A")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,235,0.35)")}
              >
                Also on Substack <ExternalLink size={10} />
              </a>
              <a
                href="https://phillycodes.rsvp"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 12,
                  color: "rgba(245,240,235,0.35)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E8913A")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,235,0.35)")}
              >
                RSVP for events <ExternalLink size={10} />
              </a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 3000px; }
        }
        ::placeholder { color: rgba(245,240,235,0.25); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: rgba(232,145,58,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}
