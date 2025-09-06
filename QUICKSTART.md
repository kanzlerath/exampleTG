# 🚀 Быстрый запуск Telegram Price SaaS

## ✅ Что уже готово:

- ✅ Docker и Docker Compose установлены
- ✅ Все зависимости установлены
- ✅ Backend сервер запущен и работает
- ✅ .env файл создан

## 🎯 Следующие шаги:

### 1. Настройте .env файл

Отредактируйте файл `.env` и укажите ваши настройки:

```bash
# Получите токен от @BotFather в Telegram
TELEGRAM_BOT_TOKEN=your-bot-token-here

# Укажите ваш домен (для production)
FRONTEND_URL=https://yourdomain.com
TELEGRAM_WEBHOOK_URL=https://yourdomain.com/webhook
```

### 2. Запуск проекта

#### Вариант A: Локальная разработка
```bash
# Backend уже запущен, теперь запустите frontend
npm run dev:frontend
```

#### Вариант B: Docker (рекомендуется для production)
```bash
# Остановите локальный сервер (Ctrl+C)
# Затем запустите через Docker
docker-compose up -d
```

### 3. Создание Telegram бота

1. Найдите [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot`
3. Следуйте инструкциям
4. Скопируйте токен в `.env` файл
5. Настройте webhook: `/setwebhook` → `https://yourdomain.com/webhook/telegram`

### 4. Проверка работы

- Backend: http://localhost:3000/health
- Frontend: http://localhost:3001 (при локальной разработке)
- Docker: http://localhost (при использовании Docker)

## 🔧 Полезные команды:

```bash
# Просмотр логов Docker
docker-compose logs -f

# Остановка Docker контейнеров
docker-compose down

# Перезапуск
docker-compose restart

# Сборка образов
docker-compose build
```

## 📱 Тестирование

1. Найдите вашего бота в Telegram
2. Отправьте `/start`
3. Создайте магазин
4. Добавьте товары
5. Поделитесь ссылкой на магазин

## 🆘 Если что-то не работает:

1. Проверьте, что Docker Desktop запущен
2. Убедитесь, что порты 3000 и 80 свободны
3. Проверьте логи: `docker-compose logs`
4. Перезапустите: `docker-compose restart`

---

**Проект готов к использованию! 🎉**
