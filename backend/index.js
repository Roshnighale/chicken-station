// server/index.js
// Main entry point for the Express server

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

if (!process.env.JWT_SECRET) {
  console.warn('⚠️ JWT_SECRET is not set. Using default development secret. Set JWT_SECRET in .env for production.');
  process.env.JWT_SECRET = 'chicken-station-secret';
}

const User = require('./models/User');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: 'http://localhost:3000', // React dev server
  credentials: true
}));
app.use(express.json()); // Parse incoming JSON requests

// ─── Routes ───────────────────────────────────────────────────────────────────
const foodRoutes     = require('./routes/foodRoutes');
const authRoutes     = require('./routes/authRoutes');
const orderRoutes    = require('./routes/orderRoutes');
const cartRoutes     = require('./routes/cartRoutes');
const chatbotRoutes  = require('./routes/chatbotRoutes');

app.use('/api/foods',   foodRoutes);
app.use('/api/auth',    authRoutes);
app.use('/api/orders',  orderRoutes);
app.use('/api/cart',    cartRoutes);
app.use('/api/chatbot', chatbotRoutes);
// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});
// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'Chicken Station API is running 🍗' });
});

// ─── Database Connection ──────────────────────────────────────────────────────
const PORT     = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/chicken-station';

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected');

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@chickenstation.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });
      console.log('✅ Default admin user created:', adminEmail);
    }

    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
