// Конфигурация БД
export const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'gameforge',
  password: process.env.DB_PASSWORD || 'gameforge123',
  database: process.env.DB_NAME || 'gameforge'
};