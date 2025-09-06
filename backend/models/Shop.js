const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const shopSchema = new mongoose.Schema({
  // Основная информация
  name: {
    type: String,
    required: [true, 'Название магазина обязательно'],
    trim: true,
    maxlength: [100, 'Название не должно превышать 100 символов']
  },
  
  description: {
    type: String,
    maxlength: [500, 'Описание не должно превышать 500 символов']
  },
  
  // Telegram информация
  telegramUserId: {
    type: Number,
    required: [true, 'Telegram User ID обязателен'],
    unique: true
  },
  
  telegramUsername: {
    type: String,
    trim: true
  },
  
  // Контактная информация
  phone: {
    type: String,
    trim: true
  },
  
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  
  // Настройки магазина
  settings: {
    theme: {
      primaryColor: { type: String, default: '#007bff' },
      secondaryColor: { type: String, default: '#6c757d' },
      backgroundColor: { type: String, default: '#ffffff' },
      textColor: { type: String, default: '#333333' }
    },
    
    layout: {
      showPrices: { type: Boolean, default: true },
      showDescriptions: { type: Boolean, default: true },
      showImages: { type: Boolean, default: true },
      itemsPerPage: { type: Number, default: 10 }
    },
    
    contact: {
      showPhone: { type: Boolean, default: true },
      showEmail: { type: Boolean, default: false },
      showTelegram: { type: Boolean, default: true }
    }
  },
  
  // Подписка
  subscription: {
    plan: {
      type: String,
      enum: ['free', 'basic', 'premium'],
      default: 'free'
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 дней
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  
  // Статистика
  stats: {
    views: { type: Number, default: 0 },
    orders: { type: Number, default: 0 },
    lastViewed: { type: Date }
  },
  
  // Статус
  isActive: {
    type: Boolean,
    default: true
  },
  
  isVerified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Индексы для быстрого поиска
shopSchema.index({ telegramUserId: 1 });
shopSchema.index({ isActive: 1 });
shopSchema.index({ 'subscription.isActive': 1 });

// Виртуальное поле для URL мини-приложения
shopSchema.virtual('miniappUrl').get(function() {
  return `${process.env.FRONTEND_URL}/shop/${this._id}`;
});

// Метод для обновления статистики просмотров
shopSchema.methods.incrementViews = function() {
  this.stats.views += 1;
  this.stats.lastViewed = new Date();
  return this.save();
};

// Метод для проверки активной подписки
shopSchema.methods.hasActiveSubscription = function() {
  return this.subscription.isActive && this.subscription.expiresAt > new Date();
};

// Метод для получения лимитов в зависимости от плана
shopSchema.methods.getPlanLimits = function() {
  const limits = {
    free: { products: 10, views: 1000, customTheme: false },
    basic: { products: 100, views: 10000, customTheme: true },
    premium: { products: -1, views: -1, customTheme: true }
  };
  return limits[this.subscription.plan] || limits.free;
};

module.exports = mongoose.model('Shop', shopSchema);
