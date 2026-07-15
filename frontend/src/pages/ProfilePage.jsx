import React, { useState } from 'react';

function ProfilePage() {
  const [user] = useState({
    username: 'Developer123',
    email: 'dev@example.com',
    bio: 'Разработчик игр на Lua',
    avatar: 'https://via.placeholder.com/200?text=Avatar',
    games: 3,
    followers: 42,
    following: 15
  });

  const [myGames] = useState([
    { id: 1, title: 'Snake Game', status: 'approved', rating: 4.5 },
    { id: 2, title: 'Flappy Bird', status: 'draft', rating: 0 }
  ]);

  return (
    <div>
      <div className="bg-gray-800 rounded-lg p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          <img src={user.avatar} alt={user.username} className="w-32 h-32 rounded-full" />
          
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{user.username}</h1>
            <p className="text-gray-400 mb-2">{user.email}</p>
            <p className="text-gray-300 mb-4">{user.bio}</p>
            
            <div className="flex gap-6 mb-4">
              <div><strong className="text-xl">{user.games}</strong> <span className="text-gray-400">игр</span></div>
              <div><strong className="text-xl">{user.followers}</strong> <span className="text-gray-400">подписчиков</span></div>
              <div><strong className="text-xl">{user.following}</strong> <span className="text-gray-400">подписок</span></div>
            </div>
            
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded font-bold">✏️ Редактировать профиль</button>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">Мои игры</h2>
      
      <div className="space-y-4">
        {myGames.map(game => (
          <div key={game.id} className="bg-gray-800 rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold">{game.title}</h3>
              <p className="text-gray-400">
                Статус: <span className={game.status === 'approved' ? 'text-green-400' : 'text-yellow-400'}>
                  {game.status === 'approved' ? '✅ Одобрено' : '⏳ Черновик'}
                </span>
              </p>
            </div>
            <div className="flex gap-2">
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">✏️ Редактировать</button>
              <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded">🗑️ Удалить</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfilePage;