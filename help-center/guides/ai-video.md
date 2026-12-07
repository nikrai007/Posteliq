# AI providers, models and Video Outreach

## AI provider setup

Settings → AI models exposes providers and their models. Provider display title is your friendly label; supplier name identifies the configured provider. Base URL is the provider's API endpoint, not its marketing website. Use the endpoint documented for your account and supported integration. API key is the secret issued by that provider; keep it private. Enabling an AI feature may send the relevant prompt/content to that provider and incur charges.

After adding a provider, add/select a model. **Model ID** must match an identifier the provider actually accepts. **Title** is a human-readable label. **Capabilities** describe the supported use cases; select only capabilities that model and integration support. **max_tokens** is a token limit, not a word count; respect the provider/model limits and the intended output size. There is no single valid default model ID or URL for every provider.

| Field | Admin value / example |
| --- | --- |
| Provider title (`supplierTitle`) | Friendly internal label, e.g. `Acme approved AI` |
| Supplier name (`supplierName`) | Provider/integration identifier accepted by this installation; choose the actual supported provider |
| Base URL (`baseUrl`) | Exact compatible API base from that provider, including required version path; not its homepage or the Posteliq VPS address unless you intentionally run a local compatible endpoint |
| API key (`apiKey`) | Secret from your provider account; not a model ID or Posteliq sending key |
| Provider status (`currentProvider.status`) | Enable the provider only when it is configured and intended for use |
| Model ID (`modelId`) | Exact provider model identifier available to your account; copy from that provider, do not guess from a display name |
| Model alias (`title`) | Your readable label, e.g. `Approved writing model` |
| Capabilities (`capability`) | `llm` for text generation, `vision` for supported image understanding, `tools` for supported tool use, `text-to-image` for supported image generation. UI makes text-to-image mutually exclusive with the other selections |
| Content length (`max_tokens`) | Positive token limit compatible with the provider/model; e.g. 1024 for a small test only if supported. The form resets to 8192, which is not proof that every model supports that limit |
| Model status (`item.status`) | Enable/disable that model; disabled models should not be selected for new work |

Example admin sequence: create an approved provider → enter its compatible endpoint and secret → add an actual model ID → select `llm` for text drafting → set a supported small token limit → enable it → generate a non-sensitive test template → inspect saved output. A 401/403 suggests credentials/access; model-not-found suggests ID/account/endpoint mismatch; 429 suggests quota/rate limiting. A successful text model does not establish image/video generation support.

Verify provider connectivity with a non-sensitive, explicitly authorized small request. If generation fails, inspect credential validity, endpoint compatibility, model availability, quota/rate limits and the server error. Do not disable TLS verification or share the API key to troubleshoot.

## Video Outreach

The current source screen lists contacts and supports filtering by Tier 1 (Video) or Tier 2 (Text). Columns include contact email, tier, score, status and a View action where a video/landing page exists. It does not provide a general-purpose video-generation setup form on this screen.

Ready, pending and not_eligible are displayed statuses from the backend. Do not interpret an empty table as a broken mail server: the pipeline may not have populated eligible contacts. The View action opens a landing page; verify its access policy before sharing it. Custom video endpoints may not exist in an upstream prebuilt core image. If this feature returns an unsupported endpoint error, compare the deployed backend with the repository version rather than inventing settings or changing SMTP configuration.

## Custom features and deployment boundaries

Automation currently has a hidden route with placeholder content; it is not a configured sequence builder. Labels mentioning Sequences, Leads or Enrichment elsewhere are not evidence that working routes/forms exist. Video Outreach's `tableParams.tier` filter only changes the listing; it does not start generation or configure scoring. There is no exposed general form for video provider keys, scoring rules or landing-page generation in this screen.

The default Compose file uses a prebuilt core image. Changing or documenting source does not rebuild that binary. Before promising a customer a custom pipeline, confirm its endpoints/jobs exist in the deployed backend and complete a separate end-to-end test. Do not try to fix an unavailable custom endpoint by changing working mail DNS, mailbox passwords or SMTP settings.

Imported upstream documentation does not document every custom integration or every future model. Use actual provider instructions and the deployed API contract for values not exposed by the current UI. This Help Center does not pretend to know account-specific keys, generated DNS values, or unavailable backend features.
