<script setup lang="ts">
import { onBeforeMount } from 'vue'

import { useAppStore } from '~/client-stores/app.store'
import { AppearanceMode } from '~/const'

const appStore = useAppStore()

onBeforeMount(async () => {
  const appearanceMode = appStore.getAppearanceMode()
  if (appearanceMode) {
    if (appearanceMode === AppearanceMode.dark) {
      appStore.enableDarkTheme = true
      appStore.toggleDarkMode(true)
    }
  }
})
</script>

<template>
  <div class="h-max w-max flex justify-between">
    <slot></slot>
  </div>
</template>
