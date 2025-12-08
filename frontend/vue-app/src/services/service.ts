import type ApiFetcher from './api'
import type { ApiResponse } from './api/types'

export interface BackendStatusResponse {
  status: string
}

abstract class BaseService {
  protected apiFetcher: ApiFetcher

  constructor(apiFetcher: ApiFetcher) {
    this.apiFetcher = apiFetcher
  }

  abstract getBackendStatus(): Promise<ApiResponse<BackendStatusResponse>>
}

export default BaseService
