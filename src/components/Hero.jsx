import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, Smartphone, ShieldCheck } from 'lucide-react';
import { HeroScene3D, ParticleMeshBg } from './Effects3D';

const Hero = () => {
    return (
        <section className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* 3D Particle Network + Ambient Aurora Orbs + Perspective Grid Floor */}
            <ParticleMeshBg density={38} />
            <div className="aurora-orb aurora-orb-blue" style={{ width: '420px', height: '420px', top: '-120px', right: '-80px' }} aria-hidden="true" />
            <div className="aurora-orb aurora-orb-cyan" style={{ width: '340px', height: '340px', bottom: '-100px', left: '-100px' }} aria-hidden="true" />
            <div className="hero-3d-grid-floor" aria-hidden="true" />

            <div className="container hero-grid" style={{ position: 'relative', zIndex: 2 }}>
                {/* Left Content — 100% IT Division Focus */}
                <div>
                    <span className="section-eyebrow-pill">
                        <Code2 size={14} /> IT Solutions &amp; Software Engineering
                    </span>

                    <h1 style={{
                        fontSize: 'clamp(2.45rem, 4.9vw, 3.9rem)',
                        lineHeight: 1.1,
                        marginBottom: '22px',
                        fontWeight: 800,
                        color: 'var(--text-dark)',
                        letterSpacing: '-0.03em'
                    }}>
                        Engineering <span className="gradient-heading">Scalable</span> Software &amp; Digital Products
                    </h1>

                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--text-body)',
                        marginBottom: '32px',
                        maxWidth: '550px',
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

                {/* Right Interactive 3D Ecosystem Visual */}
                <div>
                    <HeroScene3D />
                </div>
            </div>
        </section>
    );
};

export default Hero;
