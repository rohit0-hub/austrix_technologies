import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Shield, Zap } from 'lucide-react';
import Hero from './Hero';

const Home = () => {
    return (
        <div style={{ backgroundColor: 'var(--bg-white)' }}>
            {/* 1. Hero Section (Imported Component) */}
            <Hero />

            {/* 2. About Preview Section */}
            <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-white)' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', alignItems: 'center' }}>
                    <div>
                        <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem', display: 'block', marginBottom: '16px' }}>
                            Who We Are
                        </span>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '24px', lineHeight: 1.2 }}>
                            We Architect Digital <br /> Excellence
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', marginBottom: '24px', lineHeight: 1.6 }}>
                            Austrix Innovations acts as your strategic partner in digital transformation. We don't just build software; we build solutions that drive efficiency, growth, and user engagement.
                        </p>
                        <ul style={{ marginBottom: '32px', listStyle: 'none', padding: 0 }}>
                            {[
                                'Enterprise-grade Software Development',
                                'User-Centric UI/UX Design',
                                'Scalable Cloud Infrastructure'
                            ].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', color: 'var(--text-dark)', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="var(--primary)" /> {item}
                                </li>
                            ))}
                        </ul>
                        <Link to="/about" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            More About Us <ArrowRight size={18} />
                        </Link>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <div style={{ borderRadius: '16px', overflow: 'hidden', height: '450px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                            <img
                                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
                                alt="Team Meeting"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                        {/* Floating Stats Card */}
                        <div style={{
                            position: 'absolute',
                            bottom: '-30px',
                            left: '-30px',
                            background: 'white',
                            padding: '24px',
                            borderRadius: '12px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            border: '1px solid var(--border)',
                            maxWidth: '200px'
                        }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>5+</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-body)', marginTop: '4px' }}>Years of Delivering Excellence</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Why Choose Us / Features */}
            <section style={{ padding: '100px 0', backgroundColor: 'var(--bg-light)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px auto' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '16px' }}>Why Leading Companies Choose Us</h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)' }}>We combine technical expertise with business acumen to deliver results that matter.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                        {[
                            { icon: <Zap size={32} />, title: "Lightning Fast Delivery", desc: "Agile methodology ensures we deliver MVPs and full-scale products faster without compromising quality." },
                            { icon: <Shield size={32} />, title: "Enterprise Security", desc: "Security is built-in, not added on. We follow best practices to ensure your data is safe." },
                            { icon: <Clock size={32} />, title: "24/7 Support", desc: "Our dedicated support team ensures your critical systems are always up and running." }
                        ].map((feature, index) => (
                            <div key={index} style={{
                                background: 'white',
                                padding: '32px',
                                borderRadius: '12px',
                                border: '1px solid var(--border)',
                                transition: 'transform 0.3s ease'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <div style={{
                                    width: '60px', height: '60px', borderRadius: '10px',
                                    background: 'var(--bg-light)', color: 'var(--primary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: '24px'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '12px' }}>{feature.title}</h3>
                                <p style={{ color: 'var(--text-body)', lineHeight: 1.6 }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Services Highlight */}
            <section style={{ padding: '100px 0', backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '60px', flexWrap: 'wrap', gap: '20px' }}>
                        <div style={{ maxWidth: '600px' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem', paddingBottom: '10px', display: 'block' }}>Our Expertise</span>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-dark)' }}>Solutions We Provide</h2>
                        </div>
                        <Link to="/services" className="btn-primary" style={{ padding: '12px 24px', fontSize: '0.95rem' }}>View All Services</Link>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                        {[
                            { title: "Web Application Development", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600" },
                            { title: "Mobile App Solutions", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600" },
                            { title: "Cloud Infrastructure", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600" }
                        ].map((item, index) => (
                            <div key={index} style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', position: 'relative', height: '300px', group: 'hover' }}>
                                <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                                    <h3 style={{ color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>{item.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Client Stories */}
            <section style={{ padding: '100px 0', backgroundColor: 'var(--bg-light)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px auto' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-dark)' }}>Client Stories</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                        {[
                            { quote: "Austrix transformed our legacy system into a modern, scalable platform. Their attention to detail is unmatched.", author: "Sarah Johnson", role: "CTO, FinTech Co." },
                            { quote: "The team delivered our mobile app ahead of schedule and it's been featured in the App Store. Highly recommended!", author: "Michael Chen", role: "Founder, HealthApp" },
                            { quote: "Professional, skilled, and easy to work with. They truly understood our business needs.", author: "David Smith", role: "Director, RetailGiant" }
                        ].map((item, index) => (
                            <div key={index} style={{ padding: '32px', background: 'white', borderRadius: '16px', border: '1px solid var(--border)' }}>
                                <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', fontStyle: 'italic', marginBottom: '24px', lineHeight: 1.6 }}>"{item.quote}"</p>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--text-dark)', fontSize: '1.1rem' }}>{item.author}</strong>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{item.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Our Proven Process */}
            <section style={{ padding: '100px 0', backgroundColor: 'var(--bg-white)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 30px auto' }}>
                        <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem', display: 'block', marginBottom: '16px' }}>
                            Workflow
                        </span>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '16px' }}>How We Deliver Excellence</h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)' }}>From concept to launch, we follow a rigorous methodology to ensure success.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', position: 'relative' }}>
                        {[
                            { step: '01', title: 'Discovery', desc: 'Understanding your vision, goals, and target audience.' },
                            { step: '02', title: 'Design', desc: 'Crafting intuitive and engaging user experiences.' },
                            { step: '03', title: 'Development', desc: 'Building robust, scalable solutions using modern tech.' },
                            { step: '04', title: 'Launch', desc: 'Testing, deploying, and ensuring a smooth go-live.' }
                        ].map((item, index) => (
                            <div key={index} style={{ textAlign: 'center', padding: '0px' }}>
                                <div style={{
                                    fontSize: '5rem', fontWeight: 800, color: 'rgba(37, 99, 235, 0.15)',
                                    lineHeight: 1, marginBottom: '30px', position: 'relative', zIndex: 0,
                                    fontFamily: 'sans-serif'
                                }}>
                                    {item.step}
                                </div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '12px', position: 'relative', zIndex: 1, marginTop: '-40px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-body)', lineHeight: 1.6 }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. CTA Section */}
            <section style={{ padding: '100px 0', backgroundColor: 'var(--text-dark)', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '24px' }}>Ready to Transform Your Business?</h2>
                    <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
                        Let's discuss how we can help you achieve your goals with our cutting-edge software solutions.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                        <Link to="/contact" className="btn-primary" style={{ backgroundColor: 'white', color: 'var(--text-dark)', border: 'none' }}>Get a Quote</Link>
                        <Link to="/about" style={{ padding: '14px 32px', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '6px', color: 'white', textDecoration: 'none', fontWeight: 600 }}>Learn More</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
