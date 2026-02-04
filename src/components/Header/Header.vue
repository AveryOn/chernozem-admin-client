<script setup lang="ts">
import ToggleSwitch from 'primevue/toggleswitch'

import { useAppStore } from '~/client-stores/app.store'

const appStore = useAppStore()
</script>

<template>
  <div class="h-max w-max">
    <h1 class="select-none rounded-[4px] bg-[#2e2e2e] px-[6px] py-[2px] text-[#FFFF]">
      Chernozem.adm
    </h1>
  </div>
  <div
    class="ml-auto flex items-center justify-center gap-[9px] rounded-[14px] bg-[--bg-color-switch-theme-mode] px-[6px] py-[4px]">
    <i class="pi pi-moon color-[#fff]"></i>
    <ToggleSwitch v-model="appStore.enableDarkTheme" size="small" @update:model-value="appStore.toggleDarkMode" />
  </div>
</template>
