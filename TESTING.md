# Testing

Tested 25 December 2026 in Chrome, on a local production build and on https://blueberry-marketing-concept.vercel.app. The test-webhook checks were run locally only.

## Checked

| Check | Result |
| --- | --- |
| Production build, TypeScript and ESLint | No errors or warnings |
| Unit tests for lead scoring and validation | 4 of 4 pass |
| Home, audit, contact, thank-you and all three service pages at 375, 768, 1280 and 1440px | No sideways scrolling at any point down the page, no console errors, no layout shift, one main heading each, every input labelled, no page text under 16px |
| Brand theme and content | Plus Jakarta Sans and 12px buttons throughout, no visible placeholders, every animated section appears |
| Concept banner, noindex, Open Graph and Twitter tags | Present on every page checked |
| Every link, including section links | All work. The three removed services return 404. |
| Audit as a hot lead and a nurture lead, 375 and 1280px, and a warm lead, 768px | Each shows the right result |
| Goal picked on the homepage | Fills in step 1 and starts on step 2 |
| Back from step 7 to step 1 by click, tap, Enter, held Enter, Space and the browser's back button | One step at a time, with every answer kept |
| Double clicks on Back and Next | Move one step only |
| Reload, a link to a later step, starting again after the result | Opens on the first unanswered step. Answers are not kept after a reload. |
| Required fields, bad web address, email and phone | Clear message beside each field |
| Reduced motion setting | Nothing moves and all content shows |
| White text over the striped backgrounds, all four widths | Meets WCAG AA contrast |
| Keyboard use on the homepage, audit and contact page | Focus is always visible. The mobile menu keeps focus inside, and Escape closes it. |
| FAQ, count-up numbers, sticky audit button on phones | Work |
| Contact form, footer newsletter, mobile menu | Work |
| `/api/lead` without a webhook, with a test webhook, and with a failing webhook | Logs, forwards, and lets the visitor retry |
| Invalid data sent straight to `/api/lead` | Rejected |
| Analytics events | Fire in the right order with no names or emails. Checked with a stand-in for Google's script, not a real GA4 property. |
| robots.txt, sitemap.xml, share image, favicon, 404 page | Served correctly |


## Lighthouse (mobile, live site)

Middle score of three runs per page.

| Page | Performance | Accessibility | Best practices | SEO | SEO without the crawl check |
| --- | --- | --- | --- | --- | --- |
| Homepage | 92 | 100 | 100 | 66 | 100 |
| Audit | 98 | 100 | 100 | 63 | 100 |

- **SEO is below 90 on purpose.** Lighthouse marks a page down when search engines are blocked, and this preview must block them. Every other SEO check passes.
- **Performance runs ranged from 90 to 97 (homepage) and 95 to 99 (audit).** Scores drop on a busy computer. Local runs under heavy load went as low as 61.

## Fixed during testing

- Holding Enter on Back went back a step and then straight forward again.
- The browser's back button left the audit and lost the answers.
- A double click on Back skipped a step.
- The page transition blocked clicks until it finished.
- With reduced motion on, the homepage dashboard stayed tilted.
- White text ran into the pale end of the stripes on some inner pages.

## Not tested

- Safari, Firefox and physical phones
- Screen readers
- A real AI Marketing Labs webhook or GA4 property
