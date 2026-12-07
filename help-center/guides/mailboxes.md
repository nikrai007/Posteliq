# Mailboxes: create, batch, import, export and hand over access

Admin location: **Mailboxes**. A mailbox is an inbox/account on a configured mail domain. A subscriber in Contacts is a campaign recipient and has no mailbox password. Follow the [admin customer onboarding runbook](/help-center/admin-onboarding.html) before handing over access.

## Add / edit fields

| Field | What to enter | Example / checks |
| --- | --- | --- |
| Email local part (`local_part`) | The part before @ | `hello`, not `hello@example.com`; editing the existing address is disabled |
| Domain (`domain`) | Select the customer's existing mail domain | `example.com` → result `hello@example.com` |
| Display Name (`full_name`) | Human-readable sender name | `Acme Support`; required, and initially follows the local part |
| Password (`password`) | Unique secret generated for this mailbox | UI requires at least 8 characters with uppercase, lowercase and a digit. Use a stronger unique generated value; keep it out of examples/screenshots |
| Quota limit (`quota_active`) | On to enforce the mailbox allowance | On (`1`) / off (`0`); off is not unlimited VPS storage |
| Quota (`quota`) | Mailbox storage number, minimum 1 in the form | `5` |
| Unit (`unit`) | GB or MB | `GB` with `5` means 5 × 1024³ bytes |
| User Type (`isAdmin`) | General for ordinary mail customers | General=`0`, Admin=`1`. This flag is not a verified per-customer portal isolation feature |
| Status (`active`) | Whether the mailbox should be enabled | On=`1`; disabling is not deletion or an export |

When editing, do not assume a masked/returned password is a new plaintext secret. To reset credentials deliberately enter a new unique value, save and test login. Reload the mailbox record to verify quota/status, then test authenticated send and receive.

## Batch add

| Field | Value / practical use |
| --- | --- |
| Domain (`domain`) | Existing customer mail domain |
| Prefix (`prefix`) | Letters, numbers, underscores or hyphens, such as `team`; source adds a sequence number and random letters, e.g. `team0ab`. Empty prefix generates a random one |
| Count (`count`) | Number to generate; UI minimum 1, source backend rejects more than 5000 |
| Password (`password`) | Present in the UI, but the checked-in batch controller does not pass this field to its creation service. That service generates per-account passwords and returns addresses; obtain/reset credentials using the supported mailbox workflow and test before handover |
| Quota limit, quota, unit | Same meaning as individual creation; ensure aggregate capacity |

For a customer with a few named staff addresses, individual creation is clearer than generated numbered accounts. Securely preserve returned batch credentials; never send the entire batch export to one individual customer unless all accounts belong to them.

## CSV import: exact source columns and pitfalls

The UI upload accepts CSV. Importing a contact-list CSV here will not work: mailbox records require account/domain/password information. Source parser recognizes these case-sensitive headers:

| Column | Meaning / example |
| --- | --- |
| `username` | Full address, e.g. `hello@example.com`; source can split this into local part/domain |
| `full_name` | Display name, e.g. `Acme Support` |
| `local_part` | `hello`; keep consistent with username |
| `domain` | `example.com`, already configured |
| `password` | Unique actual plaintext initial password; never omit |
| `password_encode` | Migration-specific encoded-password field; leave out for ordinary new account creation, do not invent an encoding |
| `quota` | Integer **bytes**, e.g. `5368709120` for 5 GiB; unlike UI entry this has no GB selector |
| `quota_active` | Source import currently forces `1` |
| `is_admin` | `0` for ordinary customers |
| `active` | Source import converts zero to active (`1`); verify and explicitly disable after import if required |

```csv
username,full_name,local_part,domain,password,quota,quota_active,is_admin,active
hello@example.com,Acme Support,hello,example.com,REPLACE_WITH_UNIQUE_SECRET,5368709120,1,0,1
```

Replace the secret placeholder before upload. **Source behavior to know:** empty passwords fall back to a weak built-in value; zero quota falls back to `1000`; invalid integers parse as zero. Therefore provide explicit valid passwords/byte quotas and test one record first. These are existing implementation limitations, not recommended settings. The deployed binary can differ from checked-in source, so confirm imported values before any customer handover.

Import can partially succeed. Inspect success/failure counts, check which accounts exist and retry only failed rows. Do not assume an error means all rows were rolled back. Delete securely any temporary CSV containing passwords once the authorized handover/migration is complete.

## Export and list controls

Export domain (`domain`) limits the export scope; select the intended customer domain. Format (`format`) is CSV or TXT. Inspect the file before sharing: it may contain sensitive account fields, and an account-list export is **not an email-message backup**. Domain and keyword filters on the list only change the displayed results. Check selected rows before batch actions. Deleting accounts can remove access/data; export/retention decisions belong to the admin.

## Admin client-validation checklist

Use the complete email address as the username. Test the configured IMAP hostname with port 993/SSL-TLS and authenticated SMTP on 587/STARTTLS or 465/SSL-TLS if those ports are enabled. Enter the customer's mailbox password, not the portal admin password or relay master password. Verify TLS names, send externally, reply back, and confirm synchronization on a second device. Supply the exact tested webmail URL from the installation; do not guess its path from the portal address.
