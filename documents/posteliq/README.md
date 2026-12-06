# Posteliq documentation

This directory contains the publishable, offline-capable Posteliq documentation. It is a rebranded and sanitized copy of the upstream BillionMail documentation downloaded on 6 December 2026.

The original, unmodified reference is retained in [`../upstream-reference/`](../upstream-reference/) for attribution and audit purposes. Posteliq remains licensed under AGPL-3.0; see the repository [`LICENSE`](../../LICENSE).

## Read locally

From the repository root:

```bash
python3 -m http.server 8000 --directory documents/posteliq/website
```

Then open <http://localhost:8000/>. The documentation contains no executable JavaScript, telemetry, or automatic requests to BillionMail/aaPanel services.

## English guides

- [Introduction](website/en/start/what.html)
- [Preparation](website/en/start/preparation.html)
- [Install script](website/en/start/quickstart.html)
- [Docker installation](website/en/start/docker.html)
- [Email marketing](website/en/start/marketing.html)
- [Template variables](website/en/start/template_variables.html)
- [Spintax](website/en/start/spintax.html)
- [Contacts](website/en/start/contacts.html)
- [Send API](website/en/start/api_mail_guide.html)
- [API usage](website/en/start/api_usage_guide.html)
- [Domains and DNS](website/en/start/domain.html)
- [Mailboxes](website/en/start/mailbox.html)
- [SMTP relay](website/en/start/smtp.html)
- [Server reputation](website/en/start/reputation.html)
- [Multiple IPs](website/en/start/multiple_ips_bind_domains.html)
- [Hostname](website/en/start/myhostname.html)
- [Operation commands](website/en/start/commands.html)
- [FAQ](website/en/start/faq.html)
- [Support](website/en/start/support.html)

Chinese versions are available under [`website/zh_CN/`](website/zh_CN/).

## Support

- Repository: <https://github.com/nikrai007/Posteliq>
- Issues: <https://github.com/nikrai007/Posteliq/issues>

