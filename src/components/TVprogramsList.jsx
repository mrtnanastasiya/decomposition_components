import React from 'react';
import TVprogramItem from './TVprogramItem';

/**
 * Компонент списка телевизионных программ.
 * Отрисовывает несколько TVprogramItem на основе переданного массива данных.
 * @param {Object} props
 * @param {Array} props.items - Массив объектов с полями time, text, link
 */
const TVprogramsList = ({ items }) => {
  return (
    <div className="programs-list">
      <h2>Телепрограмма</h2>
      {items.map((item, index) => (
        <TVprogramItem
          key={index}
          time={item.time}
          text={item.text}
          link={item.link}
        />
      ))}
    </div>
  );
};

// Демо-данные для отображения
const demoPrograms = [
  {
    time: '12:00',
    text: 'Первая программа',
    link: '#program1',
  },
  {
    time: '12:15',
    text: 'Первая программа',
    link: '#program2',
  },
];

const DefaultProgramsList = () => <TVprogramsList items={demoPrograms} />;

export default DefaultProgramsList;
