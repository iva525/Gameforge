// Модель уведомления
export const Notification = {
  id: 'uuid',
  userId: 'uuid (foreign key)',
  type: 'game_approved | game_rejected | new_comment | game_published',
  title: 'string',
  message: 'string',
  gameId: 'uuid (optional)',
  read: 'boolean',
  createdAt: 'timestamp'
};