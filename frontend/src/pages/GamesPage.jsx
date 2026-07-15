import React, { useState } from 'react';
import GameCard from '../components/GameCard';
import LoadingSpinner from '../components/LoadingSpinner';

function GamesPage() {
  const [games] = useState([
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
  ]);

  const [filter, setFilter] = useState('all');

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Каталог игр</h1>

      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          Все
        </button>
        <button
          onClick={() => setFilter('mobile')}
          className={`px-4 py-2 rounded ${filter === 'mobile' ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          Мобильные
        </button>
        <button
          onClick={() => setFilter('desktop')}
          className={`px-4 py-2 rounded ${filter === 'desktop' ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          ПК
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}

export default GamesPage;