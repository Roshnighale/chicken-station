// client/src/pages/MenuPage.js
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import '../css/MenuPage.css';

const FALLBACK_FOODS = [
  { _id: '1', name: 'Crispy Zinger Burger',    description: 'Crispy fried chicken fillet with spicy mayo and fresh lettuce',        price: 350,  category: 'burger',        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', isPopular: true,  rating: 4.8 },
  { _id: '2', name: 'Hot & Spicy Wings',        description: 'Fire-glazed wings tossed in our secret spicy sauce (6 pcs)',            price: 420,  category: 'wings',         image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400', isPopular: true,  rating: 4.7 },
  { _id: '3', name: 'Classic Fried Chicken',    description: '2-piece golden fried chicken with our original recipe coating',         price: 380,  category: 'fried-chicken', image: 'https://www.receiteria.com.br/wp-content/uploads/receitas-de-frango-frito.jpg', isPopular: true,  rating: 4.9 },
  { _id: '4', name: 'Family Combo Meal',        description: '8-pc chicken + 4 sides + 4 drinks. Feeds the whole crew!',             price: 1499, category: 'combo',        image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400', isPopular: true,  rating: 4.6 },
  { _id: '5', name: 'Double Smash Burger',      description: 'Two smashed patties, double cheese, and caramelized onions',           price: 480,  category: 'burger',        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400', isPopular: true,  rating: 4.7 },
  { _id: '6', name: 'BBQ Honey Wings',          description: 'Slow-smoked wings glazed with honey BBQ, fall-off-the-bone tender',    price: 550,  category: 'wings',         image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400', isPopular: false, rating: 4.5 },
  { _id: '7', name: 'Crispy Chicken Strips',    description: '5 golden-fried tenders with your choice of dipping sauce',             price: 320,  category: 'fried-chicken', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400', isPopular: true,  rating: 4.6 },
  { _id: '8', name: 'Lunch Combo Deal',         description: '1 burger + fries + drink at an unbeatable price',                      price: 599,  category: 'combo',        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400', isPopular: false, rating: 4.4 },
  { _id: '9', name: 'Garlic Butter Chicken',    description: 'Tender fried chicken glazed in rich garlic butter sauce',               price: 410,  category: 'fried-chicken', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400', isPopular: false, rating: 4.5 },
  { _id:'10', name: 'Cheese Tower Burger',      description: 'Triple-stack burger with 3 layers of melted cheese and crispy bacon',  price: 550,  category: 'burger',        image: 'https://images.unsplash.com/photo-1603314585442-ee3b3c16fbea?w=400', isPopular: false, rating: 4.6 },
  { _id:'11', name: 'Party Wings (12 pcs)',     description: 'Mixed flavour wings — half spicy, half BBQ — perfect for sharing',     price: 850,  category: 'wings',         image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400', isPopular: false, rating: 4.7 },
  { _id:'12', name: 'Dinner for 2',             description: '4-pc chicken + 2 sides + 2 drinks — a perfect date night meal',        price: 899,  category: 'combo',        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400', isPopular: false, rating: 4.5 },
];

const CATEGORIES = [
  { label: 'All Items',      value: 'all',          icon: '🍽️' },
  { label: 'Burgers',        value: 'burger',       icon: '🍔' },
  { label: 'Fried Chicken',  value: 'fried-chicken',icon: '🍗' },
  { label: 'Wings',          value: 'wings',        icon: '🔥' },
  { label: 'Combo Meals',    value: 'combo',        icon: '🎁' },
];

const MenuPage = () => {
  const [searchParams]            = useSearchParams();
  const [foods,      setFoods]    = useState([]);
  const [loading,    setLoading]  = useState(true);
  const [search,     setSearch]   = useState('');
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get('category') || 'all'
  );

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res  = await fetch('/api/foods');
        if (!res.ok) throw new Error();
        const data = await res.json();
        setFoods(data.length ? data : FALLBACK_FOODS);
      } catch {
        setFoods(FALLBACK_FOODS);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  // Apply category + search filters
  const filtered = foods.filter((f) => {
    const matchCat    = activeCategory === 'all' || f.category === activeCategory;
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                        f.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="menu-page">

      {/* ── Page hero ── */}
      <div className="menu-page__hero">
        <div className="container">
          <h1>Our Full <span>Menu</span></h1>
          <p>Every item freshly made to order — choose your favourite 🍗</p>
        </div>
      </div>

      <div className="container">
        <div className="menu-page__layout">

          {/* ── Sidebar ── */}
          <aside className="menu-page__sidebar">
            <p className="menu-page__sidebar-title">Categories</p>
            <div className="menu-page__cat-list">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  className={`menu-page__cat-btn ${activeCategory === cat.value ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.value)}
                >
                  <span className="menu-page__cat-icon">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </aside>

          {/* ── Main Content ── */}
          <div className="menu-page__content">

            {/* Search bar */}
            <div className="menu-page__search">
              <div className="menu-page__search-wrap">
                <span className="menu-page__search-icon">🔍</span>
                <input
                  type="text"
                  className="menu-page__search-input"
                  placeholder="Search menu items..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <span className="menu-page__results-count">
                {filtered.length} item{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Grid */}
            {loading ? (
              <div className="menu-page__grid">
                {[...Array(8)].map((_, i) => (
                  <div key={i} style={{ background: '#1c1c1c', borderRadius: 14, height: 300, opacity: 0.5 }} />
                ))}
              </div>
            ) : (
              <div className="menu-page__grid">
                {filtered.length === 0 ? (
                  <div className="menu-page__empty">
                    <div className="menu-page__empty-icon">🔍</div>
                    <h3>No items found</h3>
                    <p>Try a different search term or category</p>
                  </div>
                ) : (
                  filtered.map((food) => (
                    <FoodCard key={food._id} food={food} />
                  ))
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
