import React from 'react';
import { Database, Layout, Server, Smartphone, Cloud, Shield, Zap, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D, Cube3D, ParticleMeshBg } from './Effects3D';

const TechStack = () => {
    const categories = [
        {
            title: 'Frontend Development',
            description: 'Building responsive, interactive, and fast user interfaces.',
            icon: <Layout size={28} />,
            technologies: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Framer Motion']
        },
        {
            title: 'Backend & API',
            description: 'Robust server-side logic, microservices, and scalable APIs.',
            icon: <Server size={28} />,
            technologies: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Django', 'Node.js', 'Express', 'GraphQL', 'REST API', 'Microservices']
        },
        {
            title: 'Database & Storage',
            description: 'Secure and efficient data management.',
            icon: <Database size={28} />,
            technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase', 'Firebase']
        },
        {
            title: 'Mobile Development',
            description: 'Cross-platform and native mobile experiences.',
            icon: <Smartphone size={28} />,
            technologies: ['React Native', 'Flutter', 'iOS (Swift)', 'Android (Kotlin)', 'Expo']
        },
        {
            title: 'Cloud & DevOps',
            description: 'Automated deployment, orchestration, and scalable infrastructure.',
            icon: <Cloud size={28} />,
            technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'CI/CD', 'Monitoring']
        },
        {
            title: 'Cybersecurity & QA',
            description: 'End-to-end application protection, auditing, and testing.',
            icon: <Shield size={28} />,
            technologies: ['OWASP', 'VAPT', 'OAuth 2.0', 'JWT', 'RBAC', 'SSL/TLS', 'Cloudflare', 'Playwright', 'Performance Tuning']
        }
    ];

    const strategyPoints = [
        { icon: <Zap size={24} />, title: "High Performance", desc: "Optimized for speed and efficiency." },
        { icon: <Cpu size={24} />, title: "Scalability", desc: "Built to grow with your business needs." },
        { icon: <Shield size={24} />, title: "Security First", desc: "Enterprise-grade protection standards." }
    ];

    return (
        <div style={{ backgroundColor: 'var(--bg-white)', paddingBottom: '100px' }}>
            <SEO
                title="Tech Stack"
                description="Modern engineering stack powering Austrix Innovations: React, Next.js, Node.js, Python, React Native, Flutter, PostgreSQL, MongoDB, AWS, and Docker."
                keywords="React Next.js development, Node.js API, Flutter React Native, AWS Docker DevOps, Austrix Innovations tech stack"
                path="/tech-stack"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Tech Stack', path: '/tech-stack' }
                ]}
            />
            {/* Hero Section */}
            <section style={{
                padding: '120px 0 80px 0',
                textAlign: 'center',
                background: 'linear-gradient(to bottom, var(--bg-light), transparent)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="aurora-orb aurora-orb-blue" style={{ width: '360px', height: '360px', top: '-100px', left: '-80px' }} aria-hidden="true" />
                <div style={{ position: 'absolute', top: '120px', right: '7%', opacity: 0.7 }} aria-hidden="true">
                    <Cube3D size={58} />
                </div>
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '16px', display: 'block' }}>
                        Technology
                    </span>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '24px' }}>
                        Built on Modern Foundations
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-body)', maxWidth: '700px', margin: '0 auto' }}>
                        We choose the right tools for the job. Our technology stack is curated for performance, scalability, and long-term maintainability.
                    </p>
                </div>
            </section>

            {/* Strategic Approach */}
            <section style={{ padding: '60px 0' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', marginBottom: '80px' }}>
                        {strategyPoints.map((point, index) => (
                            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'white', padding: '20px 32px', borderRadius: '50px', border: '1px solid var(--border)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                                <div style={{ color: 'var(--primary)' }}>{point.icon}</div>
                                <div>
                                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--text-dark)' }}>{point.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Grid */}
            <section>
                <div className="container">
                    <div className="grid-3">
                        {categories.map((category, index) => (
                            <ScrollReveal3D key={index} delay={(index % 3) * 90}>
                            <TiltCard3D
                                style={{
                                    padding: '36px',
                                    backgroundColor: 'white',
                                    borderRadius: '12px',
                                    border: '1px solid var(--border)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    height: '100%'
                                }}
                            >
                                <div style={{
                                    width: '50px', height: '50px', borderRadius: '10px',
                                    background: 'var(--bg-light)', color: 'var(--primary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: '24px'
                                }}>
                                    {category.icon}
                                </div>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '8px' }}>
                                    {category.title}
                                </h3>
                                <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', marginBottom: '24px' }}>
                                    {category.description}
                                </p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                    {category.technologies.map((tech, i) => (
                                        <span key={i} style={{
                                            padding: '6px 14px',
                                            backgroundColor: 'var(--primary-soft)',
                                            color: 'var(--primary)',
                                            borderRadius: '4px',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.78rem',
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

            {/* Simple CTA */}
            <section style={{ marginTop: '100px', textAlign: 'center' }}>
                <div className="container">
                    <div className="obsidian-grid-surface" style={{ borderRadius: '14px', padding: '60px 32px', color: 'white', position: 'relative', overflow: 'hidden' }}>
                        <ParticleMeshBg dark density={24} />
                        <div style={{ position: 'relative', zIndex: 2 }}>
                        <h2 style={{ fontSize: '2.3rem', fontWeight: 800, marginBottom: '20px' }}>Have a specific tech requirement?</h2>
                        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.78)', marginBottom: '30px' }}>
                            Our engineers are adaptable and can work with your existing stack.
                        </p>
                        <Link to="/contact" className="btn-white">
                            Discuss Your Project
                        </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TechStack;
