import React from 'react';
import { useSelector } from 'react-redux';

function Header({ onNavigateHome, onNavigatePlants, onNavigateCart }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <div className="navbar-brand" onClick={onNavigateHome} role="button" tabIndex={0}>
        <span className="brand-title">Paradise Nursery</span>
        <span className="brand-tagline">Where Green Meets Serenity</span>
      </div>

      <nav className="navbar-links">
        <button type="button" className="nav-link-btn" onClick={onNavigatePlants}>
          Plants
        </button>
        <button
          type="button"
          className="cart-btn"
          aria-label="Shopping Cart"
          onClick={onNavigateCart}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            width="36"
            height="36"
            aria-hidden="true"
          >
            <rect width="256" height="256" fill="none" />
            <circle cx="80" cy="216" r="14" fill="#ffffff" />
            <circle cx="184" cy="216" r="14" fill="#ffffff" />
            <path
              d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
              fill="none"
              stroke="#ffffff"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="14"
            />
          </svg>
          <span className="cart-quantity-count" data-testid="cart-count">
            {totalItems}
          </span>
        </button>
      </nav>
    </header>
  );
}

export default Header;
