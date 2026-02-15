import { useState, useEffect, useRef } from "react";
import {
  Clock,
  Users,
  CheckCircle,
  ArrowRight,
  Building2,
  Landmark,
  Zap,
  ChevronDown,
  BookOpen,
} from "lucide-react";

const TIERS = [
  {
    id: "intro",
    name: "Intro Workshop",
    tagline: "Get your team building with AI in a single session",
    price: "$500",
    priceSub: "per session",
    duration: "2 hours",
    groupSize: "Up to 20 participants",
    icon: BookOpen,
    color: "#E8913A",
    description:
      "A fast-paced, hands-on introduction to AI-assisted development. Your team will go from zero to building with Claude Code, Gemini CLI, or OpenClaw in one session. Ideal for teams exploring whether AI tools fit their workflow.",
    deliverables: [
      "Live coding demonstration with AI pair-programming tools",
      "Hands-on exercises: each participant builds a working mini-project",
      "AI tool comparison guide (Claude Code, Gemini CLI, Manus AI, OpenClaw)",
      "Post-workshop resource packet with setup instructions",
      "30-day access to our Discord support channel",
    ],
    bestFor:
      "Engineering teams evaluating AI tools, product managers wanting to understand AI capabilities, non-technical teams curious about AI-assisted workflows.",
    testimonial: {
      quote:
        "Being around builders changed how I think about tradeoffs and what's worth building. The conversations are direct, opinionated, and honest.",
      name: "Drew Garraway",
      tag: "Strategy & Design Professional",
    },
    revenueNote: "High volume, low barrier. Target: 6-10 workshops/quarter.",
  },
  {
    id: "deep-dive",
    name: "Deep Dive",
    tagline: "Transform your team's development velocity in one day",
    price: "$2,000",
    priceSub: "per session",
    duration: "Full day (8 hours)",
    groupSize: "Up to 15 participants",
    icon: Zap,
    color: "#E8913A",
    description:
      "An immersive, full-day program that takes your team from understanding AI-assisted development to implementing it in real projects. Includes architecture review of your actual codebase with AI tooling recommendations. Led by engineers with experience at Google, a16z-backed startups, and Philadelphia's most active AI community.",
    deliverables: [
      "Custom curriculum tailored to your team's tech stack",
      "Full-day hands-on building: participants ship real features using AI tools",
      "Architecture review: AI integration recommendations for your codebase",
      "Team workflow playbook: prompt engineering, code review, testing with AI",
      "90-day follow-up check-in with instructor",
      "Certificate of completion for each participant",
    ],
    bestFor:
      "Engineering teams ready to adopt AI development tools at scale, CTOs and VPs of Engineering seeking productivity gains, teams transitioning to AI-augmented workflows.",
    testimonial: {
      quote:
        "Code & Coffee is the only community that provides a space to sit down in an intimate space, with our laptops out, and share what we're working on with other people in detail.",
      name: "Christian Iosif",
      tag: "Venture Builder & Entrepreneur",
    },
    revenueNote: "Core offering. Target: 3-5 workshops/quarter.",
  },
  {
    id: "enterprise",
    name: "Enterprise Program",
    tagline: "Build organizational AI capability that compounds",
    price: "$5,000 - $15,000",
    priceSub: "multi-week engagement",
    duration: "2-6 weeks",
    groupSize: "Up to 30 participants across cohorts",
    icon: Building2,
    color: "#E8913A",
    description:
      "A structured, multi-week program designed for organizations that want to build lasting AI development capability. Includes needs assessment, custom curriculum design, cohort-based training, and measurable outcomes tracking. Delivered by instructors with backgrounds at Google, Anthropic-partnered programs, and Philadelphia's $92 billion tech ecosystem.",
    deliverables: [
      "Pre-program needs assessment and skills gap analysis",
      "Custom multi-week curriculum (4-12 modules)",
      "Cohort-based instruction with project milestones",
      "Hands-on capstone project using your team's actual codebase",
      "Individual skill assessments with before/after metrics",
      "Executive summary report with ROI analysis",
      "6-month access to Code & Coffee community and mentorship network",
      "Certificates of completion aligned to industry standards",
    ],
    bestFor:
      "Fortune 500 teams, mid-market companies with 50+ engineers, organizations undergoing digital transformation, companies seeking CRA-qualifying workforce investments.",
    testimonial: {
      quote:
        "Code & Coffee Philly has been instrumental in connecting me with the local startup ecosystem. Events like their pitch competitions have given me real opportunities to test my ideas and build relationships that directly impact my business development.",
      name: "Oleh Savchuk",
      tag: "Founder, Prepin.ai",
    },
    revenueNote: "Highest per-engagement revenue. Target: 1-2 programs/quarter.",
  },
  {
    id: "government",
    name: "Government / WIOA Track",
    tagline: "WIOA-aligned training for Philadelphia's workforce pipeline",
    price: "$3,000 - $8,000",
    priceSub: "per trainee",
    duration: "6-16 weeks",
    groupSize: "Cohorts of 10-25 trainees",
    icon: Landmark,
    color: "#E8913A",
    description:
      "Structured, outcomes-driven training programs designed for WIOA Individual Training Account (ITA) funding through Philadelphia Works and PA CareerLink. Curriculum aligned to Pennsylvania High Priority Occupations including Software Developers, Data Analysts, and Cybersecurity Specialists. Programs serve career changers, dislocated workers, and workforce re-entrants in LMI communities.",
    deliverables: [
      "ETPL-ready curriculum aligned to PA High Priority Occupations",
      "Pre/post skills assessments with documented learning outcomes",
      "Industry-recognized credentials and certificates of completion",
      "Job readiness training: resume reviews, interview prep, portfolio building",
      "Direct connection to employer network (Google, Anthropic, SaaS Talent partnerships)",
      "90-day post-program employment tracking and support",
      "Quarterly outcome reports for Philadelphia Works compliance",
      "LMI participant documentation for CRA-qualifying partnerships",
    ],
    bestFor:
      "Philadelphia Works referrals, PA CareerLink participants, WIOA-eligible adults and dislocated workers, career changers entering technology, workforce development boards seeking ETPL-listed AI training providers.",
    testimonial: {
      quote:
        "I took a 2-year sabbatical from tech due to overwork. As I'm ramping up and relearning, and this whole AI thing exploded while I was AFK, it has been extremely rewarding to be a participant here.",
      name: "Jason Cox",
      tag: "15-Year Developer, Career Returner",
    },
    revenueNote:
      "Government-funded. Scales with enrollment. Target: 15-25 trainees/quarter at $3K-$8K each.",
  },
];

const STATS = [
  { number: "3,500+", label: "Community Members" },
  { number: "204+", label: "Events Delivered" },
  { number: "12", label: "Industry Sponsors" },
  { number: "4.7", label: "Average Rating" },
];

const PARTNER_LOGOS = [
  "Google",
  "Anthropic",
  "Pennovation Center",
  "Ben Franklin Technology Partners",
  "Pinecone",
  "SaaS Talent",
];

export default function WorkshopServicesPage() {
  const [expandedTier, setExpandedTier] = useState(null);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.section]));
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const registerRef = (id) => (el) => {
    if (el) {
      el.dataset.section = id;
      sectionRefs.current[id] = el;
    }
  };

  const isVisible = (id) => visibleSections.has(id);

  const styles = {
    page: {
      background: "#0A0A0A",
      color: "#F5F0EB",
      fontFamily: "'DM Sans', sans-serif",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    maxWidth: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 24px",
    },
    hero: {
      position: "relative",
      padding: "100px 24px 80px",
      textAlign: "center",
      background:
        "radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.10) 0%, transparent 70%)",
    },
    sectionLabel: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "11px",
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: "16px",
      display: "block",
    },
    heroTitle: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(36px, 6vw, 72px)",
      fontWeight: 400,
      fontStyle: "italic",
      lineHeight: 1.1,
      marginBottom: "24px",
      color: "#F5F0EB",
    },
    heroSubtitle: {
      fontSize: "clamp(16px, 2vw, 20px)",
      color: "rgba(245,240,235,0.55)",
      maxWidth: "700px",
      margin: "0 auto 48px",
      lineHeight: 1.7,
    },
    statsRow: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
      gap: "24px",
      maxWidth: "800px",
      margin: "0 auto",
    },
    statBox: {
      textAlign: "center",
    },
    statNumber: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "28px",
      fontWeight: 700,
      color: "#E8913A",
    },
    statLabel: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.55)",
      marginTop: "4px",
      letterSpacing: "1px",
    },
    tiersSection: {
      padding: "80px 24px",
    },
    tiersSectionTitle: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(28px, 4vw, 44px)",
      fontStyle: "italic",
      textAlign: "center",
      marginBottom: "16px",
    },
    tiersSectionSub: {
      textAlign: "center",
      color: "rgba(245,240,235,0.55)",
      maxWidth: "600px",
      margin: "0 auto 60px",
      fontSize: "16px",
      lineHeight: 1.7,
    },
    tiersGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "24px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    tierCard: (isExpanded, idx) => ({
      background: "#111111",
      border: `1px solid ${isExpanded ? "rgba(232,145,58,0.25)" : "rgba(245,240,235,0.06)"}`,
      borderRadius: "14px",
      padding: "32px 28px",
      cursor: "pointer",
      transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
      transform: isExpanded ? "scale(1)" : "scale(1)",
      boxShadow: isExpanded ? "0 8px 40px rgba(232,145,58,0.08)" : "none",
      position: "relative",
      overflow: "hidden",
    }),
    tierCardGlow: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "2px",
      background: "linear-gradient(90deg, transparent, #E8913A, transparent)",
      opacity: 0,
      transition: "opacity 0.3s ease",
    },
    tierIcon: {
      width: "48px",
      height: "48px",
      borderRadius: "12px",
      background: "rgba(232,145,58,0.08)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "20px",
    },
    tierName: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "24px",
      fontStyle: "italic",
      marginBottom: "8px",
    },
    tierTagline: {
      fontSize: "14px",
      color: "rgba(245,240,235,0.55)",
      marginBottom: "20px",
      lineHeight: 1.6,
    },
    tierPrice: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "28px",
      fontWeight: 700,
      color: "#E8913A",
      marginBottom: "4px",
    },
    tierPriceSub: {
      fontSize: "12px",
      color: "rgba(245,240,235,0.4)",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "24px",
    },
    tierMeta: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      marginBottom: "24px",
    },
    tierMetaItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "14px",
      color: "rgba(245,240,235,0.7)",
    },
    expandToggle: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      fontSize: "13px",
      fontWeight: 600,
      color: "#E8913A",
      textTransform: "uppercase",
      letterSpacing: "1.5px",
      padding: "12px 0 0",
      borderTop: "1px solid rgba(245,240,235,0.06)",
    },
    expandedContent: (isExpanded) => ({
      maxHeight: isExpanded ? "1200px" : "0",
      opacity: isExpanded ? 1 : 0,
      overflow: "hidden",
      transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
      marginTop: isExpanded ? "24px" : "0",
    }),
    deliverablesList: {
      listStyle: "none",
      padding: 0,
      margin: "16px 0",
    },
    deliverableItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      padding: "8px 0",
      fontSize: "14px",
      color: "rgba(245,240,235,0.7)",
      lineHeight: 1.5,
    },
    testimonialBox: {
      background: "rgba(232,145,58,0.04)",
      borderLeft: "3px solid #E8913A",
      borderRadius: "0 10px 10px 0",
      padding: "20px",
      margin: "20px 0",
    },
    testimonialQuote: {
      fontSize: "14px",
      fontStyle: "italic",
      color: "rgba(245,240,235,0.7)",
      lineHeight: 1.7,
      marginBottom: "12px",
    },
    testimonialName: {
      fontSize: "13px",
      fontWeight: 600,
      color: "#F5F0EB",
    },
    testimonialTag: {
      fontSize: "11px",
      color: "rgba(245,240,235,0.4)",
    },
    bestForSection: {
      marginTop: "16px",
    },
    bestForLabel: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "11px",
      letterSpacing: "3px",
      textTransform: "uppercase",
      color: "#E8913A",
      marginBottom: "8px",
    },
    bestForText: {
      fontSize: "14px",
      color: "rgba(245,240,235,0.55)",
      lineHeight: 1.6,
    },
    ctaButton: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: "100px",
      padding: "14px 32px",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "13px",
      fontWeight: 700,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
      marginTop: "20px",
    },
    processSection: {
      padding: "80px 24px",
      background:
        "radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.04) 0%, transparent 70%)",
    },
    processGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "32px",
      maxWidth: "1000px",
      margin: "0 auto",
    },
    processCard: {
      textAlign: "center",
      padding: "32px 24px",
    },
    processNumber: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "40px",
      fontWeight: 700,
      color: "rgba(232,145,58,0.2)",
      marginBottom: "16px",
    },
    processTitle: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "20px",
      fontStyle: "italic",
      marginBottom: "12px",
    },
    processDesc: {
      fontSize: "14px",
      color: "rgba(245,240,235,0.55)",
      lineHeight: 1.7,
    },
    whySection: {
      padding: "80px 24px",
    },
    whyGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "24px",
      maxWidth: "1000px",
      margin: "0 auto",
    },
    whyCard: {
      background: "#111111",
      border: "1px solid rgba(245,240,235,0.06)",
      borderRadius: "14px",
      padding: "28px 24px",
      transition: "all 0.3s ease",
    },
    whyTitle: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "18px",
      fontStyle: "italic",
      marginBottom: "10px",
    },
    whyText: {
      fontSize: "14px",
      color: "rgba(245,240,235,0.55)",
      lineHeight: 1.7,
    },
    partnersSection: {
      padding: "60px 24px",
      textAlign: "center",
      borderTop: "1px solid rgba(245,240,235,0.06)",
    },
    partnersGrid: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "32px",
      maxWidth: "800px",
      margin: "32px auto 0",
    },
    partnerBadge: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "12px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "rgba(245,240,235,0.35)",
      padding: "12px 20px",
      border: "1px solid rgba(245,240,235,0.08)",
      borderRadius: "100px",
    },
    ctaSection: {
      padding: "100px 24px",
      textAlign: "center",
      background:
        "radial-gradient(ellipse at 50% 50%, rgba(232,145,58,0.08) 0%, transparent 70%)",
    },
    ctaTitle: {
      fontFamily: "'Instrument Serif', Georgia, serif",
      fontSize: "clamp(28px, 4vw, 48px)",
      fontStyle: "italic",
      marginBottom: "20px",
    },
    ctaSubtitle: {
      fontSize: "16px",
      color: "rgba(245,240,235,0.55)",
      maxWidth: "600px",
      margin: "0 auto 40px",
      lineHeight: 1.7,
    },
    ctaButtonLarge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      background: "#E8913A",
      color: "#0A0A0A",
      border: "none",
      borderRadius: "100px",
      padding: "18px 44px",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "14px",
      fontWeight: 700,
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    revenueBar: {
      marginTop: "12px",
      padding: "10px 16px",
      background: "rgba(232,145,58,0.06)",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    revenueText: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "11px",
      color: "rgba(232,145,58,0.6)",
      letterSpacing: "1px",
    },
    animateIn: (visible, delay = 0) => ({
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(30px)",
      transition: `all 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
    }),
  };

  return (
    <div style={styles.page}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <section style={styles.hero} ref={registerRef("hero")}>
        <div style={styles.maxWidth}>
          <div style={styles.animateIn(isVisible("hero"), 0)}>
            <span style={styles.sectionLabel}>Workshop & Training Services</span>
            <h1 style={styles.heroTitle}>
              AI Training from Philadelphia's
              <br />
              Most Active Developer Community
            </h1>
            <p style={styles.heroSubtitle}>
              From two-hour intros to multi-week government-funded programs,
              Code & Coffee Philadelphia delivers hands-on AI development training
              backed by 3,500+ members, direct partnerships with Google and Anthropic,
              and 204+ events. We build the workforce your organization needs.
            </p>
          </div>

          <div
            style={{
              ...styles.statsRow,
              ...styles.animateIn(isVisible("hero"), 300),
            }}
          >
            {STATS.map((stat) => (
              <div key={stat.label} style={styles.statBox}>
                <div style={styles.statNumber}>{stat.number}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Tiers */}
      <section style={styles.tiersSection} ref={registerRef("tiers")}>
        <div style={styles.maxWidth}>
          <div style={styles.animateIn(isVisible("tiers"), 0)}>
            <div style={{ textAlign: "center" }}>
              <span style={styles.sectionLabel}>Service Tiers</span>
            </div>
            <h2 style={styles.tiersSectionTitle}>
              Four Tiers. One Mission.
            </h2>
            <p style={styles.tiersSectionSub}>
              Whether you are a startup team of five or a government workforce
              board, we have a program built for your needs and budget.
            </p>
          </div>

          <div style={styles.tiersGrid}>
            {TIERS.map((tier, idx) => {
              const isExpanded = expandedTier === tier.id;
              const IconComponent = tier.icon;
              return (
                <div
                  key={tier.id}
                  style={{
                    ...styles.tierCard(isExpanded, idx),
                    ...styles.animateIn(isVisible("tiers"), 150 * idx),
                  }}
                  onClick={() =>
                    setExpandedTier(isExpanded ? null : tier.id)
                  }
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                    e.currentTarget.querySelector(".tier-glow").style.opacity = "1";
                  }}
                  onMouseLeave={(e) => {
                    if (!isExpanded)
                      e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                    e.currentTarget.querySelector(".tier-glow").style.opacity = isExpanded ? "1" : "0";
                  }}
                >
                  <div
                    className="tier-glow"
                    style={{
                      ...styles.tierCardGlow,
                      opacity: isExpanded ? 1 : 0,
                    }}
                  />

                  <div style={styles.tierIcon}>
                    <IconComponent size={22} color="#E8913A" />
                  </div>

                  <div style={styles.tierName}>{tier.name}</div>
                  <div style={styles.tierTagline}>{tier.tagline}</div>

                  <div style={styles.tierPrice}>{tier.price}</div>
                  <div style={styles.tierPriceSub}>{tier.priceSub}</div>

                  <div style={styles.tierMeta}>
                    <div style={styles.tierMetaItem}>
                      <Clock size={14} color="#E8913A" />
                      {tier.duration}
                    </div>
                    <div style={styles.tierMetaItem}>
                      <Users size={14} color="#E8913A" />
                      {tier.groupSize}
                    </div>
                  </div>

                  <div style={styles.expandToggle}>
                    {isExpanded ? "Less Details" : "View Details"}
                    <ChevronDown
                      size={14}
                      style={{
                        transform: isExpanded
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                      }}
                    />
                  </div>

                  <div style={styles.expandedContent(isExpanded)}>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "rgba(245,240,235,0.7)",
                        lineHeight: 1.7,
                        marginBottom: "20px",
                      }}
                    >
                      {tier.description}
                    </p>

                    <div style={styles.bestForLabel}>Deliverables</div>
                    <ul style={styles.deliverablesList}>
                      {tier.deliverables.map((d, i) => (
                        <li key={i} style={styles.deliverableItem}>
                          <CheckCircle
                            size={14}
                            color="#E8913A"
                            style={{ marginTop: "3px", flexShrink: 0 }}
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <div style={styles.bestForSection}>
                      <div style={styles.bestForLabel}>Best For</div>
                      <div style={styles.bestForText}>{tier.bestFor}</div>
                    </div>

                    <div style={styles.testimonialBox}>
                      <div style={styles.testimonialQuote}>
                        "{tier.testimonial.quote}"
                      </div>
                      <div style={styles.testimonialName}>
                        {tier.testimonial.name}
                      </div>
                      <div style={styles.testimonialTag}>
                        {tier.testimonial.tag}
                      </div>
                    </div>

                    <button
                      style={styles.ctaButton}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#C4722C";
                        e.currentTarget.style.transform = "scale(1.02)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#E8913A";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Request This Workshop
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={styles.processSection} ref={registerRef("process")}>
        <div style={styles.maxWidth}>
          <div style={{ textAlign: "center", ...styles.animateIn(isVisible("process"), 0) }}>
            <span style={styles.sectionLabel}>How It Works</span>
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(28px, 4vw, 44px)",
                fontStyle: "italic",
                marginBottom: "60px",
              }}
            >
              From Inquiry to Impact
            </h2>
          </div>

          <div style={styles.processGrid}>
            {[
              {
                num: "01",
                title: "Discovery Call",
                desc: "We learn your team's tech stack, skill levels, and goals. 30-minute call, no obligation.",
              },
              {
                num: "02",
                title: "Custom Curriculum",
                desc: "Our instructors design a program tailored to your team, using real-world AI tools and your actual codebase.",
              },
              {
                num: "03",
                title: "Hands-On Delivery",
                desc: "Interactive, project-based sessions at your office or our partner venues in Philadelphia. Every participant ships code.",
              },
              {
                num: "04",
                title: "Measurable Outcomes",
                desc: "Post-program assessment, ROI report, and ongoing community access. We track what matters: skills gained, velocity improved.",
              },
            ].map((step, idx) => (
              <div
                key={step.num}
                style={{
                  ...styles.processCard,
                  ...styles.animateIn(isVisible("process"), 150 * idx),
                  borderRadius: "14px",
                  transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(232,145,58,0.04)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={styles.processNumber}>{step.num}</div>
                <div style={styles.processTitle}>{step.title}</div>
                <div style={styles.processDesc}>{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Code & Coffee */}
      <section style={styles.whySection} ref={registerRef("why")}>
        <div style={styles.maxWidth}>
          <div style={{ textAlign: "center", ...styles.animateIn(isVisible("why"), 0) }}>
            <span style={styles.sectionLabel}>Why Code & Coffee</span>
            <h2
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(28px, 4vw, 44px)",
                fontStyle: "italic",
                marginBottom: "60px",
              }}
            >
              Not a Generic Training Vendor
            </h2>
          </div>

          <div style={styles.whyGrid}>
            {[
              {
                title: "Practitioners, Not Lecturers",
                text: "Our instructors build with AI tools daily. Led by engineers from Google, a16z-backed startups, and Anthropic-partnered programs. We teach what we ship.",
              },
              {
                title: "Community-Backed",
                text: "Your team does not just get a workshop. They get access to 3,500+ developers, weekly coding sessions, AI paper discussions, and an active Discord of builders.",
              },
              {
                title: "AI-Forward",
                text: "The only training provider in Philadelphia with direct partnerships with both Anthropic and Google for AI programming. Claude Code Saturdays. Gemini CLI Workshops. Real tools, real skills.",
              },
              {
                title: "Philadelphia-Rooted",
                text: "We know this ecosystem. $92 billion in tech value, 235,000+ positions, and the relationships to connect your team to the right people. Featured in Technical.ly, TechTimes, and IBTimes.",
              },
              {
                title: "CRA & WIOA Aligned",
                text: "For banks and government agencies: our programs qualify for CRA community development investment and WIOA Individual Training Account funding. We handle the compliance documentation.",
              },
              {
                title: "Outcomes-Driven",
                text: "We track employment placements, skill gains, and team velocity improvements. Our members have landed roles at fast-growing startups, launched companies, and transformed their careers.",
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                style={{
                  ...styles.whyCard,
                  ...styles.animateIn(isVisible("why"), 100 * idx),
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(232,145,58,0.25)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(245,240,235,0.06)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={styles.whyTitle}>{item.title}</div>
                <div style={styles.whyText}>{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section style={styles.partnersSection} ref={registerRef("partners")}>
        <div style={styles.maxWidth}>
          <span style={styles.sectionLabel}>Trusted By</span>
          <div style={styles.partnersGrid}>
            {PARTNER_LOGOS.map((name) => (
              <div key={name} style={styles.partnerBadge}>
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={styles.ctaSection} ref={registerRef("cta")}>
        <div style={styles.maxWidth}>
          <div style={styles.animateIn(isVisible("cta"), 0)}>
            <span style={styles.sectionLabel}>Get Started</span>
            <h2 style={styles.ctaTitle}>
              Ready to Build AI Capability
              <br />
              Inside Your Organization?
            </h2>
            <p style={styles.ctaSubtitle}>
              Book a free 30-minute discovery call. We will assess your team's
              tech stack, match you to the right program tier, and design a
              custom curriculum that delivers measurable results.
            </p>
            <button
              style={styles.ctaButtonLarge}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#C4722C";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#E8913A";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              Schedule a Discovery Call
              <ArrowRight size={16} />
            </button>
          </div>
          <div
            style={{
              marginTop: "60px",
              fontSize: "13px",
              color: "rgba(245,240,235,0.3)",
              lineHeight: 1.8,
            }}
          >
            <div>
              Code & Coffee Philadelphia | Fiscally sponsored by The Hack
              Foundation, 501(c)(3) EIN 81-2908499
            </div>
            <div style={{ marginTop: "4px" }}>
              codephiladelphia.com | meetup.com/code-coffee-philly |
              @philly_codes
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
