const Product = require('../models/Product');
const Shop = require('../models/Shop');

// Получить все товары магазина
const getProductsByShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { 
      page = 1, 
      limit = 10, 
      category, 
      minPrice, 
      maxPrice, 
      inStock,
      featured,
      sortBy = 'sortOrder',
      sortOrder = 'asc'
    } = req.query;

    const query = { shop: shopId, isActive: true };

    // Фильтры
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    if (inStock !== undefined) {
      query.inStock = inStock === 'true';
    }

    if (featured === 'true') {
      query.isFeatured = true;
    }

    // Сортировка
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const products = await Product.find(query)
      .select('-__v')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('shop', 'name telegramUsername');

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить товар по ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('shop', 'name telegramUsername phone email');
    
    if (!product) {
      return res.status(404).json({ error: 'Товар не найден' });
    }

    // Увеличиваем счетчик просмотров
    await product.incrementViews();

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Создать новый товар
const createProduct = async (req, res) => {
  try {
    const shop = await Shop.findById(req.body.shop);
    
    if (!shop) {
      return res.status(404).json({ error: 'Магазин не найден' });
    }

    // Проверяем права доступа (в демо режиме разрешаем без аутентификации)
    if (req.user && shop.telegramUserId !== req.user?.telegramUserId && !req.user?.isAdmin) {
      return res.status(403).json({ error: 'Нет прав для добавления товаров в этот магазин' });
    }

    // Проверяем лимиты плана
    const limits = shop.getPlanLimits();
    if (limits.products !== -1) {
      const productCount = await Product.countDocuments({ shop: shop._id });
      if (productCount >= limits.products) {
        return res.status(400).json({ 
          error: `Достигнут лимит товаров для вашего плана (${limits.products})` 
        });
      }
    }

    const product = new Product(req.body);
    await product.save();

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Обновить товар
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('shop');
    
    if (!product) {
      return res.status(404).json({ error: 'Товар не найден' });
    }

    // Проверяем права доступа
    if (product.shop.telegramUserId !== req.user?.telegramUserId && !req.user?.isAdmin) {
      return res.status(403).json({ error: 'Нет прав для редактирования этого товара' });
    }

    const allowedUpdates = [
      'name', 'description', 'price', 'currency', 'images', 
      'category', 'specifications', 'inStock', 'stockQuantity',
      'discount', 'isActive', 'isFeatured', 'sortOrder'
    ];
    
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    await product.save();

    res.json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Удалить товар
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('shop');
    
    if (!product) {
      return res.status(404).json({ error: 'Товар не найден' });
    }

    // Проверяем права доступа
    if (product.shop.telegramUserId !== req.user?.telegramUserId && !req.user?.isAdmin) {
      return res.status(403).json({ error: 'Нет прав для удаления этого товара' });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: 'Товар успешно удален' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить категории магазина
const getShopCategories = async (req, res) => {
  try {
    const { shopId } = req.params;
    
    const categories = await Product.distinct('category', { 
      shop: shopId, 
      isActive: true,
      category: { $exists: true, $ne: null, $ne: '' }
    });

    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Поиск товаров
const searchProducts = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { q, page = 1, limit = 10 } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Поисковый запрос обязателен' });
    }

    const query = {
      shop: shopId,
      isActive: true,
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ]
    };

    const products = await Product.find(query)
      .select('-__v')
      .sort({ isFeatured: -1, sortOrder: 1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('shop', 'name telegramUsername');

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total,
      query: q
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Обновить статистику заказа
const updateOrderStats = async (req, res) => {
  try {
    const { productId } = req.params;
    
    const product = await Product.findById(productId);
    
    if (!product) {
      return res.status(404).json({ error: 'Товар не найден' });
    }

    await product.incrementOrders();

    res.json({ message: 'Статистика обновлена' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProductsByShop,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getShopCategories,
  searchProducts,
  updateOrderStats
};
