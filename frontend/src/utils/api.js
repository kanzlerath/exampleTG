import axios from 'axios';

// Базовый URL API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

// Создаем экземпляр axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерцептор для добавления токена авторизации
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Интерцептор для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Токен истек или недействителен
      localStorage.removeItem('authToken');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

// API методы для магазинов
export const shopAPI = {
  // Получить магазин по ID
  getShop: (shopId) => api.get(`/shops/${shopId}`),
  
  // Получить магазин по Telegram ID
  getShopByTelegramId: (telegramId) => api.get(`/shops/telegram/${telegramId}`),
  
  // Создать магазин
  createShop: (shopData) => api.post('/shops', shopData),
  
  // Обновить магазин
  updateShop: (shopId, shopData) => api.put(`/shops/${shopId}`, shopData),
  
  // Получить статистику магазина
  getShopStats: (shopId) => api.get(`/shops/${shopId}/stats`),
  
  // Обновить подписку
  updateSubscription: (shopId, subscriptionData) => 
    api.put(`/shops/${shopId}/subscription`, subscriptionData),
};

// API методы для товаров
export const productAPI = {
  // Получить товары магазина
  getProducts: (shopId, params = {}) => 
    api.get(`/products/shop/${shopId}`, { params }),
  
  // Получить товар по ID
  getProduct: (productId) => api.get(`/products/${productId}`),
  
  // Создать товар
  createProduct: (productData) => api.post('/products', productData),
  
  // Обновить товар
  updateProduct: (productId, productData) => 
    api.put(`/products/${productId}`, productData),
  
  // Удалить товар
  deleteProduct: (productId) => api.delete(`/products/${productId}`),
  
  // Получить категории магазина
  getCategories: (shopId) => api.get(`/products/shop/${shopId}/categories`),
  
  // Поиск товаров
  searchProducts: (shopId, query, params = {}) => 
    api.get(`/products/shop/${shopId}/search`, { 
      params: { q: query, ...params } 
    }),
  
  // Обновить статистику заказа
  updateOrderStats: (productId) => 
    api.post(`/products/${productId}/order`),
};

// API методы для аутентификации
export const authAPI = {
  // Аутентификация через Telegram
  authenticateTelegram: (initData) => 
    api.post('/auth/telegram', { initData }),
  
  // Проверить токен
  verifyToken: () => api.get('/auth/verify'),
};

// Утилиты для работы с изображениями
export const imageUtils = {
  // Получить URL изображения
  getImageUrl: (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE_URL.replace('/api', '')}${imagePath}`;
  },
  
  // Проверить, является ли URL изображением
  isImage: (url) => {
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
  },
};

// Утилиты для форматирования
export const formatUtils = {
  // Форматировать цену
  formatPrice: (price, currency = 'RUB') => {
    const formatter = new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    return formatter.format(price);
  },
  
  // Форматировать дату
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  },
  
  // Форматировать время
  formatTime: (date) => {
    return new Date(date).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });
  },
  
  // Сократить текст
  truncateText: (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  },
};

export default api;
