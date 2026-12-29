import React from 'react';
import { Link } from 'react-router-dom';
import {
    Mail,
    Briefcase,
    CheckCircle2,
    Code2,
    Smartphone,
    Cloud,
    ShieldCheck,
    Palette,
    Users,
    Lightbulb,
    BookOpen,
    HeartHandshake,
    ArrowRight
} from 'lucide-react';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D, Cube3D, ParticleMeshBg } from './Effects3D';

const TALENT_TRACKS = [
    {
        icon: <Code2 size={20} />,
        track: 'Full-Stack Engineering',
        skills: 'React · Next.js · Node.js · Java · Python',
    },
    {
        icon: <Smartphone size={20} />,
        track: 'Mobile App Development',
        skills: 'React Native · Flutter · Android · iOS',
    },
    {
        icon: <Cloud size={20} />,
        track: 'Cloud, DevOps & K8s',
        skills: 'AWS · GCP · Docker · Kubernetes · CI/CD',
    },
    {
        icon: <ShieldCheck size={20} />,
        track: 'Cybersecurity & QA',
        skills: 'OWASP · VAPT · Playwright · API Testing',
    },
    {
        icon: <Palette size={20} />,
        track: 'UI/UX & Product Design',
        skills: 'Figma · Wireframes · Design Systems',
    },
    {
        icon: <Users size={20} />,
        track: 'HR, Growth & BFSI',
        skills: 'Talent Ops · Sales · Partner Relations',
    },
];

const HIRING_STEPS = [
    { step: '01', title: 'Share Your Resume', desc: 'Send your CV and links to work or GitHub to hr@austrixinnovations.com.' },
    { step: '02', title: 'Intro Conversation', desc: 'A quick chat with HR and founders to understand your goals and experience.' },
    { step: '03', title: 'Practical Review', desc: 'A real-world technical or role-focused discussion — no unnecessary hoop-jumping.' },
    { step: '04', title: 'Join the Build', desc: 'Clear onboarding, mentorship, and ownership on live products from week one.' },
];

const VALUES = [
    {
        index: '01',
        icon: <Lightbulb size={24} />,
        title: 'Ownership First',
        desc: 'You work directly on live client platforms and products like EduTechno with real decision-making responsibility.',
    },
    {
        index: '02',
        icon: <BookOpen size={24} />,
        title: 'Continuous Learning',
        desc: 'Hands-on exposure across full-stack, mobile, cloud, Kubernetes, and security keeps your skills sharp.',
    },
    {
        index: '03',
        icon: <HeartHandshake size={24} />,
        title: 'Sustainable Pace',
        desc: 'We care about clean delivery, honest timelines, and a healthy work-life rhythm for the whole team.',
    },
];

const Careers = () => {
    return (
        <div style={{ backgroundColor: 'var(--bg-white)', paddingBottom: '100px', position: 'relative', overflow: 'hidden' }}>
            <SEO
                title="Careers"
                description="Explore careers at Austrix Innovations in Nagpur. We build live SaaS, HRMS, mobile apps, cloud & security systems — send your resume to hr@austrixinnovations.com for future roles."
                keywords="Austrix Innovations careers, software developer jobs Nagpur, Java Python developer Nagpur, React developer jobs, IT jobs Nagpur"
                path="/careers"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Careers', path: '/careers' }
                ]}
            />

            <div className="aurora-orb aurora-orb-blue" style={{ width: '380px', height: '380px', top: '0', right: '-100px' }} aria-hidden="true" />
            <div className="desktop-accent-cube" style={{ position: 'absolute', top: '122px', right: '7%', opacity: 0.7 }} aria-hidden="true">
                <Cube3D size={56} />
            </div>

            {/* Hero Header */}
            <section style={{ padding: '124px 0 64px 0', textAlign: 'center', position: 'relative', zIndex: 2 }}>
                <div className="container" style={{ maxWidth: '780px' }}>
                    <span className="section-eyebrow">Careers at Austrix</span>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.35rem, 4.9vw, 3.6rem)',
                        fontWeight: 700,
                        color: 'var(--text-dark)',
                        lineHeight: 1.12,
                        marginBottom: '20px',
                        letterSpacing: '-0.03em'
                    }}>
                        Build Software That <span style={{ color: 'var(--primary)' }}>Actually Ships.</span>
                    </h1>
                    <p style={{ fontSize: '1.08rem', color: 'var(--text-body)', lineHeight: 1.75, marginBottom: '28px' }}>
                        We&apos;re a tight-knit, builder-led team in Nagpur shipping live SaaS products, enterprise HRMS platforms, mobile apps, and cloud infrastructure.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                        <a href="mailto:hr@austrixinnovations.com?subject=Resume%20-%20Austrix%20Innovations" className="btn-primary">
                            <Mail size={16} /> Send Your Resume
                        </a>
                        <Link to="/about" className="btn-secondary">
                            Meet the Team <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Join Austrix */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div className="container grid-2" style={{ gap: '56px', alignItems: 'center' }}>
                    <ScrollReveal3D>
                        <TiltCard3D maxTilt={5} style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}>
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                                alt="Team Collaboration at Austrix Innovations"
                                width="800"
                                height="533"
                                loading="lazy"
                                decoding="async"
                                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
                            />
                        </TiltCard3D>
                    </ScrollReveal3D>

                    <ScrollReveal3D delay={90}>
                        <div>
                            <span className="section-eyebrow">Why Austrix?</span>
                            <h2 className="section-title">More Than Just Code</h2>
                            <p style={{ fontSize: '1.03rem', color: 'var(--text-body)', marginBottom: '28px', lineHeight: 1.72 }}>
                                You won&apos;t get buried under layers of bureaucracy. Every engineer, designer, and operator at Austrix works directly with founders and leads on real products used by real businesses.
                            </p>

                            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                {[
                                    { title: 'Real-World Products', desc: 'Ship live SaaS platforms, HRMS suites, mobile apps, and business websites used every day.' },
                                    { title: 'Growth & Mentorship', desc: 'Work closely with founders and team leads with real hands-on ownership.' },
                                    { title: 'Practical Culture', desc: 'Clear communication, clean output, and dependable execution over empty meetings.' },
                                    { title: 'Modern Engineering', desc: 'React, Node.js, Java, Python, mobile frameworks, Docker, Kubernetes, and security tooling.' }
                                ].map((point) => (
                                    <li key={point.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                        <CheckCircle2 size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '3px' }} />
                                        <div>
                                            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '2px' }}>
                                                {point.title}
                                            </h3>
                                            <p style={{ fontSize: '0.93rem', color: 'var(--text-body)', lineHeight: 1.55 }}>{point.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </ScrollReveal3D>
                </div>
            </section>

            {/* Talent Pool & Tracks */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px auto' }}>
                        <span className="section-eyebrow">Talent Network</span>
                        <h2 className="section-title">Disciplines We Hire Into</h2>
                        <p className="section-subtitle">
                            We don&apos;t have active open postings today — but we regularly connect with strong people across these tracks.
                        </p>
                    </div>

                    <div className="grid-3" style={{ marginBottom: '48px' }}>
                        {TALENT_TRACKS.map((item, idx) => (
                            <ScrollReveal3D key={item.track} delay={(idx % 3) * 80}>
                                <TiltCard3D
                                    style={{
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '12px',
                                        padding: '24px',
                                        height: '100%'
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '9px',
                                            background: 'var(--primary-soft)',
                                            border: '1px solid var(--primary-border)',
                                            color: 'var(--primary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0
                                        }}>
                                            {item.icon}
                                        </div>
                                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                                            {item.track}
                                        </h3>
                                    </div>
                                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-light)', lineHeight: 1.6 }}>
                                        {item.skills}
                                    </p>
                                </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>

                    {/* Current Openings — Dark Obsidian Talent Pool Card */}
                    <ScrollReveal3D>
                        <div className="obsidian-grid-surface" style={{
                            borderRadius: '14px',
                            padding: '52px 32px',
                            color: 'white',
                            position: 'relative',
                            overflow: 'hidden',
                            textAlign: 'center'
                        }}>
                            <ParticleMeshBg dark density={24} />
                            <div style={{ position: 'relative', zIndex: 2, maxWidth: '660px', margin: '0 auto' }}>
                                <div style={{
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: '12px',
                                    background: 'rgba(31, 122, 134, 0.22)',
                                    border: '1px solid rgba(167, 220, 226, 0.3)',
                                    color: '#A7DCE2',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 20px auto'
                                }}>
                                    <Briefcase size={26} />
                                </div>
                                <span style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.7rem',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    color: '#A7DCE2',
                                    display: 'inline-block',
                                    marginBottom: '10px'
                                }}>
                                    Current Status · No Open Listings Today
                                </span>
                                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 3vw, 2.2rem)', fontWeight: 700, marginBottom: '14px' }}>
                                    Keep Us on Your Radar
                                </h2>
                                <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.78)', marginBottom: '28px', lineHeight: 1.7 }}>
                                    We currently have no open positions, but strong builders are always welcome to share their resume and portfolio for upcoming roles.
                                </p>
                                <a
                                    href="mailto:hr@austrixinnovations.com?subject=Resume%20-%20Austrix%20Innovations"
                                    className="btn-white"
                                >
                                    <Mail size={17} /> hr@austrixinnovations.com
                                </a>
                            </div>
                        </div>
                    </ScrollReveal3D>
                </div>
            </section>

            {/* How Hiring Works */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px auto' }}>
                        <span className="section-eyebrow">Process</span>
                        <h2 className="section-title">How We Hire</h2>
                    </div>

                    <div className="grid-4">
                        {HIRING_STEPS.map((item, idx) => (
                            <ScrollReveal3D key={item.step} delay={idx * 80}>
                                <TiltCard3D
                                    maxTilt={6}
                                    style={{
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '12px',
                                        padding: '28px 22px',
                                        height: '100%'
                                    }}
                                >
                                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 700, color: 'var(--primary)', lineHeight: 1, marginBottom: '12px' }}>
                                        {item.step}
                                    </div>
                                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '8px' }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                                        {item.desc}
                                    </p>
                                </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values Cards */}
            <section style={{ paddingTop: '88px', backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px auto' }}>
                        <span className="section-eyebrow">Culture</span>
                        <h2 className="section-title">What We Value</h2>
                    </div>

                    <div className="grid-3">
                        {VALUES.map((val, idx) => (
                            <ScrollReveal3D key={val.title} delay={idx * 90}>
                                <TiltCard3D
                                    style={{
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '12px',
                                        padding: '32px',
                                        height: '100%'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            borderRadius: '10px',
                                            background: 'var(--primary-soft)',
                                            border: '1px solid var(--primary-border)',
                                            color: 'var(--primary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {val.icon}
                                        </div>
                                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-light)' }}>
                                            {val.index}
                                        </span>
                                    </div>
                                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '10px' }}>
                                        {val.title}
                                    </h3>
                                    <p style={{ fontSize: '0.94rem', color: 'var(--text-body)', lineHeight: 1.65 }}>
                                        {val.desc}
                                    </p>
                                </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
