import type { ValidateZodErrorScheme } from '../client-utils/zod'

/** Возвращаемый тип данных при успешном запросе */
export interface ReturnedApiType<T> {
  success: boolean
  data: T
}

/** Возвращаемый тип данных при ошибке запроса */
export interface ReturnedErrorType {
  success: boolean
  data: ValidateZodErrorScheme
}
