import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
import { useTelegram } from './hooks/useTelegram';

function App() {
  const { tg, user } = useTelegram();

  useEffect(() => {
    // Инициализация Telegram WebApp
    if (tg) {
      tg.ready();
      tg.expand();
      
      // Настраиваем кнопку "Назад"
      tg.BackButton.show();
      tg.BackButton.onClick(() => {
        window.history.back();
      });
    }
  }, [tg]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--tg-theme-bg-color)',
        color: 'var(--tg-theme-text-color)'
      }}
    >
      <Routes>
        {/* Главная страница */}
        <Route path="/" element={<HomePage />} />
        
        {/* Публичные маршруты */}
        <Route path="/shop/:shopId" element={<ShopPage />} />
        <Route path="/product/:productId" element={<ProductPage />} />
        
        {/* Админские маршруты */}
        <Route path="/admin/:shopId" element={<AdminPage />} />
        <Route path="/admin/:shopId/products" element={<AdminPage />} />
        <Route path="/admin/:shopId/settings" element={<AdminPage />} />
        
        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </motion.div>
  );
}

export default App;
