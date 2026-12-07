# Mobile, PWA and admin help verification

Verified locally on 7 December 2026. This is a tested scope, not a guarantee that every deployment or business workflow has been exercised.

## Automated checks

From `core/frontend`:

```sh
npm test
npm run build
node scripts/check-help.mjs
node scripts/check-pwa.mjs
node scripts/check-built-icons.mjs
```

- 53 frontend test files, 407 passing tests, including Help Center toggle, outside clicks, navigation persistence and local search.
- Production frontend build succeeded.
- Help inventory: 209 UI source files, 12 route modules, 31 guides and 97 local links/assets. Inventory coverage does not independently prove every sentence is accurate.
- Service-worker check: online navigation, offline fallback, API/webmail/POST bypass and manifest assets.
- Release CSS check ensures shared header icons are bundled locally, preventing invisible icon-only controls.
- Backend `go test -mod=readonly -timeout=120s ./...` passed in an isolated Go container with networking disabled after dependency download. The standalone development watcher is excluded from normal package builds to avoid duplicate `main` declarations.

## Headed Chromium checks

- 13 routes at 390px and 1440px: overview, campaigns, templates, sending, groups, subscribers, domains, mailboxes, SMTP, logs, common settings, AI models and video outreach. Pages rendered without root horizontal overflow or observed failed resource requests.
- Final layout pass at 320, 390, 768 and 1440px for overview, groups, mailboxes and common settings.
- Mobile drawer navigation, theme menu, Add Group dialog, shared icons and Help Center coexistence with the page were checked.
- Manifest installability returned no Chromium installability errors; service worker activated and controlled the portal.
- Offline reconnect screen verified with both the page and its service-worker network disabled, then restored. No service-worker CacheStorage entries were created.

## Boundaries

Screenshots and responsive checks use browser viewports. Physical iOS/Android installation, keyboard behavior and OS-specific standalone behavior still need device testing. Real VPS deployment, DNS propagation, TLS renewal and inbound/outbound delivery were not certified by these local checks. Python integration tests needing separate mail/database fixtures were not run against existing user data. Optional AI integrations require configured providers and credentials.

The local running server uses the existing upstream backend image. Source-level Go tests pass, but they do not establish that every source-only custom endpoint is present in that image. Use a matching backend build when deploying custom backend features.
