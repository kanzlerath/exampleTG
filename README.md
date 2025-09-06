# 🛍️ Telegram Price SaaS

SaaS платформа для создания красивых Telegram мини-приложений с прайс-листами для магазинов.

## ✨ Возможности

- 🏪 **Регистрация магазинов** через Telegram бота
- 📱 **Красивые мини-приложения** с адаптивным дизайном
- 🎨 **Настраиваемые темы** и цветовые схемы
- 📊 **Аналитика** просмотров и заказов
- 💳 **Система подписок** (Free, Basic, Premium)
- 🔧 **Админ-панель** для управления
- 🛒 **Корзина и заказы** через Telegram
- 📸 **Загрузка изображений** товаров
- 🔍 **Поиск и фильтрация** товаров
- 📱 **Мобильная оптимизация**

## 🛠️ Технологии

- **Backend**: Node.js, Express, MongoDB, JWT
- **Frontend**: React, Telegram WebApp API, Framer Motion
- **Bot**: node-telegram-bot-api
- **Deployment**: Docker, Nginx, Redis
- **UI/UX**: Styled Components, Lucide Icons

## 🚀 Быстрый старт

### 1. Клонирование и настройка

```bash
git clone <repository-url>
cd telegram-price-saas
npm run setup
```

### 2. Настройка переменных окружения

Отредактируйте файл `.env`:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/telegram-price-saas

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here

# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=your-telegram-bot-token-here
TELEGRAM_WEBHOOK_URL=https://yourdomain.com/webhook

# Frontend URL
FRONTEND_URL=https://yourdomain.com
```

### 3. Получение токена бота

1. Найдите [@BotFather](https://t.me/BotFather) в Telegram
2. Создайте нового бота: `/newbot`
3. Скопируйте токен в `.env` файл
4. Настройте webhook: `/setwebhook` → `https://yourdomain.com/webhook/telegram`

### 4. Запуск проекта

#### Локальная разработка:
```bash
npm run dev
```

#### Docker (рекомендуется для production):
```bash
docker-compose up -d
```

## 📁 Структура проекта

```
telegram-price-saas/
├── backend/                 # Backend API
│   ├── controllers/        # Контроллеры
│   ├── models/            # Модели данных
│   ├── routes/            # Маршруты API
│   ├── middleware/        # Middleware
│   └── utils/             # Утилиты
├── frontend/              # Telegram Mini App
│   ├── src/
│   │   ├── components/    # React компоненты
│   │   ├── pages/         # Страницы
│   │   ├── hooks/         # Custom hooks
│   │   └── utils/         # Утилиты
│   └── public/            # Статические файлы
├── bot/                   # Telegram Bot
│   ├── bot.js            # Основная логика бота
│   └── index.js          # Точка входа
├── scripts/              # Скрипты развертывания
├── docker-compose.yml    # Docker конфигурация
├── Dockerfile           # Docker образ
└── nginx.conf           # Nginx конфигурация
```

## 🔌 API Endpoints

### Магазины
- `GET /api/shops/:id` - Получение магазина
- `POST /api/shops` - Создание магазина
- `PUT /api/shops/:id` - Обновление магазина
- `GET /api/shops/:id/stats` - Статистика магазина

### Товары
- `GET /api/products/shop/:shopId` - Товары магазина
- `GET /api/products/:id` - Получение товара
- `POST /api/products` - Создание товара
- `PUT /api/products/:id` - Обновление товара
- `DELETE /api/products/:id` - Удаление товара

### Аутентификация
- `POST /api/auth/telegram` - Аутентификация через Telegram
- `GET /api/auth/verify` - Проверка токена

### Webhook
- `POST /webhook/telegram` - Webhook для Telegram бота

## 🎨 Настройка тем

Каждый магазин может настроить свою цветовую схему:

```javascript
const theme = {
  primaryColor: '#007bff',      // Основной цвет
  secondaryColor: '#6c757d',    // Вторичный цвет
  backgroundColor: '#ffffff',   // Фон
  textColor: '#333333'          // Цвет текста
};
```

## 📊 Планы подписки

### Free (Бесплатный)
- До 10 товаров
- До 1000 просмотров в месяц
- Базовая тема

### Basic (Базовый)
- До 100 товаров
- До 10,000 просмотров в месяц
- Кастомная тема
- Расширенная аналитика

### Premium (Премиум)
- Безлимитные товары
- Безлимитные просмотры
- Все возможности
- Приоритетная поддержка

## 🐳 Docker развертывание

### Production развертывание:

```bash
# Клонирование
git clone <repository-url>
cd telegram-price-saas

# Настройка
cp env.example .env
# Отредактируйте .env файл

# Запуск
docker-compose up -d

# Проверка статуса
docker-compose ps
```

### SSL сертификаты:

```bash
# Создайте директорию ssl
mkdir ssl

# Добавьте ваши сертификаты
cp your-cert.pem ssl/cert.pem
cp your-key.pem ssl/key.pem

# Обновите nginx.conf для HTTPS
```

## 🔧 Разработка

### Локальная разработка:

```bash
# Backend
npm run dev:backend

# Frontend
npm run dev:frontend

# Bot
npm run bot
```

### Тестирование:

```bash
npm test
```

## 📱 Использование

### Для владельцев магазинов:

1. Найдите вашего бота в Telegram
2. Отправьте `/start`
3. Создайте магазин
4. Добавьте товары через админ-панель
5. Поделитесь ссылкой на ваш магазин

### Для покупателей:

1. Откройте ссылку на магазин
2. Просматривайте товары
3. Нажмите "Заказать" для связи с продавцом
4. Оформите заказ через Telegram

## 🤝 Вклад в проект

1. Fork репозитория
2. Создайте feature branch
3. Внесите изменения
4. Создайте Pull Request

## 📄 Лицензия

MIT License - см. файл [LICENSE](LICENSE)

## 🆘 Поддержка

- 📧 Email: support@yourdomain.com
- 💬 Telegram: @your_support_bot
- 📖 Документация: [docs.yourdomain.com](https://docs.yourdomain.com)

## 🗺️ Roadmap

- [ ] Система платежей
- [ ] Многоязычность
- [ ] Мобильное приложение
- [ ] Интеграция с CRM
- [ ] Автоматические уведомления
- [ ] Расширенная аналитика
