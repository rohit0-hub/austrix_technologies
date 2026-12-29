import React from 'react';
import { Palette, Rocket, Code, Database, Globe, Smartphone } from 'lucide-react';
import SEO from './SEO';

const Services = () => {
    const services = [
        {
            icon: <Globe size={40} />,
            title: 'Custom Web Development',
            description: 'Scalable, secure, and high-performance websites tailored to your business goals. We use modern frameworks like React, Next.js, and Node.js.',
            image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600"
        },
        {
            icon: <Smartphone size={40} />,
            title: 'Mobile App Development',
            description: 'Native and cross-platform mobile applications for iOS and Android. Experience seamless performance and intuitive design.',
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600"
        },
        {
            icon: <Palette size={40} />,
            title: 'UI/UX Design',
            description: 'User-centric design that delights your customers. We create wireframes, prototypes, and high-fidelity interfaces that convert.',
            image: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?auto=format&fit=crop&q=80&w=600"
        },
        {
            icon: <Database size={40} />,
            title: 'Cloud & DevOps',
            description: 'Secure cloud infrastructure setup, CI/CD pipelines, and automated deployment strategies to keep your software running smoothly.',
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600"
        },
        {
            icon: <Code size={40} />,
            title: 'API Integration',
            description: 'Seamlessly connect your systems with third-party APIs. We ensure robust data exchange and system interoperability.',
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600"
        },
        {
            icon: <Rocket size={40} />,
            title: 'Digital Transformation',
            description: 'Modernize your legacy systems and embrace digital tools to optimize operations and drive business growth.',
            image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600"
        }
    ];

    return (
        <section style={{ paddingTop: '100px', paddingBottom: '100px', backgroundColor: 'var(--bg-white)', minHeight: '100vh' }}>
            <SEO
                title="IT Services & Software Development"
                description="Explore custom web development, mobile app development, field sales automation CRM, UI/UX design, cloud & DevOps, and API integration services by Austrix Innovations."
                keywords="web development services, mobile app development Nagpur, custom CRM software, field sales automation, UI UX design, cloud DevOps, API integration, Austrix Innovations services"
                path="/services"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Services', path: '/services' }
                ]}
            />
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px auto' }}>
                    <span style={{
                        color: 'var(--text-light)',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        display: 'block',
                        marginBottom: '16px'
                    }}>
                        Our Expertise
                    </span>
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                        fontWeight: 700,
                        color: 'var(--text-dark)',
                        marginBottom: '24px'
                    }}>
                        Comprehensive Technology Solutions
                    </h1>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                        From initial concept to final deployment, we provide end-to-end software development services designed to help you succeed in the digital age.
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
                    {services.map((service, index) => (
                        <div key={index} style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '60px',
                            alignItems: 'center',
                            direction: index % 2 === 1 ? 'rtl' : 'ltr' // Alternate layout
                        }}>
                            <div style={{ direction: 'ltr' }}> {/* Ensure text stays LTR */}
                                <div style={{
                                    width: '70px',
                                    height: '70px',
                                    borderRadius: '12px',
                                    backgroundColor: 'var(--bg-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '24px',
                                    color: 'var(--primary)'
                                }}>
                                    {service.icon}
                                </div>
                                <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '20px', color: 'var(--text-dark)' }}>{service.title}</h3>
                                <p style={{ fontSize: '1.125rem', color: 'var(--text-body)', lineHeight: 1.7, marginBottom: '30px' }}>
                                    {service.description}
                                </p>
                                <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginBottom: '30px', color: 'var(--text-body)', fontSize: '1rem' }}>
                                    <li style={{ marginBottom: '10px' }}>Expert consultation and planning</li>
                                    <li style={{ marginBottom: '10px' }}>Customized implementation</li>
                                    <li>Ongoing support and maintenance</li>
                                </ul>
                                <button className="btn-primary" style={{ padding: '12px 30px' }}>Learn More</button>
                            </div>

                            <div style={{ borderRadius: '16px', overflow: 'hidden', height: '350px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}>
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    loading="lazy"
                                    decoding="async"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 991px) {
                     div[style*="direction: rtl"] { direction: ltr !important; } /* Reset direction on mobile */
                }
            `}</style>
        </section>
    );
};

export default Services;
