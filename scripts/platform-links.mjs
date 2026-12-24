// Fill lib/platform-links.json with the per-episode Apple Podcasts, Spotify
// and Deezer URLs, so the episode pages link to the episode, not the show.
// Run after a new episode is out on the platforms: `npm run platform-links`.
//
// - Apple (iTunes lookup API) and Deezer (public API) list every episode.
// - Spotify has no keyless API: its show embed only gives the latest episode,
//   so run this within a few days of each release. Older Spotify IDs stay in
//   the JSON. A missing link falls back to the show page on the site.
// Episodes are matched to content/*.md by release date, then by title.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const APPLE_ID = "1811120641";
const DEEZER_ID = "1001839271";
const SPOTIFY_SHOW = "7os802bMoGvWtkrNcpgz64";
const OUT = new URL("../lib/platform-links.json", import.meta.url);
const CONTENT = new URL("../content/", import.meta.url);

const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

const episodes = readdirSync(CONTENT)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const src = readFileSync(new URL(f, CONTENT), "utf8");
    const field = (k) => src.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, "m"))?.[1] ?? "";
    return { slug: f.slice(0, -3), date: field("date"), title: field("title").replace(/\\"/g, '"') };
  });

// [{ date, title, url }] from each platform, newest first.
const apple = (await (await fetch(`https://itunes.apple.com/lookup?id=${APPLE_ID}&country=us&entity=podcastEpisode&limit=200`)).json()).results
  .filter((r) => r.wrapperType === "podcastEpisode")
  .map((r) => ({ date: r.releaseDate.slice(0, 10), title: r.trackName, url: r.trackViewUrl.replace(/[?&]uo=\d+/, "") }));

const deezer = [];
for (let next = `https://api.deezer.com/podcast/${DEEZER_ID}/episodes?limit=100`; next; ) {
  const page = await (await fetch(next)).json();
  deezer.push(...page.data.map((e) => ({ date: e.release_date.slice(0, 10), title: e.title, url: `https://www.deezer.com/episode/${e.id}` })));
  next = page.next;
}

const spotify = [];
const embed = await (await fetch(`https://open.spotify.com/embed/show/${SPOTIFY_SHOW}`, { headers: { "User-Agent": "Mozilla/5.0" } })).text();
const latest = JSON.parse(embed.match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)?.[1] ?? "{}")?.props?.pageProps?.state?.data?.entity;
if (latest?.uri?.startsWith("spotify:episode:")) {
  // The embed has no date: take it from the Apple episode with the same title.
  const date = apple.find((a) => norm(a.title) === norm(latest.name))?.date ?? "";
  spotify.push({ date, title: latest.name, url: `https://open.spotify.com/episode/${latest.uri.split(":")[2]}` });
} else {
  console.warn("Spotify: latest episode not found in the show embed.");
}

const match = (ep, items) =>
  items.filter((i) => i.date === ep.date).length === 1
    ? items.find((i) => i.date === ep.date)
    : items.find((i) => norm(i.title) === norm(ep.title));

let links = {};
try {
  links = JSON.parse(readFileSync(OUT, "utf8"));
} catch {}

const missing = [];
for (const ep of episodes) {
  const entry = { ...links[ep.slug] };
  for (const [name, items] of [["apple", apple], ["spotify", spotify], ["deezer", deezer]]) {
    const hit = match(ep, items);
    if (hit) entry[name] = hit.url;
    if (!entry[name]) missing.push(`${ep.slug}: ${name}`);
  }
  links[ep.slug] = entry;
}

const sorted = Object.fromEntries(Object.entries(links).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
console.log(`${Object.keys(sorted).length} episodes written to lib/platform-links.json`);
if (missing.length) console.log(`Missing (the show link is used instead):\n  ${missing.join("\n  ")}`);
