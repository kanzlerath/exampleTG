const Shop = require('../models/Shop');
const Product = require('../models/Product');

// Получить все магазины (для админки)
const getAllShops = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { telegramUsername: { $regex: search, $options: 'i' } }
      ];
    }

    if (status) {
      query.isActive = status === 'active';
    }

    const shops = await Shop.find(query)
      .select('-__v')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Shop.countDocuments(query);

    res.json({
      shops,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить магазин по ID
const getShopById = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    
    if (!shop) {
      return res.status(404).json({ error: 'Магазин не найден' });
    }

    // Увеличиваем счетчик просмотров
    await shop.incrementViews();

    res.json(shop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить магазин по Telegram User ID
const getShopByTelegramId = async (req, res) => {
  try {
    const shop = await Shop.findOne({ 
      telegramUserId: req.params.telegramId 
    });
    
    if (!shop) {
      return res.status(404).json({ error: 'Магазин не найден' });
    }

    res.json(shop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Создать новый магазин
const createShop = async (req, res) => {
  try {
    const {
      name,
      description,
      telegramUserId,
      telegramUsername,
      phone,
      email,
      settings
    } = req.body;

    // Проверяем, не существует ли уже магазин с таким Telegram ID
    const existingShop = await Shop.findOne({ telegramUserId });
    if (existingShop) {
      return res.status(400).json({ error: 'Магазин с таким Telegram ID уже существует' });
    }

    const shop = new Shop({
      name,
      description,
      telegramUserId,
      telegramUsername,
      phone,
      email,
      settings
    });

    await shop.save();

    res.status(201).json(shop);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Обновить магазин
const updateShop = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    
    if (!shop) {
      return res.status(404).json({ error: 'Магазин не найден' });
    }

    // Проверяем права доступа (владелец или админ)
    if (shop.telegramUserId !== req.user?.telegramUserId && !req.user?.isAdmin) {
      return res.status(403).json({ error: 'Нет прав для редактирования этого магазина' });
    }

    const allowedUpdates = [
      'name', 'description', 'phone', 'email', 'settings'
    ];
    
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        shop[field] = req.body[field];
      }
    });

    await shop.save();

    res.json(shop);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Удалить магазин
const deleteShop = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    
    if (!shop) {
      return res.status(404).json({ error: 'Магазин не найден' });
    }

    // Проверяем права доступа
    if (shop.telegramUserId !== req.user?.telegramUserId && !req.user?.isAdmin) {
      return res.status(403).json({ error: 'Нет прав для удаления этого магазина' });
    }

    // Удаляем все товары магазина
    await Product.deleteMany({ shop: shop._id });

    // Удаляем магазин
    await Shop.findByIdAndDelete(req.params.id);

    res.json({ message: 'Магазин успешно удален' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить статистику магазина
const getShopStats = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    
    if (!shop) {
      return res.status(404).json({ error: 'Магазин не найден' });
    }

    // Получаем статистику товаров
    const productStats = await Product.aggregate([
      { $match: { shop: shop._id } },
      {
        $group: {
          _id: null,
          totalProducts: { $sum: 1 },
          totalViews: { $sum: '$stats.views' },
          totalOrders: { $sum: '$stats.orders' },
          averagePrice: { $avg: '$price' }
        }
      }
    ]);

    const stats = {
      shop: {
        views: shop.stats.views,
        orders: shop.stats.orders,
        lastViewed: shop.stats.lastViewed
      },
      products: productStats[0] || {
        totalProducts: 0,
        totalViews: 0,
        totalOrders: 0,
        averagePrice: 0
      }
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Обновить подписку магазина
const updateSubscription = async (req, res) => {
  try {
    const { plan, expiresAt } = req.body;
    
    const shop = await Shop.findById(req.params.id);
    
    if (!shop) {
      return res.status(404).json({ error: 'Магазин не найден' });
    }

    shop.subscription.plan = plan;
    shop.subscription.expiresAt = expiresAt ? new Date(expiresAt) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    shop.subscription.isActive = true;

    await shop.save();

    res.json(shop);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getAllShops,
  getShopById,
  getShopByTelegramId,
  createShop,
  updateShop,
  deleteShop,
  getShopStats,
  updateSubscription
};
