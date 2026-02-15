import React, { useState, Suspense } from 'react';
import { HashRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { Search, ChevronLeft, Coffee, Layers, Code, Target, Award, GraduationCap, ExternalLink } from 'lucide-react';
import artifacts from './artifacts';

const C = {
  bg: '#0A0A0A', bgCard: '#111111',
  text: '#F5F0EB', textMuted: 'rgba(245,240,235,0.55)', textFaint: 'rgba(245,240,235,0.25)',
  accent: '#E8913A', border: 'rgba(245,240,235,0.06)', borderHover: 'rgba(232,145,58,0.25)',
};

const PHASE_META = {
  hub: { label: 'Hub', color: '#E8913A', icon: Coffee },
  phase1: { label: 'Interactive Artifacts', color: '#6C63FF', icon: Code },
  phase2: { label: 'Operations', color: '#00BCD4', icon: Target },
  phase4: { label: 'Grant Readiness', color: '#FF7043', icon: Award },
  phase5: { label: 'Workshops', color: '#AB47BC', icon: GraduationCap },
};

function Loader() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '60vh', color: C.accent, fontFamily: "'Space Mono', monospace", fontSize: 14,
    }}>
      <div style={{ textAlign: 'center' }}>
        <Coffee size={32} style={{ marginBottom: 12, animation: 'spin 2s linear infinite' }} />
        <div>Loading artifact...</div>
      </div>
    </div>
  );
}

function ErrorFallback({ id }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '60vh', color: C.textMuted,
      fontFamily: "'DM Sans', sans-serif", fontSize: 16, textAlign: 'center', padding: 40,
    }}>
      <div>
        <div style={{ fontSize: 48, marginBottom: 16 }}>!</div>
        <div>Failed to load artifact #{id}</div>
        <div style={{ fontSize: 13, marginTop: 8, color: C.textFaint }}>
          This component may have runtime dependencies not available in the web build.
          <br />Try viewing it in Claude.ai instead.
        </div>
      </div>
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? this.props.fallback : this.props.children; }
}

function ArtifactView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const art = artifacts.find(a => a.id === id);
  if (!art) return <div style={{ color: C.text, padding: 40 }}>Artifact not found</div>;

  const Component = art.component;
  const meta = PHASE_META[art.phase];

  return (
    <div style={{ minHeight: '100vh', background: C.bg }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10,10,10,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${C.border}`,
        padding: '10px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button onClick={() => navigate('/')} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'transparent', border: `1px solid ${C.border}`,
          borderRadius: 100, padding: '6px 16px', cursor: 'pointer',
          color: C.textMuted, fontFamily: "'DM Sans', sans-serif", fontSize: 13,
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.color = C.accent; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMuted; }}
        >
          <ChevronLeft size={16} />
          All Artifacts
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 700,
            color: meta?.color || C.accent, background: `${meta?.color || C.accent}18`,
            padding: '3px 10px', borderRadius: 6,
          }}>
            #{art.id}
          </span>
          <span style={{
            fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 16,
            fontStyle: 'italic', color: C.text,
          }}>
            {art.name}
          </span>
        </div>
        <div style={{ width: 120 }} />
      </div>
      <Suspense fallback={<Loader />}>
        <ErrorBoundary fallback={<ErrorFallback id={id} />}>
          <Component />
        </ErrorBoundary>
      </Suspense>
    </div>
  );
}

function Home() {
  const [search, setSearch] = useState('');
  const [activePhase, setActivePhase] = useState('all');
  const navigate = useNavigate();

  const filtered = artifacts.filter(a => {
    if (activePhase !== 'all' && a.phase !== activePhase) return false;
    if (search) return a.name.toLowerCase().includes(search.toLowerCase()) || a.id.includes(search);
    return true;
  });

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 500, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% -20%, rgba(232,145,58,0.1) 0%, transparent 70%)',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 40, animation: 'fadeUp 0.6s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
            <Coffee size={24} color={C.accent} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 6, textTransform: 'uppercase', color: C.accent }}>
              Infrastructure Hub
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 400, fontStyle: 'italic', margin: '0 0 8px 0',
          }}>
            Code & Coffee Philadelphia
          </h1>
          <p style={{ fontSize: 14, color: C.textMuted }}>
            {artifacts.length} interactive artifacts &middot; Browse, search, and explore
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{
            flex: '1 1 260px', display: 'flex', alignItems: 'center', gap: 10,
            background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 100, padding: '10px 18px',
          }}>
            <Search size={16} color={C.textMuted} />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search artifacts..."
              style={{
                background: 'transparent', border: 'none', outline: 'none',
                color: C.text, fontSize: 14, fontFamily: "'DM Sans', sans-serif", width: '100%',
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[{ id: 'all', label: 'All', color: C.accent, icon: Layers }, ...Object.entries(PHASE_META).map(([id, m]) => ({ id, ...m }))].map(p => (
              <button key={p.id} onClick={() => setActivePhase(p.id)} style={{
                padding: '8px 14px', borderRadius: 100, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                border: `1px solid ${activePhase === p.id ? p.color : C.border}`,
                background: activePhase === p.id ? `${p.color}18` : 'transparent',
                color: activePhase === p.id ? p.color : C.textMuted,
                fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <p.icon size={14} />
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: C.textFaint, marginBottom: 16 }}>
          {filtered.length} artifact{filtered.length !== 1 ? 's' : ''}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
          {filtered.map((art, i) => {
            const meta = PHASE_META[art.phase];
            return (
              <div key={art.id} onClick={() => navigate(`/artifact/${art.id}`)} style={{
                background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 14,
                padding: 18, cursor: 'pointer',
                opacity: 0, animation: `fadeUp 0.4s ease ${i * 0.03}s forwards`,
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{
                    fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 700,
                    color: meta?.color || C.accent, background: `${meta?.color || C.accent}12`,
                    padding: '3px 8px', borderRadius: 6,
                  }}>
                    #{art.id}
                  </span>
                  <ExternalLink size={14} color={C.textFaint} />
                </div>
                <h3 style={{
                  fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 16,
                  fontWeight: 400, fontStyle: 'italic', margin: 0, lineHeight: 1.3,
                }}>
                  {art.name}
                </h3>
                <div style={{
                  fontFamily: "'Space Mono', monospace", fontSize: 9,
                  color: meta?.color || C.accent, marginTop: 8, textTransform: 'uppercase', letterSpacing: 2,
                }}>
                  {meta?.label}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48, paddingTop: 24, borderTop: `1px solid ${C.border}` }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: C.textFaint, lineHeight: 2 }}>
            Code & Coffee Philadelphia &middot; February 2026 &middot; 194 files, 4.3MB
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        body { margin: 0; background: #0A0A0A; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(245,240,235,0.1); border-radius: 3px; }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artifact/:id" element={<ArtifactView />} />
        </Routes>
      </HashRouter>
    </>
  );
}
