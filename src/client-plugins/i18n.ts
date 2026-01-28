import { createI18n } from 'vue-i18n'

import type { LocaleI18n } from '~/server-utils/astro-i18n'

import { BASE_LANG } from '~/const'
import en from '~/locales/en.json'
import ru from '~/locales/ru.json'

const messages: Record<LocaleI18n, any> = { ru, en }

/** Схема сообщений локализации */
type MessageSchema = typeof messages[typeof BASE_LANG]

/** Расширение интерфейса `DefineLocaleMessage` для `vue-i18n` */
declare module 'vue-i18n' {
  export interface DefineLocaleMessage extends MessageSchema {
    [key: string]: string
  }
}

/** Инициализация i18n */
export const i18n = createI18n<[MessageSchema], LocaleI18n>({
  legacy: false,
  locale: BASE_LANG,
  fallbackLocale: BASE_LANG,
  messages,
})
