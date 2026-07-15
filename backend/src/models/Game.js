// Модель игры
export const Game = {
  id: 'uuid',
  title: 'string',
  description: 'string',
  code: 'string (lua code)',
  thumbnail: 'string (image url)',
  authorId: 'uuid (foreign key)',
  status: 'draft | pending | approved | rejected',
  rating: 'number (0-5)',
  ratingCount: 'number',
  downloads: 'number',
  tags: 'string[]',
  platform: 'web | mobile | desktop | tv',
  version: 'string',
  createdAt: 'timestamp',
  updatedAt: 'timestamp',
  publishedAt: 'timestamp'
};