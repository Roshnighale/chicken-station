// server/routes/chatbotRoutes.js
const express = require('express');
const router  = express.Router();
const { chatbotReply } = require('../controllers/chatbotController');

// POST /api/chatbot/message
router.post('/message', chatbotReply);

module.exports = router;
