import type { APIContext } from 'astro'

import { defineMiddleware } from 'astro:middleware'

function getBaseUrlHost(ctx: APIContext) {
  const { host } = ctx.url

  // Необходимо для возможности указания хоста при запуске в docker
  const BASE_URL_HOST = import.meta.env.BASE_URL_HOST ?? host

  return BASE_URL_HOST
}

/**
 * Возвращает baseUrl для редиректов в рамках приложения
 * @param ctx
 * @returns string
 */
export function getBaseFrontendUrl(ctx: APIContext) {
  const { protocol } = ctx.url

  const baseUrlHost = getBaseUrlHost(ctx)
  return `${protocol}//${baseUrlHost}`
}

export const mainMiddleware = defineMiddleware(async (ctx, next) => {
  const baseUrl = getBaseFrontendUrl(ctx)
  const url = new URL(ctx.request.url)
  const segmentsUrl = url.pathname.split('/').filter(Boolean)

  if (!segmentsUrl[0]) {
    const headers = new Headers({
      Location: new URL('/dashboard', baseUrl).href,
    })

    return new Response(null, {
      status: 302,
      headers,
    })
  }
  return next()
})
