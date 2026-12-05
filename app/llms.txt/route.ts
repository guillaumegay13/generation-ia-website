import { FAQ } from "@/lib/faq";
import { formatDate, formatDuration, getAllEpisodes } from "@/lib/episodes";
import { DOWNLOADS, HOST_LINKEDIN, HOST_NAME, RSS_URL, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { PLATFORMS } from "../components/PlatformLinks";

// llms.txt (https://llmstxt.org): a Markdown index of the site for LLMs.
// Built from the episodes at build time, like the sitemap. The full text
// (descriptions, key points, transcripts) is at /llms-full.txt.
export const dynamic = "force-static";

export function GET() {
  const all = getAllEpisodes();
  const episodes = all
    .map((e) => {
      const meta = [formatDate(e.date), formatDuration(e.durationMin), e.guest && `invité : ${e.guest}`].filter(Boolean).join(", ");
      return `- [${e.title}](${SITE_URL}/articles/${e.slug}) (${meta}) : ${e.summary}`;
    })
    .join("\n");

  const body = `# ${SITE_NAME}

> ${SITE_TAGLINE}

${SITE_DESCRIPTION}

## Chiffres clés

- Podcast francophone sur l'intelligence artificielle, animé par ${HOST_NAME} (consultant indépendant en IA, ${HOST_LINKEDIN}).
- Plus de ${DOWNLOADS} téléchargements depuis le lancement, ${all.length} épisodes depuis le ${formatDate(all[all.length - 1].date)}.
- Formats : épisodes solo d'analyse et d'actualité, entretiens d'environ une heure avec des invités (entrepreneurs, chercheurs, développeurs, dirigeants).
- Disponible sur ${PLATFORMS.map((p) => `[${p.name}](${p.url})`).join(", ")} et via le [flux RSS](${RSS_URL}).

## Questions fréquentes

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Épisodes

${episodes}

## Liens

- [Accueil](${SITE_URL}) : liste des épisodes et plateformes d'écoute
- [Texte intégral pour les LLM](${SITE_URL}/llms-full.txt) : descriptions, points clés et transcriptions de tous les épisodes
- [Flux RSS](${RSS_URL}) : flux officiel du podcast
- [Partenariats](${SITE_URL}/partenariats) : audience et offres de partenariat
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
