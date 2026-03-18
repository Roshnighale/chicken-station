// client/src/pages/AdminOrdersPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../css/AdminDashboard.css';

const statuses = ['pending', 'preparing', 'out-for-delivery', 'delivered'];

const statusLabel = {
  pending: 'Pending',
  preparing: 'Preparing',
  'out-for-delivery': 'Out for Delivery',
  delivered: 'Delivered',
};

const statusColor = {
  pending: 'var(--accent-yellow)',
  preparing: '#1d9bf0',
  'out-for-delivery': '#ff9800',
  delivered: '#22c55e',
};

const AdminOrdersPage = () => {
  const { user, getAuthHeader } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch('/api/orders', { headers: getAuthHeader() });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not load orders');
      setOrders(data);
    } catch (err) {
      toast.error(err.message || 'Could not load orders');
    }
  }, [getAuthHeader]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (orderId, status) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: getAuthHeader(),
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed update');
      toast.success('Status updated');
      fetchOrders();
    } catch (err) {
      toast.error(err.message || 'Failed update');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin-empty">
        <p>Admin access required. <Link to="/admin/login">Login</Link>.</p>
      </div>
    );
  }

  return (
    <div className="admin-layout admin-orders-page">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">🍗</div>
          <div>
            <strong>Chicken Station</strong>
            <small>Admin</small>
          </div>
        </div>
        <nav>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/foods">Food Management</Link>
          <Link to="/admin/orders" className="active">Order Tracking</Link>
        </nav>
      </aside>
      <main className="admin-main">
        <header className="admin-header admin-header-orders">
          <div>
            <h1>Order Tracking</h1>
            <p>View, track, and update order status in real-time.</p>
          </div>
          <div className="admin-header-actions">
            <button className="btn-secondary" onClick={fetchOrders}>Refresh</button>
          </div>
        </header>

        {orders.length === 0 ? (
          <div className="admin-empty">No orders yet. The order list updates automatically.</div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => (
              <article className="order-card" key={order._id}>
                <div className="order-card-top">
                  <div>
                    <p className="order-card-id">Order #{order._id.slice(-6)}</p>
                    <h3>{order.user?.name || 'Guest Customer'}</h3>
                    <small>{order.user?.email || 'No email provided'}</small>
                  </div>
                  <span className="status-pill" style={{ backgroundColor: statusColor[order.status] || '#666' }}>
                    {statusLabel[order.status] || order.status}
                  </span>
                </div>
                <div className="order-meta">
                  <div><strong>Total</strong><span>Rs {order.totalPrice}</span></div>
                  <div><strong>Payment</strong><span>{order.paymentMethod?.toUpperCase()}</span></div>
                  <div><strong>Phone</strong><span>{order.phone}</span></div>
                </div>
                <div className="order-items">
                  <strong>Items</strong>
                  <ul>
                    {order.items.map((item) => (
                      <li key={`${order._id}-${item.name}`}><span>{item.quantity}× {item.name}</span><strong>Rs {item.price * item.quantity}</strong></li>
                    ))}
                  </ul>
                </div>
                <div className="order-card-footer">
                  {statuses.map((status) => (
                    <button
                      key={status}
                      disabled={loading || status === order.status}
                      onClick={() => updateStatus(order._id, status)}
                      className={`status-btn ${status === order.status ? 'active' : ''}`}
                    >
                      {statusLabel[status]}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminOrdersPage;
