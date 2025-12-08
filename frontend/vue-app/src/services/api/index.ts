import type { ApiError, ApiResponse } from './types'
export { ApiException } from './errors'

/**
 * Base API Service class
 * Provides standardized response handling and error management
 */
class ApiFetcher {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  /**
   * Standardized request handler
   * Wraps all API calls with consistent error handling and response formatting
   */
  public async request<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${path}`
    const startTime = performance.now()

    const defaultHeaders: HeadersInit = {
      'Content-Type': 'application/json',
    }

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options?.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      const latency = Math.round(performance.now() - startTime)

      // Handle non-JSON responses
      const contentType = response.headers.get('content-type')
      const isJson = contentType?.includes('application/json')

      // Handle HTTP errors
      if (!response.ok) {
        const errorData = isJson ? await response.json().catch(() => ({})) : {}
        const error: ApiError = {
          message:
            errorData.message || errorData.detail || `HTTP error! status: ${response.status}`,
          status: response.status,
          details: errorData,
        }
        return {
          data: null,
          error,
          success: false,
          status: response.status,
          latency,
        }
      }

      // Handle empty responses (204 No Content)
      if (response.status === 204 || response.headers.get('content-length') === '0') {
        return {
          data: null as T,
          error: null,
          success: true,
          status: response.status,
          latency,
        }
      }

      // Parse successful response
      const data = isJson ? await response.json() : await response.text()
      return {
        data: data as T,
        error: null,
        success: true,
        status: response.status,
        latency,
      }
    } catch (error) {
      const latency = Math.round(performance.now() - startTime)
      // Handle network errors or other fetch failures
      // Using 500 to indicate a server/network error when no HTTP response is received
      const apiError: ApiError = {
        message: error instanceof Error ? error.message : 'Network error occurred',
        status: 500,
        details: error,
      }
      return {
        data: null,
        error: apiError,
        success: false,
        status: 500,
        latency,
      }
    }
  }

  /**
   * GET request
   */
  async get<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'GET',
    })
  }

  /**
   * POST request
   */
  async post<T>(
    path: string,
    data?: Record<string, unknown>,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  /**
   * PUT request
   */
  async put<T>(
    path: string,
    data?: Record<string, unknown>,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  /**
   * PATCH request
   */
  async patch<T>(
    path: string,
    data?: Record<string, unknown>,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  /**
   * DELETE request
   */
  async delete<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(path, {
      ...options,
      method: 'DELETE',
    })
  }
}

export default ApiFetcher
