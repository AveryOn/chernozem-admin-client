import { AVAILABLE_LANGUAGES } from '~/const'

import type { LocaleI18n } from '../server-utils/astro-i18n'

/**
 * Проверка типа на соответствие доступному языку в системе
 * @param {string} lang неопознанный язык
 */
export function isAvailableLanguageTypeGuard(lang: string): lang is LocaleI18n {
  return AVAILABLE_LANGUAGES.includes(lang as LocaleI18n)
}

/**
 * Получения названия языка
 * @param {LocaleI18n} locale язык
 */
export function getLanguageName(locale: LocaleI18n): string {
  const names: Record<LocaleI18n, string> = {
    ru: 'Русский',
    en: 'English',
  }
  return names[locale] || `{${locale}}`
}

/**
 * Получения короткого названия языка состоящего из 3х букв
 * @param {LocaleI18n} locale язык
 */
export function getLanguageShortName(locale: LocaleI18n): string {
  const shortNames: Record<LocaleI18n, string> = {
    ru: 'РУС',
    en: 'ENG',
  }
  return shortNames[locale] || `{${locale}}`
}
