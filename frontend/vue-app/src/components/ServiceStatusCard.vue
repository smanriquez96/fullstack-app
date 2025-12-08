<script setup lang="ts">
import type { Service } from '@/services/serviceRegistry/types'
import { onMounted, onUnmounted, ref, computed } from 'vue'
import { useServiceStatus } from '@/composables/useServiceStatus'
import ServiceStatusHistory from '@/components/ServiceStatusHistory.vue'

const props = defineProps<{
  service: Service
}>()

const { serviceStatus, startPolling, stopPolling, history } = useServiceStatus(props.service)

const showMoreDetails = ref(false)

const successRate = computed(() => {
  const historyValue = history.value
  if (historyValue.length === 0) return 0
  const rate =
    historyValue.filter((entry) => entry.status === 'online').length / historyValue.length
  return Math.round(rate * 100)
})

const averageLatency = computed(() => {
  const historyValue = history.value
  if (historyValue.length === 0) return 0
  const avgLatency =
    historyValue.reduce((acc, entry) => acc + entry.response.latency, 0) / historyValue.length
  return Math.round(avgLatency)
})

const toggleShowMoreDetails = (): void => {
  showMoreDetails.value = !showMoreDetails.value
}

onMounted(() => {
  startPolling()
})

onUnmounted(() => {
  stopPolling()
})
</script>

<template>
  <div class="service-status-card-container">
    <div class="service-status-card">
      <div class="service-status-card-main">
        <div class="service-status-card-title-container">
          <svg
            class="service-status-card-status-indicator"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" :fill="serviceStatus === 'online' ? 'green' : 'red'" />
          </svg>
          <h2 class="service-status-card-title">{{ service.name }}</h2>
        </div>

        <div class="service-status-card-content">
          <div class="service-status-card-content-item">
            <span>Status: {{ serviceStatus }}</span>
          </div>
          <div class="service-status-card-content-item chip">
            <span>{{ service.method }} {{ service.base_url }}{{ service.health_check_path }}</span>
          </div>
          <div class="service-status-card-content-item">
            <span>P50 latency: {{ averageLatency }}ms</span>
          </div>
          <div class="service-status-card-content-item">
            <span>Availability: {{ successRate }}%</span>
          </div>
        </div>
      </div>

      <div class="service-status-card-toggle">
        <svg
          class="service-status-card-toggle-icon"
          :class="{ rotated: showMoreDetails }"
          @click="toggleShowMoreDetails"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 10l6 6 6-6"
            stroke="black"
            stroke-width="2"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
    <Transition name="history">
      <ServiceStatusHistory v-if="showMoreDetails" :history="history" />
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.service-status-card-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  &:not(:last-child) {
    margin-bottom: 1rem;
  }
}

.service-status-card {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-radius: 0.5rem;
  border: 1px solid black;
  padding: 1rem 2rem;
}

.service-status-card-main {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
}

.service-status-card-title-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.5rem;
}

.service-status-card-status-indicator {
  flex-shrink: 0;
}

.service-status-card-title {
  color: black;
  font-size: 1.25rem;
  margin: 0;
  padding: 0;
}

.service-status-card-content {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  gap: 0.5rem;
}

.service-status-card-content-item {
  color: black;
  font-weight: 550;

  span {
    display: inline-block;
  }

  &.chip {
    padding: 0.1rem 0.5rem;
    font-size: 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid black;
    color: rgb(53, 53, 53);
    font-family: monospace;
    background-color: rgb(227, 227, 227);
  }
}

.service-status-card-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.service-status-card-toggle-icon {
  cursor: pointer;
  transform: rotate(-90deg);
  transition: transform 0.2s;

  &.rotated {
    transform: rotate(0deg);
  }
}

// History transition animations
.history-enter-active,
.history-leave-active {
  transition: all 0.15s ease;
}

.history-enter-from {
  opacity: 0;
  transform: translateY(-10px);
  max-height: 0;
}

.history-enter-to {
  opacity: 1;
  transform: translateY(0);
  max-height: 1000px;
}

.history-leave-from {
  opacity: 1;
  transform: translateY(0);
  max-height: 1000px;
}

.history-leave-to {
  opacity: 0;
  transform: translateY(-10px);
  max-height: 0;
}
</style>
