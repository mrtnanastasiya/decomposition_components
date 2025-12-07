import React from 'react';
import NewsItem from './NewsItem';

/**
 * Компонент списка новостей.
 * Отрисовывает несколько NewsItem на основе переданного массива данных.
 * @param {Object} props
 * @param {Array} props.items - Массив объектов с полями icon, text, link
 */
const NewsList = ({ items }) => {
  return (
    <div className="news-list">
      <h2>Новости</h2>
      {items.map((item, index) => (
        <NewsItem
          key={index}
          icon={item.icon}
          text={item.text}
          link={item.link}
        />
      ))}
    </div>
  );
};

// Демо-данные для отображения
const demoNews = [
  {
    icon: 'https://via.placeholder.com/40',
    text: 'Первая новость дня',
    link: '#news1',
  },
  {
    icon: 'https://via.placeholder.com/40',
    text: 'Вторая новость дня',
    link: '#news2',
  },
];

const DefaultNewsList = () => <NewsList items={demoNews} />;

export default DefaultNewsList;
