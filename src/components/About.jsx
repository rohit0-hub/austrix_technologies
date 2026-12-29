import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, Code2, GraduationCap, ExternalLink, CheckCircle, Building2, ArrowRight } from 'lucide-react';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D, Cube3D } from './Effects3D';
import { divisions, bfsiPartners, teamMembers, saasProduct } from '../data/companyData';

const About = () => {
    const leaders = [
        {
            name: "Anita Tembhurne",
            role: "Founder & Director",
            bio: "Anita leads Austrix Innovations with a clear focus on building dependable software, long-term client relationships, and a people-first culture. Under her direction, the company has grown across both IT solutions and BFSI talent development.",
            quote: "Good software is built on trust — clear communication, honest timelines, and standing behind every project we deliver."
        },
        {
            name: "Ayush Tembhurne",
            role: "Co-Founder & CTO",
            bio: "Ayush drives technology strategy and product engineering at Austrix Innovations — overseeing our flagship EduTechno School OS SaaS, multi-portal HRMS and payroll systems, custom web and mobile apps, and cloud architecture for growing businesses.",
            quote: "We build practical, maintainable software designed to solve real operational problems and keep working reliably long after launch."
        }
    ];

    return (
        <div style={{ paddingTop: '112px', minHeight: '100vh', backgroundColor: 'var(--bg-white)', position: 'relative', overflow: 'hidden' }}>
            <div className="aurora-orb aurora-orb-blue" style={{ width: '380px', height: '380px', top: '20px', right: '-120px' }} aria-hidden="true" />
            <div className="aurora-orb aurora-orb-cyan" style={{ width: '320px', height: '320px', top: '340px', left: '-120px' }} aria-hidden="true" />
            <div className="desktop-accent-cube" style={{ position: 'absolute', top: '128px', right: '6%', opacity: 0.7 }} aria-hidden="true">
                <Cube3D size={56} />
            </div>
            <SEO
                title="About Us"
                description="Meet the leadership behind Austrix Innovations — Anita Tembhurne (Founder & Director) and Ayush Tembhurne (Co-Founder & CTO) — driving our IT Solutions division and Austrix BFSI Academy."
                keywords="About Austrix Innovations, Anita Tembhurne, Ayush Tembhurne, Austrix BFSI Academy, Nagpur IT company leadership"
                path="/about"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'About', path: '/about' }
                ]}
            />
            {/* Hero Section of About Page */}
            <div className="container" style={{ paddingBottom: '80px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '72px' }}>
                    <span className="section-eyebrow">About Austrix Innovations</span>
                    <h1 style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.3rem)', fontWeight: 800, marginBottom: '20px', color: 'var(--text-dark)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                        Driving Innovation Through Technology &amp; Talent
                    </h1>
                    <p style={{ fontSize: '1.12rem', color: 'var(--text-body)', lineHeight: 1.7 }}>
                        Austrix Innovations is the parent company behind our IT engineering division and our specialized BFSI venture, Austrix BFSI Academy — built on quality delivery and long-term trust.
                    </p>
                </div>

                {/* Leadership Team Section */}
                <section style={{ marginBottom: '88px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '12px' }}>
                            Meet Our Leadership
                        </h2>
                        <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', maxWidth: '600px', margin: '0 auto' }}>
                            The driving force behind our commitment to excellence and innovation.
                        </p>
                    </div>

                    <div className="grid-2" style={{ gap: '36px' }}>
                        {leaders.map((leader, index) => (
                            <ScrollReveal3D key={index} delay={index * 120}>
                            <TiltCard3D maxTilt={6} style={{
                                backgroundColor: 'white',
                                borderRadius: '14px',
                                overflow: 'hidden',
                                border: '1px solid var(--border)',
                                boxShadow: 'var(--shadow-sm)',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%'
                            }}>
                                <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ paddingBottom: '20px', marginBottom: '24px', borderBottom: '1px solid var(--border)' }}>
                                        <h3 style={{ fontSize: '1.7rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                                            {leader.name}
                                        </h3>
                                        <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            {leader.role}
                                        </p>
                                    </div>

                                    <p style={{ color: 'var(--text-body)', lineHeight: 1.7, marginBottom: '28px', flex: 1 }}>
                                        {leader.bio}
                                    </p>

                                    <div style={{ position: 'relative', paddingLeft: '26px', fontStyle: 'italic', color: 'var(--text-dark)', lineHeight: 1.6 }}>
                                        <div style={{ position: 'absolute', left: 0, top: 2, color: 'rgba(15, 76, 84, 0.3)' }}>
                                            <Quote size={18} />
                                        </div>
                                        &ldquo;{leader.quote}&rdquo;
                                    </div>
                                </div>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </section>

                {/* Core Team / Employees Section */}
                <section style={{ marginBottom: '96px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <span className="section-eyebrow">Our Team</span>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '12px' }}>
                            Meet the People Behind the Work
                        </h2>
                        <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', maxWidth: '620px', margin: '0 auto' }}>
                            Our core team of product, engineering, and people leaders turning ideas into dependable software.
                        </p>
                    </div>

                    <div className="grid-2" style={{ gap: '28px' }}>
                        {teamMembers.map((member, idx) => (
                            <ScrollReveal3D key={member.name} delay={idx * 100}>
                            <TiltCard3D
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: '12px',
                                    border: '1px solid var(--border)',
                                    padding: '32px',
                                    boxShadow: 'var(--shadow-sm)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%'
                                }}
                            >
                                <div style={{ paddingBottom: '16px', marginBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                                        {member.name}
                                    </h3>
                                    <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.7px', lineHeight: 1.45 }}>
                                        {member.role}
                                    </p>
                                </div>
                                <p style={{ color: 'var(--text-body)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                                    {member.description}
                                </p>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </section>

                {/* Our Group Divisions */}
                <section style={{ marginBottom: '96px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <span className="section-eyebrow">Our Ventures</span>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '12px' }}>
                            Two Focused Divisions Under One Brand
                        </h2>
                    </div>

                    <div className="grid-2" style={{ gap: '32px' }}>
                        {divisions.map((division, idx) => (
                            <ScrollReveal3D key={division.id} delay={idx * 120}>
                            <TiltCard3D
                                maxTilt={6}
                                style={{
                                    backgroundColor: division.isCurrent ? 'var(--bg-light)' : 'white',
                                    borderRadius: '14px',
                                    border: '1px solid var(--border)',
                                    padding: '36px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: 'var(--shadow-sm)',
                                    height: '100%'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
                                    {division.logo ? (
                                        <div style={{ height: '44px', display: 'flex', alignItems: 'center' }}>
                                            <img
                                                src={division.logo}
                                                alt={`${division.name} logo`}
                                                width="140"
                                                height="40"
                                                loading="lazy"
                                                decoding="async"
                                                style={{
                                                    height: '40px',
                                                    width: 'auto',
                                                    objectFit: 'contain',
                                                    borderRadius: division.isSquareLogo ? '8px' : '0'
                                                }}
                                            />
                                        </div>
                                    ) : (
                                        <div style={{
                                            width: '48px', height: '48px', borderRadius: '10px',
                                            background: 'var(--primary-soft)', color: 'var(--primary)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            {division.id === 'it' ? <Code2 size={22} /> : <GraduationCap size={24} />}
                                        </div>
                                    )}
                                    <span style={{
                                        fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)',
                                        background: 'var(--primary-soft)', padding: '5px 12px',
                                        borderRadius: '999px', textTransform: 'uppercase', letterSpacing: '0.5px'
                                    }}>
                                        {division.badge}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '6px' }}>
                                    {division.name}
                                </h3>
                                <p style={{ color: 'var(--text-body)', lineHeight: 1.65, marginBottom: '20px', fontSize: '0.96rem' }}>
                                    {division.description}
                                </p>

                                {division.highlights && (
                                    <ul style={{ listStyle: 'none', padding: 0, marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                                        {division.highlights.map((item) => (
                                            <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-dark)', fontSize: '0.93rem', fontWeight: 500 }}>
                                                <CheckCircle size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {division.partners && (
                                    <div style={{
                                        background: 'var(--bg-light)', border: '1px solid var(--border)',
                                        borderRadius: '12px', padding: '18px', marginBottom: '24px', flex: 1
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', color: 'var(--text-light)', marginBottom: '12px' }}>
                                            <Building2 size={14} color="var(--primary)" /> Institutional &amp; Channel Partners
                                        </div>
                                        <div className="partner-logo-grid" style={{ marginBottom: 0 }}>
                                            {bfsiPartners.map((partner) => (
                                                <div
                                                    key={partner.name}
                                                    className={`partner-logo-tile ${partner.dark ? 'partner-logo-tile-dark' : ''}`}
                                                    title={partner.name}
                                                >
                                                    <img
                                                        src={partner.logo}
                                                        alt={`${partner.name} logo`}
                                                        width="120"
                                                        height="32"
                                                        loading="lazy"
                                                        decoding="async"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div>
                                    {division.isCurrent ? (
                                        <Link to="/services" className="btn-secondary">
                                            Explore Services <ArrowRight size={16} />
                                        </Link>
                                    ) : (
                                        <a href={division.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                                            Visit {division.displayUrl} <ExternalLink size={16} />
                                        </a>
                                    )}
                                </div>
                            </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                    <ScrollReveal3D delay={160}>
                        <TiltCard3D
                            maxTilt={4}
                            style={{
                                marginTop: '28px',
                                background: 'linear-gradient(135deg, var(--primary-soft) 0%, #FFFFFF 100%)',
                                border: '1px solid var(--primary-border)',
                                borderRadius: '14px',
                                padding: '32px',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                                <div style={{ maxWidth: '680px', display: 'flex', gap: '18px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                    <div className="card-logo-box" style={{ width: '56px', height: '56px' }}>
                                        <img src={saasProduct.logo} alt="EduTechno logo" width="44" height="44" loading="lazy" decoding="async" />
                                    </div>
                                    <div style={{ flex: 1, minWidth: '220px' }}>
                                        <span className="section-eyebrow" style={{ marginBottom: '8px' }}>
                                            {saasProduct.badge}
                                        </span>
                                        <h3 style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                                            {saasProduct.name} — {saasProduct.tagline}
                                        </h3>
                                        <p style={{ color: 'var(--text-body)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                                            {saasProduct.description}
                                        </p>
                                    </div>
                                </div>
                                <a href={saasProduct.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                                    Visit {saasProduct.displayUrl} <ExternalLink size={16} />
                                </a>
                            </div>
                        </TiltCard3D>
                    </ScrollReveal3D>
                </section>

                {/* Company Story / Journey */}
                <div className="grid-2" style={{ gap: '56px', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '18px', color: 'var(--text-dark)' }}>Our Journey</h2>
                        <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', marginBottom: '18px', lineHeight: 1.75 }}>
                            <strong>From a Vision to Reality.</strong> Austrix began as a small team with a big idea: that technology should be an enabler, not a barrier. Under the leadership of Anita Tembhurne and Ayush Tembhurne, we have grown from a boutique agency into a multi-division technology and talent partner.
                        </p>
                        <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', lineHeight: 1.75, marginBottom: '22px' }}>
                            Our journey is defined by the challenges we&apos;ve solved and the businesses we&apos;ve helped scale. Every line of code we write is a step towards a more efficient, digital future.
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                            {['User-Centric Design', 'Scalable Architecture', 'On-Time Delivery', '100% Dedicated Support'].map((item, index) => (
                                <li key={index} style={{ fontSize: '0.98rem', color: 'var(--text-dark)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <CheckCircle size={17} color="var(--primary)" style={{ flexShrink: 0 }} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <div style={{ aspectRatio: '4 / 3', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
                            <img
                                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=900"
                                alt="Austrix Innovations Workspace"
                                width="900"
                                height="675"
                                loading="lazy"
                                decoding="async"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div style={{ backgroundColor: 'var(--bg-light)', padding: '72px 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container grid-4">
                    {[
                        { number: '2', label: 'Core Divisions (IT & BFSI)' },
                        { number: '4+', label: 'BFSI Channel Partners' },
                        { number: '100%', label: 'Support Commitment' },
                        { number: 'On-Time', label: 'Project Delivery' }
                    ].map((stat, index) => (
                        <div key={index}>
                            <div style={{ fontSize: '2.6rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '6px' }}>{stat.number}</div>
                            <div style={{ fontSize: '0.98rem', color: 'var(--text-dark)', fontWeight: 600 }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
