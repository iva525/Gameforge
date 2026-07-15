import React from 'react';

function GameCard({ game }) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition">
      <img src={game.thumbnail} alt={game.title} className="w-full h-40 object-cover" />
      
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2">{game.title}</h3>
        <p className="text-gray-400 text-sm mb-3">{game.description}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-yellow-400">⭐ {game.rating?.toFixed(1) || 'N/A'}</span>
          <button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm">
            Играть
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameCard;