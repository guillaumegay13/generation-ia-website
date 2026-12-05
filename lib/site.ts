import type { Metadata } from "next";

export const SITE_URL = "https://generationia.xyz";
export const RSS_URL = "https://media.rss.com/generation-ia/feed.xml";
export const SITE_NAME = "Génération IA";
export const HOST_NAME = "Guillaume Gay";
// Already public in the RSS.com episode descriptions.
export const CONTACT_EMAIL = "guillaume.gay@protonmail.com";
export const HOST_LINKEDIN = "https://www.linkedin.com/in/guillaume-gay-aa0ba6133/";
export const HOST_GITHUB = "https://github.com/guillaumegay13";
export const HOST_X = "https://x.com/GuillaumeGay_";
/** Total podcast downloads (RSS.com). Shown in the site banner, the FAQ and llms.txt. */
export const DOWNLOADS = "50 000";
export const LAUNCH_YEAR = 2025;
/** Short, factual meta description (search results, social cards). */
export const SITE_TAGLINE =
  `Le podcast francophone sur l'intelligence artificielle, animé par Guillaume Gay. Actualité de l'IA, ChatGPT, Claude, agents IA et impact sur le travail : plus de ${DOWNLOADS} téléchargements.`;
/** IndexNow key (Bing, Yandex…; Bing feeds ChatGPT search). The file public/<key>.txt must match. */
export const INDEXNOW_KEY = "e424ef8678614f77195de1e16d5c259e";
export const SITE_DESCRIPTION =
  "L'IA générative telle que ChatGPT est une nouvelle révolution telle que l'ont été l'électricité ou internet. Conseils pratiques, outils, actualités et impact sociétal.";

/** Canonical URL + the podcast RSS feed, for a page's `alternates` metadata. */
export function alternatesFor(path: string): Metadata["alternates"] {
  return {
    canonical: path,
    types: { "application/rss+xml": [{ url: RSS_URL, title: `${SITE_NAME} (RSS)` }] },
  };
}

/** Serialize JSON-LD safely for a <script> tag (escapes "<"). */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
