# Campaigns and Send API: field values, safe test and reporting

Admin location: **Email Marketing** or **Send API**. First verify the sending domain/mailbox/relay and prepare the audience and template. None of these fields asks for your Cloudflare account credentials or VPS root password.

## Campaign create / edit

| Field | Value source / example | Effect |
| --- | --- | --- |
| From (`addresser`) | Select an existing sender, e.g. `hello@example.com` | Actual sending address; verify its domain and route first |
| Display name (`full_name`) | `Acme Support` | Human-readable sender name, not authentication username |
| Subject (`subject`) | `Your Acme service update` | Required email subject; preview personalization |
| Recipient group (`group_id`, displayed `groupName`) | Existing intended contact group | Group membership determines audience; cannot be changed in the edit path shown by this UI |
| Tags (`tag_ids`) | Tags within selected group | Narrows the intended audience |
| Tag logic (`tag_logic`) | OR / AND / NOT | OR matches any chosen tag, AND all, NOT excludes chosen matches; confirm computed audience/count before sending |
| Template (`template_id`, `templateContent`) | Select saved template and inspect preview | Content is loaded from that template, not from a VPS file path |
| Save outbox (`is_record`) | Hidden with `v-if=false`; source initializes it to `1` | This is not currently an editable switch, even though a bound field exists in source |
| IP warmup (`warmup`) | On to associate the campaign with the application's sending-IP warmup/rate limiting | Limits sending rate; does not repair poor reputation or override provider limits |
| Unsubscribe (`unsubscribe`) | Include unsubscribe mechanism for applicable mail | Verify the generated link works with the group settings |
| Track clicks (`track_click`) | Enable if wanted/appropriate | Rewrites/tracks links; check final destinations |
| Track opens (`track_open`) | Enable if wanted/appropriate | Open signal is not proof of a person reading the message |
| Thread mode (`threadsType`) | Automatic or custom | Controls sending parallelism, not mailbox count |
| Threads (`threads`) | Custom integer 1–100 in this UI | Start low, e.g. `1`, for your first test; provider limits still apply |
| Send mode (`sendTimeType`) | Now or scheduled | “Now” can start real delivery after confirmation |
| Start time (`start_time`) | Intended date/time in the configured scheduling context | Check system timezone and displayed saved schedule, especially when browser/server zones differ |
| Remark (`remark`) | Internal label, e.g. `Acme December update` | Helps find the task later |
| Test email (`testEmail`) | An address you control and are authorized to email | Test one recipient before a production audience |

Admin example: create a test group with one controlled address → select verified sender → choose a simple saved template → fill subject/name → keep low concurrency → send test → verify sender, rendered variables, links, unsubscribe and headers → inspect actual audience count → schedule the production task. Test delivery can have side effects such as tracking/recipient records; use dedicated test data.

Task lists provide keyword/page controls and task status/actions. Read the exact confirmation before starting, pausing, restarting or deleting. A retry can resend to some recipients; first inspect task detail and recipient delivery statuses. Analytics date range (`dateRange`) and providers (`providers`) change the report scope, not the campaign's recipients.

## Send API configuration

| Field | Enter / select |
| --- | --- |
| API name (`api_name`) | Internal purpose, e.g. `Acme order notifications` |
| From / domain (`addresser`, `domain`) | Existing verified sender; domain follows selection |
| Display name (`full_name`) | `Acme Orders` |
| Subject (`subject`) | Intended subject/default required by this sending configuration |
| Template (`template_id`, `template_content`) | Saved template; preview/edit from the form |
| Active (`active`) | On=`1` to permit use, off=`0` to disable this sending configuration |
| Unsubscribe (`unsubscribe`) | Intended unsubscribe behavior; match message purpose and template |
| Click/open tracking (`track_click`, `track_open`) | Explicit on/off choices; verify generated links and privacy expectations |
| IP whitelist (`ip_whitelist`) | Comma-separated actual caller egress IPs, e.g. `203.0.113.20` as an illustration only. Empty means no IP restriction |
| Group (`group_id`) | Existing group for this API's recipient handling; inspect the UI's auto-create behavior when not selected |
| API test recipient (`recipient`) | Your controlled external test address |

The whitelist IP is the **application server's public outbound IP as seen by Posteliq**, not necessarily the Posteliq VPS IP, Cloudflare proxy IP, or the developer's laptop IP. Account for the deployed proxy/network setup and test the restriction. Never whitelist a copied documentation IP.

After saving, use the generated sending key and the release's [Send API guide](/help-center/api_mail_guide.html). Use the exact endpoint, method, headers and payload documented by your running release; keep the key in your application's server-side secret store. Do not expose it in browser JavaScript or confuse it with the global management API token in Settings. Test a single message, verify receipt/logs, then integrate the customer's application. Disable/rotate compromised access through the supported release workflow.

API list time range (`tableParams.time_range`), active-state and keyword filters narrow displayed records. Copy-key actions expose a secret to your clipboard: do not paste it into Help. Overview/detail reports explain counts; accepted/queued/delivered status does not guarantee inbox placement. Bounces, deferrals, opens and clicks represent different events.
