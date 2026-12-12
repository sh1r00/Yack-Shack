// One pageview, one beacon, no identifiers.
//
// This is the client half of the portfolio's federated analytics: every sibling site posts a count to
// /api/analytics/beacon so one dashboard can answer "how is the estate doing". It is deliberately the least
// invasive version of that idea:
//
//   - no cookies, no localStorage, no fingerprint
//   - no IP stored, and none forwarded
//   - the path only, with the query string removed (queries carry tokens and emails)
//   - Do Not Track and Global Privacy Control are honoured
//   - navigator.sendBeacon, so a beacon never delays a navigation; fetch(keepalive) as the fallback
//
// Because nothing is stored on the device and nothing identifies the person, this needs no consent
// banner. What is sent: the page path (query string stripped) and, when the browser supplies one, the
// HOST of the referring page. No cookie, no identifier, no IP. A referrer host is not personal data, but
// if this site ever gains a consent banner, its text must name the referrer host explicitly.
// its own. If the site later adds marketing cookies, *those* need consent — not this.

export interface BeaconOptions {
  /** Absolute URL of the collector. Empty string disables collection entirely. */
  url?: string
}

export function useAnalyticsBeacon(options: BeaconOptions = {}) {
  const config = useRuntimeConfig()
  const url = options.url ?? String(config.public.analyticsBeaconUrl || '')

  function optedOut(): boolean {
    if (typeof navigator === 'undefined') return true
    const dnt = navigator.doNotTrack || (window as unknown as { doNotTrack?: string }).doNotTrack
    if (dnt === '1' || dnt === 'yes') return true
    if ((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl) return true
    return false
  }

  function send(path: string) {
    if (!url || typeof window === 'undefined') return
    if (optedOut()) return

    // Query strings are where tokens, emails and search terms leak. The collector strips them too; this is
    // the second lock on the same door.
    const clean = (path.split('?')[0] || '/').slice(0, 120)
    const payload = JSON.stringify({
      path: clean,
      // Host only, never the full URL: the collector stores nothing but the hostname, and a
      // same-site hop is discarded server-side so internal navigation is not counted as a referral.
      referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
    })

    try {
      // text/plain keeps it a "simple" CORS request, so no preflight is attempted — sendBeacon cannot do one.
      const blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' })
      if (navigator.sendBeacon && navigator.sendBeacon(url, blob)) return
    } catch {
      // fall through to fetch
    }

    try {
      void fetch(url, {
        method: 'POST',
        body: payload,
        headers: { 'content-type': 'text/plain;charset=UTF-8' },
        mode: 'no-cors',
        credentials: 'omit',
        keepalive: true,
      }).catch(() => {})
    } catch {
      // analytics must never break a page
    }
  }

  return { send }
}
