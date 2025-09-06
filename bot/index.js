require('dotenv').config();
const TelegramPriceBot = require('./bot');
const connectDB = require('../backend/utils/database');

// Проверяем наличие токена бота
if (!process.env.TELEGRAM_BOT_TOKEN) {
  console.error('❌ TELEGRAM_BOT_TOKEN не найден в переменных окружения');
  process.exit(1);
}

// Подключаемся к базе данных
connectDB().then(() => {
  // Создаем и запускаем бота
  botInstance = new TelegramPriceBot(process.env.TELEGRAM_BOT_TOKEN);
  console.log('🤖 Telegram бот запущен!');
}).catch((error) => {
  console.error('❌ Ошибка подключения к базе данных:', error);
  process.exit(1);
});

// Обработка завершения процесса
let botInstance = null;

process.on('SIGINT', () => {
  console.log('\n🛑 Остановка бота...');
  if (botInstance) {
    botInstance.stop();
  }
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Остановка бота...');
  if (botInstance) {
    botInstance.stop();
  }
  process.exit(0);
});
