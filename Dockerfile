# Multi-stage build для production
FROM node:18-alpine AS builder

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json файлы
COPY package*.json ./
COPY frontend/package*.json ./frontend/

# Устанавливаем зависимости
RUN npm ci --only=production
RUN cd frontend && npm ci

# Копируем исходный код
COPY . .

# Собираем frontend
RUN cd frontend && npm run build

# Production stage
FROM node:18-alpine AS production

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и устанавливаем только production зависимости
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Копируем собранное приложение
COPY --from=builder /app/server.js ./
COPY --from=builder /app/backend ./backend
COPY --from=builder /app/bot ./bot
COPY --from=builder /app/frontend/build ./frontend/build

# Создаем пользователя для безопасности
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Создаем директории для uploads и логов
RUN mkdir -p uploads logs && chown -R nodejs:nodejs /app

# Переключаемся на пользователя nodejs
USER nodejs

# Открываем порт
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })"

# Запускаем приложение
CMD ["node", "server.js"]
