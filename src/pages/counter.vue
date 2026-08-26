<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const { t } = useI18n()
const counter = useCounterStore()
</script>

<template>
  <div class="flex flex-col gap-6 max-w-md">
    <div class="flex flex-col gap-2">
      <h1 class="text-2xl tracking-tight font-semibold">
        {{ t('counter.title') }}
      </h1>
      <p class="text-muted-foreground">
        {{ t('counter.description') }}
      </p>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>{{ t('counter.count') }}: {{ counter.count }}</CardTitle>
        <CardDescription>{{ t('counter.double') }}: {{ counter.doubleCount }}</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <Separator />
        <div class="flex gap-2">
          <Button variant="outline" @click="counter.decrement">
            {{ t('counter.decrement') }}
          </Button>
          <Button @click="counter.increment">
            {{ t('counter.increment') }}
          </Button>
          <Button variant="ghost" @click="counter.reset">
            {{ t('counter.reset') }}
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
