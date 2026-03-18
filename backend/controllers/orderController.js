// server/controllers/orderController.js
// Handles order creation and management

const Order = require('../models/Order');

// ─── POST /api/orders ─────────────────────────────────────────────────────────
const createOrder = async (req, res) => {
  const { items, totalPrice, deliveryAddress, phone, paymentMethod, notes } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'No items in order' });
  }

  try {
    if (!deliveryAddress || !phone) {
      return res.status(400).json({ message: 'Delivery address and phone are required' });
    }
    if (typeof totalPrice !== 'number' || totalPrice <= 0) {
      return res.status(400).json({ message: 'Invalid total price' });
    }

    const method = paymentMethod && paymentMethod.toLowerCase() === 'cash-on-delivery' ? 'cash-on-delivery' : 'cash-on-delivery';
    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice,
      deliveryAddress,
      phone,
      paymentMethod: method,
      notes,
    });

    res.status(201).json({ message: 'Order placed', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET /api/orders/my ───────────────────────────────────────────────────────
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET /api/orders/:id ──────────────────────────────────────────────────────
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });

    // Only allow the order owner or admin to view
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── PUT /api/orders/:id/status (Admin) ──────────────────────────────────────
const updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = ['pending', 'preparing', 'out-for-delivery', 'delivered'];
    const { status } = req.body;
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ─── GET /api/orders (Admin only) ─────────────────────────────────────────────
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getMyOrders, getOrderById, updateOrderStatus, getAllOrders };
