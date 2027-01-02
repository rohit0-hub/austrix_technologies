import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import SEO from './SEO';
import { ScrollReveal3D } from './Effects3D';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('');

        try {
            const apiBase = import.meta.env.DEV && import.meta.env.VITE_API_BASE_URL
                ? import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '')
                : '';
            const response = await fetch(`${apiBase}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ fullName: '', email: '', message: '' });
                setTimeout(() => setStatus(''), 5000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section style={{
            paddingTop: '120px',
            paddingBottom: '100px',
            minHeight: '100vh',
            backgroundColor: 'var(--bg-white)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="aurora-orb aurora-orb-blue" style={{ width: '360px', height: '360px', top: '-40px', right: '-100px' }} aria-hidden="true" />
            <div className="aurora-orb aurora-orb-cyan" style={{ width: '300px', height: '300px', bottom: '0', left: '-100px' }} aria-hidden="true" />
            <SEO
                title="Contact Us"
                description="Get in touch with Austrix Innovations in Nagpur for all types of software development — web, mobile, SaaS, ERP, CRM, cloud, and automation solutions. Call +91 9970070314 or send us your project inquiry."
                keywords="contact Austrix Innovations, software company Nagpur contact, hire web developer Nagpur, custom CRM quote"
                path="/contact"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Contact', path: '/contact' }
                ]}
            />
            <div className="container" style={{ maxWidth: '1000px' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span style={{
                        color: 'var(--text-light)',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        display: 'block',
                        marginBottom: '16px'
                    }}>
                        Get In Touch
                    </span>
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                        fontWeight: 700,
                        color: 'var(--text-dark)',
                        marginBottom: '24px'
                    }}>
                        Let's Build Something Great
                    </h1>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-body)', maxWidth: '600px', margin: '0 auto' }}>
                        Have a project in mind? We'd love to hear from you. Send us a message and we'll get back to you shortly.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '60px',
                    alignItems: 'start'
                }}>
                    {/* Contact Info Side */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        <div style={{ borderRadius: '12px', overflow: 'hidden', height: '300px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                            <img
                                src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&q=80&w=600"
                                alt="Austrix Innovations Modern Workspace"
                                width="600"
                                height="300"
                                loading="lazy"
                                decoding="async"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>Email Us</h3>
                                    <a href="mailto:info@austrixinnovations.com" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>info@austrixinnovations.com</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>Call Us</h3>
                                    <a href="tel:+919970070314" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>+91 9970070314</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px' }}>Visit Us</h3>
                                    <p style={{ color: 'var(--text-body)' }}>Lal Godam, in front of RTO Office, Teka Naka, Nagpur, Maharashtra 440026</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <ScrollReveal3D>
                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '14px',
                        border: '1px solid var(--border)',
                        boxShadow: 'var(--shadow-lg)'
                    }}>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div>
                                <label htmlFor="contact-full-name" style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: 'var(--text-dark)' }}>Full Name</label>
                                <input
                                    id="contact-full-name"
                                    type="text"
                                    name="fullName"
                                    autoComplete="name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s', backgroundColor: 'var(--bg-light)' }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="contact-email" style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: 'var(--text-dark)' }}>Email Address</label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s', backgroundColor: 'var(--bg-light)' }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="contact-message" style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: 'var(--text-dark)' }}>Message</label>
                                <textarea
                                    id="contact-message"
                                    rows="5"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s', backgroundColor: 'var(--bg-light)', resize: 'vertical' }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send size={18} /> Send Message
                                    </>
                                )}
                            </button>

                            {status === 'success' && (
                                <div style={{ color: 'green', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
                                    <span>Message sent successfully!</span>
                                </div>
                            )}
                            {status === 'error' && (
                                <div style={{ color: 'red', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
                                    <span>Something went wrong. Please try again.</span>
                                </div>
                            )}
                        </form>
                    </div>
                    </ScrollReveal3D>
                </div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .container > div:last-child { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </section>
    );
};

export default Contact;
