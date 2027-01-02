import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Quote,
  Globe,
  ShieldCheck,
  Layers,
  Cpu,
  AlertCircle
} from 'lucide-react';
import SEO from './SEO';
import { ScrollReveal3D } from './Effects3D';
import { caseStudies, engagementModels, trustCommitments } from '../data/caseStudies';
import { GlobalTimeOverlapBar } from './ProjectEstimator';

const FILTERS = ['All', 'SaaS & ERP', 'HRMS & Payroll', 'CRM & Mobile'];

const CaseStudyCard = ({ study, onRequestSimilar }) => {
  const [tab, setTab] = useState('overview');

  return (
    <article id={study.id} className="cs-card">
      <div className="cs-card-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div className="card-logo-box" style={{ width: '52px', height: '52px' }}>
            <img
              src={study.logo}
              alt={`${study.title} logo`}
              width="42"
              height="42"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
              <span className="cs-badge">{study.badge}</span>
              <span className="cs-region">
                <Globe size={12} /> {study.region}
              </span>
            </div>
            <h2 className="cs-title">{study.title}</h2>
            <p className="cs-client">{study.client}</p>
          </div>
        </div>

        <a
          href={study.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
          style={{ padding: '10px 18px', fontSize: '0.86rem' }}
        >
          Visit {study.displayUrl} <ExternalLink size={14} />
        </a>
      </div>

      <p className="cs-summary">{study.summary}</p>

      {/* Interactive Breakdown Tabs */}
      <div className="cs-tabs" role="tablist" aria-label={`${study.id} details`}>
        {[
          { id: 'overview', label: 'Problem & Architecture', icon: <AlertCircle size={14} /> },
          { id: 'modules', label: 'Modules Built', icon: <Layers size={14} /> },
          { id: 'stack', label: 'Deliverables & Stack', icon: <Cpu size={14} /> },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`cs-tab-btn ${tab === item.id ? 'is-active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </div>

      <div className="cs-tab-panel">
        {tab === 'overview' && (
          <div className="cs-two-col">
            <div className="cs-info-block">
              <div className="cs-info-kicker">The Challenge</div>
              <p>{study.problem}</p>
            </div>
            <div className="cs-info-block cs-info-block-accent">
              <div className="cs-info-kicker">Engineering Solution</div>
              <p>{study.architecture}</p>
            </div>
          </div>
        )}

        {tab === 'modules' && (
          <div className="cs-modules-grid">
            {study.modules.map((mod) => (
              <div key={mod} className="cs-module-item">
                <CheckCircle2 size={17} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{mod}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'stack' && (
          <div className="cs-two-col">
            <div className="cs-info-block">
              <div className="cs-info-kicker">Key Deliverables</div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
                {study.deliverables.map((del) => (
                  <li key={del} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.92rem', color: 'var(--text-dark)', fontWeight: 500 }}>
                    <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0 }} /> {del}
                  </li>
                ))}
              </ul>
            </div>
            <div className="cs-info-block">
              <div className="cs-info-kicker">Technology Stack</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                {study.stack.map((tech) => (
                  <span key={tech} className="cs-tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {study.quote && (
        <div className="cs-quote">
          <Quote size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <p>&ldquo;{study.quote.text}&rdquo;</p>
            <strong>
              {study.quote.author} <span>— {study.quote.role}</span>
            </strong>
          </div>
        </div>
      )}

      <div className="cs-card-foot">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Need a similar system built for your business?
        </span>
        <button
          type="button"
          className="btn-primary"
          onClick={() => onRequestSimilar(study)}
          style={{ padding: '11px 22px', fontSize: '0.9rem' }}
        >
          Build Something Similar <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
};

const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  const visibleStudies =
    activeFilter === 'All'
      ? caseStudies
      : caseStudies.filter((s) => s.filter === activeFilter);

  const handleRequestSimilar = (study) => {
    navigate('/contact', {
      state: {
        projectType: study.projectType,
        estimateSummary: `Reference Case Study: ${study.title}`,
      },
    });
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-white)', paddingTop: '118px' }}>
      <SEO
        title="Case Studies & Live Work"
        description="Explore real software platforms engineered by Austrix Innovations — EduTechno AI School ERP SaaS, Karna Digit 3-portal HRMS & Payroll suite, and Sunsy Solar Field Sales CRM & Mobile App."
        keywords="custom HRMS software case study, SaaS MVP development portfolio, school ERP SaaS India, field sales CRM case study, software development company for US startups"
        path="/work"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Work & Case Studies', path: '/work' },
        ]}
      />

      {/* Header */}
      <section style={{ paddingBottom: '56px' }}>
        <div className="container">
          <div style={{ maxWidth: '760px' }}>
            <span className="section-eyebrow">Verified Production Systems</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2.3rem, 4.8vw, 3.45rem)', marginBottom: '18px' }}>
              Case Studies Built for <span className="gradient-heading">Real Operations</span>
            </h1>
            <p className="section-subtitle" style={{ fontSize: '1.1rem', maxWidth: '650px', marginBottom: '30px' }}>
              No mockups or stock concepts. Inspect how we architect production SaaS platforms, multi-portal HRMS &amp; payroll suites, and custom CRM + mobile ecosystems for real businesses.
            </p>

            {/* Filter Bar */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`cs-filter-btn ${activeFilter === filter ? 'is-active' : ''}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies List */}
      <section style={{ paddingBottom: '88px' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {visibleStudies.map((study, idx) => (
            <ScrollReveal3D key={study.id} delay={idx * 80}>
              <CaseStudyCard study={study} onRequestSimilar={handleRequestSimilar} />
            </ScrollReveal3D>
          ))}
        </div>
      </section>

      {/* Global Trust & Engagement Section */}
      <section className="section-padding obsidian-grid-surface" style={{ color: '#FFFFFF' }}>
        <div className="container">
          <div style={{ maxWidth: '680px', marginBottom: '44px' }}>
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
              Working With International Teams
            </span>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>
              Clear Process, Low Risk, Global Delivery
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.02rem' }}>
              Whether you are in the US, UK, Europe, Middle East, or India — every engagement runs on written milestones, NDA protection, and direct access to our engineering leadership.
            </p>
          </div>

          <div className="grid-4" style={{ marginBottom: '32px' }}>
            {trustCommitments.map((item) => (
              <div key={item.title} className="trust-dark-card">
                <ShieldCheck size={20} color="#A7DCE2" style={{ marginBottom: '12px' }} />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid-3" style={{ marginBottom: '32px' }}>
            {engagementModels.map((model) => (
              <div key={model.code} className="eng-card eng-card-dark">
                <div className="eng-code">{model.code}</div>
                <h3 style={{ color: '#FFFFFF' }}>{model.title}</h3>
                <div className="eng-billing">{model.billing}</div>
                <p style={{ color: 'rgba(255,255,255,0.72)' }}>{model.desc}</p>
                <ul className="eng-points eng-points-dark">
                  {model.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={15} color="#A7DCE2" style={{ flexShrink: 0 }} /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <GlobalTimeOverlapBar />

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/contact" className="btn-white">
              Request Free Technical Estimate <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
