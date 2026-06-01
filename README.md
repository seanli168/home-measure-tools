# HomeMeasureTools Static Site

This is a simple static website built with HTML, CSS, and plain JavaScript.

## Preview locally

Open `index.html` in a browser.

## Before publishing

Replace these placeholders:

- `https://yourdomain.com` in HTML canonical tags, `robots.txt`, and `sitemap.xml`
- `hello@yourdomain.com` in `contact.html` and `privacy-policy.html`
- `pub-0000000000000000` in `ads.txt` after Google AdSense provides your publisher ID

## Add a new calculator

1. Copy one file from `tools/`.
2. Update the title, meta description, headings, formula, FAQ, and links.
3. Add the calculator logic to `assets/calculators.js`.
4. Add the page link to `tools.html`, related pages, and `sitemap.xml`.

## Add a new guide

1. Copy one file from `guides/`.
2. Update the article title, meta description, date, content, and related links.
3. Add the page link to `guides.html` and `sitemap.xml`.

## Deploy

Upload the whole folder to a static host such as Cloudflare Pages, GitHub Pages, or another static hosting service.
