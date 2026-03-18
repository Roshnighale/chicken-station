// client/src/components/MenuSection.js
// Popular items section on the homepage with category filter tabs

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FoodCard from './FoodCard';
import '../css/MenuSection.css';

// Fallback data so the UI works even without a running backend
const FALLBACK_FOODS = [
  { _id: '1', name: 'Crispy Zinger Burger',    description: 'Crispy fried chicken fillet with spicy mayo and fresh lettuce',        price: 350, category: 'burger',        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', isPopular: true,  rating: 4.8 },
  { _id: '2', name: 'Hot & Spicy Wings',        description: 'Fire-glazed wings tossed in our secret spicy sauce (6 pcs)',            price: 420, category: 'wings',         image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400', isPopular: true,  rating: 4.7 },
  { _id: '3', name: 'Classic Fried Chicken',    description: '2-piece golden fried chicken with our original recipe coating',         price: 380, category: 'fried-chicken', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400', isPopular: true,  rating: 4.9 },
  { _id: '4', name: 'Family Combo Meal',        description: '8-pc chicken + 4 sides + 4 drinks. Feeds the whole crew!',             price: 1499, category: 'combo',        image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', isPopular: true,  rating: 4.6 },
  { _id: '5', name: 'Double Smash Burger',      description: 'Two smashed patties, double cheese, and caramelized onions',           price: 480, category: 'burger',        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400', isPopular: true,  rating: 4.7 },
  { _id: '6', name: 'BBQ Honey Wings',          description: 'Slow-smoked wings glazed with honey BBQ, fall-off-the-bone tender',    price: 550, category: 'wings',         image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400', isPopular: false, rating: 4.5 },
  { _id: '7', name: 'Crispy Chicken Strips',    description: '5 golden-fried tenders with your choice of dipping sauce',             price: 320, category: 'fried-chicken', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400', isPopular: true,  rating: 4.6 },
  { _id: '8', name: 'Lunch Combo Deal',         description: '1 burger + fries + drink at an unbeatable price',                      price: 599, category: 'combo',        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400', isPopular: false, rating: 4.4 },
];

const FILTERS = [
  { label: 'All',           value: 'all'          },
  { label: '🍔 Burgers',   value: 'burger'        },
  { label: '🍗 Fried',     value: 'fried-chicken' },
  { label: '🔥 Wings',     value: 'wings'         },
  { label: '🎁 Combos',    value: 'combo'         },
];

const SkeletonGrid = () => (
  <div className="menu-section__skeleton">
    {[...Array(8)].map((_, i) => (
      <div className="skeleton-card" key={i}>
        <div className="skeleton-img" />
        <div className="skeleton-body">
          <div className="skeleton-line" />
          <div className="skeleton-line short" />
        </div>
      </div>
    ))}
  </div>
);

const MenuSection = () => {
  const [foods,         setFoods]         = useState([]);
  const [activeFilter,  setActiveFilter]  = useState('all');
  const [loading,       setLoading]       = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await fetch('/api/foods');
        if (!res.ok) throw new Error('Server not available');
        const data = await res.json();
        setFoods(data.length ? data : FALLBACK_FOODS);
      } catch {
        // Use fallback data when backend is not running
        setFoods(FALLBACK_FOODS);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  const filtered = activeFilter === 'all'
    ? foods
    : foods.filter((f) => f.category === activeFilter);

  return (
    <section className="menu-section" id="menu-section">
      <div className="container">

        {/* ── Header ── */}
        <div className="menu-section__header">
          <div className="menu-section__top">
            <div>
              <h2 className="section-title">
                Our <span>Menu</span>
              </h2>
              <p className="section-subtitle">
                Every item is made fresh to order. No frozen shortcuts.
              </p>
            </div>
            <Link to="/menu" className="menu-section__view-all">
              View Full Menu →
            </Link>
          </div>

          {/* Category filter tabs */}
          <div className="menu-section__filters">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                className={`menu-section__filter-btn ${activeFilter === f.value ? 'active' : ''}`}
                onClick={() => setActiveFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Grid ── */}
        {loading ? (
          <SkeletonGrid />
        ) : (
          <div className="menu-section__grid">
            {filtered.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default MenuSection;
