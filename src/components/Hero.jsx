import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Smartphone, ShieldCheck } from 'lucide-react';
import { HeroScene3D, ParticleMeshBg } from './Effects3D';

const Hero = () => {
    return (
        <section className="hero-section">
            {/* Subtle 3D Particle Network + Ambient Metallic Wash + Grid Floor */}
            <ParticleMeshBg density={34} />
            <div className="aurora-orb aurora-orb-blue" style={{ width: '400px', height: '400px', top: '-120px', right: '-80px' }} aria-hidden="true" />
            <div className="hero-3d-grid-floor" aria-hidden="true" />

            <div className="container hero-grid" style={{ position: 'relative', zIndex: 2 }}>
                {/* Left Content — Editorial, sharp, zero generic blue pills */}
                <div>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.45rem, 5.1vw, 4.15rem)',
                        lineHeight: 1.12,
                        marginBottom: '24px',
                        fontWeight: 700,
                        color: 'var(--text-dark)',
                        letterSpacing: '-0.035em'
                    }}>
                        Software Built to Run{' '}
                        <span style={{ color: 'var(--primary)' }}>Real</span>{' '}
                        <span style={{
                            color: 'var(--primary)',
                            borderBottom: '3px solid var(--primary)',
                            paddingBottom: '2px',
                            display: 'inline-block'
                        }}>
                            Businesses.
                        </span>
                    </h1>

                    <p style={{
                        fontSize: '1.08rem',
                        color: 'var(--text-body)',
                        marginBottom: '34px',
                        maxWidth: '520px',
                        lineHeight: 1.75
                    }}>
                        We engineer all types of software — custom web &amp; mobile apps, SaaS, ERP, CRM, automation, and our own AI-powered School OS (EduTechno) — shipped on time with 100% dedicated support.
                    </p>

                    <div className="hero-actions">
                        <Link to="/services" className="btn-primary">
                            Explore Services <ArrowRight size={16} />
                        </Link>
                        <Link to="/contact" className="btn-secondary">
                            Start a Project
                        </Link>
                    </div>

                    <div className="hero-trust-row">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: 'var(--text-dark)', fontWeight: 500 }}>
                            <CheckCircle2 size={15} color="var(--primary)" /> On-Time Delivery
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: 'var(--text-dark)', fontWeight: 500 }}>
                            <ShieldCheck size={15} color="var(--primary)" /> 100% Support
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: 'var(--text-dark)', fontWeight: 500 }}>
                            <Smartphone size={15} color="var(--primary)" /> Web, Mobile &amp; CRM
                        </span>
                    </div>
                </div>

                {/* Right Interactive 3D Obsidian Showcase */}
                <div>
                    <HeroScene3D />
                </div>
            </div>
        </section>
    );
};

export default Hero;
