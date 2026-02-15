import React, { useState, useEffect, useRef } from 'react';
import {
  DollarSign, Briefcase, Building2, TrendingUp, Users,
  ChevronDown, ChevronUp, Info, Award,
  Zap, BookOpen
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart as RechartsPie, Pie, Cell
} from 'recharts';

const DEFAULTS = {
  jobsFacilitated: 4,
  avgTechSalary: 121187,
  companiesStarted: 4,
  avgCompanyRevenue: 500000,
  membersUpskilled: 525,
  avgSkillPremium: 5000,
  volunteerHours: 15600,
  volunteerRate: 33.08,
  eventsHosted: 217,
  avgEventValue: 500,
  taxRate: 0.28,
  economicMultiplier: 1.5,
};

const METHODOLOGY_ITEMS = [
  {
    title: 'Direct Salary Impact',
    formula: 'Jobs Facilitated x Average Philadelphia Tech Salary',
    source: 'CompTIA Cyberstates 2024: Philadelphia average tech salary is $121,187',
    icon: Briefcase,
  },
  {
    title: 'Venture Creation Value',
    formula: 'Companies Started x Estimated Average Annual Revenue',
    source: 'Conservative estimate based on early-stage startup revenue (Year 1-2)',
    icon: Building2,
  },
  {
    title: 'Member Upskilling Value',
    formula: '15% of Members x Average Skill Premium ($5,000)',
    source: 'Based on industry estimates of annual wage premium from technical upskilling',
    icon: TrendingUp,
  },
  {
    title: 'Volunteer Labor Value',
    formula: '15 Organizers x 20 hrs/week x 52 weeks x $33.08/hr',
    source: 'Independent Sector 2024 national volunteer hour value ($33.08)',
    icon: Users,
  },
  {
    title: 'Community Event Value',
    formula: 'Events Hosted x Average Value per Event',
    source: 'Conservative estimate including venue, speaker time, educational content value',
    icon: Award,
  },
  {
    title: 'Economic Multiplier',
    formula: 'Direct Impact x 1.5 regional multiplier',
    source: 'BLS regional economic multiplier for professional services in metro areas',
    icon: Zap,
  },
];

export default function EconomicImpactCalculator() {
  const [inputs, setInputs] = useState({ ...DEFAULTS });
  const [showMethodology, setShowMethodology] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [resultsVisible, setResultsVisible] = useState(false);
  const mainRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.dataset.section === 'main') setIsVisible(true);
            if (entry.target.dataset.section === 'results') setResultsVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (mainRef.current) observer.observe(mainRef.current);
    if (resultsRef.current) observer.observe(resultsRef.current);

    return () => observer.disconnect();
  }, []);

  const updateInput = (key, value) => {
    const numValue = parseFloat(value) || 0;
    setInputs((prev) => ({ ...prev, [key]: numValue }));
  };

  // Calculations
  const directSalary = inputs.jobsFacilitated * inputs.avgTechSalary;
  const ventureValue = inputs.companiesStarted * inputs.avgCompanyRevenue;
  const upskillingValue = inputs.membersUpskilled * inputs.avgSkillPremium;
  const volunteerValue = inputs.volunteerHours * inputs.volunteerRate;
  const eventValue = inputs.eventsHosted * inputs.avgEventValue;
  const directImpact = directSalary + ventureValue + upskillingValue + volunteerValue + eventValue;
  const totalImpact = directImpact * inputs.economicMultiplier;
  const taxRevenue = totalImpact * inputs.taxRate;
  const costPerMember = 0;
  const roiMultiple = totalImpact > 0 ? 'Infinite' : '0';

  const breakdownData = [
    { name: 'Salaries', value: directSalary, color: '#E8913A' },
    { name: 'Ventures', value: ventureValue, color: '#4CAF50' },
    { name: 'Upskilling', value: upskillingValue, color: '#2196F3' },
    { name: 'Volunteer', value: volunteerValue, color: '#9C27B0' },
    { name: 'Events', value: eventValue, color: '#FF9800' },
  ];

  const barData = breakdownData.map((d) => ({
    ...d,
    displayValue: (d.value / 1000).toFixed(0),
  }));

  const pieData = breakdownData.filter((d) => d.value > 0);

  const formatCurrency = (value) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
    return `$${value.toFixed(0)}`;
  };

  const formatFullCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const AnimatedValue = ({ value, visible }) => {
    const [displayVal, setDisplayVal] = useState(0);

    useEffect(() => {
      if (!visible) return;
      let startTime = null;
      const duration = 2000;
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayVal(eased * value);
        if (progress < 1) requestAnimationFrame(animate);
        else setDisplayVal(value);
      };
      requestAnimationFrame(animate);
    }, [visible, value]);

    return <>{formatCurrency(displayVal)}</>;
  };

  const InputField = ({ label, inputKey, prefix = '', suffix = '', min = 0, max, step = 1, helpText }) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{
        display: 'block',
        fontSize: 13,
        fontWeight: 600,
        color: 'rgba(245,240,235,0.7)',
        marginBottom: 6,
      }}>
        {label}
      </label>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        background: 'rgba(245,240,235,0.03)',
        borderRadius: 10,
        border: '1px solid rgba(245,240,235,0.08)',
        padding: '0 14px',
        transition: 'border-color 0.2s ease',
      }}>
        {prefix && (
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 14,
            color: 'rgba(245,240,235,0.4)',
          }}>
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={inputs[inputKey]}
          onChange={(e) => updateInput(inputKey, e.target.value)}
          min={min}
          max={max}
          step={step}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#F5F0EB',
            fontFamily: "'Space Mono', monospace",
            fontSize: 16,
            fontWeight: 700,
            padding: '12px 0',
            width: '100%',
          }}
        />
        {suffix && (
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 12,
            color: 'rgba(245,240,235,0.3)',
          }}>
            {suffix}
          </span>
        )}
      </div>
      {helpText && (
        <span style={{
          display: 'block',
          fontSize: 11,
          color: 'rgba(245,240,235,0.3)',
          marginTop: 4,
          fontStyle: 'italic',
        }}>
          {helpText}
        </span>
      )}
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0A0A0A',
      color: '#F5F0EB',
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />

      {/* Hero */}
      <div style={{
        padding: '80px 24px 48px',
        maxWidth: 1200,
        margin: '0 auto',
        textAlign: 'center',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.08) 0%, transparent 70%)',
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: '#E8913A',
          marginBottom: 16,
        }}>
          ECONOMIC IMPACT CALCULATOR
        </div>
        <h1 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 400,
          fontStyle: 'italic',
          lineHeight: 1.1,
          margin: '0 0 16px',
        }}>
          $0 Operating Cost. Millions in Impact.
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: 'rgba(245,240,235,0.55)',
          maxWidth: 640,
          margin: '0 auto 16px',
          lineHeight: 1.6,
        }}>
          Every input is editable, every formula is transparent, and every source is verifiable.
          Adjust the variables to test assumptions yourself.
        </p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '6px 14px',
          borderRadius: 100,
          background: 'rgba(232,145,58,0.06)',
          border: '1px solid rgba(232,145,58,0.15)',
        }}>
          <Info size={14} color="#E8913A" />
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: '#E8913A',
            letterSpacing: 1,
          }}>
            ALL INPUTS EDITABLE -- METHODOLOGY TRANSPARENT
          </span>
        </div>
      </div>

      {/* Main Calculator */}
      <div
        ref={mainRef}
        data-section="main"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px 48px',
        }}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 24,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          {/* Inputs Panel */}
          <div style={{
            background: '#111111',
            border: '1px solid rgba(245,240,235,0.06)',
            borderRadius: 14,
            padding: 'clamp(24px, 4vw, 32px)',
          }}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#E8913A',
              marginBottom: 4,
            }}>
              INPUTS
            </div>
            <h2 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 24,
              fontWeight: 400,
              margin: '0 0 24px',
            }}>
              Adjust the Variables
            </h2>

            <InputField
              label="Jobs Facilitated"
              inputKey="jobsFacilitated"
              min={0}
              max={100}
              helpText="Documented career placements through C&C involvement"
            />
            <InputField
              label="Average Philadelphia Tech Salary"
              inputKey="avgTechSalary"
              prefix="$"
              helpText="CompTIA Cyberstates 2024: $121,187"
            />
            <InputField
              label="Companies Started"
              inputKey="companiesStarted"
              min={0}
              max={50}
              helpText="Startups founded or co-founded by C&C members"
            />
            <InputField
              label="Avg. Company Revenue (Year 1-2)"
              inputKey="avgCompanyRevenue"
              prefix="$"
              helpText="Conservative early-stage annual revenue estimate"
            />

            {/* Advanced Toggle */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'none',
                border: 'none',
                color: '#E8913A',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                padding: '8px 0',
                marginBottom: showAdvanced ? 16 : 0,
              }}
            >
              {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {showAdvanced ? 'Hide Advanced Inputs' : 'Show Advanced Inputs'}
            </button>

            {showAdvanced && (
              <div style={{ animation: 'fadeIn 0.3s ease' }}>
                <InputField
                  label="Members Upskilled (15% of total)"
                  inputKey="membersUpskilled"
                  min={0}
                  helpText="Members who reported meaningful skill advancement"
                />
                <InputField
                  label="Average Skill Premium"
                  inputKey="avgSkillPremium"
                  prefix="$"
                  helpText="Annual wage premium from technical upskilling"
                />
                <InputField
                  label="Total Volunteer Hours (Annual)"
                  inputKey="volunteerHours"
                  min={0}
                  helpText="15 organizers x ~20 hrs/week x 52 weeks"
                />
                <InputField
                  label="Volunteer Hour Value"
                  inputKey="volunteerRate"
                  prefix="$"
                  helpText="Independent Sector 2024: $33.08/hr"
                />
                <InputField
                  label="Events Hosted"
                  inputKey="eventsHosted"
                  min={0}
                  helpText="Total events including meetups, workshops, hackathons"
                />
                <InputField
                  label="Average Event Value"
                  inputKey="avgEventValue"
                  prefix="$"
                  helpText="Venue, speaker time, educational content value"
                />
                <InputField
                  label="Economic Multiplier"
                  inputKey="economicMultiplier"
                  min={1}
                  max={3}
                  step={0.1}
                  helpText="BLS regional multiplier for professional services"
                />
                <InputField
                  label="Effective Tax Rate (decimal)"
                  inputKey="taxRate"
                  min={0}
                  max={1}
                  step={0.01}
                  helpText="0.28 = 28% combined federal, state, and local effective rate"
                />
              </div>
            )}

            {/* Reset */}
            <button
              onClick={() => setInputs({ ...DEFAULTS })}
              style={{
                marginTop: 16,
                padding: '10px 24px',
                borderRadius: 100,
                border: '1px solid rgba(245,240,235,0.12)',
                background: 'transparent',
                color: 'rgba(245,240,235,0.5)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = 'rgba(232,145,58,0.3)';
                e.target.style.color = '#E8913A';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = 'rgba(245,240,235,0.12)';
                e.target.style.color = 'rgba(245,240,235,0.5)';
              }}
            >
              Reset to Defaults
            </button>
          </div>

          {/* Results Panel */}
          <div
            ref={resultsRef}
            data-section="results"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {/* Total Impact Card */}
            <div style={{
              background: '#111111',
              border: '1px solid rgba(232,145,58,0.15)',
              borderRadius: 14,
              padding: 'clamp(24px, 4vw, 32px)',
              backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 70%)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Gradient accent line */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: 'linear-gradient(90deg, transparent, #E8913A, transparent)',
              }} />
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: 'rgba(245,240,235,0.45)',
                marginBottom: 8,
              }}>
                TOTAL ESTIMATED ECONOMIC IMPACT
              </div>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 'clamp(40px, 7vw, 60px)',
                fontWeight: 700,
                color: '#E8913A',
                marginBottom: 4,
                lineHeight: 1,
              }}>
                <AnimatedValue value={totalImpact} visible={resultsVisible} />
              </div>
              <p style={{
                fontSize: 14,
                color: 'rgba(245,240,235,0.5)',
                margin: '8px 0 0',
                lineHeight: 1.5,
              }}>
                Code & Coffee Philadelphia has generated an estimated {formatFullCurrency(totalImpact)} in
                economic impact for the Philadelphia region since March 2024.
              </p>
            </div>

            {/* Breakdown Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 12,
            }}>
              {[
                {
                  label: 'Direct Salary Impact',
                  value: directSalary,
                  formula: `${inputs.jobsFacilitated} x ${formatFullCurrency(inputs.avgTechSalary)}`,
                  color: '#E8913A',
                  icon: Briefcase,
                },
                {
                  label: 'Venture Creation',
                  value: ventureValue,
                  formula: `${inputs.companiesStarted} x ${formatFullCurrency(inputs.avgCompanyRevenue)}`,
                  color: '#4CAF50',
                  icon: Building2,
                },
                {
                  label: 'Member Upskilling',
                  value: upskillingValue,
                  formula: `${inputs.membersUpskilled} x ${formatFullCurrency(inputs.avgSkillPremium)}`,
                  color: '#2196F3',
                  icon: TrendingUp,
                },
                {
                  label: 'Volunteer Labor',
                  value: volunteerValue,
                  formula: `${inputs.volunteerHours.toLocaleString()} hrs x $${inputs.volunteerRate}`,
                  color: '#9C27B0',
                  icon: Users,
                },
                {
                  label: 'Event Value',
                  value: eventValue,
                  formula: `${inputs.eventsHosted} events x ${formatFullCurrency(inputs.avgEventValue)}`,
                  color: '#FF9800',
                  icon: Award,
                },
                {
                  label: 'Est. Tax Revenue',
                  value: taxRevenue,
                  formula: `${(inputs.taxRate * 100).toFixed(0)}% effective rate`,
                  color: '#00BCD4',
                  icon: DollarSign,
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} style={{
                    background: '#111111',
                    border: '1px solid rgba(245,240,235,0.06)',
                    borderRadius: 12,
                    padding: '20px 16px',
                    transition: 'all 0.4s ease',
                    transitionDelay: `${i * 100}ms`,
                    opacity: resultsVisible ? 1 : 0,
                    transform: resultsVisible ? 'translateY(0)' : 'translateY(15px)',
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 10,
                    }}>
                      <Icon size={16} color={item.color} />
                      <span style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'rgba(245,240,235,0.6)',
                      }}>
                        {item.label}
                      </span>
                    </div>
                    <div style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 22,
                      fontWeight: 700,
                      color: item.color,
                      marginBottom: 4,
                    }}>
                      {formatCurrency(item.value)}
                    </div>
                    <div style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      color: 'rgba(245,240,235,0.3)',
                      letterSpacing: 0.5,
                    }}>
                      {item.formula}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Visualization Section */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 48px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 24,
        }}>
          {/* Bar Chart */}
          <div style={{
            background: '#111111',
            border: '1px solid rgba(245,240,235,0.06)',
            borderRadius: 14,
            padding: 'clamp(24px, 4vw, 32px)',
          }}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#E8913A',
              marginBottom: 4,
            }}>
              IMPACT BREAKDOWN
            </div>
            <h3 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 22,
              fontWeight: 400,
              margin: '0 0 24px',
            }}>
              By Category ($K)
            </h3>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={barData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                  <XAxis
                    dataKey="name"
                    tick={{ fill: 'rgba(245,240,235,0.45)', fontSize: 11, fontFamily: 'Space Mono' }}
                    axisLine={{ stroke: 'rgba(245,240,235,0.1)' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'rgba(245,240,235,0.35)', fontSize: 11, fontFamily: 'Space Mono' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#1a1a1a',
                      border: '1px solid rgba(245,240,235,0.1)',
                      borderRadius: 8,
                      fontFamily: 'Space Mono',
                      fontSize: 12,
                      color: '#F5F0EB',
                    }}
                    formatter={(value, name, props) => [
                      formatFullCurrency(props.payload.value),
                      props.payload.name,
                    ]}
                  />
                  <Bar
                    dataKey="displayValue"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={48}
                  >
                    {barData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} opacity={0.85} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div style={{
            background: '#111111',
            border: '1px solid rgba(245,240,235,0.06)',
            borderRadius: 14,
            padding: 'clamp(24px, 4vw, 32px)',
          }}>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#E8913A',
              marginBottom: 4,
            }}>
              DISTRIBUTION
            </div>
            <h3 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 22,
              fontWeight: 400,
              margin: '0 0 24px',
            }}>
              Share of Impact
            </h3>
            <div style={{ width: '100%', height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer>
                <RechartsPie>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} opacity={0.85} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: '#1a1a1a',
                      border: '1px solid rgba(245,240,235,0.1)',
                      borderRadius: 8,
                      fontFamily: 'Space Mono',
                      fontSize: 12,
                      color: '#F5F0EB',
                    }}
                    formatter={(value) => formatFullCurrency(value)}
                  />
                </RechartsPie>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifyContent: 'center',
              marginTop: 16,
            }}>
              {pieData.map((d, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <div style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: d.color,
                  }} />
                  <span style={{
                    fontSize: 11,
                    color: 'rgba(245,240,235,0.5)',
                  }}>
                    {d.name} ({((d.value / directImpact) * 100).toFixed(0)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Context Cards */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 48px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
        }}>
          {[
            {
              label: 'Philadelphia Tech Ecosystem',
              value: '$92B',
              sub: 'C&C contributes to the #13 global startup ecosystem',
            },
            {
              label: 'Average Tech Salary',
              value: '$121,187',
              sub: '11.8% increase since 2022 (CompTIA)',
            },
            {
              label: 'AI Startup Funding (2024)',
              value: '$576M',
              sub: 'C&C is Philadelphia\'s de facto AI community',
            },
            {
              label: 'Cost Per Member',
              value: '$0',
              sub: 'All events free. All-volunteer. Near-zero overhead.',
            },
            {
              label: 'ROI per Dollar',
              value: roiMultiple,
              sub: 'Near-zero operating cost, maximum community value',
            },
          ].map((card, i) => (
            <div key={i} style={{
              background: '#111111',
              border: '1px solid rgba(245,240,235,0.06)',
              borderRadius: 12,
              padding: '24px 20px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 28,
                fontWeight: 700,
                color: '#E8913A',
                marginBottom: 4,
              }}>
                {card.value}
              </div>
              <div style={{
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 6,
              }}>
                {card.label}
              </div>
              <div style={{
                fontSize: 12,
                color: 'rgba(245,240,235,0.4)',
                lineHeight: 1.4,
              }}>
                {card.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Methodology Section */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 48px',
      }}>
        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          overflow: 'hidden',
        }}>
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '24px 32px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#F5F0EB',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <BookOpen size={20} color="#E8913A" />
              <div style={{ textAlign: 'left' }}>
                <div style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 20,
                  fontWeight: 400,
                }}>
                  Transparent Methodology
                </div>
                <div style={{
                  fontSize: 13,
                  color: 'rgba(245,240,235,0.45)',
                }}>
                  How we calculate economic impact -- sources, formulas, and assumptions
                </div>
              </div>
            </div>
            {showMethodology ? <ChevronUp size={20} color="rgba(245,240,235,0.3)" /> : <ChevronDown size={20} color="rgba(245,240,235,0.3)" />}
          </button>

          {showMethodology && (
            <div style={{
              padding: '0 32px 32px',
              borderTop: '1px solid rgba(245,240,235,0.06)',
              animation: 'fadeIn 0.4s ease',
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: 16,
                marginTop: 24,
              }}>
                {METHODOLOGY_ITEMS.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} style={{
                      background: 'rgba(245,240,235,0.02)',
                      borderRadius: 12,
                      padding: '20px',
                      border: '1px solid rgba(245,240,235,0.04)',
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        marginBottom: 10,
                      }}>
                        <Icon size={18} color="#E8913A" />
                        <div style={{ fontSize: 14, fontWeight: 600 }}>
                          {item.title}
                        </div>
                      </div>
                      <div style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 12,
                        color: '#E8913A',
                        marginBottom: 8,
                        padding: '6px 10px',
                        background: 'rgba(232,145,58,0.06)',
                        borderRadius: 6,
                        display: 'inline-block',
                      }}>
                        {item.formula}
                      </div>
                      <div style={{
                        fontSize: 12,
                        color: 'rgba(245,240,235,0.45)',
                        lineHeight: 1.5,
                      }}>
                        {item.source}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{
                marginTop: 24,
                padding: '16px 20px',
                background: 'rgba(232,145,58,0.04)',
                borderRadius: 10,
                borderLeft: '3px solid rgba(232,145,58,0.3)',
              }}>
                <p style={{
                  fontSize: 13,
                  color: 'rgba(245,240,235,0.55)',
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  <strong>Note on methodology:</strong> These calculations use conservative estimates and
                  documented outcomes only. The actual economic impact is likely higher when accounting for
                  network effects, undocumented career advances, knowledge transfer to employers, and
                  long-term career trajectory changes. All sources are independently verifiable. This tool
                  is designed for transparency -- every input can be adjusted to test different assumptions.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px 80px',
        textAlign: 'center',
      }}>
        <div style={{
          background: '#111111',
          border: '1px solid rgba(245,240,235,0.06)',
          borderRadius: 14,
          padding: 'clamp(32px, 5vw, 56px)',
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(232,145,58,0.06) 0%, transparent 70%)',
        }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 400,
            fontStyle: 'italic',
            margin: '0 0 12px',
          }}>
            Near-Zero Overhead. Maximum ROI.
          </h2>
          <p style={{
            fontSize: 16,
            color: 'rgba(245,240,235,0.55)',
            maxWidth: 520,
            margin: '0 auto 12px',
            lineHeight: 1.6,
          }}>
            With $0 operating cost per member, zero paid staff, and a ~100% program expense ratio,
            Code & Coffee delivers outsized returns for every dollar invested in workforce development.
          </p>
          <p style={{
            fontSize: 13,
            color: 'rgba(245,240,235,0.35)',
            maxWidth: 480,
            margin: '0 auto 28px',
            lineHeight: 1.5,
            fontStyle: 'italic',
          }}>
            Fiscally sponsored by The Hack Foundation (501(c)(3), EIN 81-2908499).
            All donations are tax-deductible.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <a
              href="https://hcb.hackclub.com/donations/start/code-and-coffee-philadelphia"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '14px 36px',
                background: '#E8913A',
                color: '#0A0A0A',
                borderRadius: 100,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#C4722C';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#E8913A';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              BECOME A PARTNER
            </a>
            <a
              href="https://codephilly.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '14px 36px',
                background: 'transparent',
                color: 'rgba(245,240,235,0.5)',
                borderRadius: 100,
                border: '1px solid rgba(245,240,235,0.12)',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = 'rgba(232,145,58,0.4)';
                e.target.style.color = '#E8913A';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = 'rgba(245,240,235,0.12)';
                e.target.style.color = 'rgba(245,240,235,0.5)';
              }}
            >
              LEARN MORE
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] {
          -moz-appearance: textfield;
        }
      `}</style>
    </div>
  );
}
