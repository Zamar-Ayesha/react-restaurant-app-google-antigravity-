import React from 'react';

const About = () => {
    return (
        <section id="about" style={{
            padding: '6rem 0',
            backgroundColor: 'var(--color-background)',
            borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div className="container">
                <div style={{
                    maxWidth: '900px',
                    margin: '0 auto',
                    textAlign: 'center'
                }}>
                    <h2 style={{
                        fontSize: '3rem',
                        marginBottom: '2rem',
                        fontFamily: 'var(--font-heading)',
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        About GourmetHaven
                    </h2>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '3rem',
                        marginTop: '3rem',
                        textAlign: 'left'
                    }}>
                        <div>
                            <h3 style={{
                                fontSize: '1.5rem',
                                marginBottom: '1rem',
                                color: 'var(--color-primary)'
                            }}>Our Story</h3>
                            <p style={{
                                color: 'var(--color-text-muted)',
                                lineHeight: '1.8',
                                marginBottom: '1rem'
                            }}>
                                Founded in 2020, GourmetHaven has been serving exquisite culinary experiences
                                that blend traditional techniques with modern innovation. Our passion for
                                exceptional food and warm hospitality has made us a beloved destination for
                                food enthusiasts.
                            </p>
                            <p style={{
                                color: 'var(--color-text-muted)',
                                lineHeight: '1.8'
                            }}>
                                Every dish is crafted with locally sourced ingredients and prepared by our
                                award-winning chefs who bring years of international experience to your table.
                            </p>
                        </div>

                        <div>
                            <h3 style={{
                                fontSize: '1.5rem',
                                marginBottom: '1rem',
                                color: 'var(--color-primary)'
                            }}>Our Philosophy</h3>
                            <p style={{
                                color: 'var(--color-text-muted)',
                                lineHeight: '1.8',
                                marginBottom: '1rem'
                            }}>
                                We believe that dining is more than just eating—it's an experience that
                                engages all the senses. From the ambiance to the presentation, every detail
                                is carefully curated to create memorable moments.
                            </p>
                            <p style={{
                                color: 'var(--color-text-muted)',
                                lineHeight: '1.8'
                            }}>
                                Sustainability and quality are at the heart of everything we do. We partner
                                with local farmers and suppliers to ensure the freshest ingredients while
                                supporting our community.
                            </p>
                        </div>
                    </div>

                    <div style={{
                        marginTop: '4rem',
                        padding: '2rem',
                        background: 'linear-gradient(135deg, rgba(255,107,107,0.1), rgba(255,168,0,0.1))',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid rgba(255,107,107,0.2)'
                    }}>
                        <h3 style={{
                            fontSize: '1.5rem',
                            marginBottom: '1rem',
                            color: 'var(--color-primary)'
                        }}>Awards & Recognition</h3>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-around',
                            flexWrap: 'wrap',
                            gap: '2rem',
                            marginTop: '1.5rem'
                        }}>
                            <div>
                                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>⭐</p>
                                <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Michelin Recommended</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>🏆</p>
                                <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Best Fine Dining 2023</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>👨‍🍳</p>
                                <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>Award-Winning Chefs</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
