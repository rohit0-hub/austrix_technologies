import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section style={{
            minHeight: '90vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '100px',
            paddingBottom: '80px',
            backgroundColor: 'var(--bg-white)'
        }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center'
            }}>
                {/* Left Content */}
                <div>
                    <span style={{
                        color: 'var(--text-light)',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        display: 'block',
                        marginBottom: '20px'
                    }}>
                        Your Trusted Technology Partner
                    </span>
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        lineHeight: 1.1,
                        marginBottom: '24px',
                        fontWeight: 700,
                        color: 'var(--text-dark)'
                    }}>
                        Building <span style={{ color: 'var(--primary)' }}>Complete</span> Software Solutions
                    </h1>
                    <p style={{
                        fontSize: '1.125rem',
                        color: 'var(--text-body)',
                        marginBottom: '32px',
                        maxWidth: '540px',
                        lineHeight: 1.7
                    }}>
                        We empower businesses with cutting-edge web development, mobile apps, and UI/UX design. Your vision, our expertise.
                    </p>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <Link to="/services" className="btn-primary">Explore Services</Link>
                        <Link
                            to="/contact"
                            style={{
                                display: 'inline-block',
                                padding: '14px 32px',
                                color: 'var(--text-dark)',
                                textDecoration: 'none',
                                border: '1px solid var(--border)',
                                borderRadius: '6px',
                                fontWeight: 500,
                                fontSize: '15px',
                                transition: 'var(--transition)'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--bg-light)'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>

                {/* Right Image */}
                <div style={{
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'center'
                }}>
                    <div style={{
                        width: '100%',
                        height: '450px',
                        backgroundColor: 'var(--bg-light)',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '1px solid var(--border)'
                    }}>
                        <img
                            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                            alt="Digital Solutions"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Responsive styles */}
            <style>{`
                @media (max-width: 991px) {
                    section > div { 
                        grid-template-columns: 1fr !important; 
                        text-align: center; 
                    }
                    section p { 
                        margin-left: auto; 
                        margin-right: auto; 
                    }
                    section > div > div:first-child > div {
                        justify-content: center;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
