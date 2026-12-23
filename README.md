# Nova Luxury Events

The website for Nova Luxury Events, Nairobi. React and Vite, built to plain HTML files that any Apache host can serve.

## Commands

```bash
npm install
npm run dev      # local site with live reload
npm run build    # photos, bundle and finished pages into dist/
npm run check    # links, images, titles and headings in dist/
npm run preview  # serves dist/ at http://localhost:4600
```

## Changing things

| To change | Edit |
| --- | --- |
| Phone, email, hours, social links, client names, quotes, steps | `src/content/site.js` |
| Projects on the work page | `src/content/work.js` |
| Service pages and their questions | `src/content/services.js` |
| Enquiry options (events, guests, budgets) | `src/content/brief.js` |
| Terms and privacy | `src/content/legal.js` |
| Page titles and search descriptions | `src/head.js` and `src/content/services.js` |
| Redirects from the old site | `src/redirects.js` |

### Adding a photo

Put the original in `photos/`, add its name to `scripts/images.mjs`, and use that name in the content files. The build makes every size in AVIF and WebP. Use only photos of events Nova set up.

## Putting it live

1. Run `npm run build` and `npm run check`.
2. In cPanel, download a copy of the current `public_html`.
3. Replace the old site's files with everything inside `dist/`, including the hidden `.htaccess`. Leave folders that aren't part of the site, such as `.well-known`.
