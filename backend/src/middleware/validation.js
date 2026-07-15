// Валидация данных игры
export const validateGame = (req, res, next) => {
  const { title, description, code } = req.body;
  
  if (!title || title.length < 3) {
    return res.status(400).json({ error: 'Title is required and must be at least 3 characters' });
  }
  
  if (!code) {
    return res.status(400).json({ error: 'Code is required' });
  }
  
  next();
};

// Валидация регистрации
export const validateRegister = (req, res, next) => {
  const { email, password, username } = req.body;
  
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' });
  }
  
  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  
  if (!username || username.length < 3) {
    return res.status(400).json({ error: 'Username must be at least 3 characters' });
  }
  
  next();
};