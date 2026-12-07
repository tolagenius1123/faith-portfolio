# Okpe Faith Oloh portfolio

Next.js site whose content (hero, about, projects, Shell Beauty highlights, skills, experience, education, certifications, contact details and CV) lives in [Sanity](https://www.sanity.io). The site's code only holds layout, animation and section headings.

## Editing content

Open `/studio` on the live site (or http://localhost:3000/studio locally) and sign in.

- **Site content**: hero, about, Shell Beauty, skills, education, contact and CV, split into tabs.
- **Projects** and **Experience**: drag items to reorder them on the site.

Press **Publish** and the change appears on the site within a few seconds.

## Development

```bash
npm install
npm run dev
```

`npm run seed` re-creates every document from `scripts/seed-sanity.ts` and the files in `public/`. It overwrites edits made in the Studio, so only run it on an empty dataset.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | No (defaults to `kwediq9j`) | Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | No (defaults to `production`) | Sanity dataset |
| `SANITY_REVALIDATE_SECRET` | Yes, in production | Verifies the revalidation webhook |

## How updates go live

1. `<SanityLive />` listens to Sanity's Live Content API and refreshes the cached pages while someone has the site open.
2. A Sanity webhook calls `/api/revalidate` on every publish, so the next visitor sees the change even if nobody had the site open.

## One-time Sanity setup for production

In [sanity.io/manage](https://www.sanity.io/manage), project `faith-portfolio`:

1. **API > CORS origins**: add the production URL (for example `https://your-domain.com`) with **Allow credentials** on, so the Studio and live updates work there.
2. **API > Webhooks > Create webhook**:
   - URL: `https://your-domain.com/api/revalidate`
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Filter: `_type in ["siteContent", "project", "experience"]`
   - Secret: a long random string, also set as `SANITY_REVALIDATE_SECRET` in the hosting provider
3. **Members > Invite members**: invite Faith with the **Editor** role.
