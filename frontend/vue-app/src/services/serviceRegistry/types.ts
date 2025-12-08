export interface GetServicesResponse {
  services: Service[]
}

export interface Service {
  name: string
  base_url: string
  health_check_path: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS' | 'HEAD'
  status: 'online' | 'offline'
}
