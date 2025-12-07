import React from 'react';

/**
 * Компонент отдельной телевизионной программы в списке.
 * Принимает иконку, текст и ссылку через props.
 * @param {Object} props
 * @param {string} props.time - Время показа телевизионной программы
 * @param {string} props.text - Текст программы
 * @param {string} props.link - Ссылка на программу
 */
const TVprogramItem = ({ time, text, link }) => {
  return (
    <div className="program-item">
      <div className="time-program" ></div>
      {time}
      <a href={link} className="program-link">
        {text}
      </a>
    </div>
  );
};

export default TVprogramItem;
