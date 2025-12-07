import React from 'react';

/**
 * Компонент боковой панели.
 * Содержит быстрые ссылки, погоду, пробки и другие виджеты.
 */
const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h3>Быстрые ссылки</h3>
      <ul>
        <li><a href="#mail">Почта</a></li>
        <li><a href="#maps">Карты</a></li>
        <li><a href="#music">Музыка</a></li>
      </ul>
      <div className="widget">
        <h4>Погода</h4>
        <p>+18°C, облачно</p>
      </div>
    </aside>
  );
};

export default Sidebar;
