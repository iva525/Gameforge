import express from 'express';
const router = express.Router();

// GET /api/games - Все игры
router.get('/', (req, res) => {
  res.json({ games: [] });
});

// GET /api/games/:id - Получить игру
router.get('/:id', (req, res) => {
  res.json({ game: { id: req.params.id } });
});

// POST /api/games - Создать игру
router.post('/', (req, res) => {
  res.json({ message: 'Game created' });
});

// PUT /api/games/:id - Обновить игру
router.put('/:id', (req, res) => {
  res.json({ message: 'Game updated' });
});

// DELETE /api/games/:id - Удалить игру
router.delete('/:id', (req, res) => {
  res.json({ message: 'Game deleted' });
});

export default router;