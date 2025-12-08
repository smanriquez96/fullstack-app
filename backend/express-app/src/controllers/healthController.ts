import type { HealthResponse } from './types/health';

type HealthController = () => Promise<HealthResponse>;

const createHealthController = (): HealthController => {
  const healthController = (): Promise<HealthResponse> => {
    return Promise.resolve({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  };
  return healthController;
};

export default createHealthController;
