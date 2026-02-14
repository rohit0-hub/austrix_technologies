import React from 'react';
import { Quote } from 'lucide-react';

const About = () => {
    const leaders = [
        {
            name: "Anita Tembhurne",
            role: "Founder & Director",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400", // Professional female
            bio: "With over two decades of experience in business leadership, Anita founded Austrix Innovations with a singular vision: to create a technology company that prioritizes people and purpose. Her journey from a visionary entrepreneur to leading a successful tech firm is a testament to resilience and strategic foresight.",
            quote: "Innovation is not just about technology; it's about solving real human problems with empathy and precision."
        },
        {
            name: "Kavita Dekate",
            role: "Co-Founder & CTO",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400", // Professional male
            bio: "A technologist at heart, Rohit brings deep technical expertise and a passion for cutting-edge solutions. Having architected complex systems for global enterprises, he ensures that Austrix stays ahead of the curve. His technical leadership translates complex requirements into scalable, robust software.",
            quote: "We don't just write code; we engineer future-proof solutions that empower businesses to scale without limits."
        }
    ];

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', backgroundColor: 'var(--bg-white)' }}>
            {/* Hero Section of About Page */}
            <div className="container" style={{ paddingBottom: '80px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '80px' }}>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 700, marginBottom: '20px', color: 'var(--text-dark)' }}>
                        Driving Innovation Through Technology
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                        Austrix Innovations is a premiere software development company dedicated to transforming businesses with scalable, high-performance digital solutions.
                    </p>
                </div>

                {/* Leadership Team Section */}
                <section style={{ marginBottom: '100px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '16px' }}>
                            Meet Our Visionaries
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', maxWidth: '600px', margin: '0 auto' }}>
                            The driving force behind our passion for excellence and innovation.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
                        {leaders.map((leader, index) => (
                            <div key={index} style={{
                                backgroundColor: 'white',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                border: '1px solid var(--border)',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                                display: 'flex',
                                flexDirection: 'column'
                            }}>
                                <div style={{ height: '300px', overflow: 'hidden' }}>
                                    <img
                                        src={leader.image}
                                        alt={leader.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                                    />
                                </div>
                                <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                                        {leader.name}
                                    </h3>
                                    <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px' }}>
                                        {leader.role}
                                    </p>

                                    <p style={{ color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '30px', flex: 1 }}>
                                        {leader.bio}
                                    </p>

                                    <div style={{ position: 'relative', paddingLeft: '24px', fontStyle: 'italic', color: 'var(--text-dark)' }}>
                                        <div style={{ position: 'absolute', left: 0, top: 0, color: 'rgba(37, 99, 235, 0.2)' }}>
                                            <Quote size={20} />
                                        </div>
                                        "{leader.quote}"
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Company Story / Journey */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
                    <div style={{ order: 2 }}> {/* Image on right for desktop, bottom for mobile */}
                        <div style={{ height: '400px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                            <img
                                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800"
                                alt="Modern Office Space"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                    <div style={{ order: 1 }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '20px', color: 'var(--text-dark)' }}>Our Journey</h2>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', marginBottom: '20px', lineHeight: 1.7 }}>
                            <strong>From a Vision to Reality.</strong> Austrix began as a small team with a big idea: that technology should be an enabler, not a barrier. Under the leadership of Anita Tembhurne and Rohit Dekate, we have grown from a boutique agency into a full-service technology partner.
                        </p>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-body)', lineHeight: 1.7, marginBottom: '20px' }}>
                            Our journey is defined by the challenges we've solved and the businesses we've helped scale. Every line of code we write is a step towards a more efficient, digital future.
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
                            {['User-Centric Design', 'Scalable Architecture', 'Agile Methodology', 'Continuous Innovation'].map((item, index) => (
                                <li key={index} style={{ fontSize: '1.1rem', color: 'var(--text-body)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'inline-block' }}></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>

            {/* Stats Section */}
            <div style={{ backgroundColor: 'var(--bg-light)', padding: '80px 0', textAlign: 'center' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '40px' }}>
                    {[
                        { number: '50+', label: 'Projects Delivered' },
                        { number: '20+', label: 'Expert Developers' },
                        { number: '98%', label: 'Client Retention' },
                        { number: '5+', label: 'Years Experience' }
                    ].map((stat, index) => (
                        <div key={index}>
                            <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '10px' }}>{stat.number}</div>
                            <div style={{ fontSize: '1.1rem', color: 'var(--text-dark)', fontWeight: 500 }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
