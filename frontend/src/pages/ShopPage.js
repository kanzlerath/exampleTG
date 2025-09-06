import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { Search, Filter, Grid, List, ShoppingCart, Phone, Mail, MessageCircle } from 'lucide-react';
import { shopAPI, productAPI, formatUtils } from '../utils/api';
import { useTelegram } from '../hooks/useTelegram';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import toast from 'react-hot-toast';

const ShopPage = () => {
  const { shopId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { hapticFeedback } = useTelegram();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('sortOrder');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showFilters, setShowFilters] = useState(false);

  // Загружаем данные магазина
  const { data: shop, isLoading: shopLoading, error: shopError } = useQuery(
    ['shop', shopId],
    () => shopAPI.getShop(shopId).then(res => res.data),
    {
      onSuccess: (data) => {
        // Увеличиваем счетчик просмотров
        shopAPI.getShop(shopId);
      }
    }
  );

  // Загружаем товары
  const { data: productsData, isLoading: productsLoading, error: productsError } = useQuery(
    ['products', shopId, searchQuery, selectedCategory, sortBy, sortOrder],
    () => productAPI.getProducts(shopId, {
      page: 1,
      limit: 50,
      category: selectedCategory,
      sortBy,
      sortOrder,
      ...(searchQuery && { q: searchQuery })
    }).then(res => res.data),
    {
      enabled: !!shopId
    }
  );

  // Загружаем категории
  const { data: categories } = useQuery(
    ['categories', shopId],
    () => productAPI.getCategories(shopId).then(res => res.data),
    {
      enabled: !!shopId
    }
  );

  const products = productsData?.products || [];
  const totalProducts = productsData?.total || 0;

  // Обработка поиска
  const handleSearch = (e) => {
    e.preventDefault();
    hapticFeedback('light');
    
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCategory) params.set('category', selectedCategory);
    
    setSearchParams(params);
  };

  // Обработка выбора категории
  const handleCategorySelect = (category) => {
    hapticFeedback('light');
    setSelectedCategory(category === selectedCategory ? '' : category);
    
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (category !== selectedCategory) params.set('category', category);
    
    setSearchParams(params);
  };

  // Обработка сортировки
  const handleSort = (field) => {
    hapticFeedback('light');
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // Обработка контактов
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

  if (shopLoading) {
    return <LoadingSpinner message="Загружаем магазин..." />;
  }

  if (shopError) {
    return <ErrorMessage message="Магазин не найден" />;
  }

  if (!shop) {
    return <ErrorMessage message="Магазин не найден" />;
  }

  return (
    <div className="shop-page">
      {/* Заголовок магазина */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shop-header"
        style={{
          background: `linear-gradient(135deg, ${shop.settings?.theme?.primaryColor || '#007bff'} 0%, ${shop.settings?.theme?.secondaryColor || '#6c757d'} 100%)`,
          color: 'white',
          padding: '20px 16px',
          borderRadius: '0 0 20px 20px',
          marginBottom: '20px'
        }}
      >
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>
          {shop.name}
        </h1>
        
        {shop.description && (
          <p style={{ opacity: 0.9, marginBottom: '16px' }}>
            {shop.description}
          </p>
        )}

        {/* Контактная информация */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {shop.settings?.contact?.showPhone && shop.phone && (
            <button
              onClick={() => handleContact('phone', shop.phone)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '20px',
                color: 'white',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              <Phone size={16} />
              Позвонить
            </button>
          )}
          
          {shop.settings?.contact?.showTelegram && shop.telegramUsername && (
            <button
              onClick={() => handleContact('telegram', shop.telegramUsername)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '20px',
                color: 'white',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              <MessageCircle size={16} />
              Telegram
            </button>
          )}
          
          {shop.settings?.contact?.showEmail && shop.email && (
            <button
              onClick={() => handleContact('email', shop.email)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '20px',
                color: 'white',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              <Mail size={16} />
              Email
            </button>
          )}
        </div>
      </motion.div>

      <div className="container">
        {/* Поиск и фильтры */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="search-section"
          style={{ marginBottom: '20px' }}
        >
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search 
                size={20} 
                style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--tg-theme-hint-color)'
                }} 
              />
              <input
                type="text"
                placeholder="Поиск товаров..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 12px 12px 44px',
                  border: '1px solid var(--tg-theme-secondary-bg-color)',
                  borderRadius: '12px',
                  backgroundColor: 'var(--tg-theme-bg-color)',
                  color: 'var(--tg-theme-text-color)',
                  fontSize: '16px'
                }}
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              style={{
                padding: '12px',
                border: '1px solid var(--tg-theme-secondary-bg-color)',
                borderRadius: '12px',
                backgroundColor: 'var(--tg-theme-bg-color)',
                color: 'var(--tg-theme-text-color)',
                cursor: 'pointer'
              }}
            >
              <Filter size={20} />
            </button>
          </form>

          {/* Фильтры */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="filters"
              style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '12px'
              }}
            >
              <button
                onClick={() => handleCategorySelect('')}
                style={{
                  padding: '8px 16px',
                  border: '1px solid var(--tg-theme-secondary-bg-color)',
                  borderRadius: '20px',
                  backgroundColor: selectedCategory === '' ? 'var(--tg-theme-button-color)' : 'var(--tg-theme-bg-color)',
                  color: selectedCategory === '' ? 'var(--tg-theme-button-text-color)' : 'var(--tg-theme-text-color)',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Все
              </button>
              
              {categories?.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  style={{
                    padding: '8px 16px',
                    border: '1px solid var(--tg-theme-secondary-bg-color)',
                    borderRadius: '20px',
                    backgroundColor: selectedCategory === category ? 'var(--tg-theme-button-color)' : 'var(--tg-theme-bg-color)',
                    color: selectedCategory === category ? 'var(--tg-theme-button-text-color)' : 'var(--tg-theme-text-color)',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  {category}
                </button>
              ))}
            </motion.div>
          )}

          {/* Сортировка и вид */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => handleSort('sortOrder')}
                style={{
                  padding: '6px 12px',
                  border: '1px solid var(--tg-theme-secondary-bg-color)',
                  borderRadius: '8px',
                  backgroundColor: sortBy === 'sortOrder' ? 'var(--tg-theme-button-color)' : 'var(--tg-theme-bg-color)',
                  color: sortBy === 'sortOrder' ? 'var(--tg-theme-button-text-color)' : 'var(--tg-theme-text-color)',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                По порядку
              </button>
              
              <button
                onClick={() => handleSort('price')}
                style={{
                  padding: '6px 12px',
                  border: '1px solid var(--tg-theme-secondary-bg-color)',
                  borderRadius: '8px',
                  backgroundColor: sortBy === 'price' ? 'var(--tg-theme-button-color)' : 'var(--tg-theme-bg-color)',
                  color: sortBy === 'price' ? 'var(--tg-theme-button-text-color)' : 'var(--tg-theme-text-color)',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                По цене {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '8px',
                  border: '1px solid var(--tg-theme-secondary-bg-color)',
                  borderRadius: '8px',
                  backgroundColor: viewMode === 'grid' ? 'var(--tg-theme-button-color)' : 'var(--tg-theme-bg-color)',
                  color: viewMode === 'grid' ? 'var(--tg-theme-button-text-color)' : 'var(--tg-theme-text-color)',
                  cursor: 'pointer'
                }}
              >
                <Grid size={16} />
              </button>
              
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '8px',
                  border: '1px solid var(--tg-theme-secondary-bg-color)',
                  borderRadius: '8px',
                  backgroundColor: viewMode === 'list' ? 'var(--tg-theme-button-color)' : 'var(--tg-theme-bg-color)',
                  color: viewMode === 'list' ? 'var(--tg-theme-button-text-color)' : 'var(--tg-theme-text-color)',
                  cursor: 'pointer'
                }}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Счетчик товаров */}
        <div style={{ marginBottom: '16px', color: 'var(--tg-theme-hint-color)', fontSize: '14px' }}>
          Найдено товаров: {totalProducts}
        </div>

        {/* Список товаров */}
        {productsLoading ? (
          <LoadingSpinner message="Загружаем товары..." />
        ) : productsError ? (
          <ErrorMessage message="Ошибка загрузки товаров" />
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <ShoppingCart size={48} style={{ color: 'var(--tg-theme-hint-color)', marginBottom: '16px' }} />
            <h3 style={{ marginBottom: '8px' }}>Товары не найдены</h3>
            <p style={{ color: 'var(--tg-theme-hint-color)' }}>
              {searchQuery || selectedCategory 
                ? 'Попробуйте изменить параметры поиска' 
                : 'В этом магазине пока нет товаров'
              }
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="products-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(160px, 1fr))' : '1fr',
              gap: '16px'
            }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard 
                  product={product} 
                  viewMode={viewMode}
                  shopTheme={shop.settings?.theme}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
