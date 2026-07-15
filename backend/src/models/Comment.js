// Модель комментария
export const Comment = {
  id: 'uuid',
  gameId: 'uuid (foreign key)',
  userId: 'uuid (foreign key)',
  text: 'string',
  rating: 'number (1-5)',
  createdAt: 'timestamp',
  updatedAt: 'timestamp'
};