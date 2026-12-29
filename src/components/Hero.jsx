import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, Smartphone, ShieldCheck } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container hero-grid">
                {/* Left Content — 100% IT Division Focus */}
                <div>
                    <span className="section-eyebrow-pill">
                        <Code2 size={14} /> IT Solutions &amp; Software Engineering
                    </span>

                    <h1 style={{
                        fontSize: 'clamp(2.4rem, 4.8vw, 3.85rem)',
                        lineHeight: 1.12,
                        marginBottom: '22px',
                        fontWeight: 800,
                        color: 'var(--text-dark)',
                        letterSpacing: '-0.03em'
                    }}>
                        Engineering <span style={{ color: 'var(--primary)' }}>Scalable</span> Software &amp; Digital Products
                    </h1>

                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--text-body)',
                        marginBottom: '32px',
                        maxWidth: '560px',
                        lineHeight: 1.75
                    }}>
                        Austrix Innovations builds custom web platforms, mobile apps, field sales automation CRMs, and cloud-ready systems — delivered on time with 100% dedicated support.
                    </p>

                    <div className="hero-actions">
                        <Link to="/services" className="btn-primary">
                            Explore IT Services <ArrowRight size={17} />
                        </Link>
                        <Link to="/contact" className="btn-secondary">
                            Start a Project
                        </Link>
                    </div>

                    <div className="hero-trust-row">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-dark)', fontWeight: 500 }}>
                            <CheckCircle2 size={16} color="var(--primary)" /> On-Time Delivery
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-dark)', fontWeight: 500 }}>
                            <ShieldCheck size={16} color="var(--primary)" /> 100% Support
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-dark)', fontWeight: 500 }}>
                            <Smartphone size={16} color="var(--primary)" /> Web &amp; Mobile Apps
                        </span>
                    </div>
                </div>

                {/* Right Visual */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        width: '100%',
                        aspectRatio: '4 / 3',
                        backgroundColor: 'var(--bg-light)',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                        boxShadow: 'var(--shadow-lg)'
                    }}>
                        <img
                            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=900"
                            alt="Austrix Innovations Software Engineering Dashboard"
                            fetchPriority="high"
                            decoding="async"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
                    </div>

                    {/* Subtle Floating Product Pill */}
                    <div style={{
                        position: 'absolute',
                        bottom: '18px',
                        left: '18px',
                        right: '18px',
                        background: 'rgba(15, 23, 42, 0.9)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        color: 'white',
                        padding: '16px 20px',
                        borderRadius: '14px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        flexWrap: 'wrap'
                    }}>
                        <div>
                            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#93C5FD', fontWeight: 600 }}>
                                Recent Delivery
                            </div>
                            <div style={{ fontSize: '0.96rem', fontWeight: 700, marginTop: '2px' }}>
                                Field Sales CRM &amp; Mobile App — Sunsy Solar
                            </div>
                        </div>
                        <a
                            href="https://www.sunsysolar.in/login"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                color: 'white',
                                background: 'var(--primary)',
                                padding: '8px 14px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            View Portal
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
