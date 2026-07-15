import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <header className="bg-gray-800 shadow">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold">🎮 Gameforge</h1>
          </nav>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function HomePage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Добро пожаловать в Gameforge!</h2>
      <p className="text-gray-300">Платформа для разработки и публикации игр на Lua</p>
    </div>
  );
}

export default App;