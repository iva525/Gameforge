import express from 'express';
const router = express.Router();

// GET /api/admin/games/pending - Игры на модерации
router.get('/games/pending', (req, res) => {
  res.json({ games: [] });
});

// POST /api/admin/games/:id/approve - Одобрить
router.post('/games/:id/approve', (req, res) => {
  res.json({ message: 'Game approved' });
});

// POST /api/admin/games/:id/reject - Отклонить
router.post('/games/:id/reject', (req, res) => {
  res.json({ message: 'Game rejected' });
});

// GET /api/admin/stats - Статистика
router.get('/stats', (req, res) => {
  res.json({ stats: {} });
});

export default router;