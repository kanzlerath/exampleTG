const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // Связь с магазином
  shop: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shop',
    required: [true, 'Магазин обязателен']
  },
  
  // Основная информация о товаре
  name: {
    type: String,
    required: [true, 'Название товара обязательно'],
    trim: true,
    maxlength: [200, 'Название не должно превышать 200 символов']
  },
  
  description: {
    type: String,
    maxlength: [1000, 'Описание не должно превышать 1000 символов']
  },
  
  // Цена и валюта
  price: {
    type: Number,
    required: [true, 'Цена обязательна'],
    min: [0, 'Цена не может быть отрицательной']
  },
  
  currency: {
    type: String,
    default: 'RUB',
    enum: ['RUB', 'USD', 'EUR', 'KZT', 'UAH']
  },
  
  // Изображения
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      default: ''
    },
    order: {
      type: Number,
      default: 0
    }
  }],
  
  // Категория
  category: {
    type: String,
    trim: true,
    maxlength: [50, 'Название категории не должно превышать 50 символов']
  },
  
  // Дополнительные характеристики
  specifications: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    value: {
      type: String,
      required: true,
      trim: true
    }
  }],
  
  // Наличие
  inStock: {
    type: Boolean,
    default: true
  },
  
  stockQuantity: {
    type: Number,
    default: null // null означает неограниченное количество
  },
  
  // Скидки
  discount: {
    percentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    originalPrice: {
      type: Number
    },
    validUntil: {
      type: Date
    }
  },
  
  // SEO
  slug: {
    type: String,
    unique: true,
    sparse: true
  },
  
  // Статистика
  stats: {
    views: { type: Number, default: 0 },
    orders: { type: Number, default: 0 }
  },
  
  // Статус
  isActive: {
    type: Boolean,
    default: true
  },
  
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  // Сортировка
  sortOrder: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Индексы
productSchema.index({ shop: 1, isActive: 1 });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ 'discount.validUntil': 1 });

// Виртуальное поле для финальной цены с учетом скидки
productSchema.virtual('finalPrice').get(function() {
  if (this.discount.percentage > 0 && 
      (!this.discount.validUntil || this.discount.validUntil > new Date())) {
    return this.price * (1 - this.discount.percentage / 100);
  }
  return this.price;
});

// Виртуальное поле для проверки наличия скидки
productSchema.virtual('hasDiscount').get(function() {
  return this.discount.percentage > 0 && 
         (!this.discount.validUntil || this.discount.validUntil > new Date());
});

// Метод для обновления статистики просмотров
productSchema.methods.incrementViews = function() {
  this.stats.views += 1;
  return this.save();
};

// Метод для обновления статистики заказов
productSchema.methods.incrementOrders = function() {
  this.stats.orders += 1;
  return this.save();
};

// Middleware для создания slug
productSchema.pre('save', function(next) {
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
