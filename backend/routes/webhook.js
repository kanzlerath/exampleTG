const express = require('express');
const router = express.Router();

// Webhook для Telegram бота
router.post('/telegram', (req, res) => {
  try {
    const update = req.body;
    
    // Здесь будет логика обработки обновлений от Telegram бота
    console.log('Received Telegram update:', update);
    
    // Отвечаем Telegram, что обновление получено
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook error' });
  }
});

module.exports = router;
