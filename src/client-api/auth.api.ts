import type { SignInEmailBody, SignInEmailResponse } from '~/shared-api-dto/auth.dto'

import { validateZodSchema } from '~/client-utils/zod'
import { signInEmailBody } from '~/shared-api-dto/auth.dto'

import type { ReturnedApiType } from './api.types'

/**
 * Вход по Email
 * body {SignInEmailBody} тело запроса
 */
export async function signInEmail(dto: SignInEmailBody): Promise<ReturnedApiType<SignInEmailResponse>> {
  validateZodSchema(signInEmailBody, dto, { throwError: true })

  const body = signInEmailBody.safeParse(dto)
  console.debug('SUCCESS BODY', body)
  return {
    data: { success: true },
    success: true
  }
}
