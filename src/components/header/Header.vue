<script setup lang="ts">
import ToggleSwitch from 'primevue/toggleswitch'
import { onMounted, ref } from 'vue'

import { getValueFromLocalStorage, LocalStorageKeys, setValueToLocalStorage } from '~/client-utils/local-storage'
import { AppearanceMode } from '~/const'

const checked = ref(false)

/** Переключить световую схему */
function toggleDarkMode(enabled: boolean) {
  const theme = enabled ? AppearanceMode.dark : AppearanceMode.light
  setValueToLocalStorage(LocalStorageKeys['appearance-mode'], theme)
  document.documentElement.classList.toggle('app-dark')
}

onMounted(() => {
  const appearanceMode = getValueFromLocalStorage<keyof typeof AppearanceMode>(LocalStorageKeys['appearance-mode'])
  if (appearanceMode) {
    if (appearanceMode === AppearanceMode.dark) {
      checked.value = true
      toggleDarkMode(true)
    }
  }
})
</script>

<template>
  <div class="h-max w-max">
    <h1 class="rounded-[4px] bg-[#2e2e2e] px-[6px] py-[2px] text-[#FFFF]">
      Chernozem.adm
    </h1>
  </div>
  <ToggleSwitch v-model="checked" class="ml-auto" size="small" @update:model-value="toggleDarkMode" />
</template>
