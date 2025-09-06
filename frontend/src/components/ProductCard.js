import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Tag } from 'lucide-react';
import { formatUtils, imageUtils } from '../utils/api';
import { useTelegram } from '../hooks/useTelegram';

const ProductCard = ({ product, viewMode = 'grid', shopTheme }) => {
  const navigate = useNavigate();
  const { hapticFeedback } = useTelegram();

  const handleClick = () => {
    hapticFeedback('light');
    navigate(`/product/${product._id}`);
  };

  const handleOrder = (e) => {
    e.stopPropagation();
    hapticFeedback('medium');
    
    // Здесь можно добавить логику для заказа
    // Например, открыть форму заказа или отправить сообщение в Telegram
    console.log('Order product:', product._id);
  };

  const primaryColor = shopTheme?.primaryColor || '#007bff';
  const hasDiscount = product.discount?.percentage > 0 && 
    (!product.discount?.validUntil || new Date(product.discount.validUntil) > new Date());

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleClick}
        className="product-card list-view"
        style={{
          display: 'flex',
          backgroundColor: 'var(--tg-theme-bg-color)',
          border: '1px solid var(--tg-theme-secondary-bg-color)',
          borderRadius: '12px',
          padding: '16px',
          cursor: 'pointer',
          marginBottom: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
      >
        {/* Изображение */}
        <div style={{ marginRight: '16px', flexShrink: 0 }}>
          {product.images?.[0] && (
            <img
              src={imageUtils.getImageUrl(product.images[0].url)}
              alt={product.images[0].alt || product.name}
              style={{
                width: '80px',
                height: '80px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
          )}
        </div>

        {/* Информация о товаре */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ 
            fontSize: '16px', 
            fontWeight: '600', 
            marginBottom: '4px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            {product.name}
          </h3>
          
          {product.description && (
            <p style={{ 
              fontSize: '14px', 
              color: 'var(--tg-theme-hint-color)',
              marginBottom: '8px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}>
              {product.description}
            </p>
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {hasDiscount && (
                <span style={{
                  fontSize: '12px',
                  color: '#e74c3c',
                  textDecoration: 'line-through'
                }}>
                  {formatUtils.formatPrice(product.price, product.currency)}
                </span>
              )}
              
              <span style={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: primaryColor
              }}>
                {formatUtils.formatPrice(hasDiscount ? product.finalPrice : product.price, product.currency)}
              </span>
            </div>

            <button
              onClick={handleOrder}
              style={{
                padding: '8px 12px',
                backgroundColor: primaryColor,
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <ShoppingCart size={14} />
              Заказать
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid view
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className="product-card grid-view"
      style={{
        backgroundColor: 'var(--tg-theme-bg-color)',
        border: '1px solid var(--tg-theme-secondary-bg-color)',
        borderRadius: '12px',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'all 0.2s ease'
      }}
    >
      {/* Изображение */}
      <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
        {product.images?.[0] ? (
          <img
            src={imageUtils.getImageUrl(product.images[0].url)}
            alt={product.images[0].alt || product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <div style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--tg-theme-secondary-bg-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--tg-theme-hint-color)'
          }}>
            <ShoppingCart size={32} />
          </div>
        )}

        {/* Бейдж скидки */}
        {hasDiscount && (
          <div style={{
            position: 'absolute',
            top: '8px',
            left: '8px',
            backgroundColor: '#e74c3c',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '2px'
          }}>
            <Tag size={12} />
            -{product.discount.percentage}%
          </div>
        )}

        {/* Бейдж "В наличии" */}
        {product.inStock && (
          <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            backgroundColor: '#27ae60',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '10px',
            fontWeight: 'bold'
          }}>
            В наличии
          </div>
        )}

        {/* Бейдж "Рекомендуем" */}
        {product.isFeatured && (
          <div style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            backgroundColor: '#f39c12',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '10px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '2px'
          }}>
            <Star size={10} />
            Хит
          </div>
        )}
      </div>

      {/* Информация о товаре */}
      <div style={{ padding: '12px' }}>
        <h3 style={{ 
          fontSize: '14px', 
          fontWeight: '600', 
          marginBottom: '4px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {product.name}
        </h3>
        
        {product.category && (
          <p style={{ 
            fontSize: '12px', 
            color: 'var(--tg-theme-hint-color)',
            marginBottom: '8px'
          }}>
            {product.category}
          </p>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {hasDiscount && (
              <span style={{
                fontSize: '10px',
                color: '#e74c3c',
                textDecoration: 'line-through'
              }}>
                {formatUtils.formatPrice(product.price, product.currency)}
              </span>
            )}
            
            <span style={{
              fontSize: '16px',
              fontWeight: 'bold',
              color: primaryColor
            }}>
              {formatUtils.formatPrice(hasDiscount ? product.finalPrice : product.price, product.currency)}
            </span>
          </div>

          <button
            onClick={handleOrder}
            style={{
              padding: '6px 10px',
              backgroundColor: primaryColor,
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '2px'
            }}
          >
            <ShoppingCart size={12} />
            Заказ
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
