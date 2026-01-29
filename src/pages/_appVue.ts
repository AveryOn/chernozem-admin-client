import type { App } from 'vue'

import { definePreset } from '@primeuix/themes'
import 'primeicons/primeicons.css'

import '~/styles/index.css'
import Aura from '@primeuix/themes/aura'
import PrimeVue from 'primevue/config'

import { i18n } from '~/client-plugins/i18n'
import pinia from '~/client-plugins/pinia'

const MyPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{indigo.50}',
      100: '{indigo.100}',
      200: '{indigo.200}',
      300: '{indigo.300}',
      400: '{indigo.400}',
      500: '{indigo.500}',
      600: '{indigo.600}',
      700: '{indigo.700}',
      800: '{indigo.800}',
      900: '{indigo.900}',
    },
  },
})

export default async (app: App) => {
  app.use(i18n)
  app.use(pinia)
  app.use(PrimeVue, {
    theme: {
      preset: MyPreset,
      options: {
        darkModeSelector: '.app-dark',
      },
    },
  })
}
