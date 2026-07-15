import React from 'react';
import { Link } from 'react-router-dom';
import GameCard from '../components/GameCard';

function HomePage() {
  const featuredGames = [
    {
      id: 1,
      title: 'Snake Game',
      description: 'Классическая игра змейка',
      thumbnail: 'https://via.placeholder.com/300x200?text=Snake',
      rating: 4.5
    },
    {
      id: 2,
      title: 'Flappy Bird',
      description: 'Игра про птичку',
      thumbnail: 'https://via.placeholder.com/300x200?text=Flappy',
      rating: 4.2
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">🎮 Gameforge</h1>
        <p className="text-xl text-gray-400 mb-6">Платформа для разработки и публикации игр на Lua</p>
        
        <Link to="/editor" className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-bold text-lg">
          Начать разработку
        </Link>
      </div>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">⭐ Популярные игры</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGames.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      <section className="bg-gray-800 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">Почему Gameforge?</h2>
        <ul className="space-y-3 text-gray-300">
          <li>✅ Встроенный редактор Lua кода</li>
          <li>✅ Поддержка всех устройств (телефон, планшет, ПК, TV)</li>
          <li>✅ Система модерации и одобрения</li>
          <li>✅ Сообщество разработчиков</li>
        </ul>
      </section>
    </div>
  );
}

export default HomePage;