// server/controllers/foodController.js
// CRUD operations for food items

const Food = require('../models/Food');

// ─── GET /api/foods ───────────────────────────────────────────────────────────
const getAllFoods = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const foods = await Food.find(filter).sort({ createdAt: -1 });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET /api/foods/popular ───────────────────────────────────────────────────
const getPopularFoods = async (req, res) => {
  try {
    const foods = await Food.find({ isPopular: true }).limit(8);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET /api/foods/featured ──────────────────────────────────────────────────
const getFeaturedFoods = async (req, res) => {
  try {
    const foods = await Food.find({ isFeatured: true }).limit(4);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── GET /api/foods/:id ───────────────────────────────────────────────────────
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── POST /api/foods (Admin only) ─────────────────────────────────────────────
const createFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ─── PUT /api/foods/:id (Admin only) ─────────────────────────────────────────
const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ─── DELETE /api/foods/:id (Admin only) ──────────────────────────────────────
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json({ message: 'Food deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── POST /api/foods/seed (Dev only) ─────────────────────────────────────────
const seedFoods = async (req, res) => {
  try {
    await Food.deleteMany({});
    const sampleFoods = [
      {
        name: 'Crispy Zinger Burger',
        description: 'Crispy fried chicken fillet with spicy mayo and fresh lettuce',
        price: 350,
        category: 'burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
        isPopular: true,
        isFeatured: true,
        rating: 4.8,
        calories: 520,
      },
      {
        name: 'Hot & Spicy Wings (6 pcs)',
        description: 'Fire-glazed wings tossed in our secret spicy sauce',
        price: 420,
        category: 'wings',
        image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400',
        isPopular: true,
        rating: 4.7,
        calories: 480,
      },
      {
        name: 'Classic Fried Chicken',
        description: '2-piece golden fried chicken with our original recipe coating',
        price: 380,
        category: 'fried-chicken',
        image: 'https://th.bing.com/th/id/OIP.jZpZvRcp_ZaFWDHX7UJFdAHaLH?w=123&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        isPopular: true,
        rating: 4.9,
        calories: 610,
      },
      {
        name: 'Family Combo Meal',
        description: '8-pc chicken + 4 sides + 4 drinks — feeds the whole crew',
        price: 1499,
        category: 'combo',
        image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400',
        isPopular: true,
        isFeatured: true,
        rating: 4.6,
        calories: 2400,
      },
      {
        name: 'Double Smash Burger',
        description: 'Two smashed patties, double cheese, caramelized onions',
        price: 480,
        category: 'burger',
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400',
        isPopular: true,
        rating: 4.7,
        calories: 680,
      },
      {
        name: 'BBQ Honey Wings (8 pcs)',
        description: 'Slow-smoked wings glazed with honey BBQ, fall-off-the-bone tender',
        price: 550,
        category: 'wings',
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400',
        isPopular: false,
        isFeatured: true,
        rating: 4.5,
        calories: 560,
      },
      {
        name: 'Crispy Chicken Strips',
        description: '5 golden-fried tenders with your choice of dipping sauce',
        price: 320,
        category: 'fried-chicken',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
        isPopular: true,
        rating: 4.6,
        calories: 430,
      },
      {
        name: 'Lunch Combo Deal',
        description: '1 burger + fries + drink at an unbeatable price',
        price: 599,
        category: 'combo',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
        isPopular: false,
        isFeatured: true,
        rating: 4.4,
        calories: 880,
      },
    ];
    const inserted = await Food.insertMany(sampleFoods);
    res.status(201).json({ message: `${inserted.length} foods seeded`, data: inserted });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllFoods,
  getPopularFoods,
  getFeaturedFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  seedFoods,
};
