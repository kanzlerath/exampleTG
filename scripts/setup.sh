#!/bin/bash

# Скрипт для первоначальной настройки проекта Telegram Price SaaS

set -e

echo "🚀 Настройка Telegram Price SaaS..."

# Проверяем наличие необходимых инструментов
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ $1 не найден. Пожалуйста, установите $1"
        exit 1
    fi
}

echo "📋 Проверка зависимостей..."
check_command "node"
check_command "npm"
check_command "docker"
check_command "docker-compose"

# Создаем .env файл если его нет
if [ ! -f .env ]; then
    echo "📝 Создание .env файла..."
    cp env.example .env
    echo "✅ .env файл создан. Пожалуйста, отредактируйте его с вашими настройками."
fi

# Устанавливаем зависимости
echo "📦 Установка зависимостей..."
npm install

echo "📦 Установка зависимостей frontend..."
cd frontend
npm install
cd ..

# Создаем необходимые директории
echo "📁 Создание директорий..."
mkdir -p uploads
mkdir -p logs
mkdir -p ssl

# Создаем Docker volumes
echo "🐳 Создание Docker volumes..."
docker volume create telegram-price-mongodb-data 2>/dev/null || true
docker volume create telegram-price-redis-data 2>/dev/null || true
docker volume create telegram-price-uploads-data 2>/dev/null || true
docker volume create telegram-price-logs-data 2>/dev/null || true

echo "✅ Настройка завершена!"
echo ""
echo "📋 Следующие шаги:"
echo "1. Отредактируйте .env файл с вашими настройками"
echo "2. Получите токен бота от @BotFather в Telegram"
echo "3. Запустите проект: npm run dev"
echo "4. Или используйте Docker: docker-compose up -d"
echo ""
echo "🔗 Полезные ссылки:"
echo "- Telegram Bot API: https://core.telegram.org/bots/api"
echo "- Telegram WebApp API: https://core.telegram.org/bots/webapps"
echo "- MongoDB: https://docs.mongodb.com/"
