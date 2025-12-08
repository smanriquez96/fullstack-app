/**
 * Standardized API Response Types
 */

export interface ApiError {
  message: string
  status: number
  details?: unknown
}

/**
 * Standardized API Response wrapper
 * All API responses follow this structure
 */
export interface ApiResponse<T = unknown> {
  data: T | null
  error: ApiError | null
  success: boolean
  status: number
  latency: number
}

export type BackendType = 'fastapi' | 'express'
