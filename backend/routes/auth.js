const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Shop = require('../models/Shop');

// Простая аутентификация через Telegram WebApp
router.post('/telegram', async (req, res) => {
  try {
    const { initData } = req.body;
    
    if (!initData) {
      return res.status(400).json({ error: 'Данные инициализации Telegram обязательны' });
    }

    // В реальном приложении здесь должна быть проверка подписи Telegram
    // Для демо версии просто парсим данные
    const urlParams = new URLSearchParams(initData);
    const userData = JSON.parse(urlParams.get('user') || '{}');
    
    if (!userData.id) {
      return res.status(400).json({ error: 'Неверные данные пользователя' });
    }

    // Ищем или создаем магазин
    let shop = await Shop.findOne({ telegramUserId: userData.id });
    
    if (!shop) {
      // Создаем новый магазин
      shop = new Shop({
        name: `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || 'Мой магазин',
        telegramUserId: userData.id,
        telegramUsername: userData.username
      });
      await shop.save();
    }

    // Создаем JWT токен
    const token = jwt.sign(
      { 
        shopId: shop._id,
        telegramUserId: shop.telegramUserId,
        isAdmin: false
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      shop: {
        id: shop._id,
        name: shop.name,
        telegramUserId: shop.telegramUserId,
        subscription: shop.subscription
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Проверка токена
router.get('/verify', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Токен не предоставлен' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const shop = await Shop.findById(decoded.shopId);
    
    if (!shop) {
      return res.status(401).json({ error: 'Магазин не найден' });
    }

    res.json({
      shop: {
        id: shop._id,
        name: shop.name,
        telegramUserId: shop.telegramUserId,
        subscription: shop.subscription
      }
    });
  } catch (error) {
    res.status(401).json({ error: 'Неверный токен' });
  }
});

module.exports = router;
