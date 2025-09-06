# 🧪 Тестирование Telegram Price SaaS

## ✅ Что уже работает:

1. **Backend API** - http://localhost:3000 ✅
2. **Frontend приложение** - http://localhost:3001 ✅
3. **MongoDB база данных** - запущена в Docker ✅
4. **Тестовые данные** - созданы ✅

## 🎯 Как протестировать:

### 1. Главная страница
- Откройте http://localhost:3001
- Должна отображаться красивая главная страница
- Нажмите "Посмотреть демо-магазин"

### 2. Демо-магазин
- Перейдите на http://localhost:3001/shop/68bbfdf0d1f915a1da1cbd83
- Должны отображаться 3 товара:
  - iPhone 15 Pro (99,990 ₽) - рекомендуемый
  - MacBook Air M2 (129,990 ₽)
  - AirPods Pro (24,990 ₽) - со скидкой 15%

### 3. Функции магазина
- ✅ Поиск товаров
- ✅ Фильтрация по категориям
- ✅ Сортировка по цене
- ✅ Переключение вида (сетка/список)
- ✅ Просмотр деталей товара
- ✅ Контактная информация

### 4. API тестирование
```bash
# Получить магазин
curl http://localhost:3000/api/shops/68bbfdf0d1f915a1da1cbd83

# Получить товары
curl http://localhost:3000/api/products/shop/68bbfdf0d1f915a1da1cbd83

# Получить категории
curl http://localhost:3000/api/products/shop/68bbfdf0d1f915a1da1cbd83/categories
```

### 5. Telegram Bot
- Найдите бота по токену: `8460515066:AAG3l13dDofJfGSbP58bxUTbot3AYEJB7ZM`
- Отправьте `/start`
- Создайте новый магазин

## 🔧 Полезные команды:

```bash
# Просмотр логов
docker-compose logs -f

# Остановка
docker-compose down

# Перезапуск
npm run dev

# Проверка статуса
curl http://localhost:3000/health
```

## 📱 Мобильное тестирование:

1. Откройте http://localhost:3001 на мобильном устройстве
2. Проверьте адаптивность дизайна
3. Протестируйте все функции

## 🐛 Если что-то не работает:

1. Проверьте, что все сервисы запущены:
   ```bash
   docker ps
   ps aux | grep "react-scripts"
   ```

2. Проверьте логи:
   ```bash
   docker-compose logs
   ```

3. Перезапустите:
   ```bash
   docker-compose restart
   npm run dev
   ```

---

**Проект готов к демонстрации! 🎉**
