import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { getValueFromLocalStorage, LocalStorageKeys, setValueToLocalStorage } from '~/client-utils/local-storage'
import { AppUrlPaths } from '~/const'

export default function usePanelMenu() {
  const { t: $t } = useI18n()

  type ExpandedPanelItems = typeof expandedPanelItems.value

  /** Открыть панель */
  const expandedPanelItems = ref({
    statistics: false,
    clients: false,
    dashboard: false,
  })

  const items = ref([
    {
      label: $t('Profile'),
      key: 'profile',
      icon: 'pi pi-user',
      url: AppUrlPaths['/profile'],
      callback: () => { },
    },
    {
      label: $t('Dashboard'),
      key: 'dashboard',
      icon: 'pi pi-desktop',
      url: AppUrlPaths['/dashboard'],
      callback: () => { },
    },
    {
      label: $t('Statistics'),
      key: 'statistics',
      icon: 'pi pi-chart-bar',
      items: [
        {
          label: $t('Clients'),
          icon: 'pi pi-users',
          url: AppUrlPaths['/statistics/clients'],
        },
      ],
      callback: () => updStateToLocalStorage('statistics'),
    },
    {
      label: $t('Clients'),
      key: 'clients',
      icon: 'pi pi-users',
      items: [
        {
          label: $t('Clients'),
          key: 'clients/clients',
          icon: 'pi pi-users',
          url: AppUrlPaths['/clients'],
        },
        {
          label: $t('Invitations'),
          key: 'clients/invitations',
          icon: 'pi pi-send',
          url: AppUrlPaths['/clients/invitations'],
        },
      ],
      callback: () => updStateToLocalStorage('clients'),
    },
  ])

  /** Базовое действие для Expanded вкладок */
  function updStateToLocalStorage(key: keyof ExpandedPanelItems) {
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

  return {
    expandedPanelItems,
    items,
  }
}
