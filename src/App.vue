<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import MobileLayout from '@/layouts/MobileLayout.vue'
import { isMobileRoutePath } from '@/lib/device'

const route = useRoute()
const layout = computed(() => isMobileRoutePath(route.path) ? MobileLayout : DefaultLayout)
</script>

<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>
