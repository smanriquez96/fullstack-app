import type { ApiResponse } from '@/services/api/types'
import { ref, type Ref } from 'vue'

/**
 * Generic composable for handling API calls
 * Provides a reusable pattern for loading states, data, and errors
 */
export function useApi<T>() {
  const data: Ref<T | null> = ref(null)
  const isLoading = ref(false)
  const error: Ref<string | null> = ref(null)

  /**
   * Execute an API call and handle the standardized response
   */
  async function execute(apiCall: Promise<ApiResponse<T>>) {
    isLoading.value = true
    error.value = null

    const response = await apiCall

    if (response.success && response.data !== null) {
      data.value = response.data
      error.value = null
    } else {
      data.value = null
      error.value = response.error?.message || 'An error occurred'
    }

    isLoading.value = false
  }

  /**
   * Reset all state
   */
  function reset() {
    data.value = null
    isLoading.value = false
    error.value = null
  }

  return {
    data,
    isLoading,
    error,
    execute,
    reset,
  }
}
