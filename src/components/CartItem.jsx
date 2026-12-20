import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from '../redux/CartSlice';
import Header from './Header';

const parseCost = (cost) => parseFloat(String(cost).replace('$', '')) || 0;

function CartItem({ onNavigateHome, onNavigatePlants, onNavigateCart, onContinueShopping }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const totalPlants = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce(
    (sum, item) => sum + parseCost(item.cost) * item.quantity,
    0
  );

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    setCheckoutMessage('Coming Soon');
  };

  return (
    <div className="cart-page">
      <Header
        onNavigateHome={onNavigateHome}
        onNavigatePlants={onNavigatePlants}
        onNavigateCart={onNavigateCart}
      />

      <main className="cart-container">
        <div className="cart-summary">
          <h2>Total Plants in Cart: {totalPlants}</h2>
          <h2>Total Cart Amount: ${totalCost.toFixed(2)}</h2>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart-message">Your shopping cart is empty.</p>
        ) : (
          <div className="cart-items-list">
            {cart.map((item) => {
              const itemSubtotal = (parseCost(item.cost) * item.quantity).toFixed(2);
              return (
                <div className="cart-item" key={item.name}>
                  <img
                    className="cart-item-image"
                    src={item.image}
                    alt={item.name}
                  />
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <div className="cart-item-cost">Unit Price: {item.cost}</div>
                    <div className="cart-item-quantity">
                      <button
                        type="button"
                        className="cart-item-button cart-item-button-dec"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => handleDecrement(item)}
                      >
                        -
                      </button>
                      <span className="cart-item-quantity-value">{item.quantity}</span>
                      <button
                        type="button"
                        className="cart-item-button cart-item-button-inc"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => handleIncrement(item)}
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-item-total">Subtotal: ${itemSubtotal}</div>
                    <button
                      type="button"
                      className="cart-item-delete"
                      onClick={() => handleRemove(item)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="cart-actions">
          <button
            type="button"
            className="get-started-button"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
          <button
            type="button"
            className="get-started-button checkout-button"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>

        {checkoutMessage && (
          <p className="checkout-message" role="status">
            {checkoutMessage}
          </p>
        )}
      </main>
    </div>
  );
}

export default CartItem;
