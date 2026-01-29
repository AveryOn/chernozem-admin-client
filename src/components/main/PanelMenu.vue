<script setup lang="ts">
import PanelMenu from 'primevue/panelmenu'
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { getValueFromLocalStorage, LocalStorageKeys, setValueToLocalStorage } from '~/client-utils/local-storage'

const { t: $t } = useI18n()

/** Открыть панель */
const expandedPanelItems = ref({
  statistics: false,
})
type ExpandedPanelItems = typeof expandedPanelItems.value

const items = ref([
  {
    label: $t('Statistics'),
    key: 'statistics',
    icon: 'pi pi-chart-bar',
    items: [
      {
        label: $t('Users'),
        icon: 'pi pi-users',
      },
    ],
    callback: () => {
      basicCallbackForPanelItem('statistics')
    },
  },
])

/** Базовое действие для Expanded вкладок */
function basicCallbackForPanelItem(key: keyof ExpandedPanelItems) {
  expandedPanelItems.value[key] = !expandedPanelItems.value[key]

  // Сохранить изменения в localStorage
  setValueToLocalStorage(LocalStorageKeys['panel-menu'], expandedPanelItems.value)
}

/** Инициализировать расширения вкладок панели меню (из LocalStorage) */
function initExpandedPanelMenu() {
  const panelMenu = getValueFromLocalStorage<ExpandedPanelItems>(LocalStorageKeys['panel-menu'])
  if (panelMenu && typeof panelMenu === 'object') {
    expandedPanelItems.value = panelMenu
  }
  setValueToLocalStorage(LocalStorageKeys['panel-menu'], expandedPanelItems.value)
}

onMounted(() => {
  initExpandedPanelMenu()
})
</script>

<template>
  <div class="card flex justify-center">
    <PanelMenu :model="items" class="w-[260px]" :expanded-keys="expandedPanelItems">
      <template #item="{ item }">
        <!-- <a v-if="item.route" class="text-[15px]">
          <a class="text-surface-700 dark:text-surface-0 flex cursor-pointer items-center px-4 py-2">
            <span :class="item.icon" />
            <span class="">{{ item.label }}</span>
          </a>
        </a> -->
        <a class="flex cursor-pointer items-center px-4 py-2" :target="item.target" @click="item.callback">
          <span :class="item.icon" />
          <span class="ml-[8px] text-[14px]">{{ item.label }}</span>
          <span v-if="item.items" class="pi pi-angle-down text-primary ml-auto" />
        </a>
      </template>
    </PanelMenu>
  </div>
</template>
