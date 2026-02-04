import type { LocaleI18n } from './server-utils/astro-i18n'

/** Код языка по умолчанию */
export const BASE_LANG: LocaleI18n = 'en'

/** Доступные коды языков */
export const AVAILABLE_LANGUAGES: readonly LocaleI18n[] = [
  'ru',
  'en',
] as const

/** Значения режима световой темы */
export enum AppearanceMode {
  light = 'light',
  dark = 'dark',
  system = 'system',
}

/** Все url пути в приложении */
export enum AppUrlPaths {
  '/dashboard' = '/dashboard',
  '/statistics' = '/statistics',
  '/statistics/clients' = '/statistics/clients',
  '/clients' = '/clients',
  '/clients/invitations' = '/clients/invitations',
  '/profile' = '/profile',
}

/** Минимальная допустимая длина пароля */
export const MIN_LENGTH_PASSWORD = 8
