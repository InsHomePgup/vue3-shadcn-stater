<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { useI18n } from 'vue-i18n'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { fetchDemoPosts } from '@/lib/mock-api'

const { t } = useI18n()

const { data, isPending, isError, refetch, isFetching } = useQuery({
  queryKey: ['demo-posts'],
  queryFn: fetchDemoPosts,
})
</script>

<template>
  <div class="flex flex-col gap-6 max-w-2xl">
    <div class="flex gap-4 items-start justify-between">
      <div class="flex flex-col gap-2">
        <h1 class="text-2xl tracking-tight font-semibold">
          {{ t('query.title') }}
        </h1>
        <p class="text-muted-foreground">
          {{ t('query.description') }}
        </p>
      </div>
      <Button variant="outline" :disabled="isFetching" @click="() => refetch()">
        {{ t('query.refetch') }}
      </Button>
    </div>

    <div v-if="isPending" class="text-muted-foreground">
      {{ t('query.loading') }}
    </div>

    <div v-else-if="isError" class="flex flex-col gap-3 items-start">
      <p class="text-destructive">
        {{ t('query.error') }}
      </p>
      <Button variant="outline" @click="() => refetch()">
        {{ t('query.retry') }}
      </Button>
    </div>

    <div v-else class="gap-4 grid sm:grid-cols-2">
      <Card v-for="post in data" :key="post.id">
        <CardHeader>
          <CardTitle class="flex gap-2 items-center">
            {{ post.title }}
            <Badge variant="secondary">
              #{{ post.id }}
            </Badge>
          </CardTitle>
          <CardDescription>{{ post.body }}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  </div>
</template>
