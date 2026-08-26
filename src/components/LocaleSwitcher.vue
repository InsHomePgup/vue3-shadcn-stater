<script setup lang="ts">
import { Languages } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { i18nConfig } from '@/config/i18n.config'

const { locale, t } = useI18n()

function select(value: string) {
  locale.value = value
  localStorage.setItem(i18nConfig.storageKey, value)
}
</script>

<template>
  <DropdownMenu v-if="i18nConfig.enabled">
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" :aria-label="t('locale.switch')">
        <Languages class="size-4" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem
        v-for="option in i18nConfig.locales"
        :key="option.value"
        :data-active="locale === option.value"
        class="data-[active=true]:text-primary data-[active=true]:font-medium"
        @click="select(option.value)"
      >
        {{ option.label }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
