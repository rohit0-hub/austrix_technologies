import React from 'react';
import SEO from './SEO';

const TermsOfService = () => {
    return (
        <div style={{ backgroundColor: 'var(--bg-white)', padding: '120px 0' }}>
            <SEO
                title="Terms of Service"
                description="Terms of Service governing access and use of the Austrix Innovations website and digital services."
                path="/terms-of-service"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Terms of Service', path: '/terms-of-service' }
                ]}
            />
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '40px' }}>Terms of Service</h1>

                <div style={{ lineHeight: 1.6, color: 'var(--text-body)' }}>
                    <p style={{ marginBottom: '20px' }}>Last updated: February 14, 2026</p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>1. Agreement to Terms</h2>
                    <p style={{ marginBottom: '20px' }}>
                        These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Austrix Innovations ("we," "us" or "our"), concerning your access to and use of our website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>2. Intellectual Property Rights</h2>
                    <p style={{ marginBottom: '20px' }}>
                        Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>3. User Representations</h2>
                    <p style={{ marginBottom: '20px' }}>
                        By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginTop: '30px', marginBottom: '16px' }}>4. Contact Us</h2>
                    <p style={{ marginBottom: '20px' }}>
                        In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at: contact@austrixinnovations.com
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
