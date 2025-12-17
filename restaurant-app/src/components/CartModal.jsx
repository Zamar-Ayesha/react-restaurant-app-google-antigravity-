import React, { useState } from 'react';

const CartModal = ({ isOpen, onClose, cartItems, onRemoveFromCart, onUpdateQuantity, onCheckout, total }) => {
    const [paymentMethod, setPaymentMethod] = useState('');

    if (!isOpen) return null;

    const handleCheckout = () => {
        if (!paymentMethod) {
            alert('Please select a payment method');
            return;
        }
        onCheckout(paymentMethod);
        setPaymentMethod(''); // Reset payment method after checkout
    };

    return (
        <div className="cart-overlay" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'flex-end'
        }} onClick={onClose}>
            <div className="cart-panel" style={{
                width: '100%',
                maxWidth: '400px',
                backgroundColor: 'var(--color-surface)',
                height: '100%',
                padding: '2rem',
                overflowY: 'auto',
                position: 'relative',
                boxShadow: '-4px 0 10px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column'
            }} onClick={e => e.stopPropagation()}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Your Cart</h2>
                    <button onClick={onClose} style={{ fontSize: '1.5rem', color: 'var(--color-text-muted)' }}>&times;</button>
                </div>

                {cartItems.length === 0 ? (
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
                        <p>Your cart is empty.</p>
                        <button onClick={onClose} className="btn btn-primary" style={{ marginTop: '1rem' }}>Start Ordering</button>
                    </div>
                ) : (
                    <>
                        <div style={{ flex: 1 }}>
                            {cartItems.map(item => (
                                <div key={item.id} style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    marginBottom: '1.5rem',
                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                    paddingBottom: '1rem'
                                }}>
                                    <img src={item.image} alt={item.name} style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                                    <div style={{ flex: 1 }}>
                                        <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h4>
                                        <p style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>₹{item.price * item.quantity}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                                            >-</button>
                                            <span>{item.quantity}</span>
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}
                                            >+</button>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => onRemoveFromCart(item.id)}
                                        style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', alignSelf: 'flex-start' }}
                                    >Remove</button>
                                </div>
                            ))}
                        </div>

                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', marginTop: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--color-primary)' }}>₹{total}</span>
                            </div>

                            {/* Payment Method Selection */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--color-text)' }}>Payment Method</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <label style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '0.75rem',
                                        backgroundColor: paymentMethod === 'cash' ? 'rgba(255,107,107,0.1)' : 'var(--color-background)',
                                        border: `1px solid ${paymentMethod === 'cash' ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="cash"
                                            checked={paymentMethod === 'cash'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            style={{ marginRight: '0.75rem' }}
                                        />
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            💵 Cash on Delivery
                                        </span>
                                    </label>

                                    <label style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '0.75rem',
                                        backgroundColor: paymentMethod === 'card' ? 'rgba(255,107,107,0.1)' : 'var(--color-background)',
                                        border: `1px solid ${paymentMethod === 'card' ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="card"
                                            checked={paymentMethod === 'card'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            style={{ marginRight: '0.75rem' }}
                                        />
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            💳 Credit/Debit Card
                                        </span>
                                    </label>

                                    <label style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '0.75rem',
                                        backgroundColor: paymentMethod === 'upi' ? 'rgba(255,107,107,0.1)' : 'var(--color-background)',
                                        border: `1px solid ${paymentMethod === 'upi' ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: 'var(--radius-sm)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="upi"
                                            checked={paymentMethod === 'upi'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            style={{ marginRight: '0.75rem' }}
                                        />
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            📱 UPI Payment
                                        </span>
                                    </label>
                                </div>
                            </div>

                            <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%' }}>Checkout</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CartModal;
