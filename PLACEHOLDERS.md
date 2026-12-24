# Content needed from the client

Nothing on the site is marked as a placeholder. This is the list of what is missing or needs confirming before a real launch.

## Missing

| Item | Where it goes |
| --- | --- |
| AI Marketing Labs booking calendar embed | Replaces the calendar panel hot leads see, in `components/audit-result.tsx`. The panel is an illustration and cannot book anything. |
| Email, phone, address, social links | Footer (`components/footer.tsx`) and contact page. The footer currently links to the audit and contact form. |
| Privacy policy and terms | Footer, and beside the consent checkbox and forms. Needed before collecting real leads. |
| Testimonials, client logos, results | Not shown. Add a section once there is approved, genuine material. |
| Guides or resources | Result page for nurture leads. It currently offers the newsletter only. |
| Webhook URL and GA4 ID | Vercel environment variables. See INTEGRATION.md. |

## To confirm

| Item | What the site says now |
| --- | --- |
| "AI-powered marketing" headline and "our own AI platform" | From the project brief |
| How quickly audits are returned | Says audits arrive by email, with no timing |
| Plans and prices | Says cost depends on content and outreach needed |
| Ghostwriting and Video Production pages | Problem, process and FAQ copy was written for this concept around the client's original service descriptions |
| Videos can be used in Facebook and Google ads | From the client's earlier site |
| Outreach, profile work and scheduling | Mentioned as part of the services, not sold separately. Add entries in `lib/services.ts` to give them their own cards. |
| Dashboard and product images | From aimarketinglabs.com. Their figures are sample data. |
| "1,000+ lifelike avatars" and "50+ languages supported" | From aimarketinglabs.com |
| Audit choices and scoring points | Set in `lib/audit-options.ts` |
| Email and SMS consent wording | Needs review by the client's legal adviser |
