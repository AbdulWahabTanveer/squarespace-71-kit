# Northfold Studio: pages and copy

Every section is a native Squarespace 7.1 section or block, so the owner can edit it without code. **[block]** names the block or section type used. Prices are plain text, so the owner can change them while they are still being finalised.

---

## Home `/`

**1. Hero** [Section: image background, Fluid Engine]
- Eyebrow (Paragraph 3): `PHOTOGRAPHY · CREATIVE DIRECTION · CONSULTING`
- H1: **Pictures that know what your brand is for.**
- Body: Twelve years behind the camera, now working with small brands and photographers on the part before the shoot: the idea, the shot list and the look that holds it together.
- Buttons: **Book a consultation** → `/services#consultation` (primary) · **See the work** → `/weddings` (secondary)

**2. Services overview** [List section, Cards, 3 items]
| Title | Description | Button |
|---|---|---|
| Creative consultation | **$297 · 60 min, online** <br> A focused hour on your brand's visual direction, with a written shot list within two days. | Book → `/services#consultation` |
| Photography | **From $1,450** <br> Brand, portrait and editorial sessions, planned around how the images will be used. | Explore → `/services#photography` |
| Fine art prints | **From $120** <br> Archival prints of selected work, framed or unframed, shipped from the print lab. | Shop prints → *(Pixieset-style store link)* |

**3. Free guide** [Image + Code Block with MailerLite form, wrapped in `.ml-embed`]
- H2: **The 10-Shot Brand Library**
- Body: The ten photographs every small brand ends up needing, and how to brief each one. Free, as a PDF, straight to your inbox.
- Form: first name, email · button **Send me the guide**
- Success: *Check your inbox: the guide is on its way.*

**4. About** [Image + text]
- H2: **Hi, I'm Maren.**
- Body: I spent a decade photographing weddings and families, and the part clients valued most was the planning, not the camera. Northfold now helps brands and fellow photographers decide what to shoot and why, then shoot it well.
- Link: **More about Northfold** → `/about`

**5. Proof** [Quote block × 2, labelled]
- Small label above: `Sample testimonials (demo content)`
- "We walked out of one hour with a shot list we used for a year." (Ada, ceramics studio)
- "Maren saw what our photos were missing before we did." (Jonah, coffee roaster)

**6. Newsletter** [Code Block, `.ml-embed .ml-embed--inline`]
- H3: **Notes from the studio**: one email a month on light, briefs and the business of pictures.

**Footer** [Footer, Fluid Engine]
- Columns: Studio (About, Journal, Contact) · Services (Consultation, Photography, Prints) · Elsewhere (Instagram, Pinterest)
- Referral line: *Website refresh by Abdul Wahab: demo build.*
- Small print: © Northfold Studio (fictional) · Credits · Privacy

---

## Services `/services` *(new page)*

**1. Intro** [Text]
- H1: **Services**
- Body: Start with a consultation, or come with a project in mind. Every engagement begins with what the pictures need to do.

**2. Creative consultation** [Section with anchor `consultation`; Image + text + Code Block]
- H2: **Creative consultation: $297, 60 minutes, online**
- What you get: a pre-call questionnaire · the call (recorded on request) · a written visual direction and shot list within two business days
- Good for: launches, rebrands, photographers repositioning their own work
- Booking: Code Block with the TidyCal embed in `.embed-frame`, with `.embed-note` underneath: *Times are shown in your timezone. Reschedule up to 24 hours ahead.*

**3. Photography** [Section with anchor `photography`; List section, Cards, 3 items, prices editable]
| Title | Description |
|---|---|
| Brand session | **From $1,450** <br> Half day, up to three looks, 40 edited images, commercial licence. |
| Portrait session | **From $650** <br> Ninety minutes, one location, 20 edited images. |
| Editorial & campaign | **Quoted per project** <br> Planned with your team from the consultation brief. |

**4. Booking information** [Accordion block]
- *How do I book a session?* Start with a consultation, or use the contact form for a quote.
- *Do you travel?* Yes. Travel within 50 miles is included; beyond that it is quoted.
- *When do I get the images?* Within ten business days, in an online gallery.
- *Cancellation?* Sessions move free of charge up to seven days ahead.

**5. Fine art prints** [Image + text + button]
- H2: **Fine art prints**
- Body: A small edition of landscape and travel work on archival cotton paper.
- Button: **Shop prints ↗** → external print store (opens in a new tab)

---

## About (folder)

- **About Northfold** `/about`: kept as it is. Short bio, studio values, contact link.
- **Seven galleries**, kept as they are and moved into the folder: Weddings `/weddings` · Portraits `/portraits` · Brands `/brands` · Families `/families` · Elopements `/elopements` · Editorial `/editorial` · Travel `/travel`

In 7.1, moving a page into a folder changes the navigation, not the page's URL. So the galleries keep their addresses, links and search rankings, with no redirects needed. Redirects cover only the pages that were renamed or merged: see [redirects.txt](redirects.txt).

## Shop Prints (navigation link)

A Link item in the navigation pointing to the external store, opening in a new tab. On a real site this is the Pixieset store URL.

## Journal `/journal`

A blog with two posts, so the page isn't empty:
1. *Why your brand needs a shot list before a photographer*
2. *Five lighting setups that work in a small studio*

## Contact `/contact`

Kept as it is: a Squarespace form block (name, email, project type, message), with responses going to email.

## Credits `/credits` *(not in navigation)*

Photographs from Unsplash via Squarespace's image library, one line per photographer. Aspekta typeface by Ivo Dolenc, SIL Open Font License.
