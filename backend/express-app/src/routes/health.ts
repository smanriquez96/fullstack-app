import { Router, type Request, type Response } from 'express';
import type { HealthResponse } from '../controllers/types/health';

type HealthController = () => Promise<HealthResponse>;

export const createHealthRouter = (healthController: HealthController): Router => {
  const healthRouter = Router();

  healthRouter.get('/', async (_req: Request, res: Response): Promise<void> => {
    const response = await healthController();
    res.json(response);
  });

  return healthRouter;
};
