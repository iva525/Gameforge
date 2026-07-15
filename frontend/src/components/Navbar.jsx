import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="bg-gray-800 shadow sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">🎮 Gameforge</Link>
        
        <div className="hidden md:flex gap-6">
          <Link to="/games" className="hover:text-blue-400">Игры</Link>
          <Link to="/editor" className="hover:text-blue-400">Редактор</Link>
          <Link to="/admin" className="hover:text-blue-400">Админ</Link>
          <Link to="/profile" className="hover:text-blue-400">Профиль</Link>
        </div>

        <div className="md:hidden">
          <button className="text-xl">☰</button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;