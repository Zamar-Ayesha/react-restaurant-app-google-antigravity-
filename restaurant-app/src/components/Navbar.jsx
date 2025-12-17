import React, { useState } from 'react';

const Navbar = ({ cartCount, onOpenCart }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showSignIn, setShowSignIn] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState('');
    const [signInErrors, setSignInErrors] = useState({
        email: '',
        password: ''
    });

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        // Exactly 7 characters, no special characters (only letters and numbers)
        const passwordRegex = /^[a-zA-Z0-9]{7}$/;
        return passwordRegex.test(password);
    };

    const handleSignIn = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        let hasErrors = false;
        const errors = { email: '', password: '' };

        // Validate email
        if (!validateEmail(email)) {
            errors.email = 'Please enter a valid email address';
            hasErrors = true;
        }

        // Validate password
        if (!validatePassword(password)) {
            errors.password = 'Password must be exactly 7 characters (letters and numbers only, no special characters)';
            hasErrors = true;
        }

        if (hasErrors) {
            setSignInErrors(errors);
            return;
        }

        setUserName(name);
        setIsLoggedIn(true);
        setShowSignIn(false);
        setSignInErrors({ email: '', password: '' });
    };

    const handleSignOut = () => {
        setIsLoggedIn(false);
        setUserName('');
        setShowProfile(false);
    };

    const handleHomeClick = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleInputChange = (field) => {
        // Clear error when user starts typing
        if (signInErrors[field]) {
            setSignInErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    return (
        <>
            <nav className="navbar" style={{
                padding: '1.5rem 0',
                position: 'sticky',
                top: 0,
                backgroundColor: 'rgba(18, 18, 18, 0.95)',
                backdropFilter: 'blur(10px)',
                zIndex: 100,
                borderBottom: '1px solid rgba(255,255,255,0.05)'
            }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <a href="#" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--color-primary)' }}>
                        GourmetHaven
                    </a>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <div className="desktop-links" style={{ display: 'flex', gap: '2rem' }}>
                            <a href="#" onClick={handleHomeClick} style={{ fontWeight: '500' }}>Home</a>
                            <a href="#menu" style={{ fontWeight: '500' }}>Menu</a>
                            <a href="#about" style={{ fontWeight: '500' }}>About</a>
                            <a href="#contact" style={{ fontWeight: '500' }}>Contact</a>
                            {isLoggedIn ? (
                                <a href="#" onClick={(e) => { e.preventDefault(); setShowProfile(true); }} style={{ fontWeight: '500', color: 'var(--color-primary)' }}>
                                    👤 {userName}
                                </a>
                            ) : (
                                <a href="#" onClick={(e) => { e.preventDefault(); setShowSignIn(true); }} style={{ fontWeight: '500' }}>
                                    Sign In
                                </a>
                            )}
                        </div>

                        <button
                            onClick={onOpenCart}
                            className="btn btn-primary"
                            style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <span>Cart</span>
                            <span style={{
                                backgroundColor: 'white',
                                color: 'var(--color-primary)',
                                borderRadius: '50%',
                                width: '20px',
                                height: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.8rem',
                                fontWeight: 'bold'
                            }}>{cartCount}</span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Sign In Modal */}
            {showSignIn && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }} onClick={() => setShowSignIn(false)}>
                    <div style={{
                        backgroundColor: 'var(--color-surface)',
                        padding: '2rem',
                        borderRadius: 'var(--radius-lg)',
                        width: '90%',
                        maxWidth: '400px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                    }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Sign In</h2>
                        <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        backgroundColor: 'var(--color-background)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'var(--color-text)',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    onChange={() => handleInputChange('email')}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        backgroundColor: 'var(--color-background)',
                                        border: `1px solid ${signInErrors.email ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'var(--color-text)',
                                        fontSize: '1rem'
                                    }}
                                />
                                {signInErrors.email && (
                                    <p style={{ color: '#ff6b6b', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                        {signInErrors.email}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                    Password <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>(7 characters, no special chars)</span>
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    maxLength="7"
                                    onChange={() => handleInputChange('password')}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        backgroundColor: 'var(--color-background)',
                                        border: `1px solid ${signInErrors.password ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'var(--color-text)',
                                        fontSize: '1rem'
                                    }}
                                />
                                {signInErrors.password && (
                                    <p style={{ color: '#ff6b6b', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                        {signInErrors.password}
                                    </p>
                                )}
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                Sign In
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Profile Modal */}
            {showProfile && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }} onClick={() => setShowProfile(false)}>
                    <div style={{
                        backgroundColor: 'var(--color-surface)',
                        padding: '2rem',
                        borderRadius: 'var(--radius-lg)',
                        width: '90%',
                        maxWidth: '400px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                    }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Profile</h2>
                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--color-primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '2rem',
                                margin: '0 auto 1rem'
                            }}>
                                👤
                            </div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{userName}</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Member since 2024</p>
                        </div>
                        <button onClick={handleSignOut} className="btn btn-outline" style={{ width: '100%' }}>
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
