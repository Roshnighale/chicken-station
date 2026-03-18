// client/src/components/Reviews.js
import React from 'react';
import '../css/Reviews.css';

const REVIEWS = [
  {
    id: 1,
    name: 'Aarav Sharma',
    location: 'Kathmandu',
    stars: 5,
    text: 'Absolute best fried chicken in the valley! The Zinger burger is crispy outside, juicy inside. I order every week without fail.',
  },
  {
    id: 2,
    name: 'Priya Thapa',
    location: 'Lalitpur',
    stars: 5,
    text: 'Delivery was super fast — arrived in 28 minutes still hot! The family combo is fantastic value. Will definitely order again.',
  },
  {
    id: 3,
    name: 'Rohan KC',
    location: 'Bhaktapur',
    stars: 5,
    text: "The BBQ honey wings are absolutely addictive. I've been to a lot of chicken places but Chicken Station stands out every single time.",
  },
  {
    id: 4,
    name: 'Sita Gurung',
    location: 'Kathmandu',
    stars: 4,
    text: 'Great food and good portion sizes. The crispy chicken strips with dipping sauce are my go-to snack. App is easy to use too.',
  },
  {
    id: 5,
    name: 'Bikram Rai',
    location: 'Patan',
    stars: 5,
    text: 'Ordered the double smash burger — it was heavenly! The caramelized onions make all the difference. 100% recommending to everyone.',
  },
  {
    id: 6,
    name: 'Nisha Tamang',
    location: 'Kathmandu',
    stars: 5,
    text: "Finally, a place that doesn't compromise on quality. Fresh ingredients, bold flavors, and fast delivery. Chicken Station is the real deal!",
  },
];

const Reviews = () => {
  return (
    <section className="reviews" id="reviews">
      <div className="container">

        <div className="reviews__header">
          <h2 className="section-title">
            What Customers <span>Say</span>
          </h2>
          <p className="section-subtitle">
            Over 10,000 happy customers and counting. Here's what they love.
          </p>
        </div>

        <div className="reviews__grid">
          {REVIEWS.map((r) => (
            <div className="review-card" key={r.id}>
              <div className="review-card__quote">"</div>
              <div className="review-card__stars">
                {'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}
              </div>
              <p className="review-card__text">"{r.text}"</p>
              <div className="review-card__author">
                <div className="review-card__avatar">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="review-card__name">{r.name}</div>
                  <div className="review-card__location">📍 {r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Reviews;
