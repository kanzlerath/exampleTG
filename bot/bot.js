const TelegramBot = require('node-telegram-bot-api');
const Shop = require('../backend/models/Shop');
const Product = require('../backend/models/Product');

class TelegramPriceBot {
  constructor(token) {
    this.bot = new TelegramBot(token, { polling: true });
    this.setupHandlers();
  }

  setupHandlers() {
    // Команда /start
    this.bot.onText(/\/start/, async (msg) => {
      const chatId = msg.chat.id;
      const user = msg.from;

      console.log('Получена команда /start от пользователя:', user.first_name, user.id);

      try {
        // Проверяем, есть ли уже магазин у пользователя
        let shop = null;
        try {
          shop = await Shop.findOne({ telegramUserId: user.id });
          console.log('Поиск магазина:', shop ? 'найден' : 'не найден');
        } catch (dbError) {
          console.log('MongoDB недоступна, используем демо режим:', dbError.message);
        }

        if (shop) {
          // Пользователь уже зарегистрирован
          let productCount = 0;
          try {
            productCount = await Product.countDocuments({ shop: shop._id });
          } catch (dbError) {
            console.log('MongoDB недоступна для подсчета товаров');
          }
          
          const webAppUrl = `https://48b723813ecd.ngrok-free.app/shop/${shop._id}`;
          console.log('Отправляем сообщение с Web App URL:', webAppUrl);
          
          await this.bot.sendMessage(chatId, 
            `👋 Добро пожаловать обратно, ${user.first_name}!\n\n` +
            `🏪 Ваш магазин: ${shop.name}\n` +
            `📊 Просмотров: ${shop.stats.views}\n` +
            `📦 Товаров: ${productCount}\n\n` +
            `Выберите действие:`,
            {
              reply_markup: {
                inline_keyboard: [
                  [
                    { text: '📱 Открыть магазин', web_app: { url: webAppUrl } },
                    { text: '⚙️ Настройки', callback_data: 'settings' }
                  ],
                  [
                    { text: '📦 Управление товарами', callback_data: 'products' },
                    { text: '📊 Статистика', callback_data: 'stats' }
                  ],
                  [
                    { text: '💳 Подписка', callback_data: 'subscription' }
                  ]
                ]
              }
            }
          );
          
          console.log('Сообщение отправлено успешно');
        } else {
          // Новый пользователь
          await this.bot.sendMessage(chatId,
            `👋 Привет, ${user.first_name}!\n\n` +
            `🎉 Добро пожаловать в Telegram Price SaaS!\n\n` +
            `Создайте красивый прайс-лист для вашего магазина в Telegram.\n\n` +
            `✨ Возможности:\n` +
            `• Красивое отображение товаров\n` +
            `• Настраиваемые темы\n` +
            `• Аналитика просмотров\n` +
            `• Простое управление\n\n` +
            `Нажмите кнопку ниже, чтобы создать свой магазин:`,
            {
              reply_markup: {
                inline_keyboard: [
                  [
                    { text: '🚀 Создать магазин', callback_data: 'create_shop' }
                  ]
                ]
              }
            }
          );
        }
      } catch (error) {
        console.error('Error in /start handler:', error);
        try {
          await this.bot.sendMessage(chatId, 
            `❌ Произошла ошибка: ${error.message}\n\n` +
            `Попробуйте позже или обратитесь к администратору.`
          );
        } catch (sendError) {
          console.error('Не удалось отправить сообщение об ошибке:', sendError);
        }
      }
    });

    // Обработка callback запросов
    this.bot.on('callback_query', async (callbackQuery) => {
      const chatId = callbackQuery.message.chat.id;
      const data = callbackQuery.data;
      const user = callbackQuery.from;

      try {
        switch (data) {
          case 'create_shop':
            await this.handleCreateShop(chatId, user);
            break;
          case 'open_shop':
            await this.handleOpenShop(chatId, user);
            break;
          case 'settings':
            await this.handleSettings(chatId, user);
            break;
          case 'products':
            await this.handleProducts(chatId, user);
            break;
          case 'stats':
            await this.handleStats(chatId, user);
            break;
          case 'subscription':
            await this.handleSubscription(chatId, user);
            break;
          case 'add_product':
            await this.handleAddProduct(chatId, user);
            break;
          case 'list_products':
            await this.handleListProducts(chatId, user);
            break;
          case 'design_settings':
            await this.handleDesignSettings(chatId, user);
            break;
        }

        // Подтверждаем получение callback
        await this.bot.answerCallbackQuery(callbackQuery.id);
      } catch (error) {
        console.error('Error in callback handler:', error);
        await this.bot.answerCallbackQuery(callbackQuery.id, { text: 'Произошла ошибка' });
      }
    });

    // Обработка текстовых сообщений
    this.bot.on('message', async (msg) => {
      if (msg.text && !msg.text.startsWith('/')) {
        // Обработка обычных сообщений
        await this.handleTextMessage(msg);
      }
    });
  }

  async handleCreateShop(chatId, user) {
    try {
      // Создаем новый магазин
      let shop = null;
      try {
        shop = new Shop({
          name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || 'Мой магазин',
          telegramUserId: user.id,
          telegramUsername: user.username
        });

        await shop.save();
      } catch (dbError) {
        console.log('MongoDB недоступна, создаем демо магазин');
        // Создаем демо магазин без сохранения в БД
        shop = {
          _id: 'demo-shop-' + user.id,
          name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || 'Мой магазин',
          telegramUserId: user.id,
          telegramUsername: user.username
        };
      }

      await this.bot.sendMessage(chatId,
        `🎉 Поздравляем! Ваш магазин создан!\n\n` +
        `🏪 Название: ${shop.name}\n` +
        `🆔 ID: ${shop._id}\n\n` +
        `Теперь вы можете:\n` +
        `• Добавлять товары\n` +
        `• Настраивать дизайн\n` +
        `• Отслеживать статистику\n\n` +
        `Откройте ваш магазин:`,
        {
          reply_markup: {
            inline_keyboard: [
              [
                { text: '📱 Открыть магазин', callback_data: 'open_shop' }
              ],
              [
                { text: '📦 Добавить товар', callback_data: 'add_product' },
                { text: '⚙️ Настройки', callback_data: 'settings' }
              ]
            ]
          }
        }
      );
    } catch (error) {
      console.error('Error creating shop:', error);
      await this.bot.sendMessage(chatId, 'Ошибка при создании магазина. Попробуйте позже.');
    }
  }

  async handleSettings(chatId, user) {
    const shop = await Shop.findOne({ telegramUserId: user.id });
    
    if (!shop) {
      await this.bot.sendMessage(chatId, 'Магазин не найден. Используйте /start для создания.');
      return;
    }

    await this.bot.sendMessage(chatId,
      `⚙️ Настройки магазина "${shop.name}"\n\n` +
      `📊 Статистика:\n` +
      `• Просмотров: ${shop.stats.views}\n` +
      `• Заказов: ${shop.stats.orders}\n` +
      `• Товаров: ${await Product.countDocuments({ shop: shop._id })}\n\n` +
      `💳 Подписка: ${shop.subscription.plan}\n` +
      `📅 Действует до: ${shop.subscription.expiresAt.toLocaleDateString()}\n\n` +
      `Выберите действие:`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '✏️ Изменить название', callback_data: 'edit_name' },
              { text: '🎨 Настроить дизайн', callback_data: 'design_settings' }
            ],
            [
              { text: '📱 Открыть магазин', callback_data: 'open_shop' }
            ]
          ]
        }
      }
    );
  }

  async handleProducts(chatId, user) {
    const shop = await Shop.findOne({ telegramUserId: user.id });
    
    if (!shop) {
      await this.bot.sendMessage(chatId, 'Магазин не найден. Используйте /start для создания.');
      return;
    }

    const productCount = await Product.countDocuments({ shop: shop._id });
    const limits = shop.getPlanLimits();

    await this.bot.sendMessage(chatId,
      `📦 Управление товарами\n\n` +
      `Товаров в магазине: ${productCount}\n` +
      `Лимит плана: ${limits.products === -1 ? 'Безлимитно' : limits.products}\n\n` +
      `Выберите действие:`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '➕ Добавить товар', callback_data: 'add_product' },
              { text: '📋 Список товаров', callback_data: 'list_products' }
            ],
            [
              { text: '📱 Открыть магазин', callback_data: 'open_shop' }
            ]
          ]
        }
      }
    );
  }

  async handleStats(chatId, user) {
    const shop = await Shop.findOne({ telegramUserId: user.id });
    
    if (!shop) {
      await this.bot.sendMessage(chatId, 'Магазин не найден. Используйте /start для создания.');
      return;
    }

    const productStats = await Product.aggregate([
      { $match: { shop: shop._id } },
      {
        $group: {
          _id: null,
          totalViews: { $sum: '$stats.views' },
          totalOrders: { $sum: '$stats.orders' },
          averagePrice: { $avg: '$price' }
        }
      }
    ]);

    const stats = productStats[0] || { totalViews: 0, totalOrders: 0, averagePrice: 0 };

    await this.bot.sendMessage(chatId,
      `📊 Статистика магазина "${shop.name}"\n\n` +
      `👀 Просмотры:\n` +
      `• Магазин: ${shop.stats.views}\n` +
      `• Товары: ${stats.totalViews}\n\n` +
      `🛒 Заказы:\n` +
      `• Магазин: ${shop.stats.orders}\n` +
      `• Товары: ${stats.totalOrders}\n\n` +
      `💰 Средняя цена: ${Math.round(stats.averagePrice)} ₽\n\n` +
      `📅 Последний просмотр: ${shop.stats.lastViewed ? shop.stats.lastViewed.toLocaleDateString() : 'Никогда'}`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '📱 Открыть магазин', callback_data: 'open_shop' }
            ]
          ]
        }
      }
    );
  }

  async handleSubscription(chatId, user) {
    const shop = await Shop.findOne({ telegramUserId: user.id });
    
    if (!shop) {
      await this.bot.sendMessage(chatId, 'Магазин не найден. Используйте /start для создания.');
      return;
    }

    const isActive = shop.hasActiveSubscription();
    const daysLeft = Math.ceil((shop.subscription.expiresAt - new Date()) / (1000 * 60 * 60 * 24));

    await this.bot.sendMessage(chatId,
      `💳 Подписка "${shop.subscription.plan}"\n\n` +
      `Статус: ${isActive ? '✅ Активна' : '❌ Неактивна'}\n` +
      `Действует до: ${shop.subscription.expiresAt.toLocaleDateString()}\n` +
      `Осталось дней: ${daysLeft}\n\n` +
      `Возможности плана:\n` +
      `• Товаров: ${shop.getPlanLimits().products === -1 ? 'Безлимитно' : shop.getPlanLimits().products}\n` +
      `• Просмотров: ${shop.getPlanLimits().views === -1 ? 'Безлимитно' : shop.getPlanLimits().views}\n` +
      `• Кастомная тема: ${shop.getPlanLimits().customTheme ? 'Да' : 'Нет'}\n\n` +
      `Выберите действие:`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              { text: '🔄 Продлить подписку', callback_data: 'renew_subscription' },
              { text: '⬆️ Улучшить план', callback_data: 'upgrade_plan' }
            ],
            [
              { text: '📱 Открыть магазин', callback_data: 'open_shop' }
            ]
          ]
        }
      }
    );
  }

  async handleTextMessage(msg) {
    // Обработка обычных текстовых сообщений
    // Здесь можно добавить логику для обработки команд
  }

  async handleOpenShop(chatId, user) {
    try {
      const shop = await Shop.findOne({ telegramUserId: user.id });
      if (shop) {
        await this.bot.sendMessage(chatId,
          `🔗 Ссылка на ваш магазин:\n\n` +
          `${process.env.FRONTEND_URL}/shop/${shop._id}\n\n` +
          `Скопируйте эту ссылку и откройте в браузере для просмотра вашего магазина.`
        );
      } else {
        await this.bot.sendMessage(chatId, 'Магазин не найден. Создайте магазин сначала.');
      }
    } catch (error) {
      console.error('Error in handleOpenShop:', error);
      await this.bot.sendMessage(chatId, 'Произошла ошибка. Попробуйте позже.');
    }
  }

  async handleAddProduct(chatId, user) {
    await this.bot.sendMessage(chatId,
      `📦 Добавление товара\n\n` +
      `Для добавления товаров используйте админ-панель:\n\n` +
      `${process.env.FRONTEND_URL}/admin/demo-shop-${user.id}\n\n` +
      `Или отправьте сообщение в формате:\n` +
      `Название товара\n` +
      `Цена: 1000\n` +
      `Описание: ...`
    );
  }

  async handleListProducts(chatId, user) {
    try {
      const shop = await Shop.findOne({ telegramUserId: user.id });
      if (shop) {
        const products = await Product.find({ shop: shop._id, isActive: true });
        if (products.length > 0) {
          let message = `📋 Ваши товары (${products.length}):\n\n`;
          products.forEach((product, index) => {
            message += `${index + 1}. ${product.name}\n`;
            message += `   Цена: ${product.price} ${product.currency}\n`;
            if (product.description) {
              message += `   ${product.description.substring(0, 50)}...\n`;
            }
            message += `\n`;
          });
          await this.bot.sendMessage(chatId, message);
        } else {
          await this.bot.sendMessage(chatId, 'У вас пока нет товаров. Добавьте первый товар!');
        }
      } else {
        await this.bot.sendMessage(chatId, 'Магазин не найден. Создайте магазин сначала.');
      }
    } catch (error) {
      console.error('Error in handleListProducts:', error);
      await this.bot.sendMessage(chatId, 'Произошла ошибка. Попробуйте позже.');
    }
  }

  async handleDesignSettings(chatId, user) {
    await this.bot.sendMessage(chatId,
      `🎨 Настройки дизайна\n\n` +
      `Для настройки дизайна используйте админ-панель:\n\n` +
      `${process.env.FRONTEND_URL}/admin/demo-shop-${user.id}\n\n` +
      `Там вы сможете:\n` +
      `• Изменить цвета\n` +
      `• Настроить логотип\n` +
      `• Выбрать тему\n` +
      `• Настроить отображение`
    );
  }

  // Метод для отправки уведомлений
  async sendNotification(telegramUserId, message, options = {}) {
    try {
      await this.bot.sendMessage(telegramUserId, message, options);
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  }

  // Метод для остановки бота
  stop() {
    this.bot.stopPolling();
  }
}

module.exports = TelegramPriceBot;
