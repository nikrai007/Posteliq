# Mail domains, Cloudflare DNS, hostname, IP and certificates: field guide

Admin location: **Mail Domain → Add / Edit → Domain Configuration**. Posteliq stores domain/mail settings. Your authoritative DNS provider publishes DNS. Your VPS provider configures reverse DNS and routed IPs. Saving one does not automatically perform the other two.

## Domain form: every value

| UI field (source name) | Enter / obtain from | Example and effect |
| --- | --- | --- |
| Domain (`domain`, `domainTit`) | Customer's owned mail domain; no scheme, path or email address | `example.com` for `hello@example.com`; existing domain is read-only when editing |
| Quota (`quota`) | Storage allowance you agreed for this domain | `25` with `GB`; not a VPS IP or disk path. Check individual mailbox limits and physical capacity separately |
| Quota unit (`quota_unit`, `unit`) | Unit paired with quota | Add form offers GB/MB. Detailed configuration also has B/KB/TB. `5 GB` is 5 × 1024³ bytes |
| Mailbox count (`mailboxes`) | Maximum mailbox allowance for this domain | `5` for five planned addresses; it does not create five mailboxes |
| Dedicated outbound IP (`outbound_ip`, `domainIp`) | Additional IP actually routed/configured on your VPS | Leave unset for normal existing routing. Never enter Cloudflare's proxy IP, your laptop IP, a hostname, or a made-up IP |
| Hostname (`hostname`) | Configured mail identity with matching DNS/TLS and appropriate PTR | `mail.example.com`; no `https://` or port |
| Global catch / catch-all (`email`, `catch_email`) | Intended destination for otherwise unknown addresses | An existing `catchall@example.com`, if wanted; blank to avoid catch-all. This can receive typo/spam traffic; it is not a way to create named inboxes |
| Create brand info (`initAi`, `brandInfo`) | Optional AI-assisted brand import | Enable only after configuring an AI provider and authorizing website content processing; ordinary mail setup does not require it |
| Specify domain / website (`urls[index]`) | Public website to extract brand information from | `https://www.example.com`; this is website context, not MX, API base URL or SMTP server |

Click **Test Connection** after configuring a dedicated outbound IP. This test is not a complete deliverability test. Save, reopen the record and verify values; then use the DNS status/check action. Do not assume a zero quota/count means unlimited unless your deployed backend explicitly confirms it.

## DNS worksheet: where each record goes

Example only: customer domain `example.com`, mail host `mail.example.com`, reserved example IPv4 `203.0.113.10`. Replace the IP with your VPS's actual public routed address. In Cloudflare select **the customer's zone → DNS → Records**. If another service is authoritative, make the changes there instead.

| Type | Name in example zone | Content | Where the value comes from |
| --- | --- | --- | --- |
| A | `mail` | Actual VPS IPv4 | VPS provider; use **DNS only** for a mail host |
| AAAA | `mail` | Actual working IPv6, only if mail is configured for it | VPS provider/network; do not publish broken IPv6 |
| MX | `@` | `mail.example.com`; priority as specified by your installation, e.g. `10` | Posteliq's domain DNS view; target is a hostname, not an IP or URL |
| TXT SPF | `@` | Exact authorized sending policy for your domain | Posteliq/direct-send configuration plus any intentional relay/provider requirements |
| TXT DKIM | Selector name shown by Posteliq, such as `selector._domainkey` | Entire generated public TXT value | This installation's Domain DNS screen; never invent the selector or copy another domain's key |
| TXT DMARC | `_dmarc` | Your reviewed policy; initial monitoring example `v=DMARC1; p=none` | Admin's policy. `p=none` monitors and does not request rejection; move to enforcement only after legitimate senders align |
| PTR / reverse DNS | Actual outbound server IP | Configured mail hostname | **VPS provider**, not an ordinary TXT/A record in Cloudflare |

SPF has one `v=spf1` record at a given name: merge authorized senders into that policy instead of adding conflicting SPF records. Do not blindly replace an existing policy used by another legitimate application. DKIM public keys go in DNS; DKIM private keys remain on the server. A DMARC reporting `rua=mailto:...` address, if used, must be a mailbox/reporting destination you control and are prepared to monitor.

Cloudflare's normal web proxy does not carry SMTP/IMAP traffic: keep mail-host A/AAAA records **DNS only**. MX/TXT records are not web-proxied. Cloudflare Email Routing, if enabled, can manage MX records: resolve that conflict before moving inbound mail to Posteliq. See [Cloudflare email records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/email-records/), [email troubleshooting](https://developers.cloudflare.com/dns/troubleshooting/email-issues/) and [SPF record uniqueness](https://developers.cloudflare.com/email-service/reference/troubleshooting/) (checked 7 December 2026).

## Check the result

```sh
dig +short A mail.example.com
dig +short MX example.com
dig +short TXT example.com
dig +short TXT selector._domainkey.example.com
dig +short TXT _dmarc.example.com
dig -x 203.0.113.10 +short
```

Replace `selector` and the example IP first. Compare authoritative DNS and public resolver answers; caches can retain old values until TTL expires. Click Posteliq's check/refresh after propagation. A green DNS check is useful but does not prove IP reputation, mailbox login or inbox placement.

## DKIM record format and rotation

The DNS panel's `dkimKeySize` selector offers `2048` and `1024`. In this source it selects which returned record to display (`dkim` or `dkim_short`), including the corresponding host name; switching the radio alone does **not** generate or rotate a key. Copy the matching host and entire value together. If an administrator separately rotates server signing keys, update the corresponding DNS record and verify a new test message; do not rotate during a production send without a rollout plan.

## Domain SSL and certificate fields

| Field/action | What the admin supplies / checks |
| --- | --- |
| Certificate method / tab (`menu`) | Choose the available issuance or existing-certificate workflow. Automatic issuance requires the challenge's DNS/network prerequisites |
| Private key (`certInfo.key_pem`) | Matching PEM private key from your certificate issuance; keep complete BEGIN/END lines and never share it |
| Certificate (`certInfo.cert_pem`) | Matching PEM certificate and required chain for the hostname clients use; not the private key |
| Apply / renew / check logs | Inspect success, expiry and hostname coverage; test web and mail protocols after renewal |

The global portal certificate and a domain mail certificate are separate configuration contexts. Issuing one certificate does not prove every service is using it. IP status/blacklist detection and Not Spam guidance help investigate delivery; they do not change DNS or guarantee recipients will accept mail. External reputation checks necessarily query external DNS/check services; they are not evidence that message bodies are being uploaded.
