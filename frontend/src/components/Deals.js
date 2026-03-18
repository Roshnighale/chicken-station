// client/src/components/Deals.js
import React from 'react';
import { useCart } from '../context/CartContext';
import '../css/Deals.css';

const DEALS = [
  {
    _id: 'd1',
    name: 'Family Feast Bundle',
    description: '8 pieces fried chicken + 4 sides + 4 large drinks. The ultimate family meal that never disappoints.',
    price: 1499,
    oldPrice: 1899,
    tag: '🔥 Best Seller',
    tagClass: '',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800',
    large: true,
    category: 'combo',
  },
  {
    _id: 'd2',
    name: 'Zinger Combo',
    description: 'Zinger burger + fries + Coke',
    price: 599,
    oldPrice: 750,
    tag: '⚡ Limited',
    tagClass: 'deal-card__tag--yellow',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    large: false,
    category: 'combo',
  },
  {
    _id: 'd3',
    name: 'Wing Wednesday',
    description: '12 wings + 2 dips',
    price: 799,
    oldPrice: 1050,
    tag: '📅 Wed Only',
    tagClass: '',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600',
    large: false,
    category: 'wings',
  },
  {
    _id: 'd4',
    name: 'Strips & Dip',
    description: '5 strips + sauce',
    price: 349,
    oldPrice: 450,
    tag: '💛 Value',
    tagClass: 'deal-card__tag--yellow',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600',
    large: false,
    category: 'fried-chicken',
  },
  {
    _id: 'd5',
    name: 'Double Stack',
    description: 'Double smash + extra cheese',
    price: 529,
    oldPrice: 650,
    tag: '🍔 New',
    tagClass: '',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600',
    large: false,
    category: 'burger',
  },
];

const Deals = () => {
  const { addToCart } = useCart();

  return (
    <section className="deals" id="deals">
      <div className="container">

        <div className="deals__header">
          <h2 className="section-title">
            Today's <span>Deals</span>
          </h2>
          <p className="section-subtitle">
            Unbeatable prices. Limited time. Don't miss out.
          </p>
        </div>

        <div className="deals__grid">
          {DEALS.map((deal) => (
            <div
              key={deal._id}
              className={`deal-card ${deal.large ? 'deal-card--large' : ''}`}
            >
              <img src={deal.image} alt={deal.name} className="deal-card__img" />

              <div className="deal-card__body">
                <span className={`deal-card__tag ${deal.tagClass}`}>{deal.tag}</span>
                <h3 className="deal-card__name">{deal.name}</h3>
                <p  className="deal-card__desc">{deal.description}</p>

                <div className="deal-card__price-row">
                  <span className="deal-card__price">Rs {deal.price}</span>
                  <span className="deal-card__old-price">Rs {deal.oldPrice}</span>
                </div>

                <button
                  className="deal-card__btn"
                  onClick={() => addToCart({ ...deal, isPopular: false })}
                >
                  + Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Deals;
