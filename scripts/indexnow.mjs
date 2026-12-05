// Tell Bing (which feeds ChatGPT search), Yandex, Seznam… that pages changed.
// Run after a deploy: `npm run indexnow` (all sitemap URLs) or
// `npm run indexnow -- /articles/<slug>` (only those paths).
import { readFileSync } from "node:fs";

const site = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8");
const pick = (name) => site.match(new RegExp(`${name} = "([^"]+)"`))[1];
const SITE_URL = pick("SITE_URL");
const KEY = pick("INDEXNOW_KEY");

let urls = process.argv.slice(2).map((p) => new URL(p, SITE_URL).href);
if (!urls.length) {
  const xml = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
if (!res.ok && res.status !== 202) process.exit(1);
