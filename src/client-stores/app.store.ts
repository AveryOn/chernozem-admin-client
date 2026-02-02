import { defineStore } from 'pinia'
import { ref } from 'vue'

import { getValueFromLocalStorage, LocalStorageKeys, setValueToLocalStorage } from '~/client-utils/local-storage'
import { AppearanceMode } from '~/const'

export const useAppStore = defineStore('appStore', () => {
  /** Определяет включена ли темная тема в системе */
  const enableDarkTheme = ref(false)

  /** Переключить световую схему */
  function toggleDarkMode(enabled: boolean) {
    const theme = enabled ? AppearanceMode.dark : AppearanceMode.light
    setValueToLocalStorage(LocalStorageKeys['appearance-mode'], theme)
    document.documentElement.classList.toggle('app-dark')
  }

  /** Получить текущую тему сохраненную в LocalStorage */
  function getAppearanceMode(): keyof typeof AppearanceMode | null {
    const appearanceMode = getValueFromLocalStorage<keyof typeof AppearanceMode>(LocalStorageKeys['appearance-mode'])
    return appearanceMode
  }

  return {
    enableDarkTheme,

    toggleDarkMode,
    getAppearanceMode,
  }
})
