<script setup lang="ts">
import type { ServiceStatusHistoryEntry } from '@/composables/useServiceStatus'

defineProps<{
  history: ServiceStatusHistoryEntry[]
}>()

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString()
}
</script>

<template>
  <div class="service-status-history">
    <div
      v-for="(entry, index) in history.slice(0, 5)"
      :key="index"
      class="service-status-history-item"
    >
      <div class="service-status-history-item-top-row">
        <div
          class="service-status-history-item-status-chip"
          :class="{ offline: entry.status === 'offline' }"
        >
          {{ entry.status }}
        </div>
        <div class="service-status-history-item-time">
          <span>{{ formatTime(entry.timestamp) }}</span>
        </div>
      </div>
      <div class="service-status-history-item-latency">
        <span>{{ entry.response.latency }}ms</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.service-status-history {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  margin: 0 1rem;
  border: 1px solid black;
  border-radius: 0.5rem;
}

.service-status-history-item {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 0.25rem;
  padding: 0.5rem;
  border-bottom: 1px solid #e0e0e0;

  &:last-child {
    border-bottom: none;
  }
}

.service-status-history-item-top-row {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1rem;
}

.service-status-history-item-status-chip {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: bold;
  border-radius: 1.5rem;
  border: 1px solid green;
  color: green;

  &.offline {
    border: 1px solid red;
    color: red;
  }
}

.service-status-history-item-time {
  color: black;
  font-size: 0.875rem;
}

.service-status-history-item-latency {
  color: black;
  font-size: 0.75rem;
  margin-left: 0.25rem;

  span {
    display: inline-block;
  }
}
</style>
