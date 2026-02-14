import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/images/ausat.jpeg';

const Footer = () => {
    return (
        <footer style={{ padding: '60px 0 20px', borderTop: '1px solid rgba(0,0,0,0.05)', backgroundColor: 'var(--bg-white)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
                    <div>
                        <motion.div
                            className="logo-container"
                            style={{ marginBottom: '20px' }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <img src={logo} alt="Austrix Innovations" className="logo-image" style={{ height: '50px' }} />
                            <div className="logo-text-block">
                                <div className="logo-company-name" style={{ color: 'var(--text-dark)' }}>
                                    Austrix Innovations
                                </div>
                                <div className="logo-tagline" style={{ color: 'var(--text-body)' }}>
                                    Brilliance in Every Build
                                </div>
                            </div>
                        </motion.div>
                        <p style={{ color: 'var(--text-body)', fontSize: '0.9rem' }}>
                            Providing cutting-edge digital solutions to empower businesses worldwide.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 700, marginBottom: '20px', color: 'var(--text-dark)' }}>Quick Links</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Link to="/" style={{ color: 'var(--text-body)', textDecoration: 'none', fontSize: '0.9rem' }}>Home</Link>
                            <Link to="/about" style={{ color: 'var(--text-body)', textDecoration: 'none', fontSize: '0.9rem' }}>About Us</Link>
                            <Link to="/services" style={{ color: 'var(--text-body)', textDecoration: 'none', fontSize: '0.9rem' }}>Services</Link>
                            <Link to="/contact" style={{ color: 'var(--text-body)', textDecoration: 'none', fontSize: '0.9rem' }}>Contact</Link>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 700, marginBottom: '20px', color: 'var(--text-dark)' }}>Legal</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Link to="/privacy-policy" style={{ color: 'var(--text-body)', textDecoration: 'none', fontSize: '0.9rem' }}>Privacy Policy</Link>
                            <Link to="/terms-of-service" style={{ color: 'var(--text-body)', textDecoration: 'none', fontSize: '0.9rem' }}>Terms of Service</Link>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', paddingTop: '40px', borderTop: '1px solid rgba(0,0,0,0.05)', color: 'var(--text-body)', fontSize: '0.85rem' }}>
                    &copy; {new Date().getFullYear()} Austrix Innovations. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
