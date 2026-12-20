import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './redux/CartSlice';
import App from './App';

const renderWithStore = () => {
  const store = configureStore({
    reducer: { cart: cartReducer },
  });
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
};

test('renders landing page and navigates through product listing and cart flow', () => {
  renderWithStore();

  // Landing page checks
  expect(screen.getByRole('heading', { name: /Welcome To Paradise Nursery/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Where Green Meets Serenity/i).length).toBeGreaterThan(0);

  fireEvent.click(screen.getByRole('button', { name: /Get Started/i }));

  // Product listing checks: 3 categories and 6 unique plants
  expect(screen.getByText('Air Purifying Plants')).toBeInTheDocument();
  expect(screen.getByText('Aromatic Fragrant Plants')).toBeInTheDocument();
  expect(screen.getByText('Low Maintenance Plants')).toBeInTheDocument();
  expect(screen.getByText('Snake Plant')).toBeInTheDocument();
  expect(screen.getByText('Peace Lily')).toBeInTheDocument();

  // Add to cart increments count and disables button
  const addButtons = screen.getAllByRole('button', { name: /Add to Cart/i });
  expect(addButtons).toHaveLength(6);
  fireEvent.click(addButtons[0]);

  expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
  expect(addButtons[0]).toBeDisabled();

  // Navigate to cart
  fireEvent.click(screen.getByRole('button', { name: /Shopping Cart/i }));
  expect(screen.getByText(/Total Plants in Cart: 1/i)).toBeInTheDocument();
  expect(screen.getByText(/Total Cart Amount: \$15\.00/i)).toBeInTheDocument();

  // Increase quantity
  fireEvent.click(screen.getByRole('button', { name: /Increase quantity of Snake Plant/i }));
  expect(screen.getByText(/Total Plants in Cart: 2/i)).toBeInTheDocument();
  expect(screen.getByText(/Total Cart Amount: \$30\.00/i)).toBeInTheDocument();

  // Decrease quantity
  fireEvent.click(screen.getByRole('button', { name: /Decrease quantity of Snake Plant/i }));
  expect(screen.getByText(/Total Plants in Cart: 1/i)).toBeInTheDocument();

  // Checkout message
  fireEvent.click(screen.getByRole('button', { name: /Checkout/i }));
  expect(screen.getByRole('status')).toHaveTextContent('Coming Soon');

  // Delete item
  fireEvent.click(screen.getByRole('button', { name: /Delete/i }));
  expect(screen.getByText(/Total Plants in Cart: 0/i)).toBeInTheDocument();

  // Continue shopping
  fireEvent.click(screen.getByRole('button', { name: /Continue Shopping/i }));
  expect(screen.getByText('Air Purifying Plants')).toBeInTheDocument();
});
