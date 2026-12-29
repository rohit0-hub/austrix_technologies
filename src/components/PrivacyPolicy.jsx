import React from 'react';
import SEO from './SEO';

const PrivacyPolicy = () => {
    return (
        <div style={{ backgroundColor: 'var(--bg-white)', padding: '120px 0' }}>
            <SEO
                title="Privacy Policy"
                description="Privacy Policy for Austrix Innovations detailing how we collect, use, and safeguard your personal information."
                path="/privacy-policy"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Privacy Policy', path: '/privacy-policy' }
                ]}
            />
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '40px' }}>Privacy Policy</h1>

                <div style={{ lineHeight: 1.6, color: 'var(--text-body)' }}>
                    <p style={{ marginBottom: '20px' }}>Last updated: February 14, 2026</p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>1. Introduction</h2>
                    <p style={{ marginBottom: '20px' }}>
                        Welcome to Austrix Innovations ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy or our practices with regards to your personal information, please contact us at contact@austrixinnovations.com.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>2. Information We Collect</h2>
                    <p style={{ marginBottom: '20px' }}>
                        We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and services, when you participate in activities on the Website, or otherwise when you contact us.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>3. How We Use Your Information</h2>
                    <p style={{ marginBottom: '20px' }}>
                        We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>4. Contact Us</h2>
                    <p style={{ marginBottom: '20px' }}>
                        If you have questions or comments about this policy, you may email us at contact@austrixinnovations.com.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
