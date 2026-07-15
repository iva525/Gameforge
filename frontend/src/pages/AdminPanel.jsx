import React, { useState } from 'react';
import Modal from '../components/Modal';

function AdminPanel() {
  const [games, setGames] = useState([
    {
      id: 1,
      title: 'Snake Game',
      author: 'dev1',
      status: 'pending',
      submittedAt: '2026-07-14',
      thumbnail: 'https://via.placeholder.com/200x150?text=Snake'
    },
    {
      id: 2,
      title: 'Flappy Bird',
      author: 'dev2',
      status: 'pending',
      submittedAt: '2026-07-15',
      thumbnail: 'https://via.placeholder.com/200x150?text=Flappy'
    }
  ]);

  const [selectedGame, setSelectedGame] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);

  const handleApprove = (id) => {
    setGames(games.map(g => g.id === id ? { ...g, status: 'approved' } : g));
    console.log(`✅ Game ${id} approved`);
  };

  const handleReject = (id) => {
    setGames(games.map(g => g.id === id ? { ...g, status: 'rejected' } : g));
    setShowRejectModal(false);
    console.log(`❌ Game ${id} rejected:`, rejectReason);
  };

  const pendingGames = games.filter(g => g.status === 'pending');
  const stats = {
    pending: pendingGames.length,
    approved: games.filter(g => g.status === 'approved').length,
    rejected: games.filter(g => g.status === 'rejected').length
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">👨‍💼 Админ-панель</h1>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-yellow-900 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-2">⏳ На модерации</h3>
          <p className="text-3xl font-bold">{stats.pending}</p>
        </div>
        <div className="bg-green-900 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-2">✅ Одобрено</h3>
          <p className="text-3xl font-bold">{stats.approved}</p>
        </div>
        <div className="bg-red-900 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-2">❌ Отклонено</h3>
          <p className="text-3xl font-bold">{stats.rejected}</p>
        </div>
      </div>

      {/* Список игр на модерации */}
      <h2 className="text-2xl font-bold mb-4">Игры на модерации</h2>
      
      {pendingGames.length === 0 ? (
        <p className="text-gray-400">Нет игр на модерации</p>
      ) : (
        <div className="space-y-4">
          {pendingGames.map(game => (
            <div key={game.id} className="bg-gray-800 rounded-lg p-4 flex gap-4 items-center">
              <img src={game.thumbnail} alt={game.title} className="w-20 h-20 rounded object-cover" />
              
              <div className="flex-1">
                <h3 className="text-lg font-bold">{game.title}</h3>
                <p className="text-gray-400">Автор: {game.author}</p>
                <p className="text-sm text-gray-500">Отправлено: {game.submittedAt}</p>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleApprove(game.id)}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-bold"
                >
                  ✅ Одобрить
                </button>
                <button
                  onClick={() => {
                    setSelectedGame(game.id);
                    setShowRejectModal(true);
                  }}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-bold"
                >
                  ❌ Отклонить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Модальное окно отклонения */}
      {showRejectModal && (
        <Modal
          title="Отклонить игру"
          onClose={() => setShowRejectModal(false)}
          onConfirm={() => handleReject(selectedGame)}
          confirmText="Отклонить"
        >
          <label className="block mb-2">Причина отклонения:</label>
          <textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="Укажите причину отклонения..."
            className="w-full bg-gray-700 text-white px-3 py-2 rounded h-24"
          />
        </Modal>
      )}
    </div>
  );
}

export default AdminPanel;