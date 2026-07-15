import express from 'express';
const router = express.Router();

// POST /api/auth/register - Регистрация
router.post('/register', (req, res) => {
  res.json({ message: 'Register endpoint' });
});

// POST /api/auth/login - Вход
router.post('/login', (req, res) => {
  res.json({ message: 'Login endpoint' });
});

// POST /api/auth/logout - Выход
router.post('/logout', (req, res) => {
  res.json({ message: 'Logout endpoint' });
});

export default router;