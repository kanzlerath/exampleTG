import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Phone, Mail, MessageCircle, Star, Tag, Package } from 'lucide-react';
import { productAPI, formatUtils, imageUtils } from '../utils/api';
import { useTelegram } from '../hooks/useTelegram';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import toast from 'react-hot-toast';

const ProductPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { hapticFeedback, showMainButton, hideMainButton } = useTelegram();
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Загружаем данные товара
  const { data: product, isLoading, error } = useQuery(
    ['product', productId],
    () => productAPI.getProduct(productId).then(res => res.data),
    {
      onSuccess: (data) => {
        // Увеличиваем счетчик просмотров
        productAPI.getProduct(productId);
      }
    }
  );

  const shop = product?.shop;
  const hasDiscount = product?.discount?.percentage > 0 && 
    (!product?.discount?.validUntil || new Date(product.discount.validUntil) > new Date());

  const handleBack = () => {
    hapticFeedback('light');
    navigate(-1);
  };

  const handleOrder = () => {
    hapticFeedback('medium');
    
    // Здесь можно добавить логику для заказа
    // Например, открыть форму заказа или отправить сообщение в Telegram
    const orderMessage = `Заказ товара: ${product.name}\nКоличество: ${quantity}\nЦена: ${formatUtils.formatPrice(hasDiscount ? product.finalPrice : product.price, product.currency)}`;
    
    if (shop?.telegramUsername) {
      const telegramUrl = `https://t.me/${shop.telegramUsername}?text=${encodeURIComponent(orderMessage)}`;
      window.open(telegramUrl, '_blank');
    } else if (shop?.phone) {
      const phoneUrl = `tel:${shop.phone}`;
      window.open(phoneUrl);
    } else {
      toast.success('Товар добавлен в корзину!');
    }
  };

  const handleContact = (type, value) => {
    hapticFeedback('medium');
    
    switch (type) {
      case 'phone':
        window.open(`tel:${value}`);
        break;
      case 'email':
        window.open(`mailto:${value}`);
        break;
      case 'telegram':
        window.open(`https://t.me/${value}`);
        break;
      default:
        break;
    }
  };

  // Настраиваем главную кнопку Telegram
  React.useEffect(() => {
    if (product) {
      showMainButton('Заказать', handleOrder);
    }
    
    return () => {
      hideMainButton();
    };
  }, [product, quantity]);

  if (isLoading) {
    return <LoadingSpinner message="Загружаем товар..." />;
  }

  if (error) {
    return <ErrorMessage message="Товар не найден" />;
  }

  if (!product) {
    return <ErrorMessage message="Товар не найден" />;
  }

  return (
    <div className="product-page">
      {/* Заголовок */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '16px',
          borderBottom: '1px solid var(--tg-theme-secondary-bg-color)'
        }}
      >
        <button
          onClick={handleBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            border: 'none',
            borderRadius: '50%',
            backgroundColor: 'var(--tg-theme-secondary-bg-color)',
            color: 'var(--tg-theme-text-color)',
            cursor: 'pointer',
            marginRight: '12px'
          }}
        >
          <ArrowLeft size={20} />
        </button>
        
        <h1 style={{ 
          fontSize: '18px', 
          fontWeight: '600',
          margin: 0,
          flex: 1
        }}>
          {product.name}
        </h1>
      </motion.div>

      <div className="container">
        {/* Изображения */}
        {product.images && product.images.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ marginBottom: '20px' }}
          >
            <div style={{
              position: 'relative',
              height: '300px',
              borderRadius: '12px',
              overflow: 'hidden',
              marginBottom: '12px'
            }}>
              <img
                src={imageUtils.getImageUrl(product.images[selectedImageIndex].url)}
                alt={product.images[selectedImageIndex].alt || product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              
              {/* Бейдж скидки */}
              {hasDiscount && (
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '16px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Tag size={14} />
                  -{product.discount.percentage}%
                </div>
              )}

              {/* Бейдж "Рекомендуем" */}
              {product.isFeatured && (
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  backgroundColor: '#f39c12',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '16px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Star size={14} />
                  Хит продаж
                </div>
              )}
            </div>

            {/* Миниатюры */}
            {product.images.length > 1 && (
              <div style={{
                display: 'flex',
                gap: '8px',
                overflowX: 'auto',
                paddingBottom: '8px'
              }}>
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    style={{
                      flexShrink: 0,
                      width: '60px',
                      height: '60px',
                      border: selectedImageIndex === index ? '2px solid var(--tg-theme-button-color)' : '2px solid transparent',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <img
                      src={imageUtils.getImageUrl(image.url)}
                      alt={image.alt || product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Информация о товаре */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
          style={{ marginBottom: '20px' }}
        >
          <div className="card-header">
            <h2 className="card-title">{product.name}</h2>
            {product.category && (
              <p className="card-subtitle">{product.category}</p>
            )}
          </div>

          {/* Цена */}
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              {hasDiscount && (
                <span style={{
                  fontSize: '18px',
                  color: '#e74c3c',
                  textDecoration: 'line-through'
                }}>
                  {formatUtils.formatPrice(product.price, product.currency)}
                </span>
              )}
              
              <span style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: 'var(--tg-theme-button-color)'
              }}>
                {formatUtils.formatPrice(hasDiscount ? product.finalPrice : product.price, product.currency)}
              </span>
            </div>

            {hasDiscount && (
              <p style={{
                fontSize: '14px',
                color: '#e74c3c',
                margin: 0
              }}>
                Экономия: {formatUtils.formatPrice(product.price - product.finalPrice, product.currency)}
              </p>
            )}
          </div>

          {/* Описание */}
          {product.description && (
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                Описание
              </h3>
              <p style={{ 
                lineHeight: 1.6,
                color: 'var(--tg-theme-text-color)'
              }}>
                {product.description}
              </p>
            </div>
          )}

          {/* Характеристики */}
          {product.specifications && product.specifications.length > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                Характеристики
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {product.specifications.map((spec, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: '1px solid var(--tg-theme-secondary-bg-color)'
                  }}>
                    <span style={{ fontWeight: '500' }}>{spec.name}:</span>
                    <span style={{ color: 'var(--tg-theme-hint-color)' }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Наличие */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px',
            backgroundColor: product.inStock ? '#d4edda' : '#f8d7da',
            borderRadius: '8px',
            marginBottom: '16px'
          }}>
            <Package size={16} style={{ color: product.inStock ? '#155724' : '#721c24' }} />
            <span style={{
              color: product.inStock ? '#155724' : '#721c24',
              fontWeight: '500'
            }}>
              {product.inStock ? 'В наличии' : 'Нет в наличии'}
            </span>
            {product.stockQuantity && (
              <span style={{
                color: product.inStock ? '#155724' : '#721c24',
                fontSize: '14px'
              }}>
                ({product.stockQuantity} шт.)
              </span>
            )}
          </div>

          {/* Количество */}
          {product.inStock && (
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                Количество
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '1px solid var(--tg-theme-secondary-bg-color)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--tg-theme-bg-color)',
                    color: 'var(--tg-theme-text-color)',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}
                >
                  -
                </button>
                
                <span style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  minWidth: '40px',
                  textAlign: 'center'
                }}>
                  {quantity}
                </span>
                
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '1px solid var(--tg-theme-secondary-bg-color)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--tg-theme-bg-color)',
                    color: 'var(--tg-theme-text-color)',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}
                >
                  +
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Контакты магазина */}
        {shop && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
            style={{ marginBottom: '20px' }}
          >
            <div className="card-header">
              <h3 className="card-title">Контакты магазина</h3>
              <p className="card-subtitle">{shop.name}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {shop.phone && (
                <button
                  onClick={() => handleContact('phone', shop.phone)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    border: '1px solid var(--tg-theme-secondary-bg-color)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--tg-theme-bg-color)',
                    color: 'var(--tg-theme-text-color)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%'
                  }}
                >
                  <Phone size={20} style={{ color: 'var(--tg-theme-button-color)' }} />
                  <span>{shop.phone}</span>
                </button>
              )}

              {shop.telegramUsername && (
                <button
                  onClick={() => handleContact('telegram', shop.telegramUsername)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    border: '1px solid var(--tg-theme-secondary-bg-color)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--tg-theme-bg-color)',
                    color: 'var(--tg-theme-text-color)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%'
                  }}
                >
                  <MessageCircle size={20} style={{ color: 'var(--tg-theme-button-color)' }} />
                  <span>@{shop.telegramUsername}</span>
                </button>
              )}

              {shop.email && (
                <button
                  onClick={() => handleContact('email', shop.email)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    border: '1px solid var(--tg-theme-secondary-bg-color)',
                    borderRadius: '8px',
                    backgroundColor: 'var(--tg-theme-bg-color)',
                    color: 'var(--tg-theme-text-color)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%'
                  }}
                >
                  <Mail size={20} style={{ color: 'var(--tg-theme-button-color)' }} />
                  <span>{shop.email}</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
