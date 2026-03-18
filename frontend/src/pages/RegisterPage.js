// client/src/pages/RegisterPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast  } from 'react-toastify';
import '../css/AuthPage.css';

const RegisterPage = () => {
  const [form,    setForm]    = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const { login }            = useAuth();
  const navigate             = useNavigate();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const res  = await fetch('/api/auth/register', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ name: form.name, email: form.email, phone: form.phone, password: form.password }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Registration failed');

      login(data);
      toast.success(`Welcome to Chicken Station, ${data.name}! 🎉`);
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

        <div className="auth-card__logo">
          <div className="auth-card__logo-icon">🍗</div>
          <div className="auth-card__logo-text">CHICKEN <span>STATION</span></div>
        </div>

        <h2>Join the Family</h2>
        <p className="auth-card__sub">Create an account to start ordering</p>

        {error && <div className="auth-form__error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="auth-form__group">
            <label>Full Name *</label>
            <input type="text" name="name" className="auth-form__input"
              placeholder="Your full name" value={form.name} onChange={handleChange} required />
          </div>

          <div className="auth-form__group">
            <label>Email Address *</label>
            <input type="email" name="email" className="auth-form__input"
              placeholder="your@email.com" value={form.email} onChange={handleChange} required />
          </div>

          <div className="auth-form__group">
            <label>Phone Number</label>
            <input type="tel" name="phone" className="auth-form__input"
              placeholder="+977-98XXXXXXXX" value={form.phone} onChange={handleChange} />
          </div>

          <div className="auth-form__group">
            <label>Password *</label>
            <input type="password" name="password" className="auth-form__input"
              placeholder="Minimum 6 characters" value={form.password} onChange={handleChange} required />
          </div>

          <div className="auth-form__group">
            <label>Confirm Password *</label>
            <input type="password" name="confirm" className="auth-form__input"
              placeholder="Repeat your password" value={form.confirm} onChange={handleChange} required />
          </div>

          <button type="submit" className="auth-form__btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account 🎉'}
          </button>
        </form>

        <div className="auth-card__divider">or</div>

        <p className="auth-card__footer">
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>

      </div>
    </div>
  );
};

export default RegisterPage;
