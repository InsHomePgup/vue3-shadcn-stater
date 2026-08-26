<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { setViewPreference, toMobilePath } from '@/lib/device'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const links = computed(() => [
  { to: '/', label: t('nav.home') },
  { to: '/components', label: t('nav.components') },
  { to: '/counter', label: t('nav.counter') },
  { to: '/query', label: t('nav.query') },
  { to: '/settings', label: t('nav.settings') },
])

function viewMobile() {
  setViewPreference('mobile')
  router.push(toMobilePath(route.path))
}
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <header class="border-b">
      <div class="mx-auto px-4 flex gap-4 h-14 max-w-5xl items-center justify-between">
        <nav class="flex gap-1 items-center">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="text-sm text-muted-foreground px-3 py-1.5 rounded-md transition-colors hover:text-accent-foreground hover:bg-accent"
            exact-active-class="bg-accent text-accent-foreground"
          >
            {{ link.label }}
          </RouterLink>
        </nav>
        <div class="flex gap-1 items-center">
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>

    <main class="mx-auto px-4 py-8 flex-1 max-w-5xl w-full">
      <slot />
    </main>

    <footer class="border-t">
      <div class="text-sm text-muted-foreground mx-auto px-4 py-4 max-w-5xl">
        <button type="button" class="hover:text-foreground hover:underline" @click="viewMobile">
          {{ t('mobile.viewMobile') }}
        </button>
      </div>
    </footer>
  </div>
</template>
