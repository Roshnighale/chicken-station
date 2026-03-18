// client/src/components/Hero.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero__bg"></div>
      <div className="hero__slash"></div>

      <div className="hero__inner">

        {/* ── Left: Text Content ── */}
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span>🔥</span> Now delivering in Kathmandu
          </div>

          <h1 className="hero__title">
            <span>Taste the</span>
            <span className="highlight">Legend</span>
            <span className="outline">Inside</span>
          </h1>

          <p className="hero__desc">
            <strong>Crispy. Juicy. Legendary.</strong> Handcrafted chicken dishes made
            fresh every day. From fiery wings to loaded burgers — your next
            obsession is one click away.
          </p>

          <div className="hero__ctas">
            <Link to="/menu" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }}>
              🍗 Order Now
            </Link>
            <a href="#menu-section" className="btn-outline">
              View Menu
            </a>
          </div>

          <div className="hero__stats">
            <div>
              <div className="hero__stat-value">50+</div>
              <div className="hero__stat-label">Menu Items</div>
            </div>
            <div>
              <div className="hero__stat-value">30 min</div>
              <div className="hero__stat-label">Avg Delivery</div>
            </div>
            <div>
              <div className="hero__stat-value">4.9★</div>
              <div className="hero__stat-label">Rating</div>
            </div>
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div className="hero__visual">
          <div className="hero__img-glow"></div>
          <img
            src="https://www.receiteria.com.br/wp-content/uploads/receitas-de-frango-frito.jpg"
            alt="Chicken Station signature meal"
            className="hero__img"
          />
          <div className="hero__float-badge">
            <span className="hero__float-badge-icon">🏆</span>
            <div className="hero__float-badge-text">
              <strong>#1 Chicken</strong>
              <span>in Kathmandu</span>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
