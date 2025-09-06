const express = require('express');
const router = express.Router();
const {
  getAllShops,
  getShopById,
  getShopByTelegramId,
  createShop,
  updateShop,
  deleteShop,
  getShopStats,
  updateSubscription
} = require('../controllers/shopController');

// Middleware для аутентификации (будет создан позже)
// const auth = require('../middleware/auth');

// Публичные маршруты
router.get('/:id', getShopById);
router.get('/telegram/:telegramId', getShopByTelegramId);
router.get('/:id/stats', getShopStats);

// Защищенные маршруты (требуют аутентификации)
// router.use(auth);

router.post('/', createShop);
router.put('/:id', updateShop);
router.delete('/:id', deleteShop);
router.put('/:id/subscription', updateSubscription);

// Админские маршруты
// router.get('/', auth, getAllShops);

module.exports = router;
