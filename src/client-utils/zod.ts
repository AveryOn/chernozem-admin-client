/* eslint-disable no-throw-literal */
import * as z from 'zod'

export default z

export type ValidateZodErrorScheme = z.core.$ZodIssue[]
export interface ValidateZodErrorThrowScheme {
  type: 'zod'
  errors: ValidateZodErrorScheme
}

/** Позволяет вытащить массив ошибок из zod исключения если оно есть */
export function extractZodErrors<T>(error: T): ValidateZodErrorScheme | null {
  if ((error as any)?.type === 'zod') {
    return (error as any).errors
  }
  else {
    return null
  }
}

export type ValidateZodSchemaType = z.ZodObject | z.ZodString
interface ValidateZodSchemaConfig {
  /** Если `true` то будет брошено исключение с массивом zod ошибок, которое нужно перехватить через `catch` */
  throwError?: boolean
}
/**
 * Проверяет что данные соответствуют Zod схеме переданной первым аргументом
 * @param {ValidateZodSchemaType} schema - Zod схема по которой будут валидироваться данные
 * @param {T} data - Данные которые нужно проверить на схеме
 * @param {ValidateZodSchemaConfig} config - Объект конфигураций расширяющий поведение функции
 */
export function validateZodSchema<T>(
  schema: ValidateZodSchemaType,
  data: T,
  config?: ValidateZodSchemaConfig,

): ValidateZodErrorScheme | null {
  const result = schema.safeParse(data)
  const errors = result.error!.issues
  if (config?.throwError === true && errors.length) {
    throw { type: 'zod', errors }
  }
  return errors.length ? errors : null
}
