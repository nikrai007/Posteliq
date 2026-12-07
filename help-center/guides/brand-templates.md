# Brand profile, AI templates and drag editor: admin field reference

These settings tell Posteliq how to prepare a customer's email content. They do not rename the global Posteliq application, change the customer's DNS or provision an inbox. Use customer-approved brand material. Save each tab and reload to verify persistence.

## Mail Domain → Edit → Project Details

| Field/action | Admin value / example |
| --- | --- |
| Project name (`project_name`) | `Acme customer updates` |
| Description (`description`) | Plain description of audience, service and tone; no secrets |
| Primary logo (`primary_logo`) | Approved main logo image; inspect uploaded preview |
| Secondary logo (`secondary_logo`) | Alternate approved logo for the intended background |
| Favicon (`favicon`) | Small brand icon for this domain's brand context; not a guarantee that global portal tab branding changes |
| Knowledge title (`knowledgeTitle`) | Useful source label such as `Acme product facts` |
| Knowledge content (`knowledgeContent`) | Accurate customer-approved reference text, e.g. support hours and product descriptions; preview before save |
| Knowledge upload / preview / delete | Import supported source content, inspect extracted text, remove obsolete entries deliberately |

Brand website import and AI generation can send the selected content to your configured AI provider. Do not add passwords, customer mailbox contents or private records to a brand knowledge entry unless that processing has been intentionally authorized. Importing a logo here does not automatically fix its geometry or generate a new animation.

## Company Profile

| Field | Example / purpose |
| --- | --- |
| Legal company name (`legal_company_name`) | Customer's correct business name, e.g. `Acme Example Ltd` |
| Website (`web_site`) | Customer's public HTTPS website, e.g. `https://www.example.com` |
| Additional information (`company_profile`) | Approved company description |
| Contact email (`email`) | Customer's intended published contact, e.g. `support@example.com` |
| Phone (`phone`) | Customer-approved public phone with country code |
| Support URL (`support_url`) | Real support page, e.g. `https://www.example.com/help` |

An organization-number control is commented out in this source: do not look for a working field solely because old screenshots mention it.

## Styling, sitemap and footer

| Field | Value / example |
| --- | --- |
| Accent (`accent_color`) | Brand action color, e.g. `#C7192D` |
| Text (`text_color`) | Legible foreground, e.g. `#202631` |
| Page background (`page_background`) | Outer email background, e.g. `#F3F4F6` |
| Container background (`container_background`) | Content panel background, e.g. `#FFFFFF` |
| Footer link (`link_footer_color`) | Color readable on the footer background |
| Social link (`link_social_color`) | Color for social links; check contrast |
| Heading font (`heading_font`) | Email-safe stack, e.g. `Arial, sans-serif` |
| Body font (`body_font`) | Email-safe readable font stack; a font name does not install/embed a font |
| Sitemap title (`item.title`) | Link label, e.g. `Support` |
| Sitemap path/URL (`item.uri_path`) | Actual customer page, e.g. `https://www.example.com/help`; verify rendered link |
| Copyright (`copyright_text`) | Customer-approved footer attribution |

Save sitemap rows with their own save action; both title and URL are required. Deleting a sitemap row removes that link from brand data, not the actual website. Disclaimer is commented out in the current footer form. The separate Typography and AI Settings tabs are not enabled in the current domain tab map; the active Styling tab already contains font fields. A dormant AI prompt field (`prompt`) is not an available configuration promise.

## Template creation, HTML and AI

| Field | What the admin supplies |
| --- | --- |
| Template name (`temp_name`) | `Acme welcome v1`, an internal searchable label |
| Type (`add_type`) | HTML=`0` or Drag=`1`; type selection is disabled in edit |
| HTML (`html_content`, legacy `content`) | Email HTML, not a full web app requiring JavaScript; retain intended generated variables |
| Drag config (`drag_data`) | Maintained by the visual editor; do not paste server credentials here |
| Source domain (`sourceDomain`) | Existing domain whose brand information should guide the AI template |
| Model (`currentModelTitle`) | Configured enabled model with suitable capability |
| Prompt (`questionContent`) | Specific content request, e.g. “Write a concise Acme welcome email with one support link” |
| SpinTax (`useSpinTax`) | Enable only for intentional text variations |
| SpinTax length (`spinTaxLength`) | Requested variation setting exposed by the current UI; inspect the generated variants before use |
| Preview code (`previewCode`) | Generated HTML to inspect/edit in the preview workflow |

Use [template variable syntax](/help-center/template_variables.html) and [SpinTax examples](/help-center/spintax.html); do not invent handlebars variables from a contact column name. AI output needs review for factual claims, links, customer branding and unsubscribe handling. Send a controlled test after saving. Model/provider setup is in [AI settings](/help-center/ai-video.html).

## Drag editor: field-by-field controls

Select a block on the canvas before changing its properties. Page settings affect the whole email; row settings affect the row; column settings affect one column; block/container settings affect the selected element. This scope distinction prevents an admin from changing the whole layout while intending to adjust one button.

| Control | Meaning / small example |
| --- | --- |
| Page background / width | Outer background and content width; e.g. `#F3F4F6`, `600` in the width control's pixel unit; test on narrow screens |
| Row background / content background | Outside row area versus the content inside it |
| Column Add/Delete and selected column | Changes the row structure; deletion can remove its content. Inspect the selected column first |
| Column background, padding, border | Style of that column, not all columns |
| Text / header content | Edit the visible words on the canvas; use approved copy |
| Heading preset (`head`) | UI presets H1=22px, H2=20px, H3=18px, H4=16px; then check the rendered result |
| Font weight | Regular/bold choice or offered weight; use to indicate hierarchy |
| Font size | Text size in the shown unit, e.g. 16 px for body copy |
| Text color (`color`) | Foreground color; ensure contrast with background |
| Line height | Distance between baselines, expressed as a percentage in this editor; e.g. `150%` is 24px with 16px text. The control's initial value is `120%` |
| Letter spacing | Extra character spacing; start at 0 for body text |
| Alignment (`textAlign`) | Left/center/right as offered; affects the chosen container |
| Padding | Internal top/right/bottom/left spacing, e.g. 16 px; use separate sides only when needed |
| Border | Width, style and color; e.g. 1 px solid `#D1D5DB`, with per-side controls where offered |
| Rounded corners (`borderRadius`) | Corner radius, e.g. 8 px; preview in actual email clients |
| Width / auto width | Automatic content sizing or explicit size in the offered unit; avoid forcing wide elements beyond the email |
| Button background / text color | Button fill and foreground; check readable contrast |
| Button/link URL (`href`) | Real destination, e.g. `https://www.example.com/help`; not a VPS path |
| Open link in new tab (`target`) | `_blank` on / `_self` off; recipient client may control actual navigation |
| Unsubscribe switch | Sets the generated expression `{{ UnsubscribeURL . }}` and disables manual URL input; preserve the expression |
| Image URL (`src`) | Public HTTPS image reachable by recipients; localhost/private disk URLs will not work |
| Image alternative text (`alt`) | Description such as `Acme logo`, used when images are unavailable |
| Image link | Optional destination when the image is clicked |
| Menu items | Add/edit/remove each label and destination; layout controls horizontal/vertical display |
| Divider width / line (`borderTop`) | Separator length plus line width/style/color |
| Container padding/alignment | Spacing/placement around the block, separate from its internal button/text styling |

The editor saves through its existing workflow; still reopen the template and verify the saved version. Use the provided preview/undo/redo controls where present. A browser preview cannot reproduce every email client: verify one received message on desktop and mobile, with remote images blocked as well as loaded. External image URLs intentionally cause recipients' clients or their image proxies to request those hosts.
