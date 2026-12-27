# squarespace-71-kit

CSS for Squarespace 7.1 that I can reuse between sites: a custom font, MailerLite forms that look like the rest of the page, booking widgets that fit, folder menus and service cards. Each site has one small file of colours and radii, and a build script joins it with the shared parts into a single stylesheet to paste into **Design > Custom CSS**.

I built two sample sites with it. Both businesses are made up, and the sites say so. They're on Squarespace trials, which aren't public, so here are screenshots.

**Northfold Studio**, a photographer moving into consulting. The consultation is booked through TidyCal and the sign-up forms come from MailerLite.

| | |
|---|---|
| ![Home page](docs/screenshots/northfold-home.jpg) | ![MailerLite form in the site's font and colours](docs/screenshots/northfold-free-guide-form.jpg) |
| ![TidyCal booking on the services page](docs/screenshots/northfold-services-booking.jpg) | ![Newsletter form in the dark footer](docs/screenshots/northfold-footer.jpg) |

**Kestrel Build & Renovation**, a contractor who wants quote requests. The projects are blog posts, so filtering by type is just a category link.

| | |
|---|---|
| ![Home page](docs/screenshots/kestrel-home.jpg) | ![Service cards with price tags](docs/screenshots/kestrel-services.jpg) |
| ![Projects with category links](docs/screenshots/kestrel-recent-projects.jpg) | ![Quote form](docs/screenshots/kestrel-quote-form.jpg) |

## Two things that took some digging

**MailerLite's styles win by default.** It injects rules that use the form's ID plus `!important`, after your CSS. No class selector beats that. The rules in [`mailerlite-forms.css`](css/mailerlite-forms.css) start with `:is(.ml-form-embedContainer, #ml-kit)`. Nothing on the page has the ID `ml-kit`, but `:is()` takes the weight of its heaviest argument, so the rules win for any form without knowing its ID.

**Squarespace runs your CSS through LESS.** Valid CSS can break there, and one bad rule takes the whole stylesheet down.

| You write | What happens |
|---|---|
| `calc(var(--x) * 2)` | The compile fails and the editor says nothing. Open the published `custom.css` to see the error. |
| `grid-column: 1 / -1` | It gets divided, and the browser receives `-1`. |
| `:is(a:not(.b))` | Syntax error, and none of your CSS applies. |

The [tests](test/build.test.mjs) reject all three.

## Using it

```sh
npm test
npm run build     # writes dist/<site>.css
```

For a new site, copy one of the folders in `sites/`, change the variables in `site.css`, and add it to `SITES` in [`build.mjs`](scripts/build.mjs) with the parts it needs. If you use the font, upload the files in `fonts/aspekta` under Custom CSS > Manage custom files and put their addresses in `font-urls.json`.

Prices, cards and projects stay normal Squarespace blocks, so the owner edits text and never opens the CSS. The price tag on a card is only bold text.

[Things to check before launch](docs/launch-checklist.md).

## Watch out for

Most selectors target Squarespace's own class names, and Squarespace can change those whenever it likes. It already has for forms: the current block uses generated class names, so the Kestrel form is matched by element. Look at your forms again after a big Squarespace update.

7.1 sections can't take a class of your own. The card styles therefore apply to every List section on a site.

## Licence

Code is MIT. Aspekta is © Ivo Dolenc, under the [SIL Open Font License](fonts/aspekta/OFL.txt). The photos in the screenshots come from the image libraries in Squarespace. This isn't affiliated with Squarespace, MailerLite or TidyCal.
