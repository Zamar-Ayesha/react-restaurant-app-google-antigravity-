import React from 'react';

const MenuGrid = ({ items, onAddToCart }) => {
    return (
        <div className="menu-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
        }}>
            {items.map(item => (
                <div key={item.id} className="menu-item" style={{
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ height: '200px', overflow: 'hidden' }}>
                        <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                            <span style={{
                                color: 'var(--color-primary)',
                                fontWeight: '700',
                                fontSize: '1.2rem'
                            }}>₹{item.price}</span>
                        </div>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                            {item.description}
                        </p>
                        <button
                            onClick={() => onAddToCart(item)}
                            className="btn btn-outline"
                            style={{ width: '100%' }}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            ))}

            <style>{`
        .menu-item:hover {
          transform: translateY(-5px);
        }
      `}</style>
        </div>
    );
};

export default MenuGrid;
