// server/routes/cartRoutes.js
// Cart is primarily managed client-side (localStorage / Context API).
// These routes are optional server-side cart persistence for logged-in users.

const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/authMiddleware');

// In-memory cart store per user (in production, use a Cart model/Redis)
const carts = {};

// GET /api/cart
router.get('/', protect, (req, res) => {
  const userId = req.user._id.toString();
  res.json(carts[userId] || []);
});

// POST /api/cart — save full cart
router.post('/', protect, (req, res) => {
  const userId = req.user._id.toString();
  carts[userId] = req.body.items || [];
  res.json({ message: 'Cart saved', cart: carts[userId] });
});

// DELETE /api/cart — clear cart
router.delete('/', protect, (req, res) => {
  const userId = req.user._id.toString();
  carts[userId] = [];
  res.json({ message: 'Cart cleared' });
});

module.exports = router;
