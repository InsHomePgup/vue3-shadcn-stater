<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const { t } = useI18n()

const name = ref('')
const framework = ref('vue')
const airplaneMode = ref(false)
</script>

<template>
  <div class="flex flex-col gap-8 max-w-3xl">
    <div class="flex flex-col gap-2">
      <h1 class="text-2xl tracking-tight font-semibold">
        {{ t('components.title') }}
      </h1>
      <p class="text-muted-foreground">
        {{ t('components.description') }}
      </p>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>{{ t('components.buttons') }}</CardTitle>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-2 items-center">
        <Button>Default</Button>
        <Button variant="secondary">
          Secondary
        </Button>
        <Button variant="outline">
          Outline
        </Button>
        <Button variant="ghost">
          Ghost
        </Button>
        <Button variant="destructive">
          Destructive
        </Button>
        <Button variant="link">
          Link
        </Button>
        <Badge>Badge</Badge>
        <Badge variant="secondary">
          Secondary
        </Badge>
        <Badge variant="outline">
          Outline
        </Badge>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>{{ t('components.formControls') }}</CardTitle>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div class="flex flex-col gap-1.5">
          <Label for="demo-name">{{ t('components.name') }}</Label>
          <Input id="demo-name" v-model="name" :placeholder="t('components.namePlaceholder')" />
        </div>

        <div class="flex flex-col gap-1.5">
          <Label>{{ t('components.framework') }}</Label>
          <Select v-model="framework">
            <SelectTrigger class="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vue">
                Vue
              </SelectItem>
              <SelectItem value="react">
                React
              </SelectItem>
              <SelectItem value="svelte">
                Svelte
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Separator />

        <div class="flex items-center justify-between">
          <Label for="airplane-mode">{{ t('components.airplaneMode') }}</Label>
          <Switch id="airplane-mode" v-model="airplaneMode" />
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>{{ t('components.tabs') }}</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs default-value="account">
          <TabsList>
            <TabsTrigger value="account">
              {{ t('components.tabAccount') }}
            </TabsTrigger>
            <TabsTrigger value="password">
              {{ t('components.tabPassword') }}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="account" class="text-sm text-muted-foreground">
            {{ t('components.tabAccountText') }}
          </TabsContent>
          <TabsContent value="password" class="text-sm text-muted-foreground">
            {{ t('components.tabPasswordText') }}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>

    <Dialog>
      <DialogTrigger as-child>
        <Button variant="outline" class="w-fit">
          {{ t('components.dialog.trigger') }}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{{ t('components.dialog.title') }}</DialogTitle>
          <DialogDescription>{{ t('components.dialog.description') }}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>{{ t('components.dialog.confirm') }}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
