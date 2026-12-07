# SMTP relay: every field, provider values and a working test flow

Admin location: **SMTP → Add / Edit**. A relay is an intentional external delivery provider. It receives outgoing messages to deliver them; configuring it is different from unintended telemetry. No relay is required merely to open the dashboard. Incoming mailbox delivery still depends on your MX and mail server.

| Field | Where to get it / what to enter | Example / effect |
| --- | --- | --- |
| Provider preset | Select your actual provider or Custom | Presets are conveniences, not proof that a host/region/account is correct |
| Remark (`remark`) | Your descriptive label | `Acme transactional relay` |
| Sender domains (`sender_domains`) | Select Posteliq domains authorized by this provider | `example.com`; domains bound elsewhere may be disabled |
| Server (`relay_host`) | SMTP endpoint from provider dashboard | `smtp.provider.example`; hostname only, not an HTTPS API URL or your portal URL |
| Port (`relay_port`) | Provider's SMTP submission port | Form starts at `587`; confirm the provider's required connection/security behavior |
| Username (`auth_user`) | SMTP credential username issued by provider | May be an email, generated identifier or provider-specific literal; not automatically your website login |
| Password (`auth_password`) | SMTP password/app password/API credential as provider requires | Secret; ordinary account password may not work |
| Auth method (`auth_method`) | Supported provider authentication | UI offers LOGIN, PLAIN, CRAM-MD5, NONE; choose provider-required mode. NONE is only for an intentionally trusted relay |
| Skip TLS verification (`skip_tls_verify`) | Keep certificate verification enabled | No Skip=`0`, Skip=`1`. Fix certificate/hostname trust errors instead of bypassing verification |
| HELO Name (`helo_name`) | Your configured sending mail hostname, if provider requires it | `mail.example.com`; no scheme/path |

The UI does not expose a separate STARTTLS/implicit-TLS mode selector in this form. Do not invent a field: use a provider/port combination supported by the deployed relay backend and verify actual TLS behavior. Reopening a form may reset optional values; review advanced settings before saving edits.

## Example admin flow

1. In the relay provider account, verify `example.com`, publish the provider's requested DNS records, and create SMTP credentials. If the provider has a sandbox, obtain the required sending permissions or verify your test recipient.
2. In Posteliq select Custom or the appropriate preset, label it, select `example.com`, copy the actual SMTP endpoint/port/username/password, and review advanced fields.
3. Click **Test Connection**. The current test sends host, port, credentials and selected domains; it does not submit all advanced fields. A successful connection does not prove final message delivery or advanced settings.
4. Save, inspect relay status/DNS guidance and send one authorized message from a selected domain to your test mailbox. Check the resulting SMTP logs and received authentication headers.
5. Only then use the relay for campaigns/API sending. Confirm provider quotas and rate limits before increasing concurrency.

## Diagnose by error

Connection timeout → check VPS egress/firewall and provider endpoint/port. Authentication rejected → check SMTP credentials and supported auth method. Sender rejected → verify the exact sender/domain with the provider. Recipient rejected → check sandbox/recipient policy. TLS error → hostname/chain/time/trust. Rate limit → reduce concurrency and respect the provider's quota; repeated retries can worsen throttling. Do not delete and recreate a working relay just to troubleshoot one recipient.
