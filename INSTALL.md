# Установка на Timeweb

## 🚀 Быстрая установка

### 1. Загрузить файлы
- Распаковать `telegram-price-saas.zip` в корневую папку сайта
- Убедиться, что все файлы загружены

### 2. Установить зависимости
```bash
npm install
cd frontend && npm install
```

### 3. Собрать frontend
```bash
cd frontend && npm run build
```

### 4. Настроить переменные окружения
В панели Timeweb добавить:
```
NODE_ENV=production
PORT=3000
TELEGRAM_BOT_TOKEN=ваш_токен_бота
MONGODB_URI=mongodb://localhost:27017/telegram-price-saas
```

### 5. Запустить проект
```bash
npm start
```

## 🔧 Настройки Timeweb

### Node.js
- Версия: 18+
- Включить в панели управления

### Домен
- Использовать предоставленный поддомен
- Или подключить свой домен

### SSL
- Включить SSL сертификат

## 📱 Обновить бота

После развертывания обновить URL в файле `bot/bot.js`:
```javascript
const webAppUrl = `https://ваш-домен.com/shop/${shop._id}`;
```

## ✅ Проверка

1. Открыть https://ваш-домен.com
2. Проверить API: https://ваш-домен.com/api/health
3. Протестировать бота в Telegram

## 🆘 Поддержка

Если возникли проблемы:
1. Проверить логи в панели Timeweb
2. Убедиться, что все переменные окружения настроены
3. Проверить, что Node.js включен
