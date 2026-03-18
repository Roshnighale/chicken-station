// client/src/pages/CartPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../css/CartPage.css';

const DELIVERY_FEE = 50;

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

  const deliveryFee  = cartTotal >= 1000 ? 0 : DELIVERY_FEE;
  const grandTotal   = cartTotal + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-page__hero">
          <div className="container">
            <h1>Your <span>Cart</span></h1>
          </div>
        </div>
        <div className="container">
          <div className="cart-empty">
            <div className="cart-empty__icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet. Let's fix that!</p>
            <Link to="/menu" className="btn-primary">Browse Menu 🍗</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__hero">
        <div className="container">
          <h1>Your <span>Cart</span></h1>
        </div>
      </div>

      <div className="container">
        <div className="cart-page__layout">

          {/* ── Item List ── */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item._id}>
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=200'}
                  alt={item.name}
                  className="cart-item__img"
                />

                <div className="cart-item__info">
                  <div className="cart-item__name">{item.name}</div>
                  <div className="cart-item__unit-price">Rs {item.price} each</div>
                  <div className="cart-item__qty">
                    <button
                      className="cart-item__qty-btn"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    >−</button>
                    <span className="cart-item__qty-val">{item.quantity}</span>
                    <button
                      className="cart-item__qty-btn"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    >+</button>
                  </div>
                </div>

                <div className="cart-item__right">
                  <div className="cart-item__subtotal">
                    Rs {(item.price * item.quantity).toLocaleString()}
                  </div>
                  <button
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ── Summary ── */}
          <div className="cart-summary">
            <h3>Order Summary</h3>

            <div className="cart-summary__row">
              <span>Subtotal</span>
              <span className="cart-summary__val">Rs {cartTotal.toLocaleString()}</span>
            </div>
            <div className="cart-summary__row">
              <span>Delivery Fee</span>
              <span className="cart-summary__val">
                {deliveryFee === 0 ? '🎉 FREE' : `Rs ${deliveryFee}`}
              </span>
            </div>

            {deliveryFee > 0 && (
              <p className="cart-summary__free-del">
                Add Rs {(1000 - cartTotal).toLocaleString()} more for free delivery!
              </p>
            )}

            <div className="cart-summary__row total">
              <span>Total</span>
              <span className="cart-summary__val">Rs {grandTotal.toLocaleString()}</span>
            </div>

            <Link to="/order" className="cart-summary__checkout-btn">
              Proceed to Checkout →
            </Link>

            <button className="cart-summary__clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;
