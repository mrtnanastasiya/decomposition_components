import React from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import NewsList from './components/NewsList';
import TVprogramsList from './components/TVprogramsList';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import './App.css';

/**
 * Основной компонент приложения.
 * Собирает все части интерфейса в единую структуру главной страницы.
 */
const App = () => {
  return (
    <div className="app">
      <Header />
      <SearchBar />
      <div className="main-content">
        <Sidebar />
        <NewsList />
        <TVprogramsList />
      </div>
      <Footer />
    </div>
  );
};

export default App;