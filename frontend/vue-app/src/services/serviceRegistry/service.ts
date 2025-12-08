import ApiFetcher from '../api'
import type { ApiResponse } from '../api/types'
import type { BackendStatusResponse } from '../service'
import BaseService from '../service'
import { SERVICES } from './constants'
import type { GetServicesResponse } from './types'

class ServiceRegistryService extends BaseService {
  constructor(apiFetcher: ApiFetcher) {
    super(apiFetcher)
  }

  async getBackendStatus(): Promise<ApiResponse<BackendStatusResponse>> {
    return this.apiFetcher.get<BackendStatusResponse>('/health')
  }

  async getServices(): Promise<ApiResponse<GetServicesResponse>> {
    //return this.apiFetcher.get<GetServicesResponse>('/services')
    return Promise.resolve({
      data: { services: SERVICES },
      error: null,
      success: true,
      status: 200,
    } as ApiResponse<GetServicesResponse>)
  }
}

export default ServiceRegistryService
