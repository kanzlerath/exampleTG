const https = require('https');
const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
const PORT = 3001;

// Статические файлы
app.use(express.static(path.join(__dirname, 'frontend/build')));

// Все остальные маршруты отправляем на React приложение
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/build', 'index.html'));
});

// HTTPS сервер
const options = {
  key: fs.readFileSync('ssl/key.pem'),
  cert: fs.readFileSync('ssl/cert.pem')
};

https.createServer(options, app).listen(PORT, () => {
  console.log(`🔒 HTTPS Server running on https://localhost:${PORT}`);
  console.log(`📱 Telegram Mini App ready!`);
});
