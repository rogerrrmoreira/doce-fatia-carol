import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header/Header';
import ProductCarousel from './components/ProductCarousel/ProductCarousel';
import CakeConfigurator from './components/CakeConfigurator/CakeConfigurator';
import Cart from './components/Cart/Cart';
import './App.css';

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <Header onCartClick={() => setCartOpen(true)} />

      <main>
        <ProductCarousel />
        <CakeConfigurator />
        <div style={{ height: 100, background: 'var(--bg)' }} />
      </main>

      {cartOpen && <Cart onClose={() => setCartOpen(false)} />}
    </CartProvider>
  );
}

export default App;
