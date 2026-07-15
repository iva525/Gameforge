// Модель пользователя
export const User = {
  id: 'uuid',
  username: 'string',
  email: 'string',
  password: 'string (hashed)',
  avatar: 'string (url)',
  bio: 'string',
  role: 'user | admin | moderator',
  createdAt: 'timestamp',
  updatedAt: 'timestamp'
};