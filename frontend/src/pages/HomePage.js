import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Bot, Smartphone, Zap, Eye } from 'lucide-react';
import { useTelegram } from '../hooks/useTelegram';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const { tg, user, hapticFeedback } = useTelegram();
  const navigate = useNavigate();

  const handleDemoShop = () => {
    hapticFeedback('medium');
    navigate('/shop/68bbfdf0d1f915a1da1cbd83');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--tg-theme-bg-color)',
        color: 'var(--tg-theme-text-color)',
        padding: '20px 16px'
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: 'bold', 
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            🛍️ Telegram Price SaaS
          </h1>
          <p style={{ 
            color: 'var(--tg-theme-hint-color)',
            fontSize: '16px',
            lineHeight: 1.6
          }}>
            Создавайте красивые прайс-листы для вашего магазина в Telegram
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <ShoppingBag size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
                  Создайте магазин
                </h3>
                <p style={{ opacity: 0.9, fontSize: '14px' }}>
                  Зарегистрируйтесь через Telegram бота и начните продавать
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#f39c12',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Bot size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
                  Telegram Bot
                </h3>
                <p style={{ color: 'var(--tg-theme-hint-color)', fontSize: '14px' }}>
                  Управляйте магазином прямо из Telegram
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#27ae60',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Smartphone size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
                  Мобильная оптимизация
                </h3>
                <p style={{ color: 'var(--tg-theme-hint-color)', fontSize: '14px' }}>
                  Красивый интерфейс на всех устройствах
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#e74c3c',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Zap size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
                  Быстрый старт
                </h3>
                <p style={{ color: 'var(--tg-theme-hint-color)', fontSize: '14px' }}>
                  Начните продавать за несколько минут
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            textAlign: 'center',
            marginTop: '40px',
            padding: '20px',
            backgroundColor: 'var(--tg-theme-secondary-bg-color)',
            borderRadius: '12px'
          }}
        >
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
            Посмотрите демо
          </h3>
          <p style={{ color: 'var(--tg-theme-hint-color)', fontSize: '14px', marginBottom: '16px' }}>
            Ознакомьтесь с примером магазина
          </p>
          <button
            onClick={handleDemoShop}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px 24px',
              backgroundColor: 'var(--tg-theme-button-color)',
              color: 'var(--tg-theme-button-text-color)',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer',
              width: '100%',
              marginBottom: '12px'
            }}
          >
            <Eye size={20} />
            Посмотреть демо-магазин
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            textAlign: 'center',
            marginTop: '20px',
            padding: '20px',
            backgroundColor: 'var(--tg-theme-secondary-bg-color)',
            borderRadius: '12px'
          }}
        >
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
            Создать свой магазин
          </h3>
          <p style={{ color: 'var(--tg-theme-hint-color)', fontSize: '14px', marginBottom: '16px' }}>
            Найдите нашего бота в Telegram и отправьте /start
          </p>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 24px',
            backgroundColor: 'var(--tg-theme-button-color)',
            color: 'var(--tg-theme-button-text-color)',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '500'
          }}>
            <Bot size={20} />
            @YourBotName
          </div>
        </motion.div>

        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              textAlign: 'center',
              marginTop: '20px',
              padding: '16px',
              backgroundColor: 'var(--tg-theme-secondary-bg-color)',
              borderRadius: '12px'
            }}
          >
            <p style={{ fontSize: '14px', color: 'var(--tg-theme-hint-color)' }}>
              Привет, {user.first_name}! 👋
            </p>
            <p style={{ fontSize: '12px', color: 'var(--tg-theme-hint-color)', marginTop: '4px' }}>
              ID: {user.id}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default HomePage;
