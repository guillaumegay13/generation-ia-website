<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Episodes

Each episode is one file in `content/<slug>.md`. The homepage list and the article pages both read these files through `lib/episodes.ts`, so there is no second list to update.

- Frontmatter: `title`, `date` (`YYYY-MM-DD`), `duration` (minutes, from the RSS `itunes:duration`), `description`.
- Body: the intro (shown on the page; its first paragraph becomes the meta description and the homepage summary), then `---`, then `## Transcription` and the transcript (collapsed on the page, still in the HTML for SEO).
- Every episode gets two sections in the intro, after the description paragraphs and before the link/CTA lines, written from the transcript (they are what ChatGPT, Perplexity and Google quote):
  - `## Ce qu'il faut retenir`: 5–7 one-line bullets `- **Label** : fait précis`, with names, figures and tools actually said, opinions attributed ("selon <invité>…"). Leave out anything doubtful from the Whisper transcript.
  - `## Questions abordées`: 4–6 bullets, each a question a listener would type into ChatGPT or Google, ending with "?".
  The bullets also feed the episode JSON-LD (`abstract`), `/llms-full.txt` and the "À écouter ensuite" links.
- YouTube link: add the slug to `app/youtube.tsx`. Without one, the page shows the cover and no player.
- Platform links: `lib/platform-links.json` holds each episode's Spotify, Apple Podcasts and Deezer URL, so the "Écouter sur" buttons open the episode, not the show. Run `npm run platform-links` once the episode is on the platforms and commit the JSON. Spotify has no keyless API: the script only reads the latest episode, so run it before the next release. A missing link falls back to the show page.
- On mobile, the homepage and episode pages show the platforms as a row of 4 colored tiles near the top (variant `buttons` of `PlatformLinks`). On the homepage they must stay above the fold on a 375×667 screen (Instagram/TikTok in-app browsers are even shorter): check it after any change to the hero: mobile visitors mostly arrive from the TikTok/Instagram bio link, and the goal is to send them to their listening app.
- Guest links: `lib/guest-links.json` (slug → role + links) feeds the guest block under the intro and the `Person` in the JSON-LD (`profile: true` = `sameAs`). Add an entry for every guest episode, with URLs checked or given by the guest; never guess a LinkedIn profile. The links are followed on purpose (no `nofollow`): they are backlinks for the guest.
- A guest is detected from `avec <Prénom Nom>` in the title (capitalized name; "avec un agent IA" is not a guest).

## SEO

- Site constants (URL, RSS feed, host, description) live in `lib/site.ts`; don't hardcode them in pages.
- `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts` (the LLM index at `/llms.txt`) and `app/llms-full.txt/route.ts` (every intro, key point and transcript at `/llms-full.txt`) are generated from the episodes; nothing to update by hand. `robots.ts` names the AI crawlers (OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot…) explicitly: keep them allowed.
- Audience figures shown site-wide (banner, FAQ, llms.txt, JSON-LD) come from `DOWNLOADS` in `lib/site.ts`; update it at each milestone. The homepage FAQ lives in `lib/faq.ts` (also sent as `FAQPage` JSON-LD).
- After a deploy that adds or changes pages, run `npm run indexnow` (or `npm run indexnow -- /articles/<slug>`): it pings IndexNow, which feeds Bing and therefore ChatGPT search. The key file is `public/<INDEXNOW_KEY>.txt`.
- Every page sets `alternates: alternatesFor(path)` (canonical URL + RSS feed link). A page's `alternates` replaces the layout's, so always go through this helper.
- JSON-LD: a `@graph` with `WebSite`, `Person` (host), `PodcastSeries` and `FAQPage` on the homepage; `PodcastEpisode` (+ `VideoObject` when there is a YouTube video) and `BreadcrumbList` on episode pages. Serialize with `jsonLd()`.

## Partenariats and media kit

- `/partenariats` and `/media-kit` read the same data: `lib/partners.ts` (formats, guests, audience profile) and `DOWNLOADS` in `lib/site.ts`. Prices are never shown: "tarifs sur demande".
- `/media-kit` is a responsive page on screen and exactly 2 A4 pages in print. After changing it or its data, regenerate the PDF and commit it: `npm run build && npm start`, then `npm run mediakit` (writes `public/media-kit-generation-ia.pdf` with headless Chrome). Check it has 2 pages.

## Short links

`/discord` redirects to the current Discord invite (see `redirects()` in `next.config.ts`). Discord invites expire: when the invite changes, update only that destination. Link to `https://generationia.xyz/discord` everywhere (site, YouTube, RSS), never to a raw invite.

## Design system

Dark, Spotify-like. Tokens live in `app/globals.css` (`@theme`): use them, never raw hex values in pages.

- Surfaces `background` / `surface` / `surface-hover` / `line`; text `foreground` / `subdued` / `faint`.
- `accent` (cover orange `#FDB95A`) is the only accent: play buttons, links, "Nouveau". One orange element per area.
- `guest` (purple) is for guest badges only.
- Fonts: Anton (`font-display`) for big titles only; Figtree (`font-sans`) for everything else.
- Radii: `rounded-sm` thumbnails, `rounded-lg` covers and rows, `rounded-xl` panels; the play button is the only circle.
- Shared pieces: `app/components/` (`Hero`, `TopBar`, `PlatformLinks`, `YouTubePlayer`, `Markdown`, `Footer`) and class strings in `app/components/ui.ts`.
