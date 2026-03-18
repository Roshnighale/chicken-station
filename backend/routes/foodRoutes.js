// server/routes/foodRoutes.js
const express = require('express');
const router  = express.Router();
const {
  getAllFoods,
  getPopularFoods,
  getFeaturedFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  seedFoods,
} = require('../controllers/foodController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/',          getAllFoods);
router.get('/popular',   getPopularFoods);
router.get('/featured',  getFeaturedFoods);
router.get('/:id',       getFoodById);
router.post('/',         protect, adminOnly, createFood);
router.put('/:id',       protect, adminOnly, updateFood);
router.delete('/:id',    protect, adminOnly, deleteFood);
router.post('/seed/run', seedFoods); // Dev only — seed sample data

module.exports = router;
