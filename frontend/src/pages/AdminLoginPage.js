// client/src/pages/AdminLoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
const logoUrl = 'https://images.foodmandu.com/Images/Vendor/1319/OriginalSize/CHCKEN_STATION_200122063023.APP_(1).jpg';

const AdminLoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      if (data.role !== 'admin') {
        throw new Error('Admin access required. Use an admin account.');
      }
      login(data);
      toast.success(`Welcome, Admin ${data.name}`);
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: 420, border: '1px solid #ddd', borderRadius: 12, padding: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <img src={logoUrl} alt="Chicken Station" style={{ width: 36, height: 36, borderRadius: 8 }} />
          <div>
            <h2 style={{ marginBottom: 4 }}>Admin Login</h2>
            <small style={{ color: '#666' }}>Chicken Station backend admin</small>
          </div>
        </div>
        <p style={{ marginTop: 0, marginBottom: 20, color: '#555' }}>Enter admin credentials to manage the dashboard.</p>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ width: '100%', borderRadius: 6, border: '1px solid #ccc', padding: '8px 10px' }}
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              style={{ width: '100%', borderRadius: 6, border: '1px solid #ccc', padding: '8px 10px' }}
            />
          </div>
          <button type="submit" style={{ width: '100%', background: '#e4002b', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 14px', cursor: 'pointer' }}>
            {loading ? 'Signing in...' : 'Admin Login'}
          </button>
        </form>
        <p style={{ marginTop: 16, fontSize: '0.9rem', color: '#666' }}>
          Use a registered admin account. Create one via DB or from existing user update.
        </p>
      </div>
    </div>
  );
};

export default AdminLoginPage;
