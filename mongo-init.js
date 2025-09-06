// Инициализация MongoDB для Telegram Price SaaS

// Создаем пользователя для приложения
db = db.getSiblingDB('telegram-price-saas');

// Создаем пользователя приложения
db.createUser({
  user: 'app_user',
  pwd: 'app_password_123',
  roles: [
    {
      role: 'readWrite',
      db: 'telegram-price-saas'
    }
  ]
});

// Создаем индексы для оптимизации
db.shops.createIndex({ "telegramUserId": 1 }, { unique: true });
db.shops.createIndex({ "isActive": 1 });
db.shops.createIndex({ "subscription.isActive": 1 });
db.shops.createIndex({ "createdAt": -1 });

db.products.createIndex({ "shop": 1, "isActive": 1 });
db.products.createIndex({ "category": 1 });
db.products.createIndex({ "price": 1 });
db.products.createIndex({ "isFeatured": 1 });
db.products.createIndex({ "discount.validUntil": 1 });
db.products.createIndex({ "createdAt": -1 });

// Создаем коллекцию для статистики
db.createCollection('analytics');
db.analytics.createIndex({ "shopId": 1, "date": 1 });
db.analytics.createIndex({ "type": 1 });

// Создаем коллекцию для заказов
db.createCollection('orders');
db.orders.createIndex({ "shopId": 1, "createdAt": -1 });
db.orders.createIndex({ "status": 1 });
db.orders.createIndex({ "customerTelegramId": 1 });

print('MongoDB инициализирован для Telegram Price SaaS');
