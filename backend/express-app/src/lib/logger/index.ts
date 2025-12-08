import type { Logger, LoggerOptions } from 'pino';
import pino from 'pino';

// Determine log level based on environment
const logLevel =
  process.env['LOG_LEVEL'] ?? (process.env['NODE_ENV'] === 'production' ? 'info' : 'debug');

// Base logger configuration
const loggerConfig: LoggerOptions = {
  level: logLevel,
  timestamp: pino.stdTimeFunctions.isoTime,
};

// In development, use pretty printing
if (process.env['NODE_ENV'] !== 'production') {
  loggerConfig.transport = {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'HH:MM:ss Z',
      ignore: 'pid,hostname',
    },
  };
}

// Create the logger
export const logger: Logger = pino(loggerConfig) as Logger;

export default logger;
