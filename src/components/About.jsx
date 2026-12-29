import React from 'react';
import { Link } from 'react-router-dom';
import {
    Quote,
    Code2,
    GraduationCap,
    ExternalLink,
    CheckCircle,
    Building2,
    ArrowRight,
    MapPin,
    Layers,
    ShieldCheck
} from 'lucide-react';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D, Cube3D, ParticleMeshBg } from './Effects3D';
import { divisions, bfsiPartners, teamMembers, saasProduct } from '../data/companyData';

const getInitials = (name) =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');

const About = () => {
    const leaders = [
        {
            index: '01 / LEADERSHIP',
            name: 'Anita Tembhurne',
            role: 'Founder & Director',
            bio: 'Anita leads Austrix Innovations with a clear focus on building dependable software, long-term client relationships, and a people-first culture. Under her direction, the company has grown across both IT solutions and BFSI talent development.',
            quote: 'Good software is built on trust — clear communication, honest timelines, and standing behind every project we deliver.'
        },
        {
            index: '02 / LEADERSHIP',
            name: 'Ayush Tembhurne',
            role: 'Co-Founder & CTO',
            bio: 'Ayush drives technology strategy and product engineering at Austrix Innovations — overseeing our flagship EduTechno School OS SaaS, multi-portal HRMS and payroll systems, custom web and mobile apps, and cloud architecture for growing businesses.',
            quote: 'We build practical, maintainable software designed to solve real operational problems and keep working reliably long after launch.'
        }
    ];

    const quickFacts = [
        { icon: <MapPin size={16} />, label: 'Headquarters', value: 'Nagpur, Maharashtra' },
        { icon: <Layers size={16} />, label: 'Divisions', value: 'IT Solutions & BFSI' },
        { icon: <Code2 size={16} />, label: 'Flagship SaaS', value: 'EduTechno School OS' },
        { icon: <ShieldCheck size={16} />, label: 'Approach', value: 'On-Time & 100% Support' },
    ];

    return (
        <div style={{ paddingTop: '116px', minHeight: '100vh', backgroundColor: 'var(--bg-white)', position: 'relative', overflow: 'hidden' }}>
            <SEO
                title="About Us"
                description="Meet the leadership and core engineering team behind Austrix Innovations — Anita Tembhurne (Founder & Director), Ayush Tembhurne (Co-Founder & CTO), our IT Solutions division, EduTechno SaaS, and Austrix BFSI Academy."
                keywords="About Austrix Innovations, Anita Tembhurne, Ayush Tembhurne, Rohit Dekate, Austrix BFSI Academy, EduTechno, Nagpur IT company"
                path="/about"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'About', path: '/about' }
                ]}
            />

            <div className="aurora-orb aurora-orb-blue" style={{ width: '400px', height: '400px', top: '0', right: '-120px' }} aria-hidden="true" />
            <div className="desktop-accent-cube" style={{ position: 'absolute', top: '126px', right: '6%', opacity: 0.7 }} aria-hidden="true">
                <Cube3D size={56} />
            </div>

            {/* Hero Header */}
            <section style={{ paddingBottom: '64px', position: 'relative', zIndex: 2 }}>
                <div className="container">
                    <div style={{ maxWidth: '820px', margin: '0 auto 48px auto', textAlign: 'center' }}>
                        <span className="section-eyebrow">About Austrix Innovations</span>
                        <h1 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2.3rem, 4.7vw, 3.55rem)',
                            fontWeight: 700,
                            marginBottom: '20px',
                            color: 'var(--text-dark)',
                            lineHeight: 1.12,
                            letterSpacing: '-0.03em'
                        }}>
                            Driving Innovation Through <span style={{ color: 'var(--primary)' }}>Technology &amp; Talent.</span>
                        </h1>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', lineHeight: 1.75 }}>
                            Austrix Innovations is the parent company behind our full-spectrum IT engineering division, our own SaaS product EduTechno, and our specialized BFSI venture, Austrix BFSI Academy.
                        </p>
                    </div>

                    {/* Crisp 4-card Quick Facts Strip */}
                    <div className="grid-4">
                        {quickFacts.map((fact) => (
                            <div key={fact.label} style={{
                                background: 'var(--bg-surface)',
                                border: '1px solid var(--border)',
                                borderRadius: '10px',
                                padding: '18px 20px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                <div style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '8px',
                                    background: 'var(--primary-soft)',
                                    border: '1px solid var(--primary-border)',
                                    color: 'var(--primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                }}>
                                    {fact.icon}
                                </div>
                                <div style={{ minWidth: 0 }}>
                                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                                        {fact.label}
                                    </div>
                                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                                        {fact.value}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team Section (Clean Typographic Monogram Cards — No Photos) */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <span className="section-eyebrow">Founders</span>
                        <h2 className="section-title">Meet Our Leadership</h2>
                        <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            The driving force behind our commitment to honest engineering and long-term trust.
                        </p>
                    </div>

                    <div className="grid-2" style={{ gap: '32px' }}>
                        {leaders.map((leader, index) => (
                            <ScrollReveal3D key={leader.name} delay={index * 110}>
                                <TiltCard3D maxTilt={6} style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderRadius: '14px',
                                    overflow: 'hidden',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-sm)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%'
                                }}>
                                    <div style={{ padding: '38px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '16px',
                                            paddingBottom: '22px',
                                            marginBottom: '22px',
                                            borderBottom: '1px solid var(--border)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                                <div style={{
                                                    width: '54px',
                                                    height: '54px',
                                                    borderRadius: '12px',
                                                    background: 'var(--bg-dark)',
                                                    color: '#A7DCE2',
                                                    fontFamily: 'var(--font-display)',
                                                    fontWeight: 700,
                                                    fontSize: '1.15rem',
                                                    letterSpacing: '0.02em',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    border: '1px solid rgba(167, 220, 226, 0.25)',
                                                    flexShrink: 0
                                                }}>
                                                    {getInitials(leader.name)}
                                                </div>
                                                <div>
                                                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '3px', lineHeight: 1.2 }}>
                                                        {leader.name}
                                                    </h3>
                                                    <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontWeight: 500, fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                                        {leader.role}
                                                    </p>
                                                </div>
                                            </div>
                                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-light)', letterSpacing: '0.08em' }}>
                                                {leader.index.split(' / ')[0]}
                                            </span>
                                        </div>

                                        <p style={{ color: 'var(--text-body)', lineHeight: 1.72, marginBottom: '26px', flex: 1, fontSize: '0.98rem' }}>
                                            {leader.bio}
                                        </p>

                                        <div style={{
                                            position: 'relative',
                                            paddingLeft: '28px',
                                            paddingTop: '14px',
                                            borderTop: '1px dashed var(--border)',
                                            fontStyle: 'italic',
                                            color: 'var(--text-dark)',
                                            lineHeight: 1.62,
                                            fontSize: '0.95rem'
                                        }}>
                                            <div style={{ position: 'absolute', left: 0, top: '16px', color: 'rgba(15, 76, 84, 0.35)' }}>
                                                <Quote size={18} />
                                            </div>
                                            &ldquo;{leader.quote}&rdquo;
                                        </div>
                                    </div>
                                </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Team / Employees Section */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <span className="section-eyebrow">Our Team</span>
                        <h2 className="section-title">Meet the People Behind the Work</h2>
                        <p className="section-subtitle" style={{ maxWidth: '620px', margin: '0 auto' }}>
                            Our core team of product, engineering, and people leaders turning requirements into dependable software.
                        </p>
                    </div>

                    <div className="grid-2" style={{ gap: '24px' }}>
                        {teamMembers.map((member, idx) => (
                            <ScrollReveal3D key={member.name} delay={idx * 85}>
                                <TiltCard3D
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        padding: '30px',
                                        boxShadow: 'var(--shadow-sm)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        height: '100%'
                                    }}
                                >
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '14px',
                                        paddingBottom: '16px',
                                        marginBottom: '16px',
                                        borderBottom: '1px solid var(--border)'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                            <div style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '10px',
                                                background: 'var(--primary-soft)',
                                                border: '1px solid var(--primary-border)',
                                                color: 'var(--primary)',
                                                fontFamily: 'var(--font-display)',
                                                fontWeight: 700,
                                                fontSize: '0.96rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0
                                            }}>
                                                {getInitials(member.name)}
                                            </div>
                                            <div>
                                                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '2px' }}>
                                                    {member.name}
                                                </h3>
                                                <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontWeight: 500, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', lineHeight: 1.4 }}>
                                                    {member.role}
                                                </p>
                                            </div>
                                        </div>
                                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-light)' }}>
                                            {String(idx + 1).padStart(2, '0')}
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--text-body)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                                        {member.description}
                                    </p>
                                </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dark Obsidian Stats Band */}
            <section className="section-padding obsidian-grid-surface" style={{ color: 'white', position: 'relative', overflow: 'hidden' }}>
                <ParticleMeshBg dark density={24} />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="grid-4" style={{ textAlign: 'center' }}>
                        {[
                            { number: '2', label: 'Core Divisions (IT & BFSI)' },
                            { number: '4+', label: 'BFSI Channel Partners' },
                            { number: '100%', label: 'Support Commitment' },
                            { number: 'On-Time', label: 'Project Delivery' }
                        ].map((stat) => (
                            <div key={stat.label} style={{
                                padding: '24px 16px',
                                borderRadius: '12px',
                                background: 'rgba(18, 27, 29, 0.72)',
                                border: '1px solid rgba(196, 214, 217, 0.16)',
                                backdropFilter: 'blur(6px)'
                            }}>
                                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.55rem', fontWeight: 700, color: '#A7DCE2', marginBottom: '6px', lineHeight: 1.1 }}>
                                    {stat.number}
                                </div>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'rgba(226, 236, 238, 0.78)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Group Divisions + EduTechno Flagship SaaS */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <span className="section-eyebrow">Our Ventures</span>
                        <h2 className="section-title">Two Focused Divisions Under One Brand</h2>
                    </div>

                    <div className="grid-2" style={{ gap: '32px' }}>
                        {divisions.map((division, idx) => (
                            <ScrollReveal3D key={division.id} delay={idx * 110}>
                                <TiltCard3D
                                    maxTilt={6}
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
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
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.66rem', fontWeight: 500, color: 'var(--primary)',
                                            background: 'var(--primary-soft)', border: '1px solid var(--primary-border)',
                                            padding: '4px 10px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.06em'
                                        }}>
                                            {division.badge}
                                        </span>
                                    </div>

                                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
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
                                            borderRadius: '10px', padding: '18px', marginBottom: '24px', flex: 1
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-light)', marginBottom: '12px' }}>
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

                    {/* Conic Beam Bordered Flagship SaaS Strip */}
                    <ScrollReveal3D delay={140}>
                        <div className="beam-border-shell-light" style={{ marginTop: '32px' }}>
                            <TiltCard3D
                                maxTilt={4}
                                style={{
                                    background: 'linear-gradient(135deg, #FFFFFF 0%, var(--primary-soft) 100%)',
                                    border: 'none',
                                    borderRadius: '14px',
                                    padding: '32px'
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
                                            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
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
                        </div>
                    </ScrollReveal3D>
                </div>
            </section>

            {/* Our Journey */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container grid-2" style={{ gap: '56px', alignItems: 'center' }}>
                    <ScrollReveal3D>
                        <div>
                            <span className="section-eyebrow">Our Story</span>
                            <h2 className="section-title">Our Journey</h2>
                            <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', marginBottom: '18px', lineHeight: 1.75 }}>
                                <strong>From a Vision to Reality.</strong> Austrix began as a small team with a straightforward belief: technology should solve real operational problems without friction. Under the leadership of Anita Tembhurne and Ayush Tembhurne, we have grown into a multi-division technology and talent company.
                            </p>
                            <p style={{ fontSize: '1.05rem', color: 'var(--text-body)', lineHeight: 1.75, marginBottom: '26px' }}>
                                Today our teams deliver across custom software, SaaS platforms like EduTechno, multi-portal HRMS systems, mobile apps, DevOps/Kubernetes, and cybersecurity — alongside our BFSI talent programs.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '28px' }}>
                                {['User-Centric Design', 'Scalable Architecture', 'On-Time Delivery', '100% Dedicated Support'].map((item) => (
                                    <li key={item} style={{ fontSize: '0.96rem', color: 'var(--text-dark)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <CheckCircle size={17} color="var(--primary)" style={{ flexShrink: 0 }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/contact" className="btn-primary">
                                Work With Us <ArrowRight size={16} />
                            </Link>
                        </div>
                    </ScrollReveal3D>

                    <ScrollReveal3D delay={100}>
                        <TiltCard3D maxTilt={5} style={{ aspectRatio: '4 / 3', borderRadius: '14px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
                            <img
                                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=900"
                                alt="Austrix Innovations Workspace"
                                width="900"
                                height="675"
                                loading="lazy"
                                decoding="async"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </TiltCard3D>
                    </ScrollReveal3D>
                </div>
            </section>
        </div>
    );
};

export default About;
