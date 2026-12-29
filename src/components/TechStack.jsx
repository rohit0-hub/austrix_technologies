import React, { useState } from 'react';
import {
    Database,
    Layout,
    Server,
    Smartphone,
    Cloud,
    Shield,
    Zap,
    Cpu,
    Palette,
    CheckSquare,
    ArrowRight,
    ArrowDown,
    Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D, Cube3D, ParticleMeshBg } from './Effects3D';

const STACK_FILTERS = [
    'All',
    'Frontend & Mobile',
    'Backend & Data',
    'AI & Cloud',
    'Security & QA',
    'Design',
];

const STACK_CATEGORIES = [
    {
        index: '01',
        group: 'Frontend & Mobile',
        title: 'Frontend Engineering',
        description: 'Responsive, high-speed web interfaces engineered for clean UX and strong SEO.',
        icon: <Layout size={24} />,
        technologies: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Redux', 'HTML5 / CSS3'],
    },
    {
        index: '02',
        group: 'Backend & Data',
        title: 'Java, Python & Backend APIs',
        description: 'Production-grade server logic, microservices, and resilient API contracts.',
        icon: <Server size={24} />,
        technologies: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Django', 'Node.js', 'Express', 'NestJS', 'GraphQL', 'REST API'],
    },
    {
        index: '03',
        group: 'Frontend & Mobile',
        title: 'Mobile Development',
        description: 'Native and cross-platform Android & iOS apps built for everyday reliability.',
        icon: <Smartphone size={24} />,
        technologies: ['React Native', 'Flutter', 'iOS (Swift)', 'Android (Kotlin)', 'Expo', 'Offline Sync', 'PWA'],
    },
    {
        index: '04',
        group: 'Backend & Data',
        title: 'Databases, Cache & Queues',
        description: 'Structured, fast, and fault-tolerant storage for high-volume workloads.',
        icon: <Database size={24} />,
        technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase', 'Firebase', 'Kafka', 'BullMQ'],
    },
    {
        index: '05',
        group: 'AI & Cloud',
        title: 'AI, LLMs & Automation',
        description: 'Practical AI assistants, bots, and automated pipelines that cut manual work.',
        icon: <Cpu size={24} />,
        technologies: ['Python AI', 'OpenAI / Gemini', 'RAG Pipelines', 'WhatsApp API', 'Automation', 'Analytics & ETL'],
    },
    {
        index: '06',
        group: 'AI & Cloud',
        title: 'Cloud, DevOps & Kubernetes',
        description: 'Containerized deployments, IaC, auto-scaling clusters, and zero-downtime CI/CD.',
        icon: <Cloud size={24} />,
        technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Nginx'],
    },
    {
        index: '07',
        group: 'Security & QA',
        title: 'Cybersecurity & Auth',
        description: 'Defense-in-depth across identities, APIs, sessions, and cloud infrastructure.',
        icon: <Shield size={24} />,
        technologies: ['OWASP', 'VAPT Audits', 'OAuth 2.0', 'JWT', 'httpOnly Sessions', 'RBAC', 'SSL / TLS', 'Cloudflare WAF'],
    },
    {
        index: '08',
        group: 'Security & QA',
        title: 'QA, Testing & Monitoring',
        description: 'Automated testing, error tracking, and observability built into every release.',
        icon: <CheckSquare size={24} />,
        technologies: ['Playwright', 'Jest', 'API Testing', 'Load Testing', 'Sentry', 'Prometheus', 'Grafana', 'Lighthouse'],
    },
    {
        index: '09',
        group: 'Design',
        title: 'UI/UX & Design Systems',
        description: 'Distinctive, conversion-focused interfaces backed by reusable component kits.',
        icon: <Palette size={24} />,
        technologies: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping', 'WCAG A11y', 'Responsive UI'],
    },
];

const ARCHITECTURE_LAYERS = [
    { layer: 'L1', title: 'Client Layer', stack: 'React · Next.js · React Native · Flutter' },
    { layer: 'L2', title: 'Edge & Security', stack: 'Cloudflare WAF · SSL/TLS · OAuth 2.0 · Rate Limiting' },
    { layer: 'L3', title: 'Application Services', stack: 'Java Spring Boot · Python FastAPI · Node.js · AI' },
    { layer: 'L4', title: 'Data & Messaging', stack: 'PostgreSQL · MongoDB · Redis · Queues' },
    { layer: 'L5', title: 'Cloud & Kubernetes', stack: 'Docker · K8s · AWS / GCP · Terraform · CI/CD' },
];

const STRATEGY_PILLARS = [
    { index: '01', icon: <Zap size={20} />, title: 'High Performance', desc: 'Fast load times, tuned queries, and lean client bundles.' },
    { index: '02', icon: <Layers size={20} />, title: 'Built to Scale', desc: 'Modular architecture ready for growing users and data.' },
    { index: '03', icon: <Shield size={20} />, title: 'Security First', desc: 'OWASP practices, strict RBAC, and encrypted transport.' },
];

const TechStack = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const visibleCategories =
        activeFilter === 'All'
            ? STACK_CATEGORIES
            : STACK_CATEGORIES.filter((c) => c.group === activeFilter);

    return (
        <div style={{ backgroundColor: 'var(--bg-white)', paddingBottom: '100px', position: 'relative', overflow: 'hidden' }}>
            <SEO
                title="Tech Stack — Java, Python, React, Kubernetes, AWS & Security"
                description="Explore the full technology stack used by Austrix Innovations: React, Next.js, Java Spring Boot, Python FastAPI/Django, Node.js, React Native, Flutter, PostgreSQL, MongoDB, AWS, Docker, Kubernetes, Terraform, OWASP security, and QA automation."
                keywords="Java Spring Boot stack, Python FastAPI Django, React Next.js TypeScript, Kubernetes Docker DevOps, AWS GCP Azure, OWASP cybersecurity, PostgreSQL MongoDB Redis, Austrix Innovations tech stack"
                path="/tech-stack"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Tech Stack', path: '/tech-stack' }
                ]}
            />

            {/* Hero Section */}
            <section style={{
                padding: '124px 0 64px 0',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="aurora-orb aurora-orb-blue" style={{ width: '380px', height: '380px', top: '-100px', left: '-80px' }} aria-hidden="true" />
                <div className="desktop-accent-cube" style={{ position: 'absolute', top: '118px', right: '7%', opacity: 0.7 }} aria-hidden="true">
                    <Cube3D size={58} />
                </div>

                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <span className="section-eyebrow">Technology Stack</span>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.35rem, 4.9vw, 3.6rem)',
                        fontWeight: 700,
                        color: 'var(--text-dark)',
                        lineHeight: 1.12,
                        marginBottom: '20px',
                        letterSpacing: '-0.03em'
                    }}>
                        Built on Modern, <span style={{ color: 'var(--primary)' }}>Battle-Tested</span> Foundations
                    </h1>
                    <p style={{ fontSize: '1.08rem', color: 'var(--text-body)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.75 }}>
                        We pick the right tool for every workload — spanning Java, Python, JavaScript/TypeScript, mobile, AI, cloud, Kubernetes, and end-to-end application security.
                    </p>
                </div>
            </section>

            {/* 3 Engineering Pillars */}
            <section style={{ paddingBottom: '56px' }}>
                <div className="container">
                    <div className="grid-3">
                        {STRATEGY_PILLARS.map((point, idx) => (
                            <ScrollReveal3D key={point.title} delay={idx * 80}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '16px',
                                    backgroundColor: 'var(--bg-surface)',
                                    padding: '22px 24px',
                                    borderRadius: '12px',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-sm)',
                                    height: '100%'
                                }}>
                                    <div style={{
                                        width: '42px',
                                        height: '42px',
                                        borderRadius: '9px',
                                        background: 'var(--primary-soft)',
                                        border: '1px solid var(--primary-border)',
                                        color: 'var(--primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0
                                    }}>
                                        {point.icon}
                                    </div>
                                    <div>
                                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--primary)', letterSpacing: '0.09em', marginBottom: '2px' }}>
                                            {point.index} / PRINCIPLE
                                        </div>
                                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                                            {point.title}
                                        </h2>
                                        <p style={{ fontSize: '0.88rem', color: 'var(--text-body)', lineHeight: 1.55 }}>
                                            {point.desc}
                                        </p>
                                    </div>
                                </div>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* Filter Tabs */}
            <section style={{ paddingBottom: '40px' }}>
                <div className="container">
                    <div
                        style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}
                        role="tablist"
                        aria-label="Filter technologies by layer"
                    >
                        {STACK_FILTERS.map((tab) => {
                            const isActive = activeFilter === tab;
                            return (
                                <button
                                    key={tab}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveFilter(tab)}
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.74rem',
                                        fontWeight: 500,
                                        letterSpacing: '0.05em',
                                        textTransform: 'uppercase',
                                        padding: '9px 16px',
                                        borderRadius: '6px',
                                        cursor: 'pointer',
                                        border: isActive ? '1px solid var(--text-dark)' : '1px solid var(--border)',
                                        background: isActive ? 'var(--text-dark)' : 'var(--bg-surface)',
                                        color: isActive ? '#FFFFFF' : 'var(--text-body)',
                                        transition: 'var(--transition)',
                                    }}
                                >
                                    {tab}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 9-Card Balanced 3x3 Tech Grid */}
            <section style={{ paddingBottom: '92px' }}>
                <div className="container">
                    <div className="grid-3">
                        {visibleCategories.map((category, index) => (
                            <ScrollReveal3D key={category.index} delay={(index % 3) * 80}>
                                <TiltCard3D
                                    style={{
                                        padding: '30px',
                                        backgroundColor: 'var(--bg-surface)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        height: '100%'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                        <div style={{
                                            width: '46px',
                                            height: '46px',
                                            borderRadius: '10px',
                                            background: 'var(--primary-soft)',
                                            border: '1px solid var(--primary-border)',
                                            color: 'var(--primary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {category.icon}
                                        </div>
                                        <span style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.68rem',
                                            color: 'var(--text-light)',
                                            letterSpacing: '0.08em'
                                        }}>
                                            {category.index} / {category.group.toUpperCase()}
                                        </span>
                                    </div>

                                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '8px' }}>
                                        {category.title}
                                    </h3>
                                    <p style={{ color: 'var(--text-body)', fontSize: '0.92rem', marginBottom: '22px', lineHeight: 1.6, flex: 1 }}>
                                        {category.description}
                                    </p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {category.technologies.map((tech) => (
                                            <span key={tech} style={{
                                                padding: '5px 10px',
                                                backgroundColor: 'var(--primary-soft)',
                                                color: 'var(--primary)',
                                                borderRadius: '4px',
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.73rem',
                                                fontWeight: 500,
                                                border: '1px solid var(--primary-border)'
                                            }}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </TiltCard3D>
                            </ScrollReveal3D>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dark Obsidian Reference Architecture Blueprint */}
            <section className="section-padding obsidian-grid-surface" style={{ color: 'white', position: 'relative', overflow: 'hidden', marginBottom: '92px' }}>
                <ParticleMeshBg dark density={28} />
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px auto' }}>
                        <span style={{
                            fontFamily: 'var(--font-mono)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            color: '#A7DCE2',
                            fontSize: '0.74rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            marginBottom: '12px'
                        }}>
                            <span style={{ width: '24px', height: '1.5px', background: '#A7DCE2', display: 'inline-block' }} />
                            Reference Architecture
                        </span>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem, 3.3vw, 2.45rem)', fontWeight: 700, marginBottom: '12px' }}>
                            How Every System Fits Together
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1rem', lineHeight: 1.7 }}>
                            A clean 5-layer production blueprint designed for security, reliability, and effortless scaling.
                        </p>
                    </div>

                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {ARCHITECTURE_LAYERS.map((item, idx) => (
                            <React.Fragment key={item.layer}>
                                <ScrollReveal3D delay={idx * 70}>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        flexWrap: 'wrap',
                                        gap: '12px 24px',
                                        padding: '18px 24px',
                                        borderRadius: '10px',
                                        background: 'rgba(18, 27, 29, 0.9)',
                                        border: '1px solid rgba(196, 214, 217, 0.18)',
                                        backdropFilter: 'blur(8px)'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <span style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.72rem',
                                                fontWeight: 600,
                                                color: '#0B1112',
                                                background: '#A7DCE2',
                                                padding: '5px 9px',
                                                borderRadius: '4px'
                                            }}>
                                                {item.layer}
                                            </span>
                                            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700, color: '#FFFFFF' }}>
                                                {item.title}
                                            </strong>
                                        </div>
                                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#DCE6E8', letterSpacing: '0.02em' }}>
                                            {item.stack}
                                        </span>
                                    </div>
                                </ScrollReveal3D>
                                {idx < ARCHITECTURE_LAYERS.length - 1 && (
                                    <div style={{ display: 'flex', justifyContent: 'center', color: 'rgba(167, 220, 226, 0.5)' }} aria-hidden="true">
                                        <ArrowDown size={16} />
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section style={{ textAlign: 'center' }}>
                <div className="container">
                    <div className="obsidian-grid-surface" style={{ borderRadius: '14px', padding: '56px 32px', color: 'white', position: 'relative', overflow: 'hidden' }}>
                        <ParticleMeshBg dark density={24} />
                        <div style={{ position: 'relative', zIndex: 2, maxWidth: '640px', margin: '0 auto' }}>
                            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem, 3.2vw, 2.35rem)', fontWeight: 700, marginBottom: '16px' }}>
                                Have a Specific Stack Requirement?
                            </h2>
                            <p style={{ fontSize: '1.04rem', color: 'rgba(255,255,255,0.78)', marginBottom: '28px', lineHeight: 1.7 }}>
                                Our engineers adapt seamlessly to your existing codebase or architect a clean new stack from day one.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                                <Link to="/contact" className="btn-white">
                                    Discuss Your Project <ArrowRight size={16} />
                                </Link>
                                <Link to="/services" className="btn-outline-light">
                                    Explore Services
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TechStack;
