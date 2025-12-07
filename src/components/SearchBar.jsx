import React from 'react';

/**
 * Компонент поисковой строки.
 * Отображает поле ввода и кнопку поиска.
 */
const SearchBar = () => {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Поиск в Яндексе" />
      <button>Найти</button>
    </div>
  );
};

export default SearchBar;
