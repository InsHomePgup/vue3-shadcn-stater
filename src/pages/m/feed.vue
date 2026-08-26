<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { useI18n } from 'vue-i18n'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { fetchDemoPosts } from '@/lib/mock-api'

const { t } = useI18n()
const counter = useCounterStore()

const { data, isPending, isError, refetch } = useQuery({
  queryKey: ['demo-posts'],
  queryFn: fetchDemoPosts,
})
</script>

<template>
  <div class="flex flex-col gap-4">
    <h1 class="text-xl tracking-tight font-semibold">
      {{ t('mobile.feed.title') }}
    </h1>

    <Tabs default-value="counter">
      <TabsList class="w-full">
        <TabsTrigger value="counter" class="flex-1">
          {{ t('mobile.feed.counterTab') }}
        </TabsTrigger>
        <TabsTrigger value="query" class="flex-1">
          {{ t('mobile.feed.queryTab') }}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="counter">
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
      </TabsContent>

      <TabsContent value="query" class="flex flex-col gap-3">
        <div v-if="isPending" class="text-sm text-muted-foreground">
          {{ t('query.loading') }}
        </div>
        <div v-else-if="isError" class="flex flex-col gap-2 items-start">
          <p class="text-sm text-destructive">
            {{ t('query.error') }}
          </p>
          <Button variant="outline" size="sm" @click="() => refetch()">
            {{ t('query.retry') }}
          </Button>
        </div>
        <template v-else>
          <Card v-for="post in data" :key="post.id">
            <CardHeader>
              <CardTitle class="text-base flex gap-2 items-center">
                {{ post.title }}
                <Badge variant="secondary">
                  #{{ post.id }}
                </Badge>
              </CardTitle>
              <CardDescription>{{ post.body }}</CardDescription>
            </CardHeader>
          </Card>
        </template>
      </TabsContent>
    </Tabs>
  </div>
</template>
