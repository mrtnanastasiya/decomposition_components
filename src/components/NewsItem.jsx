import React from 'react';

/**
 * Компонент отдельной новости в списке.
 * Принимает иконку, текст и ссылку через props.
 * @param {Object} props
 * @param {string} props.icon - URL иконки новости
 * @param {string} props.text - Текст новости
 * @param {string} props.link - Ссылка на полную новость
 */
const NewsItem = ({ icon, text, link }) => {
  return (
    <div className="news-item">
      <div className="news-icon" style={{ backgroundImage: `url(${icon})` }}></div>
      <a href={link} className="news-link">
        {text}
      </a>
    </div>
  );
};

export default NewsItem;
