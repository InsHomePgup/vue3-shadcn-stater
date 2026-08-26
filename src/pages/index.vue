<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const { t } = useI18n()

const features = computed(() => [
  { key: 'theme', to: '/settings' },
  { key: 'i18n', to: '/settings' },
  { key: 'mobile', to: '/m' },
  { key: 'store', to: '/counter' },
  { key: 'query', to: '/query' },
  { key: 'components', to: '/components' },
].map(f => ({
  ...f,
  title: t(`home.features.${f.key}.title`),
  description: t(`home.features.${f.key}.description`),
})))
</script>

<template>
  <div class="flex flex-col gap-8">
    <div class="flex flex-col gap-2">
      <h1 class="text-3xl tracking-tight font-semibold">
        {{ t('home.title') }}
      </h1>
      <p class="text-muted-foreground max-w-2xl">
        {{ t('home.subtitle') }}
      </p>
    </div>

    <div class="gap-4 grid lg:grid-cols-3 sm:grid-cols-2">
      <RouterLink v-for="feature in features" :key="feature.key" :to="feature.to">
        <Card class="h-full transition-colors hover:border-primary/50">
          <CardHeader>
            <CardTitle>{{ feature.title }}</CardTitle>
            <CardDescription>{{ feature.description }}</CardDescription>
          </CardHeader>
        </Card>
      </RouterLink>
    </div>
  </div>
</template>
