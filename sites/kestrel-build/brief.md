# Kestrel Build & Renovation: a contractor site that brings in quotes

> **Demo site for a fictional business.** Kestrel Build & Renovation, its projects, people and testimonials are invented to show a Squarespace 7.1 build. Every page carries the announcement bar: *"Demo site: Kestrel Build & Renovation is a fictional business, built to show a Squarespace 7.1 site."*

## The scenario

A residential renovation company has finished jobs worth showing, but its site is a brochure with a phone number. The new site has to:

- turn visitors into **quote requests**, with a form that gathers what an estimator needs (project type, budget band, timeline, postcode)
- show **finished projects** that visitors can filter by type (kitchens, bathrooms, extensions, whole-home), with before-and-after photos
- explain **services and process** clearly enough to answer the usual questions before the first call
- be found locally, through **structured data** (JSON-LD), clean page titles and descriptions, and a blog
- stay easy for a busy owner to update: every project is a post, and every price band is text

## Brand

| Token | Value | Use |
|---|---|---|
| `--brand-bg` | `#F7F7F5` | page background |
| `--brand-surface` | `#FFFFFF` | cards, forms |
| `--brand-ink` | `#15202B` | text, headings (deep navy) |
| `--brand-muted` | `#5B6B78` | secondary text (slate) |
| `--brand-accent` | `#E2A13B` | buttons, highlights (safety amber) |
| `--brand-on-accent` | `#15202B` | text on amber (contrast 7.4:1) |
| `--brand-link` | `#9A5B00` | links on light backgrounds (5.1:1) |
| `--brand-tint` | `#FBF1E1` | soft accent fill |
| `--brand-line` | `#E3E6E8` | borders |
| `--brand-radius` | `6px` | corners |

- **Type:** Squarespace's built-in fonts, with no upload: a sturdy grotesque for headings (Archivo or the closest available) and a neutral sans for body text. This shows the other common approach to the Aspekta upload in Northfold.
- **Logo:** the text wordmark "KESTREL" with an amber bar, built as text in the header.
- **Photography:** bright interiors and job-site detail, from Squarespace's built-in Unsplash library, credited on the Credits page.

## Navigation

```
Home   Services ▾          Projects   Process   Journal   [Get a quote]
       ├ Kitchens
       ├ Bathrooms
       ├ Extensions
       └ Whole-home renovation
```

## What it shows, technically

| Need | How it's built in 7.1 |
|---|---|
| Filterable projects | A Blog collection named *Projects* with categories. Native category URLs (`/projects?category=Kitchens`) act as filters, linked from buttons on the page, so no script is needed. |
| Before and after | A two-image Gallery block (slideshow) in each project post, with captions. |
| Quote form | A Form block: name, email, phone, project type (dropdown), budget band (dropdown), timeline (radio), postcode, details. It goes to email, with an optional Google Drive sheet. |
| Local SEO | A JSON-LD `GeneralContractor` block in the site header (Code Injection), plus SEO titles and descriptions on every page and post, and an XML sitemap. |
| Fast updates | Projects are posts and prices are text. Nothing needs code to change. |

See [pages.md](pages.md) for the copy, [schema.jsonld](schema.jsonld) for the structured data, and [checklist.md](../northfold-studio/checklist.md) for the launch checks, which are shared by both sites.
