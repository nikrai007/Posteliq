# Settings, security, forwarding and queues

This is an administrator reference. All fields below live in Posteliq unless the row explicitly says VPS/provider. Saving a portal value does not automatically configure an external DNS zone or firewall.

## Common → security, network and system fields

| Field | What to enter / source | Example and verification |
| --- | --- | --- |
| Username (`securityForm.username`) | Your portal administrator identifier | A unique admin name; not a mailbox address unless deliberately configured that way. Save and test another login |
| New password (`securityForm.newPassword`) | Unique strong administrator secret | Password-manager generated; never use the local demo credentials on a public VPS |
| Confirm password (`securityForm.confirmPassword`) | Exactly the same new password | Both fields must match; successful change clears them |
| Security path (`securityForm.securityPath`) | The intended private admin entry path in the format shown | Record the exact resulting login URL. It is not a substitute for authentication; preserve SSH/recovery access before changing |
| SSL enabled (`networkForm.sslEnabled`) | Read-only/disabled switch in this form | Status display, not an editable activation control |
| SSL key (`networkForm.sslKey`) | PEM private key matching the portal certificate | Complete PEM including delimiters; not the public certificate |
| SSL certificate (`networkForm.sslCert`) | PEM certificate/chain for the portal hostname | Must cover `posteliqmail.porteliq.com` and any configured alias; test HTTPS after saving |
| Domain / hostname (`networkForm.domain`) | Configured system mail hostname | `mail.example.com` as an example; align with mail identity, DNS and PTR. This is not the reverse-proxy URL field |
| Port (`port`) | Intended web port | The UI generates a terminal command. Typing a value alone does not apply it: review/run the displayed command **on the VPS**, coordinate firewall/proxy changes, and retest access |
| Timezone region (`zone`) | Choose the region from the loaded list | `Asia` if offered |
| Timezone area (`area`) | Choose the intended city/zone | `Kolkata` if offered; verify saved full timezone and campaign schedule |
| Whitelist enabled (`ipWhitelistEnable`) | Turn on only after adding a tested administrator egress IP | A mobile carrier's IP can change; maintain a recovery path |
| Whitelist IP (`ip`) | Actual permitted public client IP in a backend-supported format | Your office/VPN egress IP, not the Posteliq server's address by habit. Add, test, then enable |
| Reverse proxy address (`domain` in ProxySettings) | Externally reachable web base address in the UI's required format | Use the intended HTTPS portal/public-link address. This controls generated external links; it does not install an external proxy or certificate |
| API documentation enabled (`apiInfo.api_doc_enabled`) | Enable/disable documented management API exposure as intended | Follow the confirmation; test permitted access |
| API documentation URL (`apiInfo.api_doc_url`) | Generated read-only URL | Open only on your intended deployment |
| Swagger URL (`apiInfo.swagger_url`) | Generated read-only API schema URL | Use the running version's schema for request fields |
| Management API token (`apiInfo.api_token`) | Generated read-only secret | Keep server-side; do not give to an ordinary mail customer or confuse with a Send API key |
| Retention days (`form.day`) | Positive whole number of days for the configured log/data retention | Example `30` only if it matches your retention needs; review what this release prunes before reducing it |

Whitelist Delete removes one entry; Clear removes all entries. Inspect whether restriction is enabled before clearing. Reverse-proxy Reset removes the override and can change generated subscription/tracking URLs. Test a fresh generated link after any URL change; previously sent emails may still contain old URLs.

The reverse-proxy field explicitly expects the format `https://example.com`; for the intended deployment use `https://posteliqmail.porteliq.com` after that hostname actually works. **Apply Certificate** uses the configured hostname and displays the required A record/server IP in its confirmation. Verify those values and challenge reachability first; it does not automatically add arbitrary `www` aliases.

## Notification and blacklist fields

| Field | Admin value / effect |
| --- | --- |
| Blacklist alert enabled (`alert_enabled`) | Enables alerting using the configured notification settings |
| Automatic blacklist check (`auto_scan_enabled`) | Enables scheduled reputation checking; review confirmation and external-check behavior |
| Notification name (`form.name`) | `Posteliq operations alerts`, a descriptive identity |
| Sender email (`form.sender_email`) | Authorized alert-sender mailbox, e.g. `alerts@example.com` |
| SMTP password (`form.smtp_password`) | That sender/provider's SMTP credential, not the Posteliq admin password |
| SMTP server (`form.smtp_server`) | Actual SMTP host from the alert delivery service |
| SMTP port (`form.smtp_port`) | Provider's supported port; form starts at 465 and permits 1–65535 |
| Recipients (`form.recipient_list`) | One authorized operations address per line; source splits at newline |

Save settings, re-open to confirm and verify an actual supported test/alert delivery before relying on it. If the mail server itself fails, an alert route that depends on that same server can also fail. Reputation checks involve external lookups; keep message content/secrets out of labels and diagnostic requests.

## Forward and BCC: exact rule fields

| Form / field | What the admin enters |
| --- | --- |
| Forward status (`active`) | On/off for the rule |
| Forwarded user (`address`) | Source address, e.g. `sales@example.com`; immutable in edit |
| Receiving user (`goto`) | Authorized destination address(es) in the displayed supported format; start with one `owner@example.net` and test |
| Forward domain (`domain`) | Hidden with `v-if=false` in this UI; not a field you need to fill |
| BCC source (`address`) | Address the rule matches; inspect whether your deployment permits a domain-wide value before broadening scope |
| BCC copy-to (`goto`) | Authorized archive/destination mailbox |
| BCC type (`type`) | Sender matches outgoing sender; Recipient matches recipient. Choose the direction you intend |
| BCC status (`active`) | On/off; inspect rule after save |

Example: the admin configures a Recipient BCC rule for a customer support address to an approved archive mailbox, then sends one authorized test into that support address and checks both deliveries. A forward can change routing; BCC makes an additional copy. Do not assume forwarding retains a local copy without testing the deployed rule. Never create a source→destination→source loop.

## Administrator settings

Change username/password through the portal's supported form. Use a unique password; store it in a password manager. Test a second login before ending your current session. The IP whitelist restricts which network addresses may reach the portal: add your actual stable egress IP and preserve an emergency recovery path before enabling it. A changing mobile IP can lock you out.

API access/documentation settings control integration access and documentation visibility. Use the Send API guide for the exact request shape and token placement. Keep tokens server-side; do not place them in public JavaScript, screenshots, URLs, or this search field. Rotate compromised credentials using the supported application controls.

## Forwarding and BCC

A forward sends a received message to another address. BCC (blind carbon copy) silently adds a copy according to its configured rule. Choose only authorized source/destination addresses. Verify the direction and scope shown in the form before saving; test with a message you are authorized to send. Avoid loops where two addresses forward to each other. These rules can expose message contents, so do not add third-party destinations casually.

## Mail services and configuration editors

Postfix handles mail transport, Dovecot handles mailbox access, Rspamd handles spam filtering, and Roundcube is webmail. Service status and restart controls affect the actual mail server. Restart only the relevant service after understanding its dependency and preserving configuration. Back up the current configuration before editing raw service settings. A syntactically invalid change can interrupt mail.

## Delivery queue parameters

The queue is mail waiting for another attempt. Read the actual currently loaded values before changing them; this guide deliberately does not prescribe universal defaults.

| Parameter | Plain-language meaning |
| --- | --- |
| bounce_queue_lifetime | How long an undeliverable notification can remain queued |
| maximal_queue_lifetime | Maximum time an ordinary queued message is retried |
| minimal_backoff_time | Minimum wait before retrying a deferred delivery |
| maximal_backoff_time | Upper limit for retry backoff |
| queue_run_delay | Interval between deferred-queue scans |
| trigger_timeout | Timeout for communication with a mail service trigger |

These are Postfix duration settings. Preserve the units and supported syntax of your installed version; consult its configuration documentation before entering a new value. Do not substitute milliseconds or bare integers without checking their meaning. Aggressive retries can worsen provider throttling. Queue deletion is destructive; a forced resend can create duplicate messages. Inspect individual errors before using bulk actions.

A duration such as `5m` means five minutes in Postfix duration syntax, `1h` one hour and `1d` one day; these are syntax examples, not replacement defaults. Read the existing values in the form, change only the intended parameter and verify the saved configuration. Check the installed version's [Postfix parameter reference](https://www.postfix.org/postconf.5.html) before tuning.

## Service editor and queue actions

Service Name and Status identify actual containers. Restart acts on that selected service and can interrupt connections. The Config action is enabled for Postfix/Dovecot/Rspamd in this source. The raw `content` editor contains service-specific configuration: retain a copy, use that service's syntax, save only a reviewed change, and inspect service status/logs. This is not a generic form into which you paste DNS TXT records or provider API keys. Rspamd GUI opens its separate spam-filter application; its version-specific internal controls are not Posteliq mailbox fields.

Queue list/log views show pending delivery and diagnostic output. Select the exact message/queue ID before retry/delete actions. A flush asks the queue to attempt delivery; it cannot bypass remote rejection or DNS failure. Delete discards queued messages and is not a safe substitute for fixing an error. The queue-log dialog's open/close state and table pagination are display controls, not mail configuration.

## Logs and statistics

Operation logs record administrator actions; error/service logs explain failures. Record the timestamp, domain, recipient and error code when troubleshooting, and redact personal data before sharing. SMTP 4xx errors generally indicate a temporary failure; 5xx indicates a permanent rejection for that attempt. The full response is needed to determine the cause. Open and click percentages are estimates, not proof that a human read a message.

Overview domain (`domain`), date range (`dateRange`), provider (`providers`) and quick period (`activeFilter`) scope the report. Operation-log type (`tableParams.type`) and keyword (`tableParams.keyword`) filter records. Pagination/page size and detail dialogs only control display; they do not alter delivery or retention. For a failure, narrow to the time/domain, open the failed-delivery detail, capture its exact SMTP response, fix the underlying cause and retry only the intended message.
