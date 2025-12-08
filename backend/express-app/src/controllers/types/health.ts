export interface HealthResponse {
  status: 'ok' | 'error' | 'warning';
  timestamp: string;
  uptime: number;
}
