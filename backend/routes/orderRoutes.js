// server/routes/orderRoutes.js
const express = require('express');
const router  = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/',               protect, createOrder);
router.get('/my',              protect, getMyOrders);
router.get('/:id',             protect, getOrderById);
router.put('/:id/status',      protect, adminOnly, updateOrderStatus);
router.get('/',                protect, adminOnly, getAllOrders);

module.exports = router;
