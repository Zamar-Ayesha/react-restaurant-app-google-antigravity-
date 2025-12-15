import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--color-surface)',
            padding: '4rem 0 2rem',
            marginTop: 'auto',
            borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>GourmetHaven</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                    123 Culinary Avenue, Foodie City, FC 90210
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <a href="#" style={{ color: 'var(--color-text)' }}>Instagram</a>
                    <a href="#" style={{ color: 'var(--color-text)' }}>Facebook</a>
                    <a href="#" style={{ color: 'var(--color-text)' }}>Twitter</a>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                    &copy; {new Date().getFullYear()} GourmetHaven. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
