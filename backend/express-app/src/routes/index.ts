import { healthController } from '../controllers';
import { createHealthRouter } from './health';

export const healthRouter = createHealthRouter(healthController);
