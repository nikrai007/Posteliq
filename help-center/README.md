# Help Center content and integration

Content is maintained independently of the Vue UI. Downloaded guides live in `documents/posteliq/website`; curated supplements live in `help-center/guides`. Run `node scripts/build-help.mjs` from `core/frontend` to build the static help corpus and screenshot assets into `public/help-center`. Rebuild before the frontend production build whenever content changes.

The panel lives in `core/frontend/src/features/help`. Its provider loads the corpus and ranks local keyword matches. Future AI/vector search should replace that retrieval boundary with an authenticated server provider returning cited article IDs; never send app records, tokens, or API keys automatically. No chat history is stored and no external search service is called today.

The button is shown only for a logged-in JWT with the existing `admin` role. This is a presentation gate; public documentation files contain no private data and are publicly accessible by URL. Do not put internal secrets into this corpus. A future private corpus requires server authorization, not client-only token decoding.

The panel has no backdrop or outside-click dismissal. Desktop content shrinks alongside it; on narrow phones it occupies the lower portion so the application remains accessible above. Close is explicit; Escape inside the panel also closes it. Article HTML is displayed in a script-disabled sandbox.

The curated guides are an **admin operating manual**, including customer intake/provisioning/testing/handover. They are not a consumer-facing help product. `00-start.md` links the initial setup and detailed field guides. The guides distinguish Posteliq values, DNS-provider records, VPS/provider operations and customer access details prepared by the admin.

`coverage.json` records the reviewed Vue/TSX view and EmailEditor field bindings and route modules with a guide mapping. Run `node scripts/check-help.mjs` from `core/frontend` after building help. It catches newly added/changed bindings/routes and broken local article/image references. After reviewing content for a source change, deliberately refresh the inventory using `node scripts/check-help.mjs --snapshot`. This syntactic check is not a substitute for reviewing non-bound controls, backend validation or deployment behavior. Do not regenerate it merely to silence a failure.

Imported screenshots remain historical examples. Source guides cover the current Posteliq forms, editor controls, display filters and known inactive/custom screens; they explicitly identify current import/batch limitations. Rspamd and Roundcube are separate versioned applications, and provider/model capabilities depend on the deployed version/account. The manual does not claim to enumerate every field inside those third-party products or future releases. Never replace account-specific values with documentation examples.
