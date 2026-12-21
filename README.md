# squarespace-71-kit

A small, documented kit for building and refreshing **Squarespace 7.1** sites properly: a custom web font loaded with `@font-face`, MailerLite forms styled to match the site, booking widgets (TidyCal, Calendly) that fit the layout, folder navigation, editable service cards, redirects that keep SEO, and structured data, with a launch checklist to finish on.

It comes with **two demo sites** built from it. Both businesses are fictional, and each site says so in its footer and on its About and Contact pages.

| Demo | What it shows | Live demo |
|---|---|---|
| **Northfold Studio**: a photographer moving into creative consulting | Service-led homepage refresh, a $297 consultation booked through **TidyCal**, free-guide and newsletter forms through **MailerLite**, seven galleries moved under *About* without changing their URLs, an external print store link, the **Aspekta** custom font, and 301 redirects for renamed pages | Built on a Squarespace trial, private for now: screenshots below |
| **Kestrel Build & Renovation**: a contractor site that brings in quotes | Service cards with "From $…" price tags, a recent-projects grid you can filter by type with no script (Blog categories and a Summary block), a quote form that collects what an estimator needs, and JSON-LD `GeneralContractor` data | Built on a Squarespace trial, private for now: screenshots below |

### Northfold Studio, built from the kit

| | |
|---|---|
| ![Home page hero](docs/screenshots/northfold-home.jpg) | ![Free-guide form from MailerLite, in the site's font and colours](docs/screenshots/northfold-free-guide-form.jpg) |
| Home: the service-led hero | Free guide: a MailerLite form with only its fields shown, so the page's own heading leads |
| ![Services page with the TidyCal booking widget](docs/screenshots/northfold-services-booking.jpg) | ![Footer with an inline newsletter form and the demo notice](docs/screenshots/northfold-footer.jpg) |
| Services: the consultation booked through TidyCal (a demo booking type with no payment) | Footer: the inline newsletter form on a dark background, and the demo notice |

What's on the site:
- **Home**: hero, services, about, sample testimonials (marked as samples), the free-guide form.
- **Services**: the $297 / 60-minute consultation, an FAQ accordion, the four steps, photography packages, and the TidyCal booking widget.
- **About** (a folder): the studio page and seven galleries. Each gallery kept its own short URL (`/weddings`, `/portraits`, and so on).
- **Shop Prints**: a link that opens the print store in a new tab. On the demo it points to Pixieset's home page, standing in for the client's own store.
- **Contact**: a trimmed Squarespace form.
- **URL mappings**: `/investment`, `/pricing`, `/book` and `/booking` redirect 301 to `/services`.

### Kestrel Build & Renovation, built from the kit

| | |
|---|---|
| ![Home page hero](docs/screenshots/kestrel-home.jpg) | ![Service cards with price tags and quote buttons](docs/screenshots/kestrel-services.jpg) |
| Home: the hero, with the amber wordmark bar from the kit | Services: a native List section; each price is bold text in the card, which the kit turns into a tag |
| ![Recent projects grid with category filter links](docs/screenshots/kestrel-recent-projects.jpg) | ![Quote form with project type, budget band and timeline](docs/screenshots/kestrel-quote-form.jpg) |
| Recent projects: a Summary block of the Projects blog; the links filter it by category (`/projects?category=Kitchens`) | Get a quote: a native form block, restyled by the kit, that asks for project type, budget band, timeline and postcode |

What's on the site:
- **Home**: hero, a short intro on the one-project-manager promise, four service cards (Kitchens, Bathrooms, Extensions, Whole-home) each with a quote button, recent projects with category filters, and the four-step process.
- **Projects**: a Blog with four sample projects, each marked as a demo, with its scope, time on site and budget band, and a category for filtering.
- **About**: the company story and a link to the quote page.
- **Get a quote** (`/quote`): name, email, phone, project type, budget band, timeline, postcode and a description; the thank-you message says it is a demo.
- **Code Injection**: `GeneralContractor` structured data from [`sites/kestrel-build/schema.jsonld`](sites/kestrel-build/schema.jsonld).
- Not built yet from [`pages.md`](sites/kestrel-build/pages.md): per-service pages, before-and-after galleries and testimonials.

## Why build it this way

- **The owner can still edit everything.** Prices, cards, testimonials and projects are native blocks with text in them. The CSS styles Squarespace's own markup instead of replacing blocks with custom HTML, so nothing breaks the first time the owner edits a page.
- **One set of tokens per site.** Each site defines about ten `--brand-*` variables. The shared modules read only those, so a new site is a new token block, not a fork of the CSS.
- **Integrations look like the site.** MailerLite and booking embeds are wrapped in a class and styled with scoped rules, instead of shipping with their default cards.
- **It compiles in Squarespace's LESS step.** Custom CSS goes through a LESS compiler before it's served, and one rule it can't handle breaks the whole file without any visible warning in the editor. Opening the compiled `custom.css` shows the error. Arithmetic on custom properties (`calc(var(--x) * 2)`) is one such rule, so the kit uses fixed tokens like `--brand-radius-lg` instead, and a test blocks the pattern. LESS also divides slashes it can read as numbers, so `grid-column: 1 / -1` is served as `-1`; the kit writes `grid-column-start` and `grid-column-end`, and a test blocks that too. It also rejects `:not()` inside `:is()` (the editor shows "Syntax error" and the whole stylesheet stops applying), so those selectors are written out as plain lists, with a third test.
- **It outranks MailerLite's own form styles.** MailerLite injects rules keyed on the form's ID with `!important`, which beat any class selector. The form rules open with `:is(.ml-form-embedContainer, #ml-kit)`, which carries an ID's weight while matching by class, so the site's fonts and colours win for any form without per-form edits.
- **SEO survives the refresh.** In 7.1, moving a page into a folder changes the navigation, not the page's URL. So galleries keep their rankings, and redirects are only written for pages that were really renamed.

## Use it

```sh
npm test                 # checks the CSS builds cleanly, every token is defined, redirects are well formed
npm run build            # writes dist/<site>.css: paste one file into Design > Custom CSS
```

For a new site:
1. Copy `sites/northfold-studio/` to `sites/<your-site>/` and change the tokens in `site.css`.
2. Add the site and the modules it needs to `SITES` in `scripts/build.mjs`.
3. Build, then paste `dist/<your-site>.css` into **Design > Custom CSS**.
4. For a custom font, upload the `.woff2` files under **Custom CSS > Manage custom files** and point each `url()` at them (steps in [css/fonts-aspekta.css](css/fonts-aspekta.css)).
5. Add URL mappings from `redirects.txt` under **Settings > Developer tools > URL mappings**.
6. Work through the [launch checklist](sites/northfold-studio/checklist.md).

## What's in it

```
css/
  fonts-aspekta.css       @font-face for an uploaded font, with fallbacks and font-display: swap
  navigation.css          folder dropdowns, active state, focus outlines, mobile menu, header button
  cards-and-sections.css  List-section cards with price tags, buttons, eyebrow labels
  mailerlite-forms.css    MailerLite embedded forms, scoped and restyled (block and inline layouts)
  embeds.css              iframe booking widgets sized for desktop and phone
sites/
  northfold-studio/       brief, page-by-page copy, site CSS, redirects, launch checklist
  kestrel-build/          brief, page-by-page copy, site CSS, JSON-LD structured data
fonts/aspekta/            Aspekta 400–700 (woff2) and its licence
scripts/build.mjs         joins a site's tokens with the modules it uses into dist/<site>.css
test/                     node:test checks for the build, tokens, redirects and structured data
```

## Credits and licence

Code and docs are MIT licensed, © Abdul Wahab Tanveer. The **Aspekta** typeface is © Ivo Dolenc, used under the SIL Open Font License 1.1 ([fonts/aspekta/OFL.txt](fonts/aspekta/OFL.txt)). Northfold's demo photography comes from the Squarespace template and its built-in Unsplash library; Kestrel's comes from the image library Squarespace's Blueprint site builder provides. Squarespace, MailerLite, TidyCal and Pixieset are trademarks of their owners. This project isn't affiliated with any of them.
