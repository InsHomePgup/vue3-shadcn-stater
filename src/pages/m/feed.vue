<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const { t } = useI18n()
const counter = useCounterStore()
</script>

<template>
  <div class="flex flex-col gap-4">
    <h1 class="text-xl tracking-tight font-semibold">
      {{ t('mobile.feed.title') }}
    </h1>

    <Card>
      <CardHeader>
        <CardTitle>{{ t('counter.count') }}: {{ counter.count }}</CardTitle>
        <CardDescription>{{ t('counter.double') }}: {{ counter.doubleCount }}</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <Separator />
        <div class="flex gap-2">
          <Button variant="outline" size="sm" @click="counter.decrement">
            {{ t('counter.decrement') }}
          </Button>
          <Button size="sm" @click="counter.increment">
            {{ t('counter.increment') }}
          </Button>
          <Button variant="ghost" size="sm" @click="counter.reset">
            {{ t('counter.reset') }}
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
