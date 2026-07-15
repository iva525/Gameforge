import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

function GameDetailPage() {
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(5);

  const game = {
    id,
    title: 'Snake Game',
    description: 'Классическая игра змейка на Lua',
    author: 'Developer123',
    rating: 4.5,
    downloads: 1250,
    tags: ['puzzle', 'lua', 'mobile'],
    platform: 'web',
    version: '1.0.0',
    publishedAt: '2026-01-15',
    code: '-- Lua code here'
  };

  const handleCommentSubmit = () => {
    if (newComment.trim()) {
      setComments([...comments, { author: 'You', text: newComment, rating }]);
      setNewComment('');
    }
  };

  return (
    <div>
      <div className="bg-gray-800 rounded-lg p-8 mb-8">
        <h1 className="text-4xl font-bold mb-2">{game.title}</h1>
        <p className="text-gray-400 mb-4">Автор: <strong>{game.author}</strong></p>
        
        <div className="flex gap-4 mb-6">
          <span className="text-yellow-400">⭐ {game.rating} ({game.downloads} загрузок)</span>
          <span className="text-blue-400">📱 {game.platform}</span>
          <span className="text-green-400">v{game.version}</span>
        </div>
        
        <p className="text-gray-300 mb-4">{game.description}</p>
        
        <div className="flex gap-2 mb-6">
          {game.tags.map(tag => (
            <span key={tag} className="bg-blue-700 px-3 py-1 rounded text-sm">{tag}</span>
          ))}
        </div>
        
        <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded font-bold text-lg">▶ Играть</button>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Комментарии ({comments.length})</h2>
        
        <div className="mb-6">
          <label className="block mb-2">Оценка:</label>
          <select value={rating} onChange={(e) => setRating(e.target.value)} className="bg-gray-700 px-3 py-2 rounded w-full mb-2">
            <option value="1">1 ⭐</option>
            <option value="2">2 ⭐⭐</option>
            <option value="3">3 ⭐⭐⭐</option>
            <option value="4">4 ⭐⭐⭐⭐</option>
            <option value="5">5 ⭐⭐⭐⭐⭐</option>
          </select>
          
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Оставить комментарий..."
            className="w-full bg-gray-700 text-white px-3 py-2 rounded mb-2 h-20"
          />
          <button onClick={handleCommentSubmit} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">
            Отправить
          </button>
        </div>
        
        <div className="space-y-4">
          {comments.map((comment, idx) => (
            <div key={idx} className="bg-gray-700 p-4 rounded">
              <strong>{comment.author}</strong> - {comment.rating} ⭐
              <p className="mt-2">{comment.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GameDetailPage;