import ApiFetcher from '@/services/api'
import type { ApiResponse } from '@/services/api/types'
import type { BackendStatusResponse } from '@/services/service'
import type { Service } from '@/services/serviceRegistry/types'
import { onUnmounted, ref } from 'vue'

export type ServiceStatus = 'online' | 'offline'

/**
 * History entry for service status calls
 */
export interface ServiceStatusHistoryEntry {
  timestamp: number
  response: ApiResponse<BackendStatusResponse>
  service: Service
  status: ServiceStatus
}

/**
 * Composable for managing service status with polling and history tracking
 * Polls a specific service's health endpoint and maintains a history of 20 entries
 *
 * Example usage:
 * ```vue
 * <script setup>
 * import { useServiceStatus } from '@/composables/useServiceStatus'
 * import type { Service } from '@/services/serviceRegistry/types'
 *
 * const service: Service = {
 *   name: 'fastapi',
 *   base_url: 'http://localhost:8000',
 *   health_check_path: '/health',
 *   status: 'online'
 * }
 *
 * const {
 *   serviceStatus,
 *   isLoading,
 *   error,
 *   history,
 *   lastUpdated,
 *   isPolling,
 *   startPolling,
 *   stopPolling,
 *   togglePolling,
 *   fetchStatus,
 *   clearHistory,
 *   reset
 * } = useServiceStatus(service, { interval: 5000, autoStart: true })
 *
 * onUnmounted(() => {
 *   stopPolling()
 * })
 * </script>
 * ```
 */
export function useServiceStatus(
  service: Service,
  options?: {
    interval?: number // Polling interval in milliseconds (default: 5000)
    autoStart?: boolean // Automatically start polling on mount (default: false)
    historySize?: number // Maximum history entries (default: 20)
  },
) {
  const interval = options?.interval ?? 5000
  const autoStart = options?.autoStart ?? false
  const historySize = options?.historySize ?? 20

  // Create API fetcher for this service's base URL
  const apiFetcher = new ApiFetcher(service.base_url)

  // State
  const serviceStatus = ref<ServiceStatus | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const history = ref<ServiceStatusHistoryEntry[]>([])
  const lastUpdated = ref<number | null>(null)
  const isPolling = ref(false)

  // Polling interval reference
  let pollingInterval: ReturnType<typeof setInterval> | null = null

  /**
   * Add response to history, maintaining max size
   */
  function addToHistory(response: ApiResponse<BackendStatusResponse>, status: ServiceStatus) {
    const entry: ServiceStatusHistoryEntry = {
      timestamp: Date.now(),
      response,
      service,
      status,
    }

    history.value = [entry, ...history.value].slice(0, historySize)
  }

  /**
   * Fetch status for the service
   */
  async function fetchStatus() {
    isLoading.value = true
    error.value = null

    try {
      const response = await apiFetcher.request<BackendStatusResponse>(service.health_check_path, {
        method: service.method,
      })
      // Determine status based on response
      const status: ServiceStatus = response.success && response.status < 400 ? 'online' : 'offline'

      serviceStatus.value = status

      lastUpdated.value = Date.now()

      // Add to history
      addToHistory(response, status)

      if (!response.success && response.error) {
        error.value = response.error.message
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      error.value = errorMessage

      // Add error to history
      const errorResponse: ApiResponse<BackendStatusResponse> = {
        data: null,
        error: {
          message: errorMessage,
          status: 500,
        },
        success: false,
        status: 500,
        latency: 0,
      }
      addToHistory(errorResponse, 'offline')

      serviceStatus.value = 'offline'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Start polling the service
   */
  function startPolling() {
    if (isPolling.value) {
      return // Already polling
    }

    isPolling.value = true

    // Fetch immediately
    fetchStatus()

    // Then poll at interval
    pollingInterval = setInterval(() => {
      fetchStatus()
    }, interval)
  }

  /**
   * Stop polling
   */
  function stopPolling() {
    if (pollingInterval) {
      clearInterval(pollingInterval)
      pollingInterval = null
    }
    isPolling.value = false
  }

  /**
   * Toggle polling on/off
   */
  function togglePolling() {
    if (isPolling.value) {
      stopPolling()
    } else {
      startPolling()
    }
  }

  /**
   * Clear history
   */
  function clearHistory() {
    history.value = []
  }

  /**
   * Reset all state
   */
  function reset() {
    stopPolling()
    serviceStatus.value = null
    isLoading.value = false
    error.value = null
    history.value = []
    lastUpdated.value = null
  }

  // Auto-start polling if requested
  if (autoStart) {
    startPolling()
  }

  // Cleanup on unmount
  onUnmounted(() => {
    stopPolling()
  })

  return {
    // State
    serviceStatus,
    isLoading,
    error,
    history,
    lastUpdated,
    isPolling,

    // Actions
    fetchStatus,
    startPolling,
    stopPolling,
    togglePolling,
    clearHistory,
    reset,
  }
}
