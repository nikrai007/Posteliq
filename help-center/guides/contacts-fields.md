# Contacts, consent, tags and subscription pages: admin field guide

Admin location: **Contacts**. These records are recipients, not hosted mailboxes. Values come from the customer's authorized contact list and your subscription policy, not the VPS or Cloudflare. Preserve existing opt-outs when importing customer data.

## Groups

Group Name (`name`): a label such as `Acme newsletter`; rename changes the label, not the customer's mail domain. Opt-in (`double_optin`): Single (`0`) or Double (`1`). Single accepts a subscription without a separate confirmation; Double requires confirmation. Choose according to the intended consent flow and configure confirmation content before publishing the form. The campaign shortcut Create Group also offers `status`: Confirmed=`1`, Unconfirmed=`0`, plus CSV upload (`file_data`, with detected `file_type`). Use the contact CSV example below and inspect the new group before sending.

Group keyword search filters names. Export CSV/TXT is a contact export, not mailbox backup. Settings opens the selected group's form and subscribe/unsubscribe configuration. Check the group name before editing, exporting or deleting it.

## Import subscribers

| Field | Enter / select | Example / consequence |
| --- | --- | --- |
| Overwrite (`overwrite`) | No=`0`, Yes=`1` | Start with No; overwriting existing records can replace stored attributes/status |
| Subscription status (`default_active`) | Subscribed=`1`, Unsubscribed=`0` | Import opt-outs as unsubscribed; a previous purchase alone is not a reason to override their choice |
| Confirmation status (`status`) | Confirmed=`1`, Unconfirmed=`0` | Use Confirmed only when confirmation/consent is established; this is separate from subscribed status |
| Group (`group_ids`) | One or more existing groups | `Acme newsletter`; select deliberately even if UI validation permits an empty selection |
| Data mode (`import_type`) | Upload CSV=`1`, paste=`2` | Choose the mode matching your data |
| File | UTF-8 CSV using the displayed/downloaded sample headers | Not XLSX renamed to CSV |
| Paste data (`contacts`) | Addresses in the format instructed beside the field | Use one test address first; use CSV for structured attributes |

Source sample format (JSON inside CSV needs doubled quotes):

```csv
email,attributes
alex@example.net,"{""first_name"":""Alex"",""city"":""Pune""}"
```

After import, inspect counts, a sample record, group membership and statuses. A successfully parsed file does not prove all addresses are deliverable. Use the supplied download-template action when unsure about the deployed backend's format.

## Edit a subscriber

| Field | Meaning / example |
| --- | --- |
| Email (`email`) | Existing address; read-only in edit |
| Subscription (`active`) | Subscribed `1` / unsubscribed `0`; preserve opt-out decisions |
| Groups (`group_ids`) | Current membership; disabled in this edit form |
| Status (`status`) | Confirmed `1` / unconfirmed `0`; not the mailbox active flag |
| Attributes (`attribs`) | Valid JSON object such as `{"first_name":"Alex","city":"Pune"}`. Match template field names exactly; no trailing commas |

Example: an admin imports a customer list with a `city` attribute, then previews a template with that record. A missing attribute will not be fixed by changing DNS. Keep personalization syntax aligned with [template variables](/help-center/template_variables.html).

## Tags and audience selection

| Screen / field | What to enter / do |
| --- | --- |
| Tag Name (`name`) | Descriptive segment label, e.g. `paid-plan` |
| Tag Group (`group_id`) | Group that owns the tag; disabled during edit |
| Bulk tagging Group / Tags (`group_id`, `tag_ids`) | Select the group and tags to apply |
| Bulk data (`data`) | Explicit address list in the format shown; one address per line for the displayed list workflow |
| Bulk action (`mark_include`) | Tag these=`1`, tag except these=`0`; the latter can affect a much larger audience |
| Subscriber batch tags (`tag_ids`, `action`) | Selected tags, Add=`1` / Remove=`2`; check selected subscribers first |
| Subscriber filters | Group, subscription state, tags, activity state, activity interval and keyword narrow the list; they do not automatically mutate records |

Activity intervals include 7, 30, 90, 180 and 365 days. Tracking-based activity can be affected by privacy software. Before a bulk action verify both the filter and selected rows; “tag except” is not “remove tag”.

## Group settings → Subscribe

All these values are configured **in Posteliq for the selected group**. Destination pages must already exist on a website you control; entering a URL does not create the page or its DNS record.

| Field | Value and small example |
| --- | --- |
| List type (`double_optin`) | Double Opt-in for a confirmation step, Single for the intended single-step flow |
| Confirmation subject (`confirm_subject`) | `Confirm your Acme newsletter subscription` |
| Confirmation URL (`confirm_url`) | Your intended confirmation page URL, e.g. `https://www.example.com/confirm`; follow the UI's generated-link/token instructions |
| Confirmation email HTML (`confirm_mail_html`) | Branded content retaining the required generated confirmation link; changing its label is different from removing its token |
| Welcome subject (`welcome_subject`) | `Welcome to Acme updates` |
| Success URL (`success_url`) | `https://www.example.com/subscribed`, a real page shown after success |
| Send welcome email (`send_welcome_email`) | On=`1` only if the welcome message is desired |
| Welcome HTML (`welcome_mail_html`) | Your welcome content; preview before enabling |
| Already subscribed URL (`already_url`) | `https://www.example.com/already-subscribed`, a real explanatory page |

The Subscribe Form/Code tabs provide embed code. Copy the generated code into the authorized customer's website, retaining the form action and hidden identifiers; do not paste an admin token into public HTML. Make sure the generated public base URL is the intended HTTPS host (Settings → Reverse proxy address). Test with a fresh authorized address: submit → confirmation if enabled → successful state → welcome if enabled. Check Posteliq's resulting record, not only the browser's success page.

## Group settings → Unsubscribe

| Field | What to enter |
| --- | --- |
| Subject (`unsubscribe_subject`) | `You have been unsubscribed from Acme updates` |
| Redirect URL (`unsubscribe_redirect_url`) | Your real page, e.g. `https://www.example.com/unsubscribed` |
| Send unsubscribe email (`send_unsubscribe_email`) | On/off depending on your intended notification behavior |
| HTML (`unsubscribe_mail_html`) | Clear confirmation content; do not turn it into another promotional message |

Test the generated unsubscribe link from a real test email. Verify the contact becomes unsubscribed and is excluded from the next applicable send. A redirect alone does not prove the database status changed. Preserve the template's generated unsubscribe expression instead of hardcoding one recipient's link.

## Suspend list and scans

Automatic scan (`autoScan`) controls ongoing scanning; review its confirmation before enabling. Manual scan Group (`group_id`) selects the group. Method (`oper`): `1` no operation/report, `2` add to exception table, `3` delete from group. Start with report-only when investigating. Inspect scan logs and affected addresses before a mutating scan. Removing a contact from a group or the suspend list does not repair their remote mailbox and does not create consent. Keyword search only filters results.
