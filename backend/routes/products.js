const express = require('express');
const router = express.Router();
const {
  getProductsByShop,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getShopCategories,
  searchProducts,
  updateOrderStats
} = require('../controllers/productController');

// Middleware для аутентификации
// const auth = require('../middleware/auth');

// Публичные маршруты
router.get('/shop/:shopId', getProductsByShop);
router.get('/shop/:shopId/categories', getShopCategories);
router.get('/shop/:shopId/search', searchProducts);
router.get('/:id', getProductById);
router.post('/:productId/order', updateOrderStats);

// Защищенные маршруты (требуют аутентификации)
// router.use(auth);

router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
