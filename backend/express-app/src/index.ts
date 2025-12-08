import dotenv from 'dotenv';
import { app } from './app';
import { logger } from './lib/logger';

dotenv.config();

const PORT = process.env['PORT'] ?? 3000;

const server = app.listen(PORT, () => {
  logger.info(`🚀 Server is running on port ${PORT}`);
  logger.info(`📍 Environment: ${process.env['NODE_ENV'] ?? 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', (): void => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
  });
});

process.on('SIGINT', (): void => {
  logger.info('SIGINT signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    throw new Error('HTTP server closed');
  });
});
