import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ 
  message = 'Произошла ошибка', 
  onRetry, 
  showRetry = true 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        textAlign: 'center'
      }}
    >
      <AlertCircle 
        size={48} 
        style={{ 
          color: '#e74c3c', 
          marginBottom: '16px' 
        }} 
      />
      
      <h3 style={{
        fontSize: '18px',
        fontWeight: '600',
        marginBottom: '8px',
        color: 'var(--tg-theme-text-color)'
      }}>
        Ошибка
      </h3>
      
      <p style={{
        color: 'var(--tg-theme-hint-color)',
        fontSize: '16px',
        marginBottom: '24px',
        lineHeight: 1.5
      }}>
        {message}
      </p>
      
      {showRetry && onRetry && (
        <button
          onClick={onRetry}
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
          <RefreshCw size={16} />
          Попробовать снова
        </button>
      )}
    </motion.div>
  );
};

export default ErrorMessage;
