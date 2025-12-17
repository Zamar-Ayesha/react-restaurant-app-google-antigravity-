import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import MenuGrid from './components/MenuGrid';
import CartModal from './components/CartModal';
import About from './components/About';
import Contact from './components/Contact';
import { menuItems } from './data';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    setCartCount(cartItems.reduce((acc, item) => acc + item.quantity, 0));
  }, [cartItems]);

  const handleAddToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const handleCheckout = (paymentMethod) => {
    const paymentMethodText = paymentMethod === 'cash' ? 'Cash on Delivery' :
      paymentMethod === 'card' ? 'Credit/Debit Card' :
        'UPI Payment';
    alert(`🎉 Order placed successfully!\n\nPayment Method: ${paymentMethodText}\nTotal: ₹${cartTotal}\n\nThank you for your purchase!`);
    setCartItems([]);
    setIsCartOpen(false);
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <Hero />
      <main style={{ flex: 1, padding: '4rem 0' }} id="menu">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>Our Menu</h2>
          <MenuGrid items={menuItems} onAddToCart={handleAddToCart} />
        </div>
      </main>
      <About />
      <Contact />
      <Footer />
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
        total={cartTotal}
      />
    </div>
  );
}

export default App;

