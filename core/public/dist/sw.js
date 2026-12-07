// ponytail: network-only mail app; an inline fallback avoids caching account data
// or stale application bundles. Offline editing/sending would need a separate design.
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || request.mode !== 'navigate' || url.origin !== self.location.origin) return
  // Leave API endpoints and the separately managed webmail/filter applications alone.
  if (/^\/(?:api|roundcube|rspamd)(?:\/|$)/.test(url.pathname)) return
  event.respondWith(fetch(request, { cache: 'no-store' }).catch(() => new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#09090B"><title>Posteliq — offline</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f4f5f7;color:#202631;font:17px/1.6 system-ui}main{max-width:440px;padding:32px}h1{font-size:32px;line-height:1.2}a{display:inline-block;padding:12px 20px;background:#b6192b;color:white;border-radius:8px;text-decoration:none}small{display:block;margin-top:24px;color:#59616c}</style></head>
<body><main><strong>Posteliq</strong><h1>You're offline</h1><p>Reconnect to your mail server to continue. Sending, account settings and mail data require a connection.</p><a href="">Try again</a><small>No messages or account data are stored by this offline screen.</small></main></body></html>`, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'" },
  })))
})
