# BillionMail documentation reference

Archived on 2026-12-06 for the Posteliq rebrand and documentation migration.

## Contents

- `website/en/`: the English website home page and 21 documentation pages.
- `website/zh_CN/`: the Chinese website home page and 21 documentation pages.
- `website/assets/`: every same-origin image, stylesheet, script, and font referenced by the archived pages.
- `repository/`: upstream READMEs, repository guides, release metadata, and tag metadata.

The website archive contains 44 HTML pages and 146 same-origin assets. Google Analytics and the upstream visitor-tracking script were removed from the archived HTML so opening the reference copy does not report visits to those services.

## Documentation pages

Both English (`/start/`) and Chinese (`/zh_CN/start/`) copies were archived for:

- `what`, `who`, `preparation`, `quickstart`, `docker`
- `marketing`, `template_variables`, `spintax`, `contacts`
- `api_mail_guide`, `api_usage_guide`
- `domain`, `mailbox`, `smtp`
- `commands`, `reputation`, `multiple_ips_bind_domains`, `myhostname`
- `demo`, `support`, `faq`

Primary sources:

- <https://www.billionmail.com/>
- <https://www.billionmail.com/start/what.html>
- <https://github.com/Billionmail/BillionMail>
- <https://api.github.com/repos/Billionmail/BillionMail/releases>
- <https://api.github.com/repos/Billionmail/BillionMail/tags>

## Use in Posteliq

Keep this directory as an immutable upstream reference. Create rewritten Posteliq documentation in a separate directory instead of globally replacing names in these files. Preserve license and upstream attribution, verify every command against the Posteliq repository and image names, and remove upstream analytics/support links before publishing.

To preview the archived website with root-relative assets working, run an HTTP server from the `website` directory. Do not publish this reference directory directly.
