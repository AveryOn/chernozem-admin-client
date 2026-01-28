import type { App } from 'vue'

import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'

import '~/styles/index.css'
import PrimeVue from 'primevue/config'

import { i18n } from '~/client-plugins/i18n'
import pinia from '~/client-plugins/pinia'

export default async (app: App) => {
  app.use(i18n)
  app.use(pinia)
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: '.my-app-dark',
      },
    },
  })
}
