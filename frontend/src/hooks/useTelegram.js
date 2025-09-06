import { useState, useEffect } from 'react';

export const useTelegram = () => {
  const [tg, setTg] = useState(null);
  const [user, setUser] = useState(null);
  const [initData, setInitData] = useState(null);

  useEffect(() => {
    // Проверяем, что мы в Telegram WebApp
    if (window.Telegram?.WebApp) {
      const tgApp = window.Telegram.WebApp;
      setTg(tgApp);
      setUser(tgApp.initDataUnsafe?.user || null);
      setInitData(tgApp.initData || null);
      
      // Настраиваем тему
      tgApp.ready();
      tgApp.expand();
      
      // Применяем тему Telegram
      document.documentElement.style.setProperty('--tg-theme-bg-color', tgApp.themeParams.bg_color || '#ffffff');
      document.documentElement.style.setProperty('--tg-theme-text-color', tgApp.themeParams.text_color || '#000000');
      document.documentElement.style.setProperty('--tg-theme-hint-color', tgApp.themeParams.hint_color || '#999999');
      document.documentElement.style.setProperty('--tg-theme-link-color', tgApp.themeParams.link_color || '#2481cc');
      document.documentElement.style.setProperty('--tg-theme-button-color', tgApp.themeParams.button_color || '#2481cc');
      document.documentElement.style.setProperty('--tg-theme-button-text-color', tgApp.themeParams.button_text_color || '#ffffff');
      document.documentElement.style.setProperty('--tg-theme-secondary-bg-color', tgApp.themeParams.secondary_bg_color || '#f1f1f1');
    }
  }, []);

  const close = () => {
    if (tg) {
      tg.close();
    }
  };

  const showAlert = (message) => {
    if (tg) {
      tg.showAlert(message);
    } else {
      alert(message);
    }
  };

  const showConfirm = (message, callback) => {
    if (tg) {
      tg.showConfirm(message, callback);
    } else {
      const result = confirm(message);
      callback(result);
    }
  };

  const showPopup = (params, callback) => {
    if (tg) {
      tg.showPopup(params, callback);
    }
  };

  const hapticFeedback = (type = 'medium') => {
    if (tg?.HapticFeedback) {
      switch (type) {
        case 'light':
          tg.HapticFeedback.impactOccurred('light');
          break;
        case 'medium':
          tg.HapticFeedback.impactOccurred('medium');
          break;
        case 'heavy':
          tg.HapticFeedback.impactOccurred('heavy');
          break;
        case 'success':
          tg.HapticFeedback.notificationOccurred('success');
          break;
        case 'error':
          tg.HapticFeedback.notificationOccurred('error');
          break;
        case 'warning':
          tg.HapticFeedback.notificationOccurred('warning');
          break;
        default:
          tg.HapticFeedback.impactOccurred('medium');
      }
    }
  };

  const showMainButton = (text, callback) => {
    if (tg) {
      tg.MainButton.setText(text);
      tg.MainButton.show();
      tg.MainButton.onClick(callback);
    }
  };

  const hideMainButton = () => {
    if (tg) {
      tg.MainButton.hide();
    }
  };

  const showBackButton = (callback) => {
    if (tg) {
      tg.BackButton.show();
      if (callback) {
        tg.BackButton.onClick(callback);
      }
    }
  };

  const hideBackButton = () => {
    if (tg) {
      tg.BackButton.hide();
    }
  };

  return {
    tg,
    user,
    initData,
    close,
    showAlert,
    showConfirm,
    showPopup,
    hapticFeedback,
    showMainButton,
    hideMainButton,
    showBackButton,
    hideBackButton
  };
};
