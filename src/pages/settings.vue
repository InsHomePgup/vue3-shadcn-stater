<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { i18nConfig } from '@/config/i18n.config'

const { t } = useI18n()

const notifications = ref(true)
</script>

<template>
  <div class="flex flex-col gap-6 max-w-md">
    <div class="flex flex-col gap-2">
      <h1 class="text-2xl tracking-tight font-semibold">
        {{ t('settings.title') }}
      </h1>
      <p class="text-muted-foreground">
        {{ t('settings.description') }}
      </p>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>{{ t('settings.theme') }}</CardTitle>
      </CardHeader>
      <CardContent>
        <ThemeToggle />
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>{{ t('settings.language') }}</CardTitle>
        <CardDescription v-if="!i18nConfig.enabled">
          {{ t('settings.languageDisabled') }}
        </CardDescription>
      </CardHeader>
      <CardContent v-if="i18nConfig.enabled">
        <LocaleSwitcher />
      </CardContent>
    </Card>

    <Card>
      <CardContent class="flex gap-4 items-center justify-between">
        <div class="flex flex-col gap-1">
          <Label for="notifications">{{ t('settings.notifications') }}</Label>
          <p class="text-sm text-muted-foreground">
            {{ t('settings.notificationsDescription') }}
          </p>
        </div>
        <Switch id="notifications" v-model="notifications" />
      </CardContent>
    </Card>

    <Separator />
  </div>
</template>
