import serviceRegistryService from '@/services/serviceRegistry'
import type { Service } from '@/services/serviceRegistry/types'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useServiceRegistryStore = defineStore('serviceRegistry', () => {
  const services = ref<Service[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const hasFetched = ref(false)

  /**
   * Fetches the list of services from the service registry API.
   * Sets loading and error states appropriately.
   * Can be called multiple times safely (won't refetch if already loading).
   */
  const fetchServices = async (force = false) => {
    // Don't fetch if already loading or already fetched (unless forced)
    if (isLoading.value || (hasFetched.value && !force)) {
      return
    }

    isLoading.value = true
    error.value = null
    try {
      const response = await serviceRegistryService.getServices()
      if (response.success) {
        services.value = response.data?.services || []
        hasFetched.value = true
      } else {
        services.value = []
        error.value = response.error?.message || 'Failed to fetch services'
      }
    } catch (err) {
      services.value = []
      error.value = err instanceof Error ? err.message : 'Unexpected error occurred'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Ensures services are fetched. Auto-fetches on first access if not already fetched.
   * This allows components to access services without manually calling fetchServices.
   */
  const ensureServices = async () => {
    if (!hasFetched.value && !isLoading.value) {
      await fetchServices()
    }
  }

  return { services, isLoading, error, fetchServices, ensureServices }
})
