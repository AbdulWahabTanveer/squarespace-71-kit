# Launch checklist (both sites)

Run before handing over or launching. Each line is something a visitor or search engine would notice if it were missed.

## Content and structure
- [ ] Every page in the navigation exists and is spelled the same in the nav, the page title and the H1
- [ ] Folders open on hover (desktop) and tap (mobile), and every item inside opens the right page
- [ ] External links (print store, booking, social) open in a new tab
- [ ] No lorem ipsum, "Your text here", or template demo content left on any page, including the 404 page
- [ ] The demo notice shows in the announcement bar (demo builds only)

## Integrations
- [ ] MailerLite: a test signup arrives in the right group, the success message shows, and the double opt-in email arrives
- [ ] MailerLite: the free-guide form and the newsletter form go to different groups
- [ ] TidyCal: a test booking goes through, the confirmation email arrives, and the time shows in the visitor's timezone
- [ ] Squarespace forms: a test submission reaches the inbox (and the Google Drive sheet if connected)
- [ ] The print store link goes to the store's home page, not to a single product

## Design and responsiveness
- [ ] Checked at 375px (phone), 768px (tablet), 1280px and 1920px (desktop)
- [ ] The custom font loads on every page (DevTools > Network > Font shows each .woff2 with status 200)
- [ ] Buttons and links have visible focus outlines when tabbing through the page
- [ ] Text over images passes contrast (the hero uses a gradient for this)
- [ ] Images are sized for the web (under 500 KB each) and every image has alt text

## SEO and redirects
- [ ] Every page has an SEO title (under 60 characters) and description (under 155): Page settings > SEO
- [ ] URL mappings are saved, and each old URL in redirects.txt lands on its new page with a 301 (check in an incognito window)
- [ ] Moved pages kept their URLs (pages moved into a folder keep theirs in 7.1)
- [ ] Site title, favicon and social sharing image are set (Settings > Website > Social image)
- [ ] The sitemap at /sitemap.xml lists the new pages
- [ ] Structured data, where used, passes Google's Rich Results Test

## Speed
- [ ] PageSpeed Insights mobile score noted before and after launch
- [ ] No unused third-party scripts in Code Injection

## Handover
- [ ] The owner can edit prices, services and testimonials without touching code (they are text)
- [ ] The Custom CSS is commented, so the next person knows what each block does
- [ ] Contributor access removed or downgraded once the owner signs off
