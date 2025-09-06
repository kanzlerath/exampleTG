import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ message = 'Загрузка...', size = 'medium' }) => {
  const sizeMap = {
    small: 20,
    medium: 40,
    large: 60
  };

  const spinnerSize = sizeMap[size] || sizeMap.medium;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        textAlign: 'center'
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{
          width: spinnerSize,
          height: spinnerSize,
          border: `3px solid var(--tg-theme-secondary-bg-color)`,
          borderTop: `3px solid var(--tg-theme-button-color)`,
          borderRadius: '50%',
          marginBottom: '16px'
        }}
      />
      
      <p style={{
        color: 'var(--tg-theme-hint-color)',
        fontSize: '16px',
        margin: 0
      }}>
        {message}
      </p>
    </motion.div>
  );
};

export default LoadingSpinner;
