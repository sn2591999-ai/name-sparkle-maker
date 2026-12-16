<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Stylish text conversion lives in `src/lib/fancy-text.ts` as pure Unicode-mapping functions listed in `FONT_STYLES`; add new styles there (covered by `src/test/fancy-text.test.ts`) so the UI picks them up automatically.
- Page SEO tags come from `pageHead()` in `src/lib/seo.ts` (title, description, absolute canonical/og:url, social tags); every content route calls it in its own `head()` so titles stay unique (checked in `src/test/app-routing.test.tsx`).
- Content pages other than home wrap in `PageShell` (shared nav, `<main id="main">`, footer) so the skip link and internal links work everywhere.
- Sitemap URLs derive from the router using `src/lib/sitemap.ts` (inventory version 1) and required `staticData.sitemap` decisions on every route; serve XML at `src/routes/sitemap[.]xml.ts` so public pages stay synchronized automatically. `<lastmod>` comes from hand-set dates in `src/lib/page-dates.ts` (never build-time dates): update a page's date when its content changes.
- Social preview images are 1200x630 JPEGs in `public/og/` (`default.jpg`, plus `<slug>.jpg` for each name idea page); `pageHead()` adds og:image/twitter:image for every page, and a new name page needs its own image.
- Fonts are self-hosted from `public/fonts/` (`@font-face` rules in `public/fonts/fonts.css`, linked in `src/routes/__root.tsx`); don't add a Google Fonts link back.
