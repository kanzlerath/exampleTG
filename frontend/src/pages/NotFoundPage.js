import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { useTelegram } from '../hooks/useTelegram';

const NotFoundPage = () => {
  const navigate = useNavigate();
  const { hapticFeedback } = useTelegram();

  const handleGoHome = () => {
    hapticFeedback('medium');
    navigate('/');
  };

  const handleGoBack = () => {
    hapticFeedback('light');
    navigate(-1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: 'var(--tg-theme-bg-color)',
        color: 'var(--tg-theme-text-color)'
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ textAlign: 'center', maxWidth: '400px' }}
      >
        <div style={{
          fontSize: '72px',
          fontWeight: 'bold',
          color: 'var(--tg-theme-button-color)',
          marginBottom: '20px'
        }}>
          404
        </div>
        
        <h1 style={{
          fontSize: '24px',
          fontWeight: 'bold',
          marginBottom: '12px'
        }}>
          Страница не найдена
        </h1>
        
        <p style={{
          color: 'var(--tg-theme-hint-color)',
          fontSize: '16px',
          lineHeight: 1.6,
          marginBottom: '32px'
        }}>
          К сожалению, запрашиваемая страница не существует или была перемещена.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            onClick={handleGoBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              backgroundColor: 'var(--tg-theme-secondary-bg-color)',
              color: 'var(--tg-theme-text-color)',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <ArrowLeft size={16} />
            Назад
          </button>
          
          <button
            onClick={handleGoHome}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              backgroundColor: 'var(--tg-theme-button-color)',
              color: 'var(--tg-theme-button-text-color)',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Home size={16} />
            На главную
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default NotFoundPage;
