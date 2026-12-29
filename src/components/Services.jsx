import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Palette,
    Rocket,
    Code,
    Database,
    Globe,
    Smartphone,
    ArrowRight,
    Layers,
    Server,
    Cpu,
    ShieldCheck,
    CheckCircle2
} from 'lucide-react';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D, Cube3D, ParticleMeshBg } from './Effects3D';

const SERVICE_CATEGORIES = [
    'All',
    'Software & SaaS',
    'Backend & AI',
    'Cloud & DevOps',
    'Security & QA',
    'Design & APIs',
];

const SERVICES_LIST = [
    {
        index: '01',
        category: 'Software & SaaS',
        icon: <Globe size={28} />,
        title: 'Custom Web & Full-Stack Development',
        description:
            'Fast, secure, responsive web applications and business portals built from scratch around your exact workflow — from marketing sites to complex multi-user web platforms.',
        deliverables: [
            'Single-page & SSR web apps (React, Next.js, TypeScript)',
            'Admin dashboards, customer portals & role-based workflows',
            'Technical SEO, Core Web Vitals & mobile-first performance',
        ],
        tags: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '02',
        category: 'Software & SaaS',
        icon: <Layers size={28} />,
        title: 'SaaS, ERP, HRMS & Custom CRM',
        description:
            'Multi-tenant SaaS products, School & Business ERPs (like EduTechno), full 3-portal HRMS & payroll suites (like Karna Digit), and custom CRMs tailored to your operations.',
        deliverables: [
            'White-label multi-tenant SaaS architecture & subscription billing',
            'HRMS, attendance, leave, PF/TDS payroll & PDF payslip engines',
            'Lead pipelines, field sales tracking & custom business automation',
        ],
        tags: ['SaaS', 'ERP', 'HRMS & Payroll', 'CRM', 'Multi-Tenant'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '03',
        category: 'Software & SaaS',
        icon: <Smartphone size={28} />,
        title: 'Mobile App Development (iOS & Android)',
        description:
            'Native and cross-platform mobile apps designed for smooth daily usage — covering consumer apps, employee self-service portals, and on-ground field sales apps.',
        deliverables: [
            'Android & iOS builds with React Native, Flutter, Swift or Kotlin',
            'Offline-ready workflows, live sync & push notifications',
            'Play Store & App Store release management & updates',
        ],
        tags: ['React Native', 'Flutter', 'Android', 'iOS', 'Expo'],
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '04',
        category: 'Backend & AI',
        icon: <Server size={28} />,
        title: 'Java, Python & Microservices Backend',
        description:
            'High-reliability backend engineering with dedicated Java and Python developers — built for enterprise workloads, clean API contracts, and seamless horizontal scaling.',
        deliverables: [
            'Java (Spring Boot) & Python (FastAPI / Django) services',
            'Microservices, message queues (Redis / Kafka) & background jobs',
            'Relational & NoSQL schema design (PostgreSQL, MySQL, MongoDB)',
        ],
        tags: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Django', 'Node.js'],
        image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '05',
        category: 'Backend & AI',
        icon: <Cpu size={28} />,
        title: 'AI, Automation & Data Engineering',
        description:
            'Practical AI integrations, workflow automation, and executive analytics dashboards that save hours of manual effort across sales, HR, support, and operations.',
        deliverables: [
            'AI assistants, smart search & document processing workflows',
            'Automated reporting, alerts & real-time analytics dashboards',
            'WhatsApp, email & CRM automation bots built to your rules',
        ],
        tags: ['Python', 'LLM / AI', 'Automation', 'Analytics', 'ETL'],
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '06',
        category: 'Cloud & DevOps',
        icon: <Database size={28} />,
        title: 'Cloud, DevOps & Kubernetes',
        description:
            'Automated, resilient infrastructure built for zero-downtime deployments — from containerization and Kubernetes orchestration to full CI/CD pipelines and observability.',
        deliverables: [
            'Docker containerization & Kubernetes (K8s) cluster orchestration',
            'AWS, Google Cloud & Azure setup with Terraform (IaC)',
            'CI/CD pipelines (GitHub Actions), backups, logging & monitoring',
        ],
        tags: ['Kubernetes', 'Docker', 'AWS', 'GCP', 'Terraform', 'CI/CD'],
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '07',
        category: 'Security & QA',
        icon: <ShieldCheck size={28} />,
        title: 'Cybersecurity & Application Security',
        description:
            'Security built into every layer of your stack — protecting customer data, internal portals, APIs, and cloud infrastructure against modern threats and vulnerabilities.',
        deliverables: [
            'OWASP hardening, vulnerability reviews & security audits (VAPT)',
            'Authentication, RBAC, SSO / OAuth 2.0, JWT & httpOnly sessions',
            'Encryption, rate limiting, WAF rules & compliance readiness',
        ],
        tags: ['OWASP', 'VAPT', 'RBAC', 'OAuth 2.0', 'SSL/TLS', 'Cloud Security'],
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '08',
        category: 'Design & APIs',
        icon: <Palette size={28} />,
        title: 'UI/UX Design & Product Systems',
        description:
            'Clean, distinctive, conversion-focused interfaces built around real user behavior — zero cookie-cutter templates, with reusable design systems for web and mobile.',
        deliverables: [
            'Wireframes, user flows & interactive Figma prototypes',
            'Custom brand identity, typography & responsive component kits',
            'Usability reviews, accessibility checks & developer handoff',
        ],
        tags: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping', 'UX'],
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '09',
        category: 'Design & APIs',
        icon: <Code size={28} />,
        title: 'API Integration & Third-Party Ecosystems',
        description:
            'Connect your software cleanly with payment gateways, messaging providers, accounting tools, maps, and external business APIs with resilient error handling.',
        deliverables: [
            'REST & GraphQL API development, webhooks & documentation',
            'Razorpay / Stripe payments, WhatsApp Business API & email (Resend)',
            'GPS/maps, SMS gateways, Tally/ERP bridges & legacy integrations',
        ],
        tags: ['REST', 'GraphQL', 'Webhooks', 'Razorpay', 'WhatsApp API'],
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=700',
    },
    {
        index: '10',
        category: 'Security & QA',
        icon: <Rocket size={28} />,
        title: 'QA Testing, Legacy Modernization & Support',
        description:
            'Migrate outdated systems into modern cloud-ready platforms backed by automated testing, performance tuning, and dependable long-term maintenance.',
        deliverables: [
            'Manual, regression, API & end-to-end automated testing',
            'Legacy codebase migration & database performance tuning',
            'Post-launch AMC, bug fixes, feature upgrades & dedicated support',
        ],
        tags: ['QA Automation', 'Playwright', 'Migration', 'Performance', 'AMC'],
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=700',
    },
];

const LIFECYCLE_STEPS = [
    { step: '01', label: 'Discovery & Spec' },
    { step: '02', label: 'UI/UX & Architecture' },
    { step: '03', label: 'Full-Stack Build' },
    { step: '04', label: 'Cloud & Kubernetes' },
    { step: '05', label: 'Security & QA' },
    { step: '06', label: 'Launch & Support' },
];

const Services = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const visibleServices =
        activeCategory === 'All'
            ? SERVICES_LIST
            : SERVICES_LIST.filter((s) => s.category === activeCategory);

    return (
        <section style={{ paddingTop: '112px', paddingBottom: '100px', backgroundColor: 'var(--bg-white)', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
            <SEO
                title="End-to-End IT Services — Java, Python, SaaS, DevOps, Kubernetes & Security"
                description="Full-spectrum software engineering by Austrix Innovations: custom web & mobile apps, SaaS/ERP/HRMS/CRM, Java & Python backends, AI automation, AWS/Docker/Kubernetes DevOps, cybersecurity, UI/UX, APIs, QA, and ongoing support."
                keywords="software development services Nagpur, Java Spring Boot developers, Python FastAPI Django, Kubernetes DevOps India, cybersecurity VAPT OWASP, SaaS ERP HRMS development, mobile app development, API integration, Austrix Innovations"
                path="/services"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Services', path: '/services' }
                ]}
            />

            <div className="aurora-orb aurora-orb-blue" style={{ width: '400px', height: '400px', top: '0', right: '-120px' }} aria-hidden="true" />
            <div className="aurora-orb aurora-orb-indigo" style={{ width: '340px', height: '340px', top: '420px', left: '-120px' }} aria-hidden="true" />
            <div className="desktop-accent-cube" style={{ position: 'absolute', top: '124px', right: '6%', opacity: 0.7 }} aria-hidden="true">
                <Cube3D size={58} />
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                {/* Header */}
                <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 44px auto' }}>
                    <span className="section-eyebrow">End-to-End Capabilities</span>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.3rem, 4.8vw, 3.5rem)',
                        fontWeight: 700,
                        color: 'var(--text-dark)',
                        lineHeight: 1.12,
                        marginBottom: '20px'
                    }}>
                        Full-Spectrum Software Engineering, <span style={{ color: 'var(--primary)' }}>End to End.</span>
                    </h1>
                    <p style={{ fontSize: '1.08rem', color: 'var(--text-body)', lineHeight: 1.75 }}>
                        From Java, Python, React, and mobile developers to DevOps, Kubernetes, cloud infrastructure, and cybersecurity — we bring the entire engineering stack under one roof.
                    </p>
                </div>

                {/* Delivery Lifecycle Strip */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
                    gap: '10px',
                    marginBottom: '40px'
                }}>
                    {LIFECYCLE_STEPS.map((st) => (
                        <div key={st.step} style={{
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            padding: '12px 14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, color: 'var(--primary)' }}>
                                {st.step}
                            </span>
                            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                                {st.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Interactive Category Filter Bar */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '64px'
                }} role="tablist" aria-label="Filter services by discipline">
                    {SERVICE_CATEGORIES.map((cat) => {
                        const isActive = activeCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveCategory(cat)}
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
                                {cat}
                            </button>
                        );
                    })}
                </div>

                {/* Services Alternating Showcase */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '76px', marginBottom: '96px' }}>
                    {visibleServices.map((service, index) => (
                        <div
                            key={service.index}
                            className="grid-2"
                            style={{
                                gap: '56px',
                                alignItems: 'center',
                            }}
                        >
                            <div style={{ order: index % 2 === 1 ? 2 : 1 }} className="service-copy-col">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
                                    <div style={{
                                        width: '54px',
                                        height: '54px',
                                        borderRadius: '10px',
                                        backgroundColor: 'var(--primary-soft)',
                                        border: '1px solid var(--primary-border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--primary)',
                                        flexShrink: 0
                                    }}>
                                        {service.icon}
                                    </div>
                                    <span style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.74rem',
                                        color: 'var(--primary)',
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        fontWeight: 500
                                    }}>
                                        {service.index} / {service.category}
                                    </span>
                                </div>

                                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.65rem, 3vw, 2.05rem)', fontWeight: 700, marginBottom: '14px', color: 'var(--text-dark)', lineHeight: 1.2 }}>
                                    {service.title}
                                </h2>

                                <p style={{ fontSize: '1.02rem', color: 'var(--text-body)', lineHeight: 1.72, marginBottom: '22px' }}>
                                    {service.description}
                                </p>

                                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '22px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {service.deliverables.map((item) => (
                                        <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--text-dark)', fontSize: '0.95rem', fontWeight: 500 }}>
                                            <CheckCircle2 size={17} color="var(--primary)" style={{ flexShrink: 0, marginTop: '4px' }} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '26px' }}>
                                    {service.tags.map((tag) => (
                                        <span key={tag} style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.7rem',
                                            fontWeight: 500,
                                            color: 'var(--primary)',
                                            background: 'var(--primary-soft)',
                                            border: '1px solid var(--primary-border)',
                                            padding: '4px 10px',
                                            borderRadius: '4px'
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <Link to="/contact" className="btn-primary" style={{ padding: '12px 26px' }}>
                                    Start a Project <ArrowRight size={16} />
                                </Link>
                            </div>

                            <div style={{ order: index % 2 === 1 ? 1 : 2 }} className="service-media-col">
                                <ScrollReveal3D delay={60}>
                                    <TiltCard3D maxTilt={6} style={{ borderRadius: '14px', overflow: 'hidden', height: '340px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            width="700"
                                            height="340"
                                            loading="lazy"
                                            decoding="async"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </TiltCard3D>
                                </ScrollReveal3D>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom End-to-End CTA */}
                <div className="obsidian-grid-surface" style={{ borderRadius: '14px', padding: '56px 32px', color: 'white', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                    <ParticleMeshBg dark density={26} />
                    <div style={{ position: 'relative', zIndex: 2, maxWidth: '680px', margin: '0 auto' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#A7DCE2', display: 'inline-block', marginBottom: '12px' }}>
                            Need a Dedicated Team?
                        </span>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', fontWeight: 700, marginBottom: '14px' }}>
                            From Idea to Secure Cloud Production
                        </h2>
                        <p style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.78)', marginBottom: '28px', lineHeight: 1.7 }}>
                            Tell us your requirement — whether it&apos;s a single feature, a full SaaS platform, Kubernetes setup, security audit, or an end-to-end engineering team.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                            <Link to="/contact" className="btn-white">
                                Discuss Your Requirement <ArrowRight size={16} />
                            </Link>
                            <Link to="/tech-stack" className="btn-outline-light">
                                View Full Tech Stack
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .service-copy-col { order: 1 !important; }
                    .service-media-col { order: 2 !important; }
                }
            `}</style>
        </section>
    );
};

export default Services;
