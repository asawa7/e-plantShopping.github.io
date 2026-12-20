import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/CartSlice';
import { plantsArray } from '../data/plantsData';
import Header from './Header';

function ProductList({ onNavigateHome, onNavigatePlants, onNavigateCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isAddedToCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-page">
      <Header
        onNavigateHome={onNavigateHome}
        onNavigatePlants={onNavigatePlants}
        onNavigateCart={onNavigateCart}
      />

      <main className="product-grid">
        {plantsArray.map((categoryGroup) => (
          <section key={categoryGroup.category} className="category-section">
            <h2 className="plant-category-heading">{categoryGroup.category}</h2>
            <div className="product-list">
              {categoryGroup.plants.map((plant) => {
                const added = isAddedToCart(plant.name);
                return (
                  <article className="product-card" key={plant.name}>
                    <img
                      className="product-image"
                      src={plant.image}
                      alt={plant.name}
                    />
                    <h3 className="product-title">{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <div className="product-price">{plant.cost}</div>
                    <button
                      type="button"
                      className={`product-button ${added ? 'added-to-cart' : ''}`}
                      disabled={added}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {added ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
