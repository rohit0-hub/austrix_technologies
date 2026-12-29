import React from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    CheckCircle,
    Clock,
    Shield,
    Zap,
    ExternalLink,
    Star,
    Quote,
    Building2,
    GraduationCap,
    Smartphone,
    LayoutDashboard,
    Users,
    MapPin,
    Code2,
    BookOpen,
    CalendarCheck,
    CreditCard,
    Bus,
    BarChart3
} from 'lucide-react';
import Hero from './Hero';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D, ParticleMeshBg, Cube3D } from './Effects3D';
import { clients, testimonials, divisions, bfsiPartners, saasProduct } from '../data/companyData';

const Home = () => {
    return (
        <div style={{ backgroundColor: 'var(--bg-white)' }}>
            <SEO
                description="Austrix Innovations is a Nagpur-based IT solutions & SaaS company — creator of EduTechno (AI-powered School ERP), custom web & mobile apps, and field sales automation CRMs. Parent company of Austrix BFSI Academy."
                keywords="Austrix Innovations, EduTechno, school management software India, AI school ERP SaaS, IT company Nagpur, custom CRM development, field sales automation CRM, mobile app development, Sunsy Solar CRM, Austrix BFSI Academy"
                path="/"
                breadcrumbs={[{ name: 'Home', path: '/' }]}
            />
            {/* 1. Hero Section — 100% IT Focus */}
            <Hero />

            {/* 2. Client & Venture Logo Showcase Strip */}
            <section style={{
                padding: '38px 0',
                backgroundColor: 'var(--bg-light)',
                borderTop: '1px solid var(--border)',
                borderBottom: '1px solid var(--border)'
            }}>
                <div className="container">
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '12px',
                        marginBottom: '20px'
                    }}>
                        <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                            Trusted by Clients &amp; Our Group Ventures
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-light)', letterSpacing: '0.06em' }}>
                            CLICK TO VISIT LIVE SITES
                        </span>
                    </div>

                    <div className="trust-logo-grid">
                        {clients.map((client) => (
                            <a
                                key={client.name}
                                href={client.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="trust-logo-card"
                            >
                                <img
                                    src={client.logo}
                                    alt={`${client.name} logo`}
                                    className="trust-logo-img"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <div style={{ minWidth: 0 }}>
                                    <div className="trust-logo-name">{client.name}</div>
                                    <div className="trust-logo-meta">{client.displayUrl}</div>
                                </div>
                            </a>
                        ))}

                        <a
                            href={saasProduct.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="trust-logo-card"
                        >
                            <img
                                src={saasProduct.logo}
                                alt={`${saasProduct.name} logo`}
                                className="trust-logo-img"
                                loading="lazy"
                                decoding="async"
                            />
                            <div style={{ minWidth: 0 }}>
                                <div className="trust-logo-name">{saasProduct.name}</div>
                                <div className="trust-logo-meta">Our SaaS Product</div>
                            </div>
                        </a>

                        <a
                            href="https://austrixbfsiacademy.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="trust-logo-card"
                            title="Austrix BFSI Academy"
                        >
                            <img
                                src="/logos/austrixbfsi.svg"
                                alt="Austrix BFSI Academy logo"
                                className="trust-logo-img-wide"
                                loading="lazy"
                                decoding="async"
                            />
                        </a>
                    </div>
                </div>
            </section>

            {/* 3. About Preview Section (IT Focus) */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container grid-2" style={{ gap: '64px', alignItems: 'center' }}>
                    <div>
                        <span className="section-eyebrow">Who We Are</span>
                        <h2 className="section-title">
                            We Architect Digital Excellence for Modern Businesses
                        </h2>
                        <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', marginBottom: '26px', lineHeight: 1.75 }}>
                            Austrix Innovations is your strategic IT partner for digital transformation. From high-performance websites to custom CRM platforms and mobile apps, we build dependable software that drives efficiency and real business growth.
                        </p>
                        <ul style={{ marginBottom: '32px', listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {[
                                'Enterprise-grade Web & Mobile App Development',
                                'Custom CRM & Field Sales Automation Systems',
                                'On-Time Delivery with 100% Dedicated Support'
                            ].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-dark)', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="var(--primary)" style={{ flexShrink: 0 }} /> {item}
                                </li>
                            ))}
                        </ul>
                        <Link to="/about" className="btn-primary">
                            More About Us <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div style={{ position: 'relative' }}>
                        <div style={{
                            borderRadius: '18px',
                            overflow: 'hidden',
                            aspectRatio: '4 / 3',
                            boxShadow: 'var(--shadow-lg)',
                            border: '1px solid var(--border)'
                        }}>
                            <img
                                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=900"
                                alt="Austrix Innovations IT Team Collaborating"
                                loading="lazy"
                                decoding="async"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                        <div className="about-stats-badge">
                                        <div style={{ fontSize: '2.2rem', fontWeight: 700, color: '#A7DCE2', fontFamily: 'var(--font-display)', lineHeight: 1 }}>100%</div>
                            <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.78)', marginTop: '6px', lineHeight: 1.4 }}>
                                Commitment to On-Time Delivery &amp; Support
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. IT Services Highlight */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)', position: 'relative', overflow: 'hidden' }}>
                <div className="aurora-orb aurora-orb-indigo" style={{ width: '360px', height: '360px', top: '-120px', left: '-100px' }} aria-hidden="true" />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <ScrollReveal3D>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                            marginBottom: '48px',
                            flexWrap: 'wrap',
                            gap: '20px'
                        }}>
                            <div style={{ maxWidth: '600px' }}>
                                <span className="section-eyebrow">Our IT Expertise</span>
                                <h2 className="section-title" style={{ marginBottom: 0 }}>Solutions We Build</h2>
                            </div>
                            <Link to="/services" className="btn-primary" style={{ padding: '12px 24px', fontSize: '0.92rem' }}>
                                View All Services <ArrowRight size={16} />
                            </Link>
                        </div>
                    </ScrollReveal3D>

                    <div className="grid-3">
                        {[
                            {
                                title: 'Web Application Development',
                                desc: 'Fast, responsive websites and full-stack business portals built with modern frameworks.',
                                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=700'
                            },
                            {
                                title: 'Mobile App Solutions',
                                desc: 'Dedicated Android & iOS apps built for customers and on-ground field sales teams.',
                                image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=700'
                            },
                            {
                                title: 'Custom CRM & Automation',
                                desc: 'Tailored CRM portals, lead pipelines, and workflow automation built around your team.',
                                image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=700'
                            }
                        ].map((item, index) => (
                            <ScrollReveal3D key={index} delay={index * 100}>
                                <TiltCard3D
                                    style={{
                                        backgroundColor: 'white',
                                        borderRadius: '18px',
                                        border: '1px solid var(--border)',
                                        height: '100%'
                                    }}
                                >
                                    <Link
                                        to="/services"
                                        className="service-card"
                                        style={{
                                            display: 'block',
                                            textDecoration: 'none',
                                            height: '100%'
                                        }}
                                    >
                                        <div style={{ height: '210px', overflow: 'hidden' }}>
                                            <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="service-card-image" />
                                        </div>
                                        <div style={{ padding: '24px' }}>
                                            <h3 style={{ color: 'var(--text-dark)', fontSize: '1.18rem', fontWeight: 700, marginBottom: '8px' }}>
                                                {item.title}
                                            </h3>
                                            <p style={{ color: 'var(--text-body)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                                                {item.desc}
                                            </p>
                                        </div>
                                    </Link>
                                </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Flagship SaaS Product Spotlight — EduTechno */}
            <section id="edutechno" className="section-padding" style={{
                backgroundColor: 'var(--bg-white)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="aurora-orb aurora-orb-cyan" style={{ width: '380px', height: '380px', top: '-80px', right: '-110px' }} aria-hidden="true" />
                <div style={{ position: 'absolute', top: '42px', left: '4%', opacity: 0.6 }} aria-hidden="true">
                    <Cube3D size={52} />
                </div>
                <div className="container grid-2" style={{ gap: '56px', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                    <ScrollReveal3D>
                        <div>
                            <span className="section-eyebrow">
                                {saasProduct.badge}
                            </span>
                            <h2 className="section-title">
                                <span className="gradient-heading">{saasProduct.name}</span> — {saasProduct.tagline}
                            </h2>
                            <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', lineHeight: 1.75, marginBottom: '26px' }}>
                                {saasProduct.description}
                            </p>

                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {saasProduct.highlights.map((item) => (
                                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-dark)', fontWeight: 500, fontSize: '0.96rem' }}>
                                        <CheckCircle size={19} color="var(--primary)" style={{ flexShrink: 0 }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                                <a
                                    href={saasProduct.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary"
                                >
                                    Explore {saasProduct.name} <ExternalLink size={16} />
                                </a>
                                <Link to="/contact" className="btn-secondary">
                                    Request a Demo
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal3D>

                    <ScrollReveal3D delay={120}>
                        <TiltCard3D
                            maxTilt={6}
                            style={{
                                background: 'linear-gradient(155deg, #FFFFFF 0%, #EBF2F3 100%)',
                                border: '1px solid var(--primary-border)',
                                borderRadius: '14px',
                                padding: '32px',
                                boxShadow: 'var(--shadow-lg)'
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '10px',
                                paddingBottom: '18px',
                                marginBottom: '22px',
                                borderBottom: '1px solid var(--primary-border)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                    <div className="card-logo-box">
                                        <img src={saasProduct.logo} alt="EduTechno logo" loading="lazy" decoding="async" />
                                    </div>
                                    <div>
                                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 500, color: 'var(--primary)', letterSpacing: '0.09em', textTransform: 'uppercase' }}>
                                            In-House SaaS Platform
                                        </div>
                                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-dark)', marginTop: '2px' }}>
                                            {saasProduct.displayUrl}
                                        </div>
                                    </div>
                                </div>
                                <span style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.68rem',
                                    fontWeight: 500,
                                    color: 'var(--primary)',
                                    background: 'var(--bg-surface)',
                                    border: '1px solid var(--primary-border)',
                                    padding: '5px 10px',
                                    borderRadius: '4px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.06em'
                                }}>
                                    AI-Powered Cloud OS
                                </span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '20px' }}>
                                {[
                                    { icon: <LayoutDashboard size={18} />, ...saasProduct.modules[0] },
                                    { icon: <CreditCard size={18} />, ...saasProduct.modules[1] },
                                    { icon: <CalendarCheck size={18} />, ...saasProduct.modules[2] },
                                    { icon: <BookOpen size={18} />, ...saasProduct.modules[3] },
                                    { icon: <Bus size={18} />, ...saasProduct.modules[4] },
                                    { icon: <BarChart3 size={18} />, ...saasProduct.modules[5] }
                                ].map((mod) => (
                                    <div key={mod.title} style={{
                                        background: 'white',
                                        border: '1px solid var(--border)',
                                        borderRadius: '12px',
                                        padding: '14px',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}>
                                        <div style={{ color: 'var(--primary)', marginBottom: '8px' }}>{mod.icon}</div>
                                        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-dark)' }}>{mod.title}</div>
                                        <div style={{ fontSize: '0.76rem', color: 'var(--text-light)', marginTop: '2px' }}>{mod.sub}</div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                                {saasProduct.portals.map((portal) => (
                                    <span key={portal} style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.7rem',
                                        fontWeight: 500,
                                        color: 'var(--text-dark)',
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border)',
                                        padding: '5px 10px',
                                        borderRadius: '4px'
                                    }}>
                                        {portal}
                                    </span>
                                ))}
                            </div>
                        </TiltCard3D>
                    </ScrollReveal3D>
                </div>
            </section>

            {/* 6. Featured Case Study — Sunsy Solar Field Sales CRM & Mobile App */}
            <section className="section-padding obsidian-grid-surface" style={{
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <ParticleMeshBg dark density={32} />
                <div className="aurora-orb aurora-orb-blue" style={{ width: '420px', height: '420px', top: '-160px', right: '-100px' }} aria-hidden="true" />
                <div style={{ position: 'absolute', bottom: '28px', left: '28px', opacity: 0.45, zIndex: 1 }} aria-hidden="true">
                    <Cube3D size={68} dark />
                </div>
                <div className="container grid-2" style={{ gap: '56px', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                    <div>
                        <span style={{
                            fontFamily: 'var(--font-mono)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            color: '#A7DCE2',
                            fontSize: '0.74rem',
                            fontWeight: 500,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            marginBottom: '18px'
                        }}>
                            <span style={{ width: '24px', height: '1.5px', background: '#A7DCE2', display: 'inline-block' }} />
                            Featured Case Study
                        </span>

                        <h2 style={{
                            fontSize: 'clamp(1.9rem, 3.4vw, 2.55rem)',
                            fontWeight: 800,
                            lineHeight: 1.2,
                            marginBottom: '18px',
                            letterSpacing: '-0.02em'
                        }}>
                            Field Sales Automation CRM &amp; Mobile App for Sunsy Solar
                        </h2>

                        <p style={{
                            fontSize: '1.05rem',
                            color: 'rgba(255, 255, 255, 0.78)',
                            lineHeight: 1.75,
                            marginBottom: '26px'
                        }}>
                            For <strong style={{ color: 'white' }}>Sunsy Solar</strong> (led by Vinit Waghmare), we engineered both their web platform and a complete Field Sales Automation CRM paired with a dedicated mobile app for the sales team — streamlining daily operations smoothly in the field.
                        </p>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                            gap: '12px',
                            marginBottom: '32px'
                        }}>
                            {[
                                'Web CRM Login Portal',
                                'Sales Team Mobile App',
                                'Field Sales Automation',
                                'On-Time Delivery & 100% Support'
                            ].map((point) => (
                                <div key={point} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.92)' }}>
                                    <CheckCircle size={17} color="#7BC4CE" style={{ flexShrink: 0 }} />
                                    {point}
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                            <a
                                href="https://www.sunsysolar.in/login"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                            >
                                Open CRM Portal <ExternalLink size={16} />
                            </a>
                            <a
                                href="https://www.sunsysolar.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline-light"
                            >
                                Visit Sunsy Solar <ExternalLink size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Structured Feature Showcase Card */}
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: '20px',
                        padding: '32px',
                        backdropFilter: 'blur(8px)'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '24px',
                            paddingBottom: '18px',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                            <div>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#A7DCE2', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                                    Live Product Ecosystem
                                </div>
                                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginTop: '4px' }}>
                                    sunsysolar.in/login
                                </div>
                            </div>
                            <span style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.68rem',
                                fontWeight: 500,
                                color: '#B7F0D2',
                                background: 'rgba(16, 185, 129, 0.12)',
                                border: '1px solid rgba(110, 231, 183, 0.28)',
                                padding: '5px 10px',
                                borderRadius: '4px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em'
                            }}>
                                Active
                            </span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '16px', marginBottom: '22px' }}>
                            {[
                                { icon: <LayoutDashboard size={20} />, label: 'Web CRM Portal', sub: 'Centralized operations' },
                                { icon: <Smartphone size={20} />, label: 'Mobile Sales App', sub: 'Built for field team' },
                                { icon: <MapPin size={20} />, label: 'Field Automation', sub: 'Smooth ground workflow' },
                                { icon: <Users size={20} />, label: 'Team Sync', sub: 'Reliable daily tracking' }
                            ].map((mod) => (
                                <div key={mod.label} style={{
                                    background: 'rgba(7, 11, 12, 0.6)',
                                    border: '1px solid rgba(196, 214, 217, 0.12)',
                                    borderRadius: '10px',
                                    padding: '18px'
                                }}>
                                    <div style={{ color: '#A7DCE2', marginBottom: '10px' }}>{mod.icon}</div>
                                    <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'white' }}>{mod.label}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>{mod.sub}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{
                            background: 'rgba(31, 122, 134, 0.14)',
                            border: '1px solid rgba(167, 220, 226, 0.22)',
                            borderRadius: '10px',
                            padding: '16px 18px',
                            fontSize: '0.9rem',
                            color: 'rgba(255,255,255,0.9)',
                            lineHeight: 1.55
                        }}>
                            &ldquo;On-time work, 100% support, and our sales team is very happy with the CRM &amp; mobile app.&rdquo;
                            <div style={{ marginTop: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#A7DCE2', fontWeight: 500 }}>
                                — Vinit Waghmare, Owner, Sunsy Solar
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Our Clients */}
            <section id="clients" className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 56px auto' }}>
                        <span className="section-eyebrow">Our Clients</span>
                        <h2 className="section-title">Businesses Powered by Austrix Innovations</h2>
                        <p className="section-subtitle">
                            We partner directly with business owners and teams to deliver reliable websites, custom CRMs, and mobile applications.
                        </p>
                    </div>

                    <div className="grid-3">
                        {clients.map((client, idx) => (
                            <ScrollReveal3D key={client.name} delay={idx * 100}>
                            <TiltCard3D
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: '12px',
                                    border: client.featured ? '1px solid var(--primary-border)' : '1px solid var(--border)',
                                    padding: '32px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: 'var(--shadow-sm)',
                                    height: '100%'
                                }}
                            >
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    gap: '12px',
                                    marginBottom: '16px'
                                }}>
                                    <div className="card-logo-box">
                                        <img
                                            src={client.logo}
                                            alt={`${client.name} logo`}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                    <span style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.68rem',
                                        fontWeight: 500,
                                        color: 'var(--primary)',
                                        background: 'var(--primary-soft)',
                                        padding: '4px 9px',
                                        borderRadius: '4px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.06em'
                                    }}>
                                        {client.category}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                                    {client.name}
                                </h3>
                                <div style={{ fontSize: '0.86rem', color: 'var(--text-light)', marginBottom: '14px' }}>
                                    Owner: <strong style={{ color: 'var(--text-dark)', fontWeight: 600 }}>{client.owner}</strong>
                                </div>

                                <p style={{ fontSize: '0.94rem', color: 'var(--text-body)', lineHeight: 1.65, marginBottom: '18px', flex: 1 }}>
                                    {client.description}
                                </p>

                                <div style={{
                                    fontSize: '0.82rem',
                                    fontWeight: 600,
                                    color: 'var(--text-dark)',
                                    background: 'var(--bg-light)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    padding: '10px 12px',
                                    marginBottom: '20px'
                                }}>
                                    Delivered: {client.workDone}
                                </div>

                                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                                    <a
                                        href={client.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            color: 'var(--primary)',
                                            fontWeight: 600,
                                            fontSize: '0.9rem',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        {client.displayUrl} <ExternalLink size={14} />
                                    </a>
                                    {client.extraLink && (
                                        <a
                                            href={client.extraLink.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '5px',
                                                color: 'white',
                                                background: 'var(--primary)',
                                                fontWeight: 600,
                                                fontSize: '0.8rem',
                                                padding: '6px 12px',
                                                borderRadius: '6px',
                                                textDecoration: 'none',
                                                marginLeft: 'auto'
                                            }}
                                        >
                                            {client.extraLink.label} <ExternalLink size={12} />
                                        </a>
                                    )}
                                </div>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Client Reviews / Testimonials */}
            <section id="reviews" className="section-padding" style={{ backgroundColor: 'var(--bg-light)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 56px auto' }}>
                        <span className="section-eyebrow">Client Reviews</span>
                        <h2 className="section-title">What Our Clients Say</h2>
                        <p className="section-subtitle">
                            Real feedback from business owners who trust Austrix Innovations for delivery quality and ongoing support.
                        </p>
                    </div>

                    <div className="grid-3">
                        {testimonials.map((item, idx) => (
                            <ScrollReveal3D key={item.author} delay={idx * 100}>
                            <TiltCard3D
                                style={{
                                    padding: '32px',
                                    background: 'white',
                                    borderRadius: '18px',
                                    border: '1px solid var(--border)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: 'var(--shadow-sm)',
                                    height: '100%'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <div style={{ display: 'flex', gap: '3px' }} aria-label="5 out of 5 stars">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                                        ))}
                                    </div>
                                    <span style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.68rem',
                                        fontWeight: 500,
                                        color: 'var(--primary)',
                                        background: 'var(--primary-soft)',
                                        padding: '4px 9px',
                                        borderRadius: '4px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.06em'
                                    }}>
                                        {item.highlight}
                                    </span>
                                </div>

                                <div style={{ position: 'relative', flex: 1, marginBottom: '24px' }}>
                                    <Quote size={20} color="rgba(15, 76, 84, 0.28)" style={{ marginBottom: '8px' }} />
                                    <p style={{ fontSize: '0.97rem', color: 'var(--text-body)', lineHeight: 1.7 }}>
                                        &ldquo;{item.quote}&rdquo;
                                    </p>
                                </div>

                                <div style={{ paddingTop: '18px', borderTop: '1px solid var(--border)' }}>
                                    <strong style={{ display: 'block', color: 'var(--text-dark)', fontSize: '1.05rem', fontWeight: 700 }}>
                                        {item.author}
                                    </strong>
                                    <span style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-light)', marginBottom: '6px' }}>
                                        {item.role}
                                    </span>
                                    <a
                                        href={item.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '5px',
                                            fontSize: '0.82rem',
                                            fontWeight: 600,
                                            color: 'var(--primary)',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        {item.displayUrl} <ExternalLink size={12} />
                                    </a>
                                </div>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. Group Structure — Parent Company & 2 Divisions (IT + BFSI) */}
            <section id="divisions" className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 56px auto' }}>
                        <span className="section-eyebrow">Our Group Structure</span>
                        <h2 className="section-title">One Parent Company, Two Specialized Divisions</h2>
                        <p className="section-subtitle">
                            Austrix Innovations operates across two focused verticals — delivering enterprise IT solutions right here and driving BFSI careers through our own partner venture, Austrix BFSI Academy.
                        </p>
                    </div>

                    <div className="grid-2" style={{ gap: '32px' }}>
                        {divisions.map((division, idx) => (
                            <ScrollReveal3D key={division.id} delay={idx * 120}>
                            <TiltCard3D
                                maxTilt={6}
                                style={{
                                    backgroundColor: division.isCurrent ? 'var(--bg-light)' : 'white',
                                    borderRadius: '12px',
                                    border: division.isCurrent ? '1px solid var(--border)' : '1px solid var(--primary-border)',
                                    padding: '38px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: 'var(--shadow-sm)',
                                    height: '100%'
                                }}
                            >
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: '12px',
                                    marginBottom: '20px'
                                }}>
                                    {division.logo ? (
                                        <div style={{ height: '46px', display: 'flex', alignItems: 'center' }}>
                                            <img
                                                src={division.logo}
                                                alt={`${division.name} logo`}
                                                loading="lazy"
                                                decoding="async"
                                                style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
                                            />
                                        </div>
                                    ) : (
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            borderRadius: '10px',
                                            background: 'var(--primary-soft)',
                                            color: 'var(--primary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {division.id === 'it' ? <Code2 size={24} /> : <GraduationCap size={26} />}
                                        </div>
                                    )}
                                    <span style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.68rem',
                                        fontWeight: 500,
                                        color: 'var(--primary)',
                                        background: 'var(--primary-soft)',
                                        border: '1px solid var(--primary-border)',
                                        padding: '4px 10px',
                                        borderRadius: '4px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.06em'
                                    }}>
                                        {division.badge}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '4px' }}>
                                    {division.name}
                                </h3>
                                <div style={{ fontSize: '0.92rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '14px' }}>
                                    {division.tagline}
                                </div>
                                <p style={{ fontSize: '0.96rem', color: 'var(--text-body)', lineHeight: 1.7, marginBottom: '24px' }}>
                                    {division.description}
                                </p>

                                {division.highlights && (
                                    <ul style={{ listStyle: 'none', padding: 0, marginBottom: '28px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                                        {division.highlights.map((item) => (
                                            <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-dark)', fontSize: '0.94rem', fontWeight: 500 }}>
                                                <CheckCircle size={17} color="var(--primary)" style={{ flexShrink: 0 }} />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {division.partners && (
                                    <div style={{
                                        background: 'var(--bg-light)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '14px',
                                        padding: '20px',
                                        marginBottom: '28px',
                                        flex: 1
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            fontSize: '0.78rem',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.8px',
                                            color: 'var(--text-light)',
                                            marginBottom: '12px'
                                        }}>
                                            <Building2 size={14} color="var(--primary)" />
                                            Institutional &amp; Channel Partners
                                        </div>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                                            {bfsiPartners.map((partner) => (
                                                <span key={partner} className="partner-chip">
                                                    {partner}
                                                </span>
                                            ))}
                                        </div>
                                        <p style={{ fontSize: '0.84rem', color: 'var(--text-body)', lineHeight: 1.55 }}>
                                            {division.partnerNote}
                                        </p>
                                    </div>
                                )}

                                <div>
                                    {division.isCurrent ? (
                                        <Link to="/services" className="btn-secondary">
                                            Explore IT Services <ArrowRight size={16} />
                                        </Link>
                                    ) : (
                                        <a
                                            href={division.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-primary"
                                        >
                                            Visit {division.displayUrl} <ExternalLink size={16} />
                                        </a>
                                    )}
                                </div>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9. Why Leading Companies Choose Us */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 56px auto' }}>
                        <span className="section-eyebrow">Why Austrix</span>
                        <h2 className="section-title">Why Businesses Choose Us</h2>
                        <p className="section-subtitle">
                            We combine engineering discipline with real business understanding to deliver software that lasts.
                        </p>
                    </div>

                    <div className="grid-3">
                        {[
                            {
                                icon: <Zap size={28} />,
                                title: 'On-Time Delivery',
                                desc: 'Structured sprints and clear communication keep every milestone and product launch right on schedule.'
                            },
                            {
                                icon: <Shield size={28} />,
                                title: 'Reliable Engineering',
                                desc: 'Clean, maintainable architecture with security best practices built into every web and mobile product.'
                            },
                            {
                                icon: <Clock size={28} />,
                                title: '100% Dedicated Support',
                                desc: 'We stay with you after launch — ensuring your CRM, website, and apps run smoothly every day.'
                            }
                        ].map((feature, index) => (
                            <ScrollReveal3D key={index} delay={index * 100}>
                            <TiltCard3D
                                style={{
                                    background: 'white',
                                    padding: '32px',
                                    borderRadius: '18px',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-sm)',
                                    height: '100%'
                                }}
                            >
                                <div style={{
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: '12px',
                                    background: 'var(--primary-soft)',
                                    color: 'var(--primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '22px'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '10px' }}>
                                    {feature.title}
                                </h3>
                                <p style={{ color: 'var(--text-body)', lineHeight: 1.65, fontSize: '0.95rem' }}>
                                    {feature.desc}
                                </p>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* 10. Our Proven Process */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 56px auto' }}>
                        <span className="section-eyebrow">Workflow</span>
                        <h2 className="section-title">How We Deliver Excellence</h2>
                        <p className="section-subtitle">
                            From discovery to deployment, we follow a transparent process designed for smooth launches.
                        </p>
                    </div>

                    <div className="grid-4">
                        {[
                            { step: '01', title: 'Discovery', desc: 'Understanding your workflow, goals, and requirements.' },
                            { step: '02', title: 'Design', desc: 'Crafting clean, practical, and easy-to-use interfaces.' },
                            { step: '03', title: 'Development', desc: 'Building scalable web, mobile, and CRM solutions.' },
                            { step: '04', title: 'Launch & Support', desc: 'Smooth go-live backed by reliable ongoing support.' }
                        ].map((item, idx) => (
                            <ScrollReveal3D key={item.step} delay={idx * 90}>
                            <TiltCard3D
                                maxTilt={7}
                                style={{
                                    textAlign: 'center',
                                    padding: '28px 20px',
                                    background: 'var(--bg-light)',
                                    borderRadius: '18px',
                                    border: '1px solid var(--border)',
                                    height: '100%'
                                }}
                            >
                                <div style={{
                                    fontSize: '3.2rem',
                                    fontWeight: 800,
                                    lineHeight: 1,
                                    marginBottom: '14px'
                                }} className="gradient-heading">
                                    {item.step}
                                </div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '8px' }}>
                                    {item.title}
                                </h3>
                                <p style={{ color: 'var(--text-body)', lineHeight: 1.6, fontSize: '0.92rem' }}>
                                    {item.desc}
                                </p>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* 11. CTA Section */}
            <section className="section-padding obsidian-grid-surface" style={{
                color: 'white',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <ParticleMeshBg dark density={28} />
                <div style={{ position: 'absolute', top: '32px', right: '40px', opacity: 0.45, zIndex: 1 }} aria-hidden="true">
                    <Cube3D size={64} dark />
                </div>
                <div className="container" style={{ maxWidth: '720px', position: 'relative', zIndex: 2 }}>
                    <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '18px', letterSpacing: '-0.02em' }}>
                        Ready to Build Your Next Digital Product?
                    </h2>
                    <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.78)', marginBottom: '36px', lineHeight: 1.7 }}>
                        Whether you need a business website, custom CRM, or field sales mobile app — let&apos;s turn your idea into a dependable solution.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                        <Link to="/contact" className="btn-white">
                            Get a Free Quote <ArrowRight size={17} />
                        </Link>
                        <Link to="/services" className="btn-outline-light">
                            Explore Services
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
