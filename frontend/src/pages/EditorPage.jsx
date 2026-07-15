import React, { useState } from 'react';
import CodeEditor from '../components/CodeEditor';

function EditorPage() {
  const [gameTitle, setGameTitle] = useState('');
  const [gameDescription, setGameDescription] = useState('');
  const [code, setCode] = useState('-- Write your Lua code here\n-- Example:\nprint("Hello Gameforge!")\n');
  const [platform, setPlatform] = useState('web');
  const [showPreview, setShowPreview] = useState(false);

  const handlePublish = () => {
    if (!gameTitle || !code) {
      alert('Заполните название и код игры');
      return;
    }
    console.log({ gameTitle, gameDescription, code, platform });
    alert('Игра отправлена на модерацию! ✅');
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">✏️ Редактор игр</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Настройки */}
        <div className="lg:col-span-1 bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Параметры</h2>
          
          <div className="mb-4">
            <label className="block mb-2 font-bold">Название:</label>
            <input
              type="text"
              value={gameTitle}
              onChange={(e) => setGameTitle(e.target.value)}
              placeholder="Введите название игры"
              className="w-full bg-gray-700 text-white px-3 py-2 rounded"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-bold">Описание:</label>
            <textarea
              value={gameDescription}
              onChange={(e) => setGameDescription(e.target.value)}
              placeholder="Описание игры"
              className="w-full bg-gray-700 text-white px-3 py-2 rounded h-20"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-bold">Платформа:</label>
            <select value={platform} onChange={(e) => setPlatform(e.target.value)} className="w-full bg-gray-700 text-white px-3 py-2 rounded">
              <option value="web">Веб</option>
              <option value="mobile">Мобильная</option>
              <option value="desktop">ПК</option>
              <option value="tv">TV</option>
            </select>
          </div>

          <button onClick={() => setShowPreview(!showPreview)} className="w-full bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded mb-3">
            👁️ {showPreview ? 'Скрыть' : 'Показать'} превью
          </button>

          <button onClick={handlePublish} className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-bold">
            📤 Опубликовать
          </button>
        </div>

        {/* Редактор кода */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Код (Lua)</h2>
          <CodeEditor initialCode={code} onChange={setCode} />
        </div>
      </div>

      {/* Превью */}
      {showPreview && (
        <div className="mt-8 bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">📺 Превью</h2>
          <div className="bg-black rounded p-4 h-96 flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">{gameTitle || 'Игра'}</h3>
              <p className="text-gray-400">Консоль игры будет отображаться здесь</p>
              <div className="mt-4 text-sm text-gray-400">
                <p>Вывод: Hello Gameforge!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EditorPage;