import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Linkedin, Instagram } from 'lucide-react';
import logo from '../assets/images/ausatlogo.jpeg';

const Footer = () => {
    const linkStyle = {
        color: 'var(--text-body)',
        textDecoration: 'none',
        fontSize: '0.92rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        transition: 'color 0.2s ease'
    };

    return (
        <footer style={{ padding: '72px 0 28px', borderTop: '1px solid var(--border)', backgroundColor: 'var(--bg-white)' }}>
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <div className="logo-container" style={{ marginBottom: '18px' }}>
                            <img src={logo} alt="Austrix Innovations" className="logo-image" style={{ height: '48px' }} />
                            <div className="logo-text-block">
                                <div className="logo-company-name" style={{ color: 'var(--text-dark)' }}>
                                    Austrix Innovations
                                </div>
                                <div className="logo-tagline" style={{ color: 'var(--text-light)' }}>
                                    Brilliance in Every Build
                                </div>
                            </div>
                        </div>
                        <p style={{ color: 'var(--text-body)', fontSize: '0.92rem', maxWidth: '300px', lineHeight: 1.65, marginBottom: '16px' }}>
                            Parent technology group building all types of custom software, our flagship EduTechno School OS, and BFSI talent programs through Austrix BFSI Academy.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem', color: 'var(--text-light)' }}>
                            <span>Lal Godam, in front of RTO Office, Teka Naka, Nagpur, Maharashtra 440026</span>
                            <a href="tel:+919970070314" style={{ color: 'var(--text-dark)', textDecoration: 'none', fontWeight: 500 }}>+91 9970070314</a>
                            <a href="mailto:info@austrixinnovations.com" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>info@austrixinnovations.com</a>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                            <a
                                href="https://in.linkedin.com/company/austrix-innovations"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Austrix Innovations on LinkedIn"
                                style={{
                                    width: '34px',
                                    height: '34px',
                                    borderRadius: '7px',
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-surface)',
                                    color: 'var(--text-dark)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'var(--transition)'
                                }}
                            >
                                <Linkedin size={16} />
                            </a>
                            <a
                                href="https://www.instagram.com/austrixinnovations"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Austrix Innovations on Instagram"
                                style={{
                                    width: '34px',
                                    height: '34px',
                                    borderRadius: '7px',
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-surface)',
                                    color: 'var(--text-dark)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'var(--transition)'
                                }}
                            >
                                <Instagram size={16} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '18px', color: 'var(--text-dark)' }}>Quick Links</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                            <Link to="/" style={linkStyle}>Home</Link>
                            <Link to="/work" style={linkStyle}>Case Studies</Link>
                            <Link to="/services" style={linkStyle}>IT Services</Link>
                            <Link to="/tech-stack" style={linkStyle}>Tech Stack</Link>
                            <Link to="/about" style={linkStyle}>About Us</Link>
                            <Link to="/careers" style={linkStyle}>Careers</Link>
                            <Link to="/contact" style={linkStyle}>Contact &amp; Quote</Link>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '18px', color: 'var(--text-dark)' }}>Products &amp; Clients</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                            <a href="https://www.edutechno.in/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                EduTechno (SaaS) <ExternalLink size={13} />
                            </a>
                            <a href="https://austrixbfsiacademy.in/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                Austrix BFSI Academy <ExternalLink size={13} />
                            </a>
                            <a href="https://www.sunsysolar.com/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                Sunsy Solar <ExternalLink size={13} />
                            </a>
                            <a href="https://karnadigititservices.in" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                Karna Digit IT Services <ExternalLink size={13} />
                            </a>
                            <a href="https://digital14u.com/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                Digital 14U <ExternalLink size={13} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '18px', color: 'var(--text-dark)' }}>Legal</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                            <Link to="/privacy-policy" style={linkStyle}>Privacy Policy</Link>
                            <Link to="/terms-of-service" style={linkStyle}>Terms of Service</Link>
                        </div>
                    </div>
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                    paddingTop: '28px',
                    borderTop: '1px solid var(--border)',
                    color: 'var(--text-light)',
                    fontSize: '0.85rem'
                }}>
                    <span>&copy; {new Date().getFullYear()} Austrix Innovations. All Rights Reserved.</span>
                    <span>Serving India, US, UK, Europe &amp; Middle East · IT Solutions &amp; BFSI Ventures</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
