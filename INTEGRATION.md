# Connecting the forms to AI Marketing Labs

Every form posts to `/api/lead`. The route validates the data, adds the lead score, tags and source page, then sends JSON to `AIML_WEBHOOK_URL`.

> The public AI Marketing Labs site describes social scheduling. It does not mention a webhook, CRM, email, SMS or booking. Confirm with the client which of these exist and get the webhook format before relying on the mapping below.

## Setup

1. Set `AIML_WEBHOOK_URL` in Vercel (Project, Settings, Environment Variables).
2. Redeploy.
3. Submit a test audit and check that it arrives.

| Situation | What happens |
| --- | --- |
| URL not set | The payload is written to the server log and the visitor sees success. The log contains personal details, so use test data in demo mode. |
| Webhook answers 2xx | The visitor sees the result page. |
| Webhook fails or takes over 8 seconds | The API returns 502. The visitor keeps their answers and can retry. A timed-out request may still have arrived, so match contacts on email to avoid duplicates. |

The webhook call is not signed. If AI Marketing Labs supports a secret or signature, add it in `app/api/lead/route.ts`. Add rate limiting or a bot check there too before going live.

## Payload

```json
{
  "form": "audit",
  "sourcePage": "/audit",
  "submittedAt": "2026-12-24T19:03:55.924Z",
  "lead": { "score": 100, "tier": "hot" },
  "tags": ["source:website", "form:audit", "lead:hot"],
  "fields": {
    "companyName": "Test Co",
    "website": "https://example.com",
    "industry": "Software",
    "companySize": "51 to 200 people",
    "budget": "$5,000 or more",
    "goal": "More leads",
    "channels": ["LinkedIn", "Email"],
    "challenge": "Not enough calls",
    "timeline": "As soon as possible",
    "name": "Sam Tester",
    "email": "sam@example.com",
    "phone": "",
    "consent": true
  }
}
```

For the other forms `lead` is `null`:

- `newsletter` fields: `email`
- `contact` fields: `name`, `email`, `message`

## Lead score

Points are set in `lib/audit-options.ts`.

| Budget | Points | Company size | Points | Timeline | Points |
| --- | --- | --- | --- | --- | --- |
| Under $500 | 0 | Just me | 5 | As soon as possible | 30 |
| Not sure yet | 10 | 2 to 10 | 10 | Within a month | 25 |
| $500 to $1,499 | 20 | 11 to 50 | 15 | In 1 to 3 months | 15 |
| $1,500 to $4,999 | 35 | 51 or more | 20 | Just exploring | 0 |
| $5,000 or more | 50 | | | | |

## Suggested mapping

| Submission | Tag | Pipeline stage | Follow-up |
| --- | --- | --- | --- |
| Audit, 70 or more | `lead:hot` | Audit call to book | Notify sales. Booking reminder by email and SMS. |
| Audit, 40 to 69 | `lead:warm` | Audit in review | Send the audit, then a short email sequence inviting a call. |
| Audit, under 40 | `lead:nurture` | Nurture | Send the audit, then long-term emails and resources. |
| Contact | `form:contact` | New enquiry | Personal reply. |
| Newsletter | `form:newsletter` | None (list only) | Add to the newsletter list. |

**Consent:** send nurture emails or any SMS only when `fields.consent` is `true` (and `phone` is filled in for SMS). When it is `false`, send only the audit the person asked for. Have the client's legal adviser approve the consent wording.

**Booking:** replace the "AI Marketing Labs booking calendar" panel in `components/audit-result.tsx` with the calendar embed.

## Analytics

Set `NEXT_PUBLIC_GA_ID` and redeploy. Events: `audit_start`, `audit_step_complete` (steps 1 to 7), `audit_submit`, `newsletter_signup`, `cta_click`. Visitors who pick a goal on the homepage start on step 2, and step 1 is recorded as complete for them. No names or emails are sent. The only visitor data sent is the hot, warm or nurture tier and the goal picked in the homepage hero. Mark `audit_submit` and `newsletter_signup` as key events in GA4. Add a cookie consent banner first if the client needs one.
