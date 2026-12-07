# Admin runbook: initial VPS setup and onboarding a mail customer

Audience: Posteliq administrators only. This is your operating checklist when a customer asks you to host email. The customer does not configure Posteliq and does not receive your administrator login. Examples below use reserved example domains/IPs; replace them before use.

## 1. Decide what the customer is buying

| Request | What the admin creates | What it does not create |
| --- | --- | --- |
| An inbox such as hello@example.com | Mail domain, mailbox, DNS, TLS, client access | A marketing subscriber or billing subscription |
| Newsletters | Verified sender/mailbox or relay, contact group, template, campaign | An inbox for each recipient |
| Application email | Verified sender, Send API configuration and restricted sending key | A customer portal admin account |

The current UI does not provide a complete reseller billing system, per-customer isolated admin dashboard, plan checkout, or automated invoicing. Keep your customer/account records separately. A mailbox's **User Type** is not evidence of tenant isolation; leave ordinary customer mailboxes as General. Do not share the global admin/API token with customers.

## 2. Collect these details before making changes

Ask for the domain they own; proof/authorization to change its DNS; who manages authoritative DNS; requested addresses and display names; quota per mailbox; aliases/forwarding destinations; whether existing mail must be migrated; and the named customer contact for handover. Record whether the service is inbox hosting, campaign sending, API sending, or a combination.

For existing email, export the current MX/TXT records and inventory mailboxes, aliases and old messages first. Changing MX does not migrate old mail. Agree a cutover window, prepare the new mailboxes, plan a separate tested IMAP migration if needed, and retain the old service during verification. Do not remove the existing provider first.

## 3. Prepare your VPS once

Use the repository's [Docker installation guide](/help-center/docker.html), [preparation guide](/help-center/preparation.html) and the installed release's installer/README. The Compose file is the authority for deployed ports and volumes; local preview settings are not a production recipe.

| Where you act | Value/action | How you verify |
| --- | --- | --- |
| VPS provider console | Public, routed IPv4; mail permitted by provider; inbound TCP 25; outbound TCP 25 for direct delivery | Ask provider about restrictions; a working SSH/website connection does not prove SMTP works |
| VPS + provider firewall | Allow only required published service ports below; preserve your SSH access | Check both provider security group and host firewall |
| VPS disk/volumes | Capacity for all mailboxes, logs, database and backup headroom | Inspect Docker volumes/mounts and free disk; never remove volumes to fix login |
| DNS console | Portal hostname A record to your actual public VPS IP | Resolve the hostname from outside the server |
| VPS reverse proxy / Posteliq network settings | HTTPS host, certificate and internal upstream matching deployment | Browser login over HTTPS and valid certificate |
| Posteliq Settings | Unique admin password, timezone, safe path, access restrictions | Re-login in another session before closing the working session |
| Backup system | Database, mail storage, config, certificates and keys; protect secrets | Restore a test backup to an isolated environment |

Default Compose port map (a customized .env can override these):

| Port / direction | Purpose | Admin decision |
| --- | --- | --- |
| TCP 80 inbound | Web HTTP / certificate HTTP challenge | Keep available if the chosen certificate workflow needs it; redirect web use to HTTPS |
| TCP 443 inbound | HTTPS portal/webmail | Expose with a valid certificate |
| TCP 25 inbound | Other mail servers delivering to your mailboxes | Required for normal direct incoming mail |
| TCP 25 outbound | Your server delivering to other domains | Needed for direct delivery; a relay uses its own submission port instead |
| TCP 587 inbound | Authenticated SMTP submission, STARTTLS | For configured customer mail clients |
| TCP 465 inbound | Authenticated SMTP over implicit TLS | Alternative when enabled and tested |
| TCP 993 inbound | IMAP over implicit TLS | Recommended client inbox connection when enabled |
| TCP 995 inbound | POP3 over implicit TLS | Only if you offer POP; IMAP is generally appropriate for multi-device synchronization |
| TCP 143 / 110 inbound | IMAP / POP with STARTTLS where configured | Do not instruct clients to send credentials unencrypted; only expose if needed |
| 127.0.0.1:25432 / :26379 | Default PostgreSQL / Redis host bindings | Keep internal; never open these to customers |

Your requested admin portal is `https://posteliqmail.porteliq.com`. `www.posteliqmail.porteliq.com` is a separate DNS name: add its record, include it in the certificate, and configure its web redirect if you want it to resolve to the primary URL. A DNS alias alone is not an HTTP redirect. Neither portal name automatically becomes a customer's email domain.

Read-only VPS checks from the repository directory:

```sh
docker compose ps
docker compose logs --tail=100
df -h
```

Logs may contain addresses or operational data; redact them before sharing. Do not paste `.env`, passwords or private keys into Help search.

## 4. Example: onboard Acme for hello@example.com

1. **Admin collects:** customer domain `example.com`, requested mailbox `hello`, display name `Acme Support`, agreed quota `5 GB`, and DNS access authorization.
2. **Admin prepares mail identity:** for this example use `mail.example.com`, resolving to the actual mail-server IP. For a shared server you may instead use the established shared mail hostname with its matching certificate/PTR; do not change the server-wide PTR for every new customer.
3. **Admin opens Posteliq → Mail Domain → Add:** enter `example.com`, the planned quota/mailbox allowance and configured hostname. Leave dedicated outbound IP unset unless an additional routed IP is configured. See [domain fields and DNS](/help-center/domain-dns.html).
4. **Admin opens the customer's DNS zone:** add the A/MX/TXT records shown by this installation. The customer's website can remain on its existing host; do not replace its root A record just to configure mail. Verify SPF, DKIM, DMARC and PTR as described in the DNS guide.
5. **Admin opens Mailboxes → Add:** local part `hello`, domain `example.com`, display name `Acme Support`, a unique strong password, quota `5 GB`, quota limit on, General user, active on. See [mailbox fields](/help-center/mailboxes.html).
6. **Admin prepares TLS:** certificate must cover the hostname clients actually use. Verify both IMAP and SMTP, not only the portal's HTTPS certificate.
7. **Admin chooses outbound delivery:** direct delivery if provider/network/IP are suitable, or an explicitly configured SMTP relay. A relay handles outgoing mail; it does not replace incoming MX/mailbox storage. See [relay fields](/help-center/smtp-relay.html).
8. **Admin tests with authorized test accounts:** log in to the new mailbox; send one message to an external test address; reply back; check inbox and spam; inspect received headers for SPF/DKIM/DMARC; test an attachment; verify quota and display name. Confirm an unauthenticated external sender cannot relay mail through your server to an unrelated external recipient.
9. **Admin hands over:** full address, temporary unique password through a secure channel, tested webmail URL, IMAP host/port/TLS, SMTP host/port/TLS with authentication, and your support contact. Never hand over VPS SSH, Cloudflare credentials, relay provider master credentials, or Posteliq admin access.
10. **Admin records acceptance:** customer confirms login/send/receive from the intended Mac/mobile client; record hostname, DNS status, quota, enabled services, backup policy and support owner. Monitor queue and disk after cutover.

## 5. What the admin puts in the handover sheet

| Item | Example / value to supply |
| --- | --- |
| Email / username | `hello@example.com` (full address) |
| Password | The unique mailbox password, delivered separately; never this guide's sample text |
| Incoming server | `mail.example.com`, only after it resolves and its certificate is tested |
| IMAP | `993`, SSL/TLS, if unchanged and enabled in your deployment |
| Outgoing server | Your tested mail submission hostname |
| SMTP | `587` with STARTTLS or `465` with SSL/TLS, whichever you tested; authentication required |
| Webmail URL | The exact tested Webmail link from this installation; the admin portal URL is not necessarily webmail |
| Support | Your own support address and recovery procedure |

This is an **admin handover checklist**, not a consumer Help Center. The admin can use the customer's device type to test the corresponding client, but the help panel stays in the admin UI.

## 6. Follow-up operations

Password reset: confirm the requester is authorized, change only the mailbox password, then update authorized clients. Quota increase: check server free space and the commercial allowance before editing quota. Forwarding: confirm destination ownership and avoid loops. Offboarding: agree retention/export, disable access as appropriate, remove forwarding and API access, and only delete data after approved retention/export. Deleting a marketing subscriber does not delete a mailbox, and deleting a mailbox does not remove marketing consent records.

## 7. Stop points and troubleshooting

No incoming mail: check MX → mail host A/AAAA → inbound 25 → mailbox/domain active → quota → server logs. No outgoing mail: check authentication → sender domain → relay/direct route → outbound firewall → SMTP rejection. Certificate warning: compare the configured client hostname with certificate names and expiry. Login works but sending fails: dashboard access proves only the web service is reachable. Existing customer migration is not complete until both old data and newly arriving messages are verified.
