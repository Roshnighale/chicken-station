// server/controllers/chatbotController.js
// AI Chatbot integration with OpenAI + fallback rules

const OpenAI = require('openai');

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

const fallbackReply = (input) => {
  const lower = input.toLowerCase();
  if (lower.includes('menu') || lower.includes('food') || lower.includes('serve') || lower.includes('recommend')) {
    return 'Our menu includes crispy fried chicken, juicy burgers, spicy wings, and combo meals. Have a look at the Menu page and I can recommend top items for you.';
  }
  if (lower.includes('fried chicken') || lower.includes('chicken fresh') || lower.includes('fresh')) {
    return 'Absolutely! We make fried chicken fresh every day with high-quality ingredients and strict hygiene standards. It is cooked to order and served hot.';
  }
  if (lower.includes('order') || lower.includes('how to order') || lower.includes('buy')) {
    return 'To order, add your favorite items to the cart, fill delivery details on the checkout page, and place your order with Cash on Delivery (COD).';
  }
  if (lower.includes('payment') || lower.includes('pay') || lower.includes('cash')) {
    return 'We accept Cash on Delivery (COD) only. Please keep cash ready for the delivery rider.';
  }
  if (lower.includes('delivery') || lower.includes('deliver') || lower.includes('time')) {
    return 'Delivery takes about 30-45 minutes within Kathmandu. You will receive an update once your order is out for delivery.';
  }
  if (lower.includes('hygiene') || lower.includes('sanitary') || lower.includes('clean')) {
    return 'We maintain strict hygiene standards in every kitchen area. Our staff wears gloves and uses fresh ingredients for every order.';
  }
  if (lower.includes('phone') || lower.includes('contact') || lower.includes('address')) {
    return 'You can contact Chicken Station at +977-9800000000. We are located in Kathmandu and open daily from 10:00 AM to 10:00 PM.';
  }
  return 'Hi! I am ChickenBot. Ask me about menu recommendations, ordering, delivery, COD, or restaurant details. I am here to help!';
};

const chatbotReply = async (req, res) => {
  const { message, history } = req.body;
  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ message: 'Message is required' });
  }

  const userMessage = message.trim();

  if (openai) {
    try {
      const messages = [
        {
          role: 'system',
          content: 'You are Chicken Station customer support. Answer in a friendly, concise, and helpful tone. Focus on menu, fried chicken, burgers, combo meals, hygiene, fresh ingredients, ordering process, COD, delivery time, and store contact details. Keep responses short and supportive.',
        },
      ];

      if (Array.isArray(history) && history.length > 0) {
        history.forEach((item) => {
          if (item.role && item.content) {
            messages.push({ role: item.role, content: item.content });
          }
        });
      }
      messages.push({ role: 'user', content: userMessage });

      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages,
        temperature: 0.7,
        max_tokens: 220,
      });

      const aiText = response?.choices?.[0]?.message?.content?.trim();
      if (aiText) {
        return res.json({ reply: aiText });
      }
    } catch (err) {
      console.warn('OpenAI API error:', err.message || err);
    }
  }

  return res.json({ reply: fallbackReply(userMessage) });
};

module.exports = { chatbotReply };
