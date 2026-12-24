# BlueBerry Marketing concept preview

Live preview: https://blueberry-marketing-concept.vercel.app

A concept site prepared for BlueBerry Marketing. It is not their live website, and search engines are blocked.

```bash
npm install
npm run dev
```

| Command | Does |
| --- | --- |
| `npm run build` | Production build |
| `npm test` | Lead scoring and validation tests |
| `npm run lint` / `npm run typecheck` | Code checks |

## Where things are

- `app/` pages, the `/api/lead` route, robots and sitemap
- `components/` page sections and forms
- `lib/services.ts` service copy. Add an entry to create a new card and page.
- `lib/audit-options.ts` audit choices and scoring points
- `app/globals.css` brand colours, type sizes and button styles

See [PLACEHOLDERS.md](PLACEHOLDERS.md) for content still needed, plus [RESEARCH.md](RESEARCH.md), [INTEGRATION.md](INTEGRATION.md) and [TESTING.md](TESTING.md). Settings are listed in `.env.example`.

Before a real launch, remove the noindex settings in `lib/site.ts` and `app/layout.tsx`, the block in `app/robots.ts`, and the banner in `app/layout.tsx`.
