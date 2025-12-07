import React from 'react';

/**
 * Компонент шапки сайта.
 * Содержит логотип, меню и кнопки входа/регистрации.
 */
const Header = () => {
  return (
    <header>
      <h1>Яндекс</h1>
      <nav>
        <a href="#menu">Меню</a>
        <a href="#login">Войти</a>
      </nav>
    </header>
  );
};

export default Header;
