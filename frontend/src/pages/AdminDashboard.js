// client/src/pages/AdminDashboard.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../css/AdminDashboard.css';
const logoUrl = 'https://images.foodmandu.com/Images/Vendor/1319/OriginalSize/CHCKEN_STATION_200122063023.APP_(1).jpg';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role !== 'admin') {
    return (
      <div style={{ padding: 24 }}>
        <h2>Access denied</h2>
        <p>Please <Link to="/admin/login">login as admin</Link>.</p>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src={logoUrl} alt="Chicken Station" />
          <div>
            <strong>Chicken Station</strong>
            <small>Admin Portal</small>
          </div>
        </div>
        <nav>
          <Link to="/admin/dashboard" className="active">Dashboard</Link>
          <Link to="/admin/foods">Food Management</Link>
          <Link to="/admin/orders">Order Tracking</Link>
        </nav>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <div>
            <p className="admin-badge">Admin</p>
            <h1>Welcome back, {user.name.split(' ')[0]}</h1>
            <p>Manage menu items, orders, and delivery status in one place.</p>
          </div>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </header>

        <section className="admin-cards">
          <article className="admin-card">
            <p className="admin-card-title">Manage Foods</p>
            <p className="admin-card-text">Add, edit, and delete menu items with instant updates.</p>
            <Link to="/admin/foods" className="btn-link">Go to foods</Link>
          </article>
          <article className="admin-card">
            <p className="admin-card-title">Order Tracking</p>
            <p className="admin-card-text">Track all orders and update statuses with one click.</p>
            <Link to="/admin/orders" className="btn-link">View orders</Link>
          </article>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
