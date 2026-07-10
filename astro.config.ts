import node from '@astrojs/node'
import react from '@astrojs/react'
import vue from '@astrojs/vue'
import { defineConfig, envField } from 'astro/config'
import UnoCSS from 'unocss/astro'

export default defineConfig({
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  server: {
    port: 4321,
  },
  integrations: [vue({
    appEntrypoint: '/src/pages/_appVue',
    devtools: false,
  }), UnoCSS({
    injectReset: '@unocss/reset/tailwind.css',
  }), react()],
  // env-validator
  env: {
    schema: {
      // app/variables
      APP_HOST: envField.string({ context: 'server', access: 'public' }),
    },
  },
})
