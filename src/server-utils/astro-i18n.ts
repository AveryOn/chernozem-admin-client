import EnLocale from '~/locales/en.json'
import RuLocale from '~/locales/ru.json'

import type { BASE_LANG } from '../const'
// import type { OmitFirstArg } from './type-helpers'

// import { flattenObject } from './flatten-object'

/**
 * Вспомогательная функция для превращения глубокого объекта в плоский с поддержкой типизации всех ключей
 */

/**
 * Вот эту жесть сделал человек явно не здоровый
 * Референс: https://stackoverflow.com/a/66620803/8628377
 */
type Flatten<T extends object> = object extends T ? object : {
  [K in keyof T]-?: (x: NonNullable<T[K]> extends infer V ? V extends object
    ? V extends readonly any[] ? Pick<T, K> : Flatten<V> extends infer FV ? ({
      [P in keyof FV as `${Extract<K, string | number>}.${Extract<P, string | number>}`]:
      FV[P] }) : never : Pick<T, K> : never,
  ) => void } extends Record<keyof T, (y: infer O) => void>
  ? O extends unknown ? { [K in keyof O]: O[K] } : never : never

/**
 * Реализация перевода глубокого объекта в плоский
 * @param {T} obj входной объект
 * @param separator разделитель
 * @returns {object} плоский объект (ключ=значение)
 */
export function flattenObject<T extends object>(obj: T, separator = '.', _parentKey = ''): Flatten<T> {
  let result: any = {}

  for (const key in obj) {
    const fullKey = _parentKey ? `${_parentKey}${separator}${key}` : key
    const value = obj[key]

    if (
      typeof value === 'object'
      && value !== null
      && !Array.isArray(value)
    ) {
      result = {
        ...result,
        ...flattenObject(value, separator, fullKey),
      }
    }
    else {
      result[fullKey] = value
    }
  }

  return result
}

/**
 * Вспомогательный тип который убирает первый аргумент у функции
 * В качестве дженерика принимает функцию
 * На выходе возвращает функцию без первого аргумента
 */
export type OmitFirstArg<F> = F extends (arg1: any, ...rest: infer R) => infer Return ? (...args: R) => Return : never

export const locales = {
  ru: flattenObject(RuLocale),
  en: flattenObject(EnLocale),
} as const

export type LocaleI18n = 'ru' | 'en'
type LocaleKey<T extends LocaleI18n> = T extends typeof BASE_LANG
  ? keyof typeof locales['ru']
  : keyof typeof locales['en']

/**
 * Глобальная функция для интернационализации на серверной части astro-приложения (например: метаданные)
 * @param locale код языка
 * @param key ключ слова
 * @param values подставные значения
 */
export function astroTranslator<T extends LocaleI18n>(
  locale: T,
  key: LocaleKey<T>,
  values: Record<string, string> = {},
): string {
  const translation = Object.getOwnPropertyDescriptor(locales[locale], key)?.value || key
  return translation.replace(/\{(\w+)\}/g, (_: any, varName: string) => values[varName] || `{${varName}}`)
}

/**
 * Вспомогательная функция с замыканием для упрощения работы с переводами
 * @param {LocaleI18n} locale код языка
 * @returns {(key: LocaleKey<T>, values: Record<string, string> = {}) => string} функция перевода
 */
export function useAstroTranslator<T extends LocaleI18n>(locale: T): OmitFirstArg<typeof astroTranslator<T>> {
  return (key: LocaleKey<T>, values: Record<string, string> = {}) => astroTranslator(locale, key, values)
}
