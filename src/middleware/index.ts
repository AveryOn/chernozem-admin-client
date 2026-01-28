import { sequence } from 'astro:middleware'

import { mainMiddleware } from './mainMiddleware'

export const onRequest = sequence(
  mainMiddleware,
)
