import type { Service } from './types'

const FASTAPI_SERVICEBASE_URL = import.meta.env.PROD
  ? import.meta.env.VITE_FASTAPI_PROD_URL || 'https://your-production-fastapi-url.com'
  : import.meta.env.VITE_FASTAPI_DEV_URL || 'http://localhost:8000'

const EXPRESS_SERVICEBASE_URL = import.meta.env.PROD
  ? import.meta.env.VITE_EXPRESS_PROD_URL || 'https://your-production-express-url.com'
  : import.meta.env.VITE_EXPRESS_DEV_URL || 'http://localhost:3001'

export const SERVICES: Service[] = [
  {
    name: 'fastapi-service',
    base_url: FASTAPI_SERVICEBASE_URL,
    health_check_path: '/health',
    method: 'GET',
    status: 'online',
  },
  {
    name: 'express-service',
    base_url: EXPRESS_SERVICEBASE_URL,
    health_check_path: '/health',
    method: 'GET',
    status: 'online',
  },
]

export const SERVICE_REGISTRY_BASE_URL = import.meta.env.PROD
  ? import.meta.env.VITE_SERVICE_REGISTRY_PROD_URL ||
    'https://your-production-service-registry-url.com'
  : import.meta.env.VITE_SERVICE_REGISTRY_DEV_URL || 'http://localhost:3002'
