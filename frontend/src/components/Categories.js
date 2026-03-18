// client/src/components/Categories.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Categories.css';

const CATEGORIES = [
  {
    name: 'Burgers',
    icon: '🍔',
    count: '8 items',
    slug: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
  },
  {
    name: 'Fried Chicken',
    icon: '🍗',
    count: '10 items',
    slug: 'fried-chicken',
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=600',
  },
  {
    name: 'Wings',
    icon: '🔥',
    count: '6 items',
    slug: 'wings',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600',
  },
  {
    name: 'Combo Meals',
    icon: '🎁',
    count: '5 items',
    slug: 'combo',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600',
  },
];

const Categories = () => {
  return (
    <section className="categories" id="categories">
      <div className="container">
        <div className="categories__header">
          <h2 className="section-title">
            Browse by <span>Category</span>
          </h2>
          <p className="section-subtitle">
            Find exactly what you're craving in seconds.
          </p>
        </div>

        <div className="categories__grid">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/menu?category=${cat.slug}`}
              className="cat-card"
            >
              <img src={cat.image} alt={cat.name} className="cat-card__img" />
              <div className="cat-card__content">
                <span className="cat-card__icon">{cat.icon}</span>
                <span className="cat-card__name">{cat.name}</span>
                <span className="cat-card__count">{cat.count}</span>
                <span className="cat-card__cta">Order Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
