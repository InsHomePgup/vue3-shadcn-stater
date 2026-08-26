<script setup lang="ts">
import { Home, Rss, Settings } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const tabs = computed(() => [
  { to: '/m', label: t('mobile.tabHome'), icon: Home },
  { to: '/m/feed', label: t('mobile.tabFeed'), icon: Rss },
  { to: '/m/settings', label: t('mobile.tabSettings'), icon: Settings },
])
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <header class="px-4 border-b flex h-12 items-center justify-between">
      <span class="text-sm font-medium">{{ t('app.name') }}</span>
      <ThemeToggle />
    </header>

    <main class="px-4 pb-20 pt-4 flex-1">
      <slot />
    </main>

    <nav class="border-t bg-background inset-x-0 bottom-0 fixed">
      <div class="mx-auto grid grid-cols-3 max-w-md">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.to"
          :to="tab.to"
          class="text-xs text-muted-foreground py-2 flex flex-col gap-1 items-center"
          exact-active-class="text-primary"
        >
          <component :is="tab.icon" class="size-5" />
          {{ tab.label }}
        </RouterLink>
      </div>
    </nav>
  </div>
</template>
