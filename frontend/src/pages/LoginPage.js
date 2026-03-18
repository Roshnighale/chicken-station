// client/src/pages/LoginPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast  } from 'react-toastify';
import '../css/AuthPage.css';

const LoginPage = () => {
  const [form,    setForm]    = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const { login }            = useAuth();
  const navigate             = useNavigate();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res  = await fetch('/api/auth/login', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Login failed');

      login(data);
      toast.success(`Welcome back, ${data.name}! 🍗`);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Logo */}
        <div className="auth-card__logo">
          <div className="auth-card__logo-icon">🍗</div>
          <div className="auth-card__logo-text">
            CHICKEN <span>STATION</span>
          </div>
        </div>

        <h2>Welcome Back</h2>
        <p className="auth-card__sub">Sign in to track orders and save your details</p>

        {error && <div className="auth-form__error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="auth-form__group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              className="auth-form__input"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-form__group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="auth-form__input"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-form__btn"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>

        <div className="auth-card__divider">or</div>

        <p className="auth-card__footer">
          Don't have an account?{' '}
          <Link to="/register">Create one — it's free!</Link>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
