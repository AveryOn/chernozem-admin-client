import { EMAIL_REGEX } from '~/client-utils/string'
import z from '~/client-utils/zod'
import { MIN_LENGTH_PASSWORD } from '~/const'
import { useAstroTranslator } from '~/server-utils/astro-i18n'

const $t = useAstroTranslator('en')

/** Правила валидации для Email */
export const emailZodRule = z
  .string($t('Doesn\'t look like Email'))
  .regex(EMAIL_REGEX, $t('Doesn\'t look like Email'))

/** Правила валидации для Пароля */
export const passwordZodRule = z
  .string()
  .min(MIN_LENGTH_PASSWORD, $t('The password is too short'))

export const signInEmailBody = z.object({
  email: emailZodRule,
  password: passwordZodRule,
})

export type SignInEmailBody = z.infer<typeof signInEmailBody>

export interface SignInEmailResponse {
  success: boolean
}
