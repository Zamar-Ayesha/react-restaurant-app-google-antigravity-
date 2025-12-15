import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState({
        email: '',
        phone: ''
    });

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone) => {
        // Indian phone number: 10 digits
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phone);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate email with popup
        if (!validateEmail(formData.email)) {
            alert('❌ Invalid Email!\n\nPlease enter a valid email address (e.g., user@example.com)');
            setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
            return;
        }

        // Validate phone
        if (!validatePhone(formData.phone)) {
            setErrors(prev => ({ ...prev, phone: 'Please enter a valid 10-digit phone number' }));
            return;
        }

        alert(`Thank you ${formData.name}! We'll get back to you soon.`);
        setFormData({ name: '', email: '', phone: '', message: '' });
        setErrors({ email: '', phone: '' });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Clear errors when user starts typing
        if (name === 'email' && errors.email) {
            setErrors(prev => ({ ...prev, email: '' }));
        }
        if (name === 'phone' && errors.phone) {
            setErrors(prev => ({ ...prev, phone: '' }));
        }
    };

    return (
        <section id="contact" style={{
            padding: '6rem 0',
            backgroundColor: 'var(--color-surface)',
            borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div className="container">
                <h2 style={{
                    fontSize: '3rem',
                    marginBottom: '3rem',
                    textAlign: 'center',
                    fontFamily: 'var(--font-heading)',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                }}>
                    Get In Touch
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '4rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {/* Contact Information */}
                    <div>
                        <h3 style={{
                            fontSize: '1.5rem',
                            marginBottom: '2rem',
                            color: 'var(--color-primary)'
                        }}>Contact Information</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{
                                padding: '1.5rem',
                                backgroundColor: 'var(--color-background)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <h4 style={{
                                    fontSize: '1rem',
                                    color: 'var(--color-primary)',
                                    marginBottom: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    📍 Address
                                </h4>
                                <p style={{ color: 'var(--color-text-muted)' }}>
                                    123 Gourmet Street<br />
                                    Mumbai, Maharashtra 400001<br />
                                    India
                                </p>
                            </div>

                            <div style={{
                                padding: '1.5rem',
                                backgroundColor: 'var(--color-background)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <h4 style={{
                                    fontSize: '1rem',
                                    color: 'var(--color-primary)',
                                    marginBottom: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    📞 Phone
                                </h4>
                                <p style={{ color: 'var(--color-text-muted)' }}>
                                    +91 22 1234 5678<br />
                                    +91 98765 43210
                                </p>
                            </div>

                            <div style={{
                                padding: '1.5rem',
                                backgroundColor: 'var(--color-background)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <h4 style={{
                                    fontSize: '1rem',
                                    color: 'var(--color-primary)',
                                    marginBottom: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    ⏰ Hours
                                </h4>
                                <p style={{ color: 'var(--color-text-muted)' }}>
                                    Monday - Friday: 11:00 AM - 11:00 PM<br />
                                    Saturday - Sunday: 10:00 AM - 12:00 AM
                                </p>
                            </div>

                            <div style={{
                                padding: '1.5rem',
                                backgroundColor: 'var(--color-background)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <h4 style={{
                                    fontSize: '1rem',
                                    color: 'var(--color-primary)',
                                    marginBottom: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}>
                                    ✉️ Email
                                </h4>
                                <p style={{ color: 'var(--color-text-muted)' }}>
                                    info@gourmethaven.com<br />
                                    reservations@gourmethaven.com
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <h3 style={{
                            fontSize: '1.5rem',
                            marginBottom: '2rem',
                            color: 'var(--color-primary)'
                        }}>Send us a Message</h3>

                        <form onSubmit={handleSubmit} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem'
                        }}>
                            <div>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--color-text)',
                                    fontSize: '0.9rem'
                                }}>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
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
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--color-text)',
                                    fontSize: '0.9rem'
                                }}>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        backgroundColor: 'var(--color-background)',
                                        border: `1px solid ${errors.email ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'var(--color-text)',
                                        fontSize: '1rem'
                                    }}
                                />
                                {errors.email && (
                                    <p style={{ color: '#ff6b6b', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--color-text)',
                                    fontSize: '0.9rem'
                                }}>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="10-digit phone number"
                                    required
                                    maxLength="10"
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        backgroundColor: 'var(--color-background)',
                                        border: `1px solid ${errors.phone ? '#ff6b6b' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'var(--color-text)',
                                        fontSize: '1rem'
                                    }}
                                />
                                {errors.phone && (
                                    <p style={{ color: '#ff6b6b', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                    color: 'var(--color-text)',
                                    fontSize: '0.9rem'
                                }}>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        backgroundColor: 'var(--color-background)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: 'var(--radius-sm)',
                                        color: 'var(--color-text)',
                                        fontSize: '1rem',
                                        resize: 'vertical'
                                    }}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '1rem' }}
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
