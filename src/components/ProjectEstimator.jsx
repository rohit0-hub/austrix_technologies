import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Globe,
  ShieldCheck,
  Check,
  Sparkles,
  Calendar,
  Layers
} from 'lucide-react';
import { estimatorProjectTypes, estimatorModules } from '../data/caseStudies';

const ZONES = [
  { id: 'ist', city: 'Nagpur (HQ)', code: 'IST', tz: 'Asia/Kolkata', workStart: 9.5, workEnd: 21 },
  { id: 'est', city: 'New York', code: 'EST', tz: 'America/New_York', workStart: 9, workEnd: 18 },
  { id: 'gmt', city: 'London', code: 'UK', tz: 'Europe/London', workStart: 9, workEnd: 18 },
  { id: 'gst', city: 'Dubai', code: 'GST', tz: 'Asia/Dubai', workStart: 9, workEnd: 18 },
];

const getZoneParts = (date, timeZone) => {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  const fmt24 = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const [h, m] = fmt24.format(date).split(':').map(Number);
  return {
    label: fmt.format(date),
    decimal: h + m / 60,
  };
};

const formatCurrency = (val, currency) => {
  if (currency === 'USD') {
    return `$${Math.round(val / 100) * 100}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  const rounded = Math.round(val / 5000) * 5000;
  return `₹${rounded.toLocaleString('en-IN')}`;
};

export const GlobalTimeOverlapBar = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const zoneData = ZONES.map((z) => {
    const { label, decimal } = getZoneParts(now, z.tz);
    const active = decimal >= z.workStart && decimal <= z.workEnd;
    return { ...z, label, active };
  });

  const istActive = zoneData[0].active;

  return (
    <div className="tz-strip">
      <div className="tz-strip-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={16} color="#A7DCE2" />
          <span className="tz-strip-title">Live Global Collaboration Windows</span>
        </div>
        <span className={`tz-live-pill ${istActive ? 'is-on' : 'is-off'}`}>
          <span className="tz-dot" />
          {istActive ? 'Team Available for Overlap Calls' : 'Async Reply Within 24h'}
        </span>
      </div>
      <div className="tz-grid">
        {zoneData.map((z) => (
          <div key={z.id} className="tz-cell">
            <div className="tz-city-row">
              <span className="tz-city">{z.city}</span>
              <span className="tz-code">{z.code}</span>
            </div>
            <div className="tz-time">{z.label}</div>
            <div className={`tz-status ${z.active ? 'is-open' : ''}`}>
              {z.active ? 'Business Hours' : 'Outside Hours'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectEstimator = () => {
  const navigate = useNavigate();
  const [currency, setCurrency] = useState('USD');
  const [projectTypeId, setProjectTypeId] = useState('saas');
  const [selectedModules, setSelectedModules] = useState(['auth', 'admin']);
  const [pace, setPace] = useState('standard');

  const selectedType = useMemo(
    () => estimatorProjectTypes.find((p) => p.id === projectTypeId) || estimatorProjectTypes[0],
    [projectTypeId]
  );

  const toggleModule = (id) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const key = currency === 'USD' ? 'usd' : 'inr';
    let min = selectedType[key][0];
    let max = selectedType[key][1];
    let minWeeks = selectedType.weeks[0];
    let maxWeeks = selectedType.weeks[1];

    if (!selectedType.isMonthly) {
      selectedModules.forEach((modId) => {
        const mod = estimatorModules.find((m) => m.id === modId);
        if (mod) {
          min += mod[key][0];
          max += mod[key][1];
          minWeeks += mod.weeks * 0.6;
          maxWeeks += mod.weeks * 0.85;
        }
      });
    }

    if (pace === 'fast' && !selectedType.isMonthly) {
      min *= 1.18;
      max *= 1.22;
      minWeeks = Math.max(2, Math.round(minWeeks * 0.72));
      maxWeeks = Math.max(minWeeks + 1, Math.round(maxWeeks * 0.75));
    } else {
      minWeeks = Math.round(minWeeks);
      maxWeeks = Math.round(maxWeeks);
    }

    const team = selectedType.isMonthly
      ? '1–2 Senior Full-Stack / Mobile / Java Engineers + CTO Oversight'
      : selectedModules.includes('mobile_addon') || selectedModules.length >= 5
        ? 'PM + UI/UX Designer + 2 Full-Stack / Mobile Devs + QA'
        : 'PM + Full-Stack Engineer + QA Review';

    return {
      minFormatted: formatCurrency(min, currency),
      maxFormatted: formatCurrency(max, currency),
      weeksLabel: selectedType.isMonthly ? 'Rolling monthly' : `${minWeeks}–${maxWeeks} weeks`,
      suffix: selectedType.isMonthly ? '/ month' : 'estimated total',
      team,
    };
  }, [currency, selectedType, selectedModules, pace]);

  const handleSendScope = () => {
    const modLabels = selectedType.isMonthly
      ? ['Dedicated Engineering Capacity']
      : selectedModules
          .map((id) => estimatorModules.find((m) => m.id === id)?.label)
          .filter(Boolean);

    const summary = [
      `Type: ${selectedType.label}`,
      `Currency: ${currency}`,
      `Indicative Range: ${estimate.minFormatted} – ${estimate.maxFormatted} ${estimate.suffix}`,
      `Target Duration: ${estimate.weeksLabel} (${pace === 'fast' ? 'Accelerated' : 'Standard'} pace)`,
      modLabels.length ? `Selected Modules: ${modLabels.join(', ')}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    navigate('/contact', {
      state: {
        projectType: selectedType.label,
        currency,
        budget: `${estimate.minFormatted} – ${estimate.maxFormatted}${selectedType.isMonthly ? ' / mo' : ''}`,
        timeline: pace === 'fast' ? 'Immediate / Accelerated' : estimate.weeksLabel,
        estimateSummary: summary,
      },
    });
  };

  return (
    <section
      id="estimator"
      className="section-padding obsidian-grid-surface"
      style={{ color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div style={{ maxWidth: '660px' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                color: '#A7DCE2',
                fontSize: '0.74rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              <span style={{ width: '24px', height: '1.5px', background: '#A7DCE2' }} />
              Interactive Scope Planner
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.95rem, 3.6vw, 2.7rem)',
                fontWeight: 700,
                lineHeight: 1.14,
                color: '#FFFFFF',
                marginBottom: '12px',
              }}
            >
              Estimate Your Software Scope in 30 Seconds
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.02rem', lineHeight: 1.65 }}>
              Select your project type and modules for an honest indicative range in USD or INR — then send it straight to our engineers for an exact technical quote within 24 hours.
            </p>
          </div>

          <div className="est-currency-toggle" role="group" aria-label="Currency selector">
            {['USD', 'INR'].map((cur) => (
              <button
                key={cur}
                type="button"
                className={`est-currency-btn ${currency === cur ? 'is-active' : ''}`}
                onClick={() => setCurrency(cur)}
              >
                {cur === 'USD' ? 'USD ($)' : 'INR (₹)'}
              </button>
            ))}
          </div>
        </div>

        <div className="est-layout">
          {/* Left Controls */}
          <div className="est-controls-card">
            <div className="est-group">
              <div className="est-label">
                <Layers size={14} /> 1. What are we building?
              </div>
              <div className="est-type-grid">
                {estimatorProjectTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className={`est-chip ${projectTypeId === type.id ? 'is-selected' : ''}`}
                    onClick={() => setProjectTypeId(type.id)}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {!selectedType.isMonthly && (
              <div className="est-group">
                <div className="est-label">
                  <Sparkles size={14} /> 2. Key modules &amp; capabilities
                </div>
                <div className="est-mod-grid">
                  {estimatorModules.map((mod) => {
                    const active = selectedModules.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        className={`est-mod-btn ${active ? 'is-selected' : ''}`}
                        onClick={() => toggleModule(mod.id)}
                      >
                        <span className="est-check">
                          {active && <Check size={12} strokeWidth={3} />}
                        </span>
                        <span>{mod.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {!selectedType.isMonthly && (
              <div className="est-group" style={{ marginBottom: 0 }}>
                <div className="est-label">
                  <Calendar size={14} /> 3. Delivery pace
                </div>
                <div className="est-pace-row">
                  <button
                    type="button"
                    className={`est-chip ${pace === 'standard' ? 'is-selected' : ''}`}
                    onClick={() => setPace('standard')}
                  >
                    Standard Pace
                  </button>
                  <button
                    type="button"
                    className={`est-chip ${pace === 'fast' ? 'is-selected' : ''}`}
                    onClick={() => setPace('fast')}
                  >
                    Accelerated Sprint (~25% faster)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Live Output */}
          <div className="est-result-card">
            <div className="est-result-kicker">INDICATIVE ENGINEERING ESTIMATE</div>
            <div className="est-range">
              {estimate.minFormatted} <span className="est-dash">–</span> {estimate.maxFormatted}
            </div>
            <div className="est-suffix">
              {currency} · {estimate.suffix}
            </div>

            <div className="est-meta-list">
              <div className="est-meta-row">
                <span className="est-meta-key">
                  <Clock size={14} /> Est. Timeline
                </span>
                <strong className="est-meta-val">{estimate.weeksLabel}</strong>
              </div>
              <div className="est-meta-row">
                <span className="est-meta-key">
                  <Layers size={14} /> Recommended Pod
                </span>
                <strong className="est-meta-val" style={{ textAlign: 'right', maxWidth: '230px' }}>
                  {estimate.team}
                </strong>
              </div>
            </div>

            <div className="est-trust-box">
              <div className="est-trust-title">
                <ShieldCheck size={15} color="#A7DCE2" /> Included on every build
              </div>
              <div className="est-trust-pills">
                <span>NDA Available</span>
                <span>100% IP Ownership</span>
                <span>Weekly Staging Demos</span>
                <span>30-Day Warranty</span>
              </div>
            </div>

            <button type="button" onClick={handleSendScope} className="btn-white" style={{ width: '100%' }}>
              Send Scope for Exact Quote <ArrowRight size={17} />
            </button>

            <p className="est-disclaimer">
              Indicative planning range only. Final fixed or milestone quote is shared after a free 15-minute discovery call.
            </p>
          </div>
        </div>

        <div style={{ marginTop: '28px' }}>
          <GlobalTimeOverlapBar />
        </div>
      </div>
    </section>
  );
};

export default ProjectEstimator;
