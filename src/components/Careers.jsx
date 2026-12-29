import React from 'react';
import { Mail, Briefcase } from 'lucide-react';
import SEO from './SEO';
import { TiltCard3D, ScrollReveal3D } from './Effects3D';

const Careers = () => {
    return (
        <div style={{ backgroundColor: 'var(--bg-white)', paddingBottom: '100px', position: 'relative', overflow: 'hidden' }}>
            <div className="aurora-orb aurora-orb-blue" style={{ width: '360px', height: '360px', top: '0', right: '-100px' }} aria-hidden="true" />
            <SEO
                title="Careers"
                description="Build your career with Austrix Innovations. Explore our engineering culture and share your resume with hr@austrixinnovations.com for future opportunities."
                keywords="Austrix Innovations careers, software developer jobs Nagpur, IT jobs Nagpur"
                path="/careers"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Careers', path: '/careers' }
                ]}
            />
            {/* Hero Section */}
            <section style={{
                padding: '120px 0 80px 0',
                textAlign: 'center',
                background: 'linear-gradient(to bottom, var(--bg-light), transparent)'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '24px' }}>
                        Join Our Team
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-body)', maxWidth: '600px', margin: '0 auto' }}>
                        We're always looking for talented individuals who are passionate about technology and innovation.
                    </p>
                </div>
            </section>

            {/* Why Join Austrix - Image & Points */}
            <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center' }}>
                        <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                                alt="Team Collaboration at Austrix Innovations"
                                width="800"
                                height="533"
                                loading="lazy"
                                decoding="async"
                                style={{ width: '100%', display: 'block' }}
                            />
                        </div>
                        <div>
                            <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '16px', display: 'block' }}>
                                Why Austrix?
                            </span>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '24px' }}>
                                More Than Just Code
                            </h2>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', marginBottom: '32px', lineHeight: 1.6 }}>
                                We are building a culture where innovation thrives. At Austrix, you're not just an employee; you're a key part of our journey to redefine digital excellence.
                            </p>

                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {[
                                    { title: "Real-World Products", desc: "Build live SaaS platforms, HRMS suites, mobile apps, and business websites used every day." },
                                    { title: "Growth & Mentorship", desc: "Work closely with founders and team leads with hands-on ownership." },
                                    { title: "Practical Culture", desc: "We value clear communication, clean output, and dependable execution." },
                                    { title: "Modern Engineering", desc: "Work with React, Node.js, Java, mobile frameworks, and cloud tooling." }
                                ].map((point, i) => (
                                    <li key={i} style={{ marginBottom: '24px', display: 'flex', gap: '16px' }}>
                                        <div style={{
                                            minWidth: '24px', height: '24px', borderRadius: '50%',
                                            background: 'var(--primary-soft)', color: 'var(--primary)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '0.8rem', fontWeight: 800
                                        }}>✓</div>
                                        <div>
                                            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>{point.title}</h4>
                                            <p style={{ fontSize: '0.95rem', color: 'var(--text-body)' }}>{point.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* No Openings Message */}
            <section style={{ padding: '60px 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <ScrollReveal3D>
                    <TiltCard3D maxTilt={4} style={{
                        background: 'white',
                        padding: '56px 32px',
                        borderRadius: '14px',
                        border: '1px solid var(--border)',
                        maxWidth: '800px',
                        margin: '0 auto',
                        boxShadow: 'var(--shadow-md)'
                    }}>
                        <div style={{
                            width: '80px', height: '80px', borderRadius: '50%',
                            background: 'var(--bg-light)', color: 'var(--text-body)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 30px auto'
                        }}>
                            <Briefcase size={40} />
                        </div>

                        <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '20px' }}>
                            Current Openings
                        </h2>

                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', marginBottom: '40px', lineHeight: 1.6 }}>
                            Thank you for your interest in Austrix Innovations. We currently do not have any open positions available at the moment. However, we are always interested in connecting with talented professionals.
                        </p>

                        <div style={{ padding: '30px', background: 'var(--bg-light)', borderRadius: '12px', display: 'inline-block' }}>
                            <p style={{ fontWeight: 600, color: 'var(--text-dark)', marginBottom: '10px' }}>
                                Don't see a role for you?
                            </p>
                            <p style={{ color: 'var(--text-body)', marginBottom: '20px' }}>
                                Feel free to send your resume for future consideration.
                            </p>
                            <a href="mailto:hr@austrixinnovations.com" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                                <Mail size={20} />
                                hr@austrixinnovations.com
                            </a>
                        </div>
                    </TiltCard3D>
                    </ScrollReveal3D>
                </div>
            </section>

            {/* Values Section (Kept for content) */}
            <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        <div style={{ padding: '30px' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '16px' }}>Innovation First</h3>
                            <p style={{ color: 'var(--text-body)', lineHeight: 1.6 }}>We encourage creative thinking and new approaches to solve complex problems.</p>
                        </div>
                        <div style={{ padding: '30px' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '16px' }}>Continuous Learning</h3>
                            <p style={{ color: 'var(--text-body)', lineHeight: 1.6 }}>We invest in our team's growth through workshops, certifications, and conferences.</p>
                        </div>
                        <div style={{ padding: '30px' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '16px' }}>Work-Life Balance</h3>
                            <p style={{ color: 'var(--text-body)', lineHeight: 1.6 }}>We believe a healthy work-life balance leads to better productivity and happiness.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
