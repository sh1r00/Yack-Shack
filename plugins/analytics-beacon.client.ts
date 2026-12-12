// Fires exactly one beacon per rendered page: once on first paint, once per client-side navigation.
//
// Why a plugin and not a middleware: middleware runs on the server too, and a beacon must only ever be sent by
// a browser that actually displayed the page. `.client` guarantees that.
//
// Two bugs this file exists to avoid, both found by testing it rather than by reading it:
//   1. `router.currentRoute.value` inside `app:mounted` is still the initial route during hydration, so a
//      visit to /about-us was recorded as `/`. The browser's own location is authoritative at that moment.
//   2. Nuxt's router also resolves the first route through `afterEach`, so the initial page was counted twice.
//      A last-sent guard makes the pair idempotent.

export default defineNuxtPlugin((nuxtApp) => {
  const { send } = useAnalyticsBeacon()
  const router = useRouter()

  let lastSent = ''

  function record(rawPath: string) {
    const path = rawPath.split('?')[0] || '/'
    if (!path || path === lastSent) return // same page rendered twice is still one pageview
    lastSent = path
    send(path)
  }

  nuxtApp.hook('app:mounted', () => {
    // window.location, not the router: during hydration the router may not have caught up with the URL.
    record(window.location.pathname)
  })

  router.afterEach((to, from) => {
    if (to.path === from.path) return // hash-only change, no new page
    record(to.path)
  })
})
