import React, { useState } from 'react';
import './App.css';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import nurseryBg from './assets/nursery-bg.svg';

function App() {
  const [activePage, setActivePage] = useState('landing');

  const showLanding = () => setActivePage('landing');
  const showProducts = () => setActivePage('products');
  const showCart = () => setActivePage('cart');

  if (activePage === 'products') {
    return (
      <ProductList
        onNavigateHome={showLanding}
        onNavigatePlants={showProducts}
        onNavigateCart={showCart}
      />
    );
  }

  if (activePage === 'cart') {
    return (
      <CartItem
        onNavigateHome={showLanding}
        onNavigatePlants={showProducts}
        onNavigateCart={showCart}
        onContinueShopping={showProducts}
      />
    );
  }

  return (
    <div
      className="landing-page"
      style={{ backgroundImage: `url(${nurseryBg})` }}
    >
      <div className="landing-overlay">
        <div className="landing-content">
          <div className="landing-hero">
            <h1>Welcome To Paradise Nursery</h1>
            <div className="divider" />
            <p className="landing-tagline">Where Green Meets Serenity</p>
            <button
              type="button"
              className="get-started-button"
              onClick={showProducts}
            >
              Get Started
            </button>
          </div>
          <div className="landing-about">
            <AboutUs />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
