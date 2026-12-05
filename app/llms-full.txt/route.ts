import { formatDate, formatDuration, getAllEpisodes } from "@/lib/episodes";
import { HOST_NAME, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

// Full text of every episode page (intro, key points, transcript) in one
// Markdown file, for LLMs and AI search. Index at /llms.txt.
export const dynamic = "force-static";

export function GET() {
  const episodes = getAllEpisodes()
    .map((e) => {
      const meta = [`Publié le ${formatDate(e.date)}`, formatDuration(e.durationMin), `animé par ${HOST_NAME}`, e.guest && `invité : ${e.guest}`]
        .filter(Boolean)
        .join(" · ");
      const intro = e.intro
        .split("\n")
        .filter((l) => !/https?:\/\//.test(l))
        .join("\n")
        .replace(/^## /gm, "### ")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
      return `## ${e.title}

URL : ${SITE_URL}/articles/${e.slug}
${meta}

${intro}
${e.transcript ? `\n### Transcription (automatique, peut contenir des erreurs)\n\n${e.transcript.replace(/^## /gm, "#### ")}\n` : ""}`;
    })
    .join("\n---\n\n");

  const body = `# ${SITE_NAME} : texte intégral des épisodes

> ${SITE_TAGLINE}

${episodes}`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
