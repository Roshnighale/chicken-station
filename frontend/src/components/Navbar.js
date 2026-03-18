// client/src/components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../css/Navbar.css';

const Navbar = () => {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const { cartCount }                 = useCart();
  const { user, logout }             = useAuth();
  const navigate                     = useNavigate();

  // Add "scrolled" class once user scrolls 20px
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on navigation
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* ── Logo ── */}
        <Link to="/" className="navbar__logo" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <img src="https://images.foodmandu.com/Images/Vendor/1319/OriginalSize/CHCKEN_STATION_200122063023.APP_(1).jpg" alt="Chicken Station" style={{ width: 36, height: 36, borderRadius: 8 }} />
          <div className="navbar__logo-text">
            <strong>CHICKEN STATION</strong>
            <span>Legendary Taste</span>
          </div>
        </Link>

        {/* ── Desktop Nav Links ── */}
        <ul className={`navbar__links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/"      onClick={closeMenu} end>Home</NavLink></li>
          <li><NavLink to="/menu"  onClick={closeMenu}>Menu</NavLink></li>
          <li><a href="/#deals"    onClick={closeMenu}>Deals</a></li>
          <li><a href="/#about"    onClick={closeMenu}>About</a></li>
          {user?.role === 'admin' && <li><NavLink to="/admin/dashboard" onClick={closeMenu}>Admin</NavLink></li>}
        </ul>

        {/* ── Right Actions ── */}
        <div className="navbar__actions">
          {/* Cart */}
          <Link to="/cart" className="navbar__cart-btn" onClick={closeMenu}>
            <span className="navbar__cart-icon">🛒</span>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="navbar__cart-badge">{cartCount}</span>
            )}
          </Link>

          {/* Auth */}
          {user ? (
            <div className="navbar__user">
              <span className="navbar__user-name">Hi, {user.name.split(' ')[0]}</span>
              <button className="navbar__logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="navbar__login-btn" onClick={closeMenu}>
              Login
            </Link>
          )}

          {/* Hamburger (mobile) */}
          <button
            className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
