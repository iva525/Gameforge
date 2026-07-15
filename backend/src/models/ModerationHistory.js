// Модель истории модерации
export const ModerationHistory = {
  id: 'uuid',
  gameId: 'uuid (foreign key)',
  moderatorId: 'uuid (foreign key)',
  action: 'approved | rejected',
  reason: 'string (optional)',
  comment: 'string (optional)',
  createdAt: 'timestamp'
};