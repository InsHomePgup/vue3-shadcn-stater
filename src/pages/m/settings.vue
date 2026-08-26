<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { i18nConfig } from '@/config/i18n.config'
import { setViewPreference, toDesktopPath } from '@/lib/device'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

function viewDesktop() {
  setViewPreference('desktop')
  router.push(toDesktopPath(route.path))
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <h1 class="text-xl tracking-tight font-semibold">
      {{ t('settings.title') }}
    </h1>

    <Card>
      <CardHeader>
        <CardTitle class="text-base">
          {{ t('settings.theme') }}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ThemeToggle />
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle class="text-base">
          {{ t('settings.language') }}
        </CardTitle>
        <CardDescription v-if="!i18nConfig.enabled">
          {{ t('settings.languageDisabled') }}
        </CardDescription>
      </CardHeader>
      <CardContent v-if="i18nConfig.enabled">
        <LocaleSwitcher />
      </CardContent>
    </Card>

    <button type="button" class="text-sm text-muted-foreground text-left hover:text-foreground hover:underline" @click="viewDesktop">
      {{ t('mobile.viewDesktop') }}
    </button>
  </div>
</template>
