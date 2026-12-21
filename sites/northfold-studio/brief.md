# Northfold Studio: photography to creative consulting

> **Demo site for a fictional business.** Northfold Studio, its people, prices and testimonials are invented to show a Squarespace 7.1 build. Every page carries the announcement bar: *"Demo site: Northfold Studio is a fictional business, built to show a Squarespace 7.1 refresh."*

## The scenario

An established wedding and portrait photographer is moving into **creative consulting and creative direction** for small brands and other photographers. The old site was a portfolio. The refresh turns it into a services-first site that:

- sells a **$297, 60-minute virtual creative consultation**, booked through TidyCal (a live site would connect Stripe or PayPal in TidyCal; the demo books at no charge)
- grows a list with a **free guide** ("The 10-Shot Brand Library") and a newsletter, both through MailerLite
- keeps **seven existing portfolio galleries**, moved under *About* in the navigation
- sends print buyers to an external **Shop Prints** store, the way a Pixieset store would be linked
- keeps every existing URL: the galleries keep theirs, and renamed pages 301 to their new home

This mirrors a common real-world refresh: the design is already decided, and the job is to implement it accurately in an existing Squarespace site, wire up the integrations, and launch without losing SEO.

## Brand

| Token | Value | Use |
|---|---|---|
| `--brand-bg` | `#F4F0EA` | page background (warm paper) |
| `--brand-surface` | `#FBF9F6` | cards, forms, dropdowns |
| `--brand-ink` | `#1F1D1A` | text, headings |
| `--brand-muted` | `#6B645C` | secondary text |
| `--brand-accent` | `#8A5A3C` | buttons, links, highlights (clay) |
| `--brand-on-accent` | `#FFFFFF` | text on accent (contrast 5.8:1; all text pairs pass WCAG AA) |
| `--brand-tint` | `#EFE5DB` | soft accent fill |
| `--brand-line` | `#DED5CA` | borders |
| `--brand-radius` | `4px` | corners |

- **Type:** Aspekta for everything (custom font, uploaded and loaded with `@font-face`). Headings 600–700 with tight tracking; body 400 at the template's size.
- **Logo:** the wordmark "NORTHFOLD" in Aspekta 600, tracking 0.2em, with "STUDIO" beneath at a smaller size. It's built as text in the header, so no image file is needed.
- **Photography:** warm, natural light, film-like. Images come from Squarespace's built-in Unsplash library. Each is credited on the Credits page.

## Navigation (after)

```
Home   Services   About ▾          Journal   Shop Prints ↗   [Book a consultation]
                  ├ About Northfold
                  ├ Weddings
                  ├ Portraits
                  ├ Brands
                  ├ Families
                  ├ Elopements
                  ├ Editorial
                  └ Travel
```

Before the refresh, the seven galleries sat in the top navigation, with no Services page and no booking.

## Pages

See [pages.md](pages.md) for every section's copy and the block used. The redirects are in [redirects.txt](redirects.txt), and launch checks are in [checklist.md](checklist.md).
