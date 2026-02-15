import React, { useState, useEffect, useRef } from 'react';
import { Search, ChevronRight, ExternalLink, FileText, Code, BookOpen, Target, Briefcase, GraduationCap, BarChart3, Users, Building2, Newspaper, Award, DollarSign, Shield, Layers, Zap, ArrowRight, CheckCircle2, Clock, TrendingUp, Star, Coffee, MapPin, Calendar } from 'lucide-react';

const C = {
  bg: '#0A0A0A', bgCard: '#111111', bgHover: '#1a1a1a',
  text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)', textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A', accentDark: '#C4722C', accentGlow: 'rgba(232,145,58,0.08)',
  border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
  success: '#4CAF50', warning: '#FF9800', error: '#F44336',
};

const PHASES = [
  {
    id: 'all', label: 'All', icon: Layers, color: C.accent,
  },
  {
    id: 'phase1', label: 'Interactive Artifacts', icon: Code, color: '#6C63FF',
    desc: '20 React dashboards & tools', files: 20, size: '824KB',
  },
  {
    id: 'phase2', label: 'Operations', icon: Target, color: '#00BCD4',
    desc: '10 operational tools', files: 10, size: '408KB',
  },
  {
    id: 'phase3', label: 'Documents', icon: FileText, color: '#66BB6A',
    desc: '20 professional documents', files: 20, size: '616KB',
  },
  {
    id: 'phase4', label: 'Grant Readiness', icon: Award, color: '#FF7043',
    desc: '10 grant preparation tools', files: 10, size: '408KB',
  },
  {
    id: 'phase5', label: 'Workshops', icon: GraduationCap, color: '#AB47BC',
    desc: '20 workshop packages (120 files)', files: 120, size: '1.7MB',
  },
  {
    id: 'phase6', label: 'Strategies', icon: Briefcase, color: '#FDD835',
    desc: '5 grant strategy playbooks', files: 5, size: '164KB',
  },
];

const ARTIFACTS = [
  // Phase 1
  { id: 1, phase: 'phase1', name: 'Sponsorship Prospectus', file: '01-sponsorship-prospectus.jsx', icon: DollarSign, tags: ['sponsor', 'revenue'], journey: 'sponsor' },
  { id: 2, phase: 'phase1', name: 'Sponsor ROI Calculator', file: '02-roi-calculator.jsx', icon: BarChart3, tags: ['sponsor', 'calculator'], journey: 'sponsor' },
  { id: 3, phase: 'phase1', name: 'Sponsor Fulfillment Dashboard', file: '03-fulfillment-dashboard.jsx', icon: CheckCircle2, tags: ['sponsor', 'tracking'], journey: 'sponsor' },
  { id: 4, phase: 'phase1', name: 'CRA Bank Partnership Pitch', file: '04-cra-bank-pitch.jsx', icon: Building2, tags: ['cra', 'bank', 'sponsor'], journey: 'sponsor' },
  { id: 5, phase: 'phase1', name: 'Venue Partnership Pitch', file: '05-venue-pitch.jsx', icon: MapPin, tags: ['venue', 'partner'], journey: 'sponsor' },
  { id: 6, phase: 'phase1', name: 'Event Execution Portfolio', file: '06-event-portfolio.jsx', icon: Calendar, tags: ['events', 'media'], journey: 'media' },
  { id: 7, phase: 'phase1', name: 'Live Community Metrics', file: '07-community-dashboard.jsx', icon: Users, tags: ['metrics', 'community'], journey: 'member' },
  { id: 8, phase: 'phase1', name: 'Career Outcomes Tracker', file: '08-career-outcomes.jsx', icon: TrendingUp, tags: ['careers', 'impact'], journey: 'member' },
  { id: 9, phase: 'phase1', name: 'Economic Impact Calculator', file: '09-economic-impact.jsx', icon: DollarSign, tags: ['impact', 'calculator'], journey: 'member' },
  { id: 10, phase: 'phase1', name: 'Annual Impact Report', file: '10-annual-impact-report.jsx', icon: FileText, tags: ['impact', 'report'], journey: 'member' },
  { id: 11, phase: 'phase1', name: 'Workshop & Training Services', file: '11-workshop-services.jsx', icon: GraduationCap, tags: ['workshop', 'revenue'], journey: 'workshop' },
  { id: 12, phase: 'phase1', name: 'Gov Training Provider Profile', file: '12-gov-training-profile.jsx', icon: Shield, tags: ['government', 'wioa'], journey: 'government' },
  { id: 13, phase: 'phase1', name: 'Member Journey Map', file: '13-member-journey.jsx', icon: ArrowRight, tags: ['member', 'journey'], journey: 'member' },
  { id: 14, phase: 'phase1', name: 'Event Calendar Hub', file: '14-event-calendar.jsx', icon: Calendar, tags: ['events', 'community'], journey: 'member' },
  { id: 15, phase: 'phase1', name: 'Employer Talent Pipeline', file: '15-employer-pipeline.jsx', icon: Briefcase, tags: ['employer', 'talent'], journey: 'employer' },
  { id: 16, phase: 'phase1', name: 'Startup Ecosystem Tracker', file: '16-startup-tracker.jsx', icon: Zap, tags: ['startup', 'ecosystem'], journey: 'employer' },
  { id: 17, phase: 'phase1', name: 'Press & Media Kit', file: '17-media-kit.jsx', icon: Newspaper, tags: ['media', 'press'], journey: 'media' },
  { id: 18, phase: 'phase1', name: 'Philadelphia Tech Pulse', file: '18-tech-pulse.jsx', icon: TrendingUp, tags: ['tech', 'market'], journey: 'employer' },
  { id: 19, phase: 'phase1', name: 'Event Report Generator', file: '19-event-report-generator.jsx', icon: FileText, tags: ['events', 'report'], journey: 'media' },
  { id: 20, phase: 'phase1', name: 'Newsletter Archive', file: '20-newsletter-archive.jsx', icon: Newspaper, tags: ['media', 'content'], journey: 'media' },
  // Phase 2
  { id: 21, phase: 'phase2', name: 'Member Onboarding Flow', file: '21-member-onboarding.jsx', icon: Users, tags: ['member', 'onboard'], journey: 'member' },
  { id: 22, phase: 'phase2', name: 'Event Planning Checklist', file: '22-event-checklist.jsx', icon: CheckCircle2, tags: ['events', 'ops'], journey: 'member' },
  { id: 23, phase: 'phase2', name: 'Sponsor Outreach Tracker', file: '23-sponsor-tracker.jsx', icon: Target, tags: ['sponsor', 'pipeline'], journey: 'sponsor' },
  { id: 24, phase: 'phase2', name: 'Volunteer Organizer Dashboard', file: '24-volunteer-dashboard.jsx', icon: Users, tags: ['volunteer', 'ops'], journey: 'member' },
  { id: 25, phase: 'phase2', name: 'Community Health Metrics', file: '25-community-health.jsx', icon: BarChart3, tags: ['metrics', 'health'], journey: 'member' },
  { id: 26, phase: 'phase2', name: 'Workshop Launch Template', file: '26-workshop-launcher.jsx', icon: Zap, tags: ['workshop', 'launch'], journey: 'workshop' },
  { id: 27, phase: 'phase2', name: 'Partnership Proposal Generator', file: '27-proposal-generator.jsx', icon: FileText, tags: ['partner', 'proposal'], journey: 'sponsor' },
  { id: 28, phase: 'phase2', name: 'Budget & Revenue Tracker', file: '28-budget-tracker.jsx', icon: DollarSign, tags: ['budget', 'finance'], journey: 'sponsor' },
  { id: 29, phase: 'phase2', name: 'Content Calendar', file: '29-content-calendar.jsx', icon: Calendar, tags: ['content', 'media'], journey: 'media' },
  { id: 30, phase: 'phase2', name: 'Impact Data Collection Form', file: '30-impact-form.jsx', icon: FileText, tags: ['data', 'impact'], journey: 'member' },
  // Phase 3
  { id: 31, phase: 'phase3', name: 'Corporate Sponsorship Prospectus', file: '31-corporate-sponsorship-prospectus.md', icon: DollarSign, tags: ['sponsor', 'document'], journey: 'sponsor' },
  { id: 32, phase: 'phase3', name: 'CRA Partnership Proposal', file: '32-cra-partnership-proposal.md', icon: Building2, tags: ['cra', 'bank'], journey: 'sponsor' },
  { id: 33, phase: 'phase3', name: 'Venue Partnership Agreement', file: '33-venue-partnership-agreement.md', icon: MapPin, tags: ['venue', 'legal'], journey: 'sponsor' },
  { id: 34, phase: 'phase3', name: 'Sponsor Fulfillment Report', file: '34-sponsor-fulfillment-report.md', icon: CheckCircle2, tags: ['sponsor', 'report'], journey: 'sponsor' },
  { id: 35, phase: 'phase3', name: 'Speaker & Workshop Brief', file: '35-speaker-workshop-brief.md', icon: GraduationCap, tags: ['speaker', 'workshop'], journey: 'workshop' },
  { id: 36, phase: 'phase3', name: 'Government Capability Statement', file: '36-government-capability-statement.md', icon: Shield, tags: ['government', 'capability'], journey: 'government' },
  { id: 37, phase: 'phase3', name: 'WIOA Training Program', file: '37-wioa-training-program.md', icon: GraduationCap, tags: ['wioa', 'training'], journey: 'government' },
  { id: 38, phase: 'phase3', name: 'University Partnership Brief', file: '38-university-partnership-brief.md', icon: Building2, tags: ['university', 'partner'], journey: 'employer' },
  { id: 39, phase: 'phase3', name: 'Nonprofit Formation Package', file: '39-nonprofit-formation-package.md', icon: FileText, tags: ['nonprofit', '501c3'], journey: 'government' },
  { id: 40, phase: 'phase3', name: 'Philadelphia Works Proposal', file: '40-philadelphia-works-proposal.md', icon: Briefcase, tags: ['philaworks', 'workforce'], journey: 'government' },
  { id: 41, phase: 'phase3', name: 'Social Return on Investment', file: '41-sroi-report.md', icon: TrendingUp, tags: ['sroi', 'impact'], journey: 'member' },
  { id: 42, phase: 'phase3', name: 'Annual Report 2025-2026', file: '42-annual-report.md', icon: FileText, tags: ['annual', 'report'], journey: 'media' },
  { id: 43, phase: 'phase3', name: 'Community Impact Assessment', file: '43-community-impact-assessment.md', icon: Users, tags: ['impact', 'community'], journey: 'member' },
  { id: 44, phase: 'phase3', name: 'Financial Transparency Report', file: '44-financial-transparency-report.md', icon: DollarSign, tags: ['finance', 'transparency'], journey: 'sponsor' },
  { id: 45, phase: 'phase3', name: 'Diversity & Inclusion Report', file: '45-diversity-inclusion-report.md', icon: Users, tags: ['dei', 'report'], journey: 'member' },
  { id: 46, phase: 'phase3', name: 'Member Onboarding Guide', file: '46-member-onboarding-guide.md', icon: Users, tags: ['member', 'guide'], journey: 'member' },
  { id: 47, phase: 'phase3', name: 'Organizer Handbook', file: '47-organizer-handbook.md', icon: BookOpen, tags: ['organizer', 'handbook'], journey: 'member' },
  { id: 48, phase: 'phase3', name: 'Philly Tech Ecosystem Report', file: '48-philly-tech-ecosystem-report.md', icon: TrendingUp, tags: ['tech', 'ecosystem'], journey: 'employer' },
  { id: 49, phase: 'phase3', name: 'AI Workshop Curriculum', file: '49-ai-workshop-curriculum.md', icon: GraduationCap, tags: ['ai', 'curriculum'], journey: 'workshop' },
  { id: 50, phase: 'phase3', name: 'Strategic Plan 2026-2028', file: '50-strategic-plan-2026-2028.md', icon: Target, tags: ['strategy', 'plan'], journey: 'government' },
  // Phase 4
  { id: 51, phase: 'phase4', name: 'Grant Readiness Scorecard', file: '51-grant-scorecard.jsx', icon: Award, tags: ['grant', 'readiness'], journey: 'government' },
  { id: 52, phase: 'phase4', name: 'Interactive Capability Statement', file: '52-capability-statement.jsx', icon: Shield, tags: ['capability', 'government'], journey: 'government' },
  { id: 53, phase: 'phase4', name: 'WIOA Outcomes Dashboard', file: '53-wioa-dashboard.jsx', icon: BarChart3, tags: ['wioa', 'outcomes'], journey: 'government' },
  { id: 54, phase: 'phase4', name: 'Logic Model Visualizer', file: '54-logic-model.jsx', icon: Layers, tags: ['logic', 'model'], journey: 'government' },
  { id: 55, phase: 'phase4', name: 'Budget Justification Calculator', file: '55-budget-calculator.jsx', icon: DollarSign, tags: ['budget', 'grant'], journey: 'government' },
  { id: 56, phase: 'phase4', name: 'LMI Census Tract Map', file: '56-lmi-map.jsx', icon: MapPin, tags: ['lmi', 'cra', 'map'], journey: 'sponsor' },
  { id: 57, phase: 'phase4', name: 'Program Evaluation Framework', file: '57-evaluation-framework.jsx', icon: Target, tags: ['evaluation', 'program'], journey: 'government' },
  { id: 58, phase: 'phase4', name: 'Letters of Support Builder', file: '58-support-letters.jsx', icon: FileText, tags: ['support', 'letters'], journey: 'government' },
  { id: 59, phase: 'phase4', name: 'Compliance Registration Tracker', file: '59-compliance-tracker.jsx', icon: Shield, tags: ['compliance', 'registration'], journey: 'government' },
  { id: 60, phase: 'phase4', name: 'Grant Application Timeline', file: '60-grant-timeline.jsx', icon: Clock, tags: ['grant', 'timeline'], journey: 'government' },
  // Phase 5 workshops
  { id: 'w1', phase: 'phase5', name: 'Claude Code Zero to Hero', file: '01-claude-code-zero-to-hero/', icon: Code, tags: ['claude', 'beginner'], audience: 'Member', fileCount: 6 },
  { id: 'w2', phase: 'phase5', name: 'AI Pair Programming Night', file: '02-ai-pair-programming/', icon: Code, tags: ['ai', 'pairing'], audience: 'Member', fileCount: 6 },
  { id: 'w3', phase: 'phase5', name: 'Build Your Startup MVP', file: '03-startup-mvp/', icon: Zap, tags: ['startup', 'mvp'], audience: 'Member', fileCount: 6 },
  { id: 'w4', phase: 'phase5', name: 'OpenClaw: Personal AI Agent', file: '04-openclaw-agent/', icon: Zap, tags: ['agent', 'ai'], audience: 'Member', fileCount: 6 },
  { id: 'w5', phase: 'phase5', name: 'Claude Cowork: Non-Coding', file: '05-claude-cowork/', icon: Briefcase, tags: ['claude', 'automation'], audience: 'Member', fileCount: 6 },
  { id: 'w6', phase: 'phase5', name: 'AI-Powered Team Productivity', file: '06-ai-team-productivity/', icon: Users, tags: ['team', 'productivity'], audience: 'Corporate', fileCount: 6 },
  { id: 'w7', phase: 'phase5', name: 'AI for Sales & Marketing', file: '07-ai-sales-marketing/', icon: TrendingUp, tags: ['sales', 'marketing'], audience: 'Corporate', fileCount: 6 },
  { id: 'w8', phase: 'phase5', name: 'AI for Finance & Operations', file: '08-ai-finance-ops/', icon: DollarSign, tags: ['finance', 'ops'], audience: 'Corporate', fileCount: 6 },
  { id: 'w9', phase: 'phase5', name: 'Executive AI Strategy Briefing', file: '09-executive-ai-strategy/', icon: Briefcase, tags: ['executive', 'strategy'], audience: 'Corporate', fileCount: 6 },
  { id: 'w10', phase: 'phase5', name: 'Custom AI Workflow Sprint', file: '10-ai-workflow-sprint/', icon: Zap, tags: ['workflow', 'sprint'], audience: 'Corporate', fileCount: 6 },
  { id: 'w11', phase: 'phase5', name: 'AI for Government Efficiency', file: '11-ai-gov-efficiency/', icon: Shield, tags: ['government', 'efficiency'], audience: 'Government', fileCount: 6 },
  { id: 'w12', phase: 'phase5', name: 'AI-Powered Grant Writing', file: '12-ai-grant-writing/', icon: Award, tags: ['grant', 'writing'], audience: 'Government', fileCount: 6 },
  { id: 'w13', phase: 'phase5', name: 'Nonprofit Digital Transform', file: '13-nonprofit-digital-transform/', icon: Building2, tags: ['nonprofit', 'digital'], audience: 'Government', fileCount: 6 },
  { id: 'w14', phase: 'phase5', name: 'AI for Workforce Dev Pros', file: '14-ai-workforce-dev/', icon: GraduationCap, tags: ['workforce', 'development'], audience: 'Government', fileCount: 6 },
  { id: 'w15', phase: 'phase5', name: 'AI Policy & Ethics for Gov', file: '15-ai-policy-ethics/', icon: Shield, tags: ['policy', 'ethics'], audience: 'Government', fileCount: 6 },
  { id: 'w16', phase: 'phase5', name: 'AI Due Diligence for Investors', file: '16-ai-due-diligence/', icon: Target, tags: ['investor', 'diligence'], audience: 'VC/Advanced', fileCount: 6 },
  { id: 'w17', phase: 'phase5', name: 'Building with AI Agents', file: '17-building-ai-agents/', icon: Zap, tags: ['agents', 'advanced'], audience: 'VC/Advanced', fileCount: 6 },
  { id: 'w18', phase: 'phase5', name: 'AI for Startup Fundraising', file: '18-ai-startup-fundraising/', icon: DollarSign, tags: ['fundraising', 'startup'], audience: 'VC/Advanced', fileCount: 6 },
  { id: 'w19', phase: 'phase5', name: 'AI for Research & Academic', file: '19-ai-research-writing/', icon: BookOpen, tags: ['research', 'academic'], audience: 'VC/Advanced', fileCount: 6 },
  { id: 'w20', phase: 'phase5', name: 'AI Hackathon Sprint', file: '20-ai-hackathon-sprint/', icon: Zap, tags: ['hackathon', 'sprint'], audience: 'VC/Advanced', fileCount: 6 },
  // Phase 6
  { id: 81, phase: 'phase6', name: 'ETPL Registration Fast-Track', file: '81-etpl-strategy.md', icon: Shield, tags: ['etpl', 'registration'], journey: 'government' },
  { id: 82, phase: 'phase6', name: 'WIOA Partnership Strategy', file: '82-wioa-strategy.md', icon: GraduationCap, tags: ['wioa', 'partnership'], journey: 'government' },
  { id: 83, phase: 'phase6', name: 'CRA Bank Partnership Pipeline', file: '83-cra-strategy.md', icon: Building2, tags: ['cra', 'bank', 'pipeline'], journey: 'sponsor' },
  { id: 84, phase: 'phase6', name: 'Foundation & Corporate Giving', file: '84-foundation-strategy.md', icon: Award, tags: ['foundation', 'giving'], journey: 'sponsor' },
  { id: 85, phase: 'phase6', name: 'Federal Grant Navigation', file: '85-federal-strategy.md', icon: Shield, tags: ['federal', 'grants'], journey: 'government' },
];

const JOURNEYS = [
  { id: 'sponsor', label: 'Sponsor', color: '#6C63FF', path: [1,2,3,34,4,32,56,83] },
  { id: 'government', label: 'Government', color: '#FF7043', path: [51,59,36,52,53,37,40,54,55,60,82] },
  { id: 'member', label: 'Member', color: '#00BCD4', path: [21,13,14,8,30,25,10,41] },
  { id: 'workshop', label: 'Workshop', color: '#AB47BC', path: [11,26,35,49] },
  { id: 'employer', label: 'Employer', color: '#66BB6A', path: [15,16,18,48] },
  { id: 'media', label: 'Media', color: '#FDD835', path: [17,6,42,20] },
];

const STATS = [
  { label: 'Total Files', value: '194', icon: FileText },
  { label: 'Total Size', value: '4.3MB', icon: Layers },
  { label: 'JSX Artifacts', value: '80', icon: Code },
  { label: 'Documents', value: '111', icon: BookOpen },
  { label: 'Workshops', value: '20', icon: GraduationCap },
  { label: 'Revenue Paths', value: '$2M+', icon: DollarSign },
];

export default function MissionControl() {
  const [activePhase, setActivePhase] = useState('all');
  const [search, setSearch] = useState('');
  const [activeJourney, setActiveJourney] = useState(null);
  const [selectedArtifact, setSelectedArtifact] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [visibleCards, setVisibleCards] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => new Set([...prev, entry.target.dataset.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    return () => observerRef.current?.disconnect();
  }, []);

  const cardRef = (el) => {
    if (el && observerRef.current) observerRef.current.observe(el);
  };

  const filtered = ARTIFACTS.filter(a => {
    if (activePhase !== 'all' && a.phase !== activePhase) return false;
    if (activeJourney && a.journey !== activeJourney) return false;
    if (search) {
      const s = search.toLowerCase();
      return a.name.toLowerCase().includes(s) || a.tags.some(t => t.includes(s)) || String(a.id).includes(s);
    }
    return true;
  });

  const phaseColor = (phase) => PHASES.find(p => p.id === phase)?.color || C.accent;

  return (
    <div style={{
      minHeight: '100vh', background: C.bg, color: C.text,
      fontFamily: "'DM Sans', sans-serif",
      position: 'relative', overflow: 'hidden',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

      {/* Animated background gradient */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '600px', pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% -20%, rgba(232,145,58,0.12) 0%, transparent 70%)',
        animation: 'pulse 8s ease-in-out infinite',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: 48,
          opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(-20px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16 }}>
            <Coffee size={28} color={C.accent} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 6, textTransform: 'uppercase', color: C.accent }}>
              Mission Control
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 400, fontStyle: 'italic', margin: '0 0 12px 0', lineHeight: 1.1,
          }}>
            Code & Coffee Philadelphia
          </h1>
          <p style={{ fontSize: 16, color: C.textMuted, maxWidth: 600, margin: '0 auto 8px' }}>
            Infrastructure for the #1 community-driven tech nonprofit in the United States
          </p>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint }}>
            85+ artifacts &middot; 194 files &middot; 4.3MB &middot; February 2026
          </p>
        </div>

        {/* Stats Bar */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: 12, marginBottom: 40,
          opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}>
          {STATS.map((stat, i) => (
            <div key={i} style={{
              background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
              padding: '16px 12px', textAlign: 'center',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <stat.icon size={18} color={C.accent} style={{ marginBottom: 6 }} />
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700 }}>{stat.value}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', color: C.textMuted, marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Strategic Journeys */}
        <div style={{
          background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
          padding: 24, marginBottom: 32,
          opacity: mounted ? 1 : 0, transition: 'all 0.8s ease 0.3s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <ArrowRight size={16} color={C.accent} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: C.accent }}>
              Strategic Journey Paths
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {JOURNEYS.map(j => (
              <button key={j.id} onClick={() => setActiveJourney(activeJourney === j.id ? null : j.id)}
                style={{
                  padding: '8px 16px', borderRadius: 100, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  border: `1px solid ${activeJourney === j.id ? j.color : C.border}`,
                  background: activeJourney === j.id ? `${j.color}20` : 'transparent',
                  color: activeJourney === j.id ? j.color : C.textMuted,
                  fontFamily: "'DM Sans', sans-serif",
                  transition: 'all 0.25s ease',
                }}
              >
                {j.label} Journey ({j.path.length} artifacts)
              </button>
            ))}
          </div>
          {activeJourney && (
            <div style={{
              marginTop: 16, padding: 16, background: 'rgba(245,240,235,0.02)', borderRadius: 10,
              animation: 'slideDown 0.3s ease',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                {JOURNEYS.find(j => j.id === activeJourney)?.path.map((id, i, arr) => {
                  const art = ARTIFACTS.find(a => a.id === id);
                  if (!art) return null;
                  return (
                    <React.Fragment key={id}>
                      <span
                        onClick={() => setSelectedArtifact(art)}
                        style={{
                          padding: '4px 10px', borderRadius: 8, fontSize: 11, cursor: 'pointer',
                          background: `${JOURNEYS.find(j => j.id === activeJourney)?.color}15`,
                          border: `1px solid ${JOURNEYS.find(j => j.id === activeJourney)?.color}40`,
                          color: JOURNEYS.find(j => j.id === activeJourney)?.color,
                          fontFamily: "'Space Mono', monospace", fontWeight: 700,
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        #{id}
                      </span>
                      {i < arr.length - 1 && <ChevronRight size={14} color={C.textFaint} />}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Search + Phase Filter */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{
            flex: '1 1 280px', display: 'flex', alignItems: 'center', gap: 10,
            background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 100,
            padding: '10px 18px', transition: 'border-color 0.2s',
          }}>
            <Search size={16} color={C.textMuted} />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search artifacts, tags, IDs..."
              style={{
                background: 'transparent', border: 'none', outline: 'none',
                color: C.text, fontSize: 14, fontFamily: "'DM Sans', sans-serif", width: '100%',
              }}
            />
            {search && (
              <span onClick={() => setSearch('')} style={{ cursor: 'pointer', color: C.textMuted, fontSize: 18, lineHeight: 1 }}>&times;</span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PHASES.map(p => (
              <button key={p.id} onClick={() => { setActivePhase(p.id); setActiveJourney(null); }}
                style={{
                  padding: '8px 14px', borderRadius: 100, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  border: `1px solid ${activePhase === p.id ? p.color : C.border}`,
                  background: activePhase === p.id ? `${p.color}18` : 'transparent',
                  color: activePhase === p.id ? p.color : C.textMuted,
                  fontFamily: "'DM Sans', sans-serif",
                  transition: 'all 0.25s ease',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}
              >
                <p.icon size={14} />
                <span style={{ display: p.id === 'all' ? 'inline' : undefined }}>{p.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div style={{ marginBottom: 16, fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint }}>
          {filtered.length} artifact{filtered.length !== 1 ? 's' : ''} {search && `matching "${search}"`} {activeJourney && `in ${activeJourney} journey`}
        </div>

        {/* Artifact Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14, marginBottom: 40 }}>
          {filtered.map((art, i) => {
            const isVisible = visibleCards.has(String(art.id));
            const isWorkshop = art.phase === 'phase5';
            const isSelected = selectedArtifact?.id === art.id;
            return (
              <div
                key={art.id}
                ref={cardRef}
                data-id={art.id}
                onClick={() => setSelectedArtifact(isSelected ? null : art)}
                style={{
                  background: isSelected ? 'rgba(232,145,58,0.06)' : C.bgCard,
                  border: `1px solid ${isSelected ? C.borderHover : C.border}`,
                  borderRadius: 14, padding: 20, cursor: 'pointer',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
                  transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${(i % 12) * 0.04}s`,
                }}
                onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.transform = 'translateY(-3px)'; }}}
                onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)'; }}}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: `${phaseColor(art.phase)}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <art.icon size={18} color={phaseColor(art.phase)} />
                  </div>
                  <span style={{
                    fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 700,
                    color: phaseColor(art.phase), background: `${phaseColor(art.phase)}12`,
                    padding: '3px 8px', borderRadius: 6,
                  }}>
                    {typeof art.id === 'number' ? `#${art.id}` : art.id.toUpperCase()}
                  </span>
                </div>
                <h3 style={{
                  fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 17,
                  fontWeight: 400, fontStyle: 'italic', margin: '0 0 6px 0', lineHeight: 1.3,
                }}>
                  {art.name}
                </h3>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, margin: '0 0 10px 0', wordBreak: 'break-all' }}>
                  {art.file}
                </p>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  {isWorkshop && (
                    <span style={{
                      fontSize: 9, padding: '2px 8px', borderRadius: 4,
                      background: `${phaseColor(art.phase)}15`, color: phaseColor(art.phase),
                      fontFamily: "'Space Mono', monospace", fontWeight: 700,
                    }}>
                      {art.audience} &middot; 6 files
                    </span>
                  )}
                  {art.tags.slice(0, 3).map(tag => (
                    <span key={tag} style={{
                      fontSize: 9, padding: '2px 8px', borderRadius: 4,
                      background: 'rgba(245,240,235,0.04)', color: C.textMuted,
                      fontFamily: "'Space Mono', monospace",
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                {isSelected && (
                  <div style={{
                    marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.border}`,
                    animation: 'slideDown 0.3s ease',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: C.textMuted }}>
                        {PHASES.find(p => p.id === art.phase)?.label}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={14} color={C.success} />
                        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.success, fontWeight: 700 }}>COMPLETE</span>
                      </div>
                    </div>
                    {art.journey && (
                      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <ArrowRight size={12} color={C.accent} />
                        <span style={{ fontSize: 11, color: C.accent, fontFamily: "'Space Mono', monospace" }}>
                          {art.journey.charAt(0).toUpperCase() + art.journey.slice(1)} Journey
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Revenue Pipeline */}
        <div style={{
          background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
          padding: 28, marginBottom: 32,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <DollarSign size={16} color={C.accent} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: C.accent }}>
              Revenue Pipeline Enabled
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {[
              { tier: 'Immediate', timeline: 'No prerequisites', streams: ['Corporate AI Workshops: $40K-$300K', 'Sponsorship Pipeline: $50K-$200K'], color: C.success },
              { tier: 'Short-Term', timeline: '3-6 months', streams: ['CRA Bank Partnerships: $25K-$250K/bank', 'Foundation Grants: $100K-$500K'], color: C.warning },
              { tier: 'Medium-Term', timeline: '6-12 months', streams: ['WIOA ITAs: $3K-$10K/participant', 'Federal Grants: $100K-$500K'], color: C.accent },
            ].map(t => (
              <div key={t.tier} style={{ background: 'rgba(245,240,235,0.02)', borderRadius: 12, padding: 18, borderLeft: `3px solid ${t.color}` }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: t.color, marginBottom: 4 }}>
                  {t.tier}
                </div>
                <div style={{ fontSize: 11, color: C.textFaint, marginBottom: 12 }}>{t.timeline}</div>
                {t.streams.map(s => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <Star size={10} color={t.color} />
                    <span style={{ fontSize: 13 }}>{s}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, textAlign: 'center', padding: 16, background: `${C.accent}08`, borderRadius: 10, border: `1px solid ${C.borderHover}` }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: C.accent, fontWeight: 700 }}>
              Total Pipeline: $500K - $2M+ annually
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: 'center', paddingTop: 24, borderTop: `1px solid ${C.border}` }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, lineHeight: 2 }}>
            Code & Coffee Philadelphia &middot; Infrastructure Build &middot; February 2026
            <br />
            194 files &middot; 4.3MB &middot; 85+ artifacts &middot; 20 workshops &middot; 6 strategic journeys
            <br />
            Built to make Code & Coffee the #1 community-driven tech nonprofit in the United States
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 200px; }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(245,240,235,0.1); border-radius: 3px; }
        ::selection { background: rgba(232,145,58,0.3); }
      `}</style>
    </div>
  );
}
