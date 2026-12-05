import { DOWNLOADS, HOST_NAME, LAUNCH_YEAR, SITE_NAME } from "./site";

// Homepage FAQ. Short, factual answers: shown on the page, sent as FAQPage
// JSON-LD and listed in llms.txt, so search engines and AI assistants can quote them.
export const FAQ: { q: string; a: string }[] = [
  {
    q: `Qu'est-ce que ${SITE_NAME} ?`,
    a: `${SITE_NAME} est un podcast francophone sur l'intelligence artificielle, lancé en ${LAUNCH_YEAR}. Il explique l'actualité de l'IA (ChatGPT, Claude, Gemini, agents IA, open source) et son impact sur le travail, les entreprises et la société, sans jargon ni effet d'annonce.`,
  },
  {
    q: "Qui anime le podcast ?",
    a: `${HOST_NAME}, consultant indépendant en intelligence artificielle. Il anime des épisodes solo d'analyse et reçoit des invités : entrepreneurs, chercheurs, développeurs et dirigeants.`,
  },
  {
    q: "Combien de personnes écoutent Génération IA ?",
    a: `Le podcast a dépassé les ${DOWNLOADS} téléchargements depuis son lancement. Son audience est à 94 % francophone, en France pour l'essentiel, et écoute surtout sur mobile.`,
  },
  {
    q: "Où écouter le podcast ?",
    a: "Sur Spotify, Apple Podcasts, Deezer, YouTube et toutes les applications de podcast via le flux RSS. Chaque épisode a aussi sa page sur ce site, avec la transcription complète.",
  },
  {
    q: "Comment sponsoriser le podcast ou proposer un invité ?",
    a: "Toutes les informations (audience, formats, contact) sont sur la page Partenariats.",
  },
];
