# Testing

Tested 24 and 25 December 2026 in Chrome, on a local production build and then on https://blueberry-marketing-concept.vercel.app. The test-webhook checks were run locally only.

## Checked

| Check | Result |
| --- | --- |
| Production build, TypeScript and ESLint | No errors or warnings |
| Unit tests for lead scoring and validation | 4 of 4 pass |
| Home, audit, contact, thank-you and two service pages at 375, 768, 1280 and 1440px | No sideways scrolling, no console errors, one main heading each, every input labelled |
| Concept banner, noindex, Open Graph and Twitter tags | Present on every page checked |
| Every link, including section links and all six service pages (24 links) | All work |
| Full audit as a hot lead, 375 and 1280px | Shows the booking calendar area |
| Full audit as a nurture lead, 375 and 1280px | Shows the newsletter path, and signing up works |
| Full audit as a warm lead, 768px | Shows the email follow-up path |
| Required fields, bad web address, Back button, Enter key, goal picked on the homepage | Work as expected |
| Contact form, footer newsletter, mobile menu | Work |
| `/api/lead` without a webhook, with a test webhook, and with a failing webhook | Logs, forwards, and lets the visitor retry |
| Invalid data sent straight to `/api/lead` | Rejected |
| Analytics events | Fire in the right order with no names or emails. Checked with a stand-in for Google's script, not a real GA4 property. |
| robots.txt, sitemap.xml, share image, favicon, 404 page | Served correctly |

## Lighthouse (mobile, live site)

| Page | Performance | Accessibility | Best practices | SEO | SEO without the crawl check |
| --- | --- | --- | --- | --- | --- |
| Homepage | 100 | 100 | 100 | 66 | 100 |
| Audit | 97 | 100 | 100 | 63 | 100 |

- **SEO is below 90 on purpose.** Lighthouse marks a page down when search engines are blocked, and this preview must block them. Every other SEO check passes, so the last column shows the score once that block is removed.
- **Performance varies between runs.** On the local build the homepage scored 77 to 96 while the test computer was very busy. The scores above are one run each on the live site.

## Fixed during testing

- The website question's format check was not accepted by current browsers, so bad addresses were only caught by the server.
- The header button overlapped the brand name on phones.

## Not tested

- Safari, Firefox and physical phones
- Screen readers
- A real AI Marketing Labs webhook or GA4 property
