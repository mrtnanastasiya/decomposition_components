import React from 'react';

/**
 * Компонент подвала страницы.
 * Содержит копирайт, ссылки на политику конфиденциальности и др.
 */
const Footer = () => {
  return (
    <footer>
      <p>&copy; 2025 Яндекс. Все права защищены.</p>
      <nav>
        <a href="#privacy">Конфиденциальность</a>
        <a href="#terms">Условия использования</a>
      </nav>
    </footer>
  );
};

export default Footer;
