import React from 'react';

const Hero = () => {
    return (
        <section className="hero" style={{
            height: '80vh',
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            color: 'white',
            marginTop: '-76px' // offset navbar height nicely if transparent, but we used sticky
        }}>
            <div className="container">
                <h1 style={{
                    fontSize: '4rem',
                    marginBottom: '1rem',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                }}>
                    Taste the Extraordinary
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    maxWidth: '600px',
                    margin: '0 auto 2rem',
                    color: 'var(--color-text)'
                }}>
                    Experience culinary excellence with our premium selection of gourmet dishes, crafted with passion.
                </p>
                <a href="#menu" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                    View Menu
                </a>
            </div>
        </section>
    );
};

export default Hero;
