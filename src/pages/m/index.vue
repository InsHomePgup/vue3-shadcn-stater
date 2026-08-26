<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <h1 class="text-xl tracking-tight font-semibold">
        {{ t('mobile.home.title') }}
      </h1>
      <p class="text-sm text-muted-foreground">
        {{ t('mobile.home.subtitle') }}
      </p>
    </div>

    <Card>
      <CardHeader>
        <CardTitle class="flex gap-2 items-center">
          /m <Badge variant="secondary">
            route tree
          </Badge>
        </CardTitle>
        <CardDescription>
          src/pages/m/*.vue → MobileLayout
        </CardDescription>
      </CardHeader>
    </Card>
  </div>
</template>
