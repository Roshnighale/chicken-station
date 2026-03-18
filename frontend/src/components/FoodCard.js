// client/src/components/FoodCard.js
// Reusable food item card used across Home, Menu, and Featured sections

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import '../css/FoodCard.css';

const FoodCard = ({ food }) => {
  const { addToCart }      = useCart();
  const [added, setAdded]  = useState(false);

  const handleAddToCart = () => {
    addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200); // reset button state
  };

  return (
    <div className="food-card">

      {/* ── Image ── */}
      <div className="food-card__img-wrap">
        <img
          src={food.image || 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400'}
          alt={food.name}
          className="food-card__img"
          loading="lazy"
        />
        {food.isPopular  && <span className="food-card__badge">🔥 Popular</span>}
        {food.isFeatured && !food.isPopular && (
          <span className="food-card__badge food-card__badge--yellow">⚡ Deal</span>
        )}
        <span className="food-card__rating">⭐ {food.rating || '4.5'}</span>
      </div>

      {/* ── Body ── */}
      <div className="food-card__body">
        <h3 className="food-card__name">{food.name}</h3>
        <p  className="food-card__desc">{food.description}</p>
      </div>

      {/* ── Footer ── */}
      <div className="food-card__footer">
        <div className="food-card__price">
          <sub>Rs </sub>{food.price}
        </div>
        <button
          className={`food-card__add-btn ${added ? 'added' : ''}`}
          onClick={handleAddToCart}
        >
          {added ? '✓ Added' : '+ Add to Cart'}
        </button>
      </div>

    </div>
  );
};

export default FoodCard;
