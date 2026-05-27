import { useCart } from '../../context/CartContext';
import './Header.css';

export default function Header({ onCartClick }) {
  const { count } = useCart();

  return (
    <header className="header">
      <div className="header-brand">
        <div className="header-logo">🎂</div>
        <div>
          <h1 className="header-title">Doce Fatia</h1>
          <p className="header-sub">by Carol</p>
        </div>
      </div>
      <button className="header-cart" onClick={onCartClick} aria-label="Carrinho">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        {count > 0 && <span className="header-cart-badge">{count}</span>}
      </button>
    </header>
  );
}
