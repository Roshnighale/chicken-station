// client/src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="about">
      <div className="container">

        <div className="footer__grid">

          {/* ── Brand Column ── */}
          <div>
            <Link to="/" className="footer__brand-logo">
              <span>🍗</span>
              <div className="footer__brand-logo-text">
                <strong>CHICKEN STATION</strong>
                <small>Legendary Taste</small>
              </div>
            </Link>
            <p className="footer__brand-desc">
              Serving Kathmandu's crispiest, juiciest chicken since 2018.
              Every bite is made with passion, fresh ingredients, and
              our legendary secret spice blend.
            </p>
            <div className="footer__socials">
              <a href="https://facebook.com"  className="footer__social-link" target="_blank" rel="noreferrer" aria-label="Facebook">📘</a>
              <a href="https://instagram.com" className="footer__social-link" target="_blank" rel="noreferrer" aria-label="Instagram">📸</a>
              <a href="https://twitter.com"   className="footer__social-link" target="_blank" rel="noreferrer" aria-label="Twitter">🐦</a>
              <a href="https://tiktok.com"    className="footer__social-link" target="_blank" rel="noreferrer" aria-label="TikTok">🎵</a>
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="footer__col-title">Quick Links</h4>
            <nav className="footer__links">
              <Link to="/">Home</Link>
              <Link to="/menu">Full Menu</Link>
              <a href="/#deals">Today's Deals</a>
              <a href="/#categories">Categories</a>
              <a href="/#reviews">Reviews</a>
            </nav>
          </div>

          {/* ── Policies ── */}
          <div>
            <h4 className="footer__col-title">Info</h4>
            <nav className="footer__links">
              <a href="#about">About Us</a>
              <a href="#about">Careers</a>
              <a href="#about">Privacy Policy</a>
              <a href="#about">Terms of Service</a>
              <a href="#about">Refund Policy</a>
            </nav>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4 className="footer__col-title">Contact Us</h4>

            <div className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              <div className="footer__contact-text">
                <strong>Address</strong>
                New Road, Kathmandu<br />Near City Center Mall
              </div>
            </div>

            <div className="footer__contact-item">
              <span className="footer__contact-icon">📞</span>
              <div className="footer__contact-text">
                <strong>Phone</strong>
                +977-9800000000
              </div>
            </div>

            <div className="footer__contact-item">
              <span className="footer__contact-icon">✉️</span>
              <div className="footer__contact-text">
                <strong>Email</strong>
                hello@chickenstation.com
              </div>
            </div>

            <div className="footer__contact-item">
              <span className="footer__contact-icon">🕐</span>
              <div className="footer__contact-text">
                <strong>Hours</strong>
                Mon–Thu: 10AM–10PM<br />
                Fri–Sun: 10AM–11PM
              </div>
            </div>
          </div>

        </div>

        {/* ── Bottom Bar ── */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} <a href="/">Chicken Station</a>. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <span>❤️</span> in Kathmandu, Nepal 🇳🇵
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
