/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

/**
 * Расширение клиентского контекста через глобальное объявление
 * Документация: https://docs.astro.build/en/guides/middleware/#example-redacting-sensitive-information
 */

interface ImportMetaEnv {
  readonly EXAMPLE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare namespace App {
  interface Locals {
    enablePanelMenu: boolean
  }
}

declare global {
  namespace App {
    interface Locals {
      enablePanelMenu?: boolean
    }
  }
}
