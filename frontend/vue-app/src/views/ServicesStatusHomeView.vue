<script setup lang="ts">
import ServiceStatusCard from '@/components/ServiceStatusCard.vue'
import { useServiceRegistryStore } from '@/stores/serviceRegistry'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'

const store = useServiceRegistryStore()
const { services } = storeToRefs(store)
const { ensureServices } = store

// Auto-fetch services if not already loaded
onMounted(async () => {
  await ensureServices()
})
</script>

<template>
  <h1>Services Status Home</h1>
  <ServiceStatusCard v-for="service in services" :key="service.name" :service="service" />
</template>

<style scoped lang="scss">
h1 {
  color: black;
  text-align: left;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 2rem;
}
</style>
