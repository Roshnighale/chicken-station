// client/src/pages/OrderPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast  } from 'react-toastify';
import '../css/OrderPage.css';

const DELIVERY_FEE = 50;

const OrderPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user, getAuthHeader }            = useAuth();
  const navigate                           = useNavigate();

  const [form, setForm] = useState({
    name:    user?.name  || '',
    email:   user?.email || '',
    phone:   '',
    address: '',
    notes:   '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cash-on-delivery');
  const [loading,       setLoading]       = useState(false);
  const [success,       setSuccess]       = useState(false);
  const [orderStatus,  setOrderStatus]    = useState('pending');

  const deliveryFee = cartTotal >= 1000 ? 0 : DELIVERY_FEE;
  const grandTotal  = cartTotal + deliveryFee;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.address) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    setLoading(true);

    const orderPayload = {
      items: cartItems.map((i) => ({
        food:     i._id,
        name:     i.name,
        price:    i.price,
        quantity: i.quantity,
        image:    i.image,
      })),
      totalPrice:      grandTotal,
      deliveryAddress: form.address,
      phone:           form.phone,
      paymentMethod,
      notes:           form.notes,
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify(orderPayload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Order failed');
      }
      setOrderStatus(data.order?.status || 'pending');

      clearCart();
      setSuccess(true);
      toast.success('Order placed successfully!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      toast.error(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0 && !success) {
    return (
      <div className="order-page">
        <div className="order-page__hero">
          <div className="container"><h1>Place <span>Order</span></h1></div>
        </div>
        <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>🛒</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: 2 }}>
            No items in cart
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>
            Add some items first!
          </p>
          <Link to="/menu" className="btn-primary">Browse Menu</Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="order-page">
        <div className="order-page__hero">
          <div className="container"><h1>Order <span>Confirmed</span></h1></div>
        </div>
        <div className="container">
          <div className="order-success">
            <div className="order-success__icon">🎉</div>
            <h2>Order Placed!</h2>
            <p>
              Your order has been received. Current status: <strong>{orderStatus}</strong>.
              Estimated delivery: <strong>30–45 minutes</strong>.
              We'll call you at <strong>{form.phone}</strong> when it's on the way!
            </p>
            <div style={{ marginTop: 10 }}>
              <span style={{ background: '#e5f6dc', color: '#157a16', padding: '6px 10px', borderRadius: 6, fontWeight: 700 }}>
                Track status: {orderStatus}
              </span>
            </div>
            <Link to="/" className="btn-primary" style={{ marginTop: 14, display: 'inline-block' }}>Back to Home 🍗</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-page">
      <div className="order-page__hero">
        <div className="container"><h1>Place <span>Order</span></h1></div>
      </div>

      <div className="container">
        <div className="order-page__layout">

          {/* ── Delivery Form ── */}
          <form className="order-form" onSubmit={handleSubmit}>
            <h2>Delivery Details</h2>

            <div className="order-form__row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+977-98XXXXXXXX"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label>Delivery Address *</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Street, Locality, City"
                required
              />
            </div>

            <div className="form-group">
              <label>Special Instructions</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Extra spicy? No onions? Let us know..."
              />
            </div>

            {/* Payment method */}
            <div className="form-group">
              <label>Payment Method</label>
              <div className="payment-options">
                <button
                  type="button"
                  className={`payment-option ${paymentMethod === 'cash-on-delivery' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('cash-on-delivery')}
                >
                  <span className="payment-option__icon">💵</span>
                  Cash on Delivery (COD)
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="order-form__submit"
              disabled={loading}
            >
              {loading ? 'Placing Order...' : `🍗 Place Order — Rs ${grandTotal.toLocaleString()}`}
            </button>
          </form>

          {/* ── Order Review Panel ── */}
          <div className="order-review">
            <h3>Your Order</h3>

            {cartItems.map((item) => (
              <div className="order-review__item" key={item._id}>
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=100'}
                  alt={item.name}
                  className="order-review__img"
                />
                <div className="order-review__item-name">
                  {item.name}
                  <span className="order-review__item-qty">× {item.quantity}</span>
                </div>
                <div className="order-review__item-price">
                  Rs {(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}

            <div className="order-review__total">
              <span>Total (incl. delivery)</span>
              <span>Rs {grandTotal.toLocaleString()}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderPage;
