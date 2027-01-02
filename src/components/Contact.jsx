import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Globe,
  MessageCircle,
  Copy,
  Check,
  X
} from 'lucide-react';
import SEO from './SEO';
import { ScrollReveal3D } from './Effects3D';
import { GlobalTimeOverlapBar } from './ProjectEstimator';

const PROJECT_TYPES = [
  'SaaS / MVP Build',
  'Custom HRMS / ERP',
  'Web Application',
  'Mobile App (iOS & Android)',
  'Custom CRM & Automation',
  'Dedicated Developers',
  'Cloud / DevOps / Security',
];

const BUDGET_RANGES = {
  USD: ['Under $3K', '$3K – $8K', '$8K – $20K', '$20K+', 'Not sure yet'],
  INR: ['Under ₹1L', '₹1L – ₹3L', '₹3L – ₹8L', '₹8L+', 'Not sure yet'],
};

const TIMELINES = [
  'Immediate / This Month',
  '1–3 Months',
  '3–6 Months',
  'Exploring Options',
];

const TIMEZONES = [
  'United States (EST / CST / PST)',
  'United Kingdom / Europe',
  'Middle East (UAE / GST)',
  'India (IST)',
  'Australia / APAC',
  'Other Region',
];

const Contact = () => {
  const location = useLocation();
  const incomingState = location.state || {};

  const [currency, setCurrency] = useState(incomingState.currency || 'USD');
  const [estimateSummary, setEstimateSummary] = useState(incomingState.estimateSummary || '');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    projectType: incomingState.projectType || 'SaaS / MVP Build',
    budget: incomingState.budget || '',
    timeline: incomingState.timeline || '1–3 Months',
    timezone: 'United States (EST / CST / PST)',
    ndaRequested: false,
    message: '',
  });
  const [status, setStatus] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (incomingState.projectType || incomingState.estimateSummary) {
      setCurrency(incomingState.currency || 'USD');
      setEstimateSummary(incomingState.estimateSummary || '');
      setFormData((prev) => ({
        ...prev,
        projectType: incomingState.projectType || prev.projectType,
        budget: incomingState.budget || prev.budget,
        timeline: incomingState.timeline || prev.timeline,
      }));
    }
  }, [incomingState.projectType, incomingState.estimateSummary, incomingState.currency, incomingState.budget, incomingState.timeline]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('info@austrixinnovations.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleReset = () => {
    setStatus('');
    setErrorMsg('');
    setEstimateSummary('');
    setFormData({
      fullName: '',
      email: '',
      company: '',
      phone: '',
      projectType: 'SaaS / MVP Build',
      budget: '',
      timeline: '1–3 Months',
      timezone: 'United States (EST / CST / PST)',
      ndaRequested: false,
      message: '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    setErrorMsg('');

    try {
      const apiBase = import.meta.env.DEV && import.meta.env.VITE_API_BASE_URL
        ? import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '')
        : '';
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          budget: formData.budget ? `${formData.budget} (${currency})` : '',
          estimateSummary,
        }),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
        setStatus('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setErrorMsg('Network issue — please retry or message us directly on WhatsApp.');
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl =
    'https://wa.me/919970070314?text=Hi%20Austrix%20Innovations%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20a%20software%20project.';

  return (
    <section
      style={{
        paddingTop: '118px',
        paddingBottom: '96px',
        minHeight: '100vh',
        backgroundColor: 'var(--bg-white)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="aurora-orb aurora-orb-blue" style={{ width: '360px', height: '360px', top: '-40px', right: '-100px' }} aria-hidden="true" />
      <div className="aurora-orb aurora-orb-cyan" style={{ width: '300px', height: '300px', bottom: '0', left: '-100px' }} aria-hidden="true" />
      <SEO
        title="Contact Us & Request a Quote"
        description="Get a free technical estimate within 24 hours from Austrix Innovations. Custom web, mobile, SaaS, ERP, HRMS, CRM, and dedicated engineering pods for US, UK, UAE, and Indian businesses. NDA available."
        keywords="contact Austrix Innovations, hire software developers India, custom SaaS quote USD, software development company Nagpur, request NDA software estimate"
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <div className="container" style={{ maxWidth: '1120px', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '52px', maxWidth: '720px', marginInline: 'auto' }}>
          <span className="section-eyebrow">Start a Project</span>
          <h1 style={{ fontSize: 'clamp(2.3rem, 5vw, 3.35rem)', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '16px', lineHeight: 1.12 }}>
            Get a Technical Estimate in <span className="gradient-heading">24 Hours</span>
          </h1>
          <p style={{ fontSize: '1.08rem', color: 'var(--text-body)', lineHeight: 1.7 }}>
            Tell us what you are building. Our engineering leadership reviews every inquiry directly — serving startups and businesses across the US, UK, Europe, Middle East, and India.
          </p>
        </div>

        <div className="contact-grid-pro">
          {/* Left Trust & Direct Contact Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="contact-trust-panel">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#A7DCE2', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '14px' }}>
                Why Clients Start With Zero Risk
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  { icon: <Clock size={17} color="#A7DCE2" />, title: '24-Hour Engineering Reply', desc: 'Direct response from our CTO & PM — not a generic sales script.' },
                  { icon: <ShieldCheck size={17} color="#A7DCE2" />, title: 'NDA & 100% IP Ownership', desc: 'Mutual NDA before discovery. Code stays completely yours.' },
                  { icon: <Globe size={17} color="#A7DCE2" />, title: 'Global Billing Options', desc: 'Milestone invoices via Bank Wire, Wise, Payoneer, or UPI/NEFT.' },
                ].map((item) => (
                  <div key={item.title} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ marginTop: '2px', flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{ color: '#FFFFFF', fontWeight: 600, fontSize: '0.94rem', marginBottom: '2px' }}>{item.title}</div>
                      <div style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.84rem', lineHeight: 1.5 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-wa-cta"
            >
              <MessageCircle size={20} />
              <div style={{ flex: 1 }}>
                <strong>Prefer Instant Chat? WhatsApp Us</strong>
                <span>+91 9970070314 · Quick project questions</span>
              </div>
            </a>

            <div className="contact-info-card">
              <div className="contact-info-row">
                <div className="contact-icon-box"><Mail size={18} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="contact-info-label">Email Us</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <a href="mailto:info@austrixinnovations.com" className="contact-info-link">info@austrixinnovations.com</a>
                    <button type="button" onClick={handleCopyEmail} className="copy-mini-btn" aria-label="Copy email address">
                      {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-info-row">
                <div className="contact-icon-box"><Phone size={18} /></div>
                <div>
                  <div className="contact-info-label">Call Us</div>
                  <a href="tel:+919970070314" className="contact-info-link">+91 9970070314</a>
                </div>
              </div>

              <div className="contact-info-row" style={{ marginBottom: 0 }}>
                <div className="contact-icon-box"><MapPin size={18} /></div>
                <div>
                  <div className="contact-info-label">Headquarters</div>
                  <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>
                    Lal Godam, in front of RTO Office, Teka Naka, Nagpur, Maharashtra 440026, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Smart Inquiry Form */}
          <ScrollReveal3D>
            <div className="contact-form-shell">
              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '24px 8px' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                    <CheckCircle2 size={34} />
                  </div>
                  <h2 style={{ fontSize: '1.7rem', color: 'var(--text-dark)', marginBottom: '10px' }}>
                    Inquiry Received!
                  </h2>
                  <p style={{ color: 'var(--text-body)', maxWidth: '420px', margin: '0 auto 28px', lineHeight: 1.65 }}>
                    Thank you, <strong>{formData.fullName || 'there'}</strong>. Your project brief has been sent directly to our engineering team.
                  </p>

                  <div className="next-steps-box">
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--primary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
                      What Happens Next
                    </div>
                    {[
                      '1. CTO & PM review your requirements & optional NDA request.',
                      '2. You receive an initial reply within 24 business hours.',
                      '3. We align on scope, timeline & milestone quote on a quick call.',
                    ].map((step) => (
                      <div key={step} style={{ fontSize: '0.9rem', color: 'var(--text-dark)', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                        {step}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
                    <button type="button" onClick={handleReset} className="btn-secondary">
                      Send Another Inquiry
                    </button>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <MessageCircle size={16} /> Fast-Track on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {estimateSummary && (
                    <div className="est-attached-banner">
                      <div style={{ flex: 1 }}>
                        <div className="est-attached-kicker">Scope Attached Automatically</div>
                        <pre className="est-attached-pre">{estimateSummary}</pre>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEstimateSummary('')}
                        aria-label="Remove attached scope"
                        className="est-attached-remove"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )}

                  <div className="contact-form-row">
                    <div>
                      <label htmlFor="contact-full-name" className="form-label-pro">Full Name *</label>
                      <input
                        id="contact-full-name"
                        type="text"
                        name="fullName"
                        autoComplete="name"
                        placeholder="e.g. Alex Morgan"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="form-input-pro"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="form-label-pro">Work Email *</label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input-pro"
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div>
                      <label htmlFor="contact-company" className="form-label-pro">Company / Brand</label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        autoComplete="organization"
                        placeholder="Optional"
                        value={formData.company}
                        onChange={handleChange}
                        className="form-input-pro"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="form-label-pro">Phone / WhatsApp</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="+1 / +44 / +91..."
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input-pro"
                      />
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div>
                      <label htmlFor="contact-project-type" className="form-label-pro">Project Type</label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="form-input-pro"
                      >
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-timezone" className="form-label-pro">Your Region / Timezone</label>
                      <select
                        id="contact-timezone"
                        name="timezone"
                        value={formData.timezone}
                        onChange={handleChange}
                        className="form-input-pro"
                      >
                        {TIMEZONES.map((tz) => (
                          <option key={tz} value={tz}>{tz}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                      <label className="form-label-pro" style={{ marginBottom: 0 }}>Approx. Budget Range</label>
                      <div style={{ display: 'inline-flex', gap: '4px', background: 'var(--bg-light)', padding: '3px', borderRadius: '6px', border: '1px solid var(--border)' }}>
                        {['USD', 'INR'].map((cur) => (
                          <button
                            key={cur}
                            type="button"
                            onClick={() => {
                              setCurrency(cur);
                              setFormData((prev) => ({ ...prev, budget: '' }));
                            }}
                            style={{
                              border: 'none',
                              padding: '3px 9px',
                              borderRadius: '4px',
                              fontSize: '0.72rem',
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 600,
                              cursor: 'pointer',
                              background: currency === cur ? 'var(--primary)' : 'transparent',
                              color: currency === cur ? '#FFFFFF' : 'var(--text-body)',
                            }}
                          >
                            {cur}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {BUDGET_RANGES[currency].map((range) => {
                        const active = formData.budget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, budget: active ? '' : range }))}
                            className={`budget-chip ${active ? 'is-active' : ''}`}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-timeline" className="form-label-pro">Preferred Timeline</label>
                    <select
                      id="contact-timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="form-input-pro"
                    >
                      {TIMELINES.map((tl) => (
                        <option key={tl} value={tl}>{tl}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="form-label-pro">Project Brief / Message *</label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      name="message"
                      placeholder="Briefly describe your product idea, key features, or current bottlenecks..."
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input-pro"
                      style={{ resize: 'vertical' }}
                      required
                    />
                  </div>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.88rem', color: 'var(--text-body)' }}>
                    <input
                      type="checkbox"
                      name="ndaRequested"
                      checked={formData.ndaRequested}
                      onChange={handleChange}
                      style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
                    />
                    <span>Send me a mutual NDA before we discuss confidential details.</span>
                  </label>

                  <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '15px 24px', fontSize: '1rem' }}>
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin" size={19} />
                        Sending Project Brief...
                      </>
                    ) : (
                      <>
                        <Send size={17} /> Get Free Estimate
                      </>
                    )}
                  </button>

                  {status === 'error' && (
                    <div style={{ color: '#B91C1C', fontSize: '0.9rem', background: '#FEF2F2', border: '1px solid #FECACA', padding: '10px 14px', borderRadius: '8px' }}>
                      {errorMsg}
                    </div>
                  )}
                </form>
              )}
            </div>
          </ScrollReveal3D>
        </div>

        <div style={{ marginTop: '48px' }}>
          <GlobalTimeOverlapBar />
        </div>
      </div>
    </section>
  );
};

export default Contact;
