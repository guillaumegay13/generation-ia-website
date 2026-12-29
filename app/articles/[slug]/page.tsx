import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "../../components/Footer";
import Hero from "../../components/Hero";
import { ChevronIcon, PlayIcon } from "../../components/icons";
import Markdown from "../../components/Markdown";
import NewsletterSignup from "../../components/NewsletterSignup";
import PlatformLinks, { COMMUNITY, platformsFor } from "../../components/PlatformLinks";
import ShareButton from "../../components/ShareButton";
import TopBar from "../../components/TopBar";
import { playButtonClass, wrapClass } from "../../components/ui";
import YouTubePlayer, { PlayEpisodeButton } from "../../components/YouTubePlayer";
import { formatDate, formatDuration, getAllEpisodes, getEpisode, thumbnailOf, type Episode } from "@/lib/episodes";
import GUEST_LINKS from "@/lib/guest-links.json";
import { HOST_NAME, RSS_URL, SITE_NAME, SITE_URL, alternatesFor, jsonLd } from "@/lib/site";

type GuestLinks = { role: string; links: { label: string; url: string; profile?: boolean }[] };

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllEpisodes().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) return {};
  const description = ep.metaDescription || `Transcription de l'épisode "${ep.title}" du podcast ${SITE_NAME}.`;
  const image = ep.youtubeId ? thumbnailOf(ep, "maxres") : "/og.jpg";
  return {
    title: ep.title,
    description,
    alternates: alternatesFor(`/articles/${ep.slug}`),
    openGraph: {
      type: "article",
      title: ep.title,
      description,
      url: `/articles/${ep.slug}`,
      siteName: SITE_NAME,
      locale: "fr_FR",
      publishedTime: ep.date,
      authors: [HOST_NAME],
      images: [ep.youtubeId ? { url: image, width: 1280, height: 720 } : { url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: ep.title,
      description,
      images: [image],
    },
  };
}

const TRANSCRIPT_NOTE =
  "Transcription brute générée automatiquement par Whisper — peut contenir des imprécisions.";

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const ep = getEpisode(slug);
  if (!ep) notFound();

  const platforms = platformsFor(ep.slug, ep.youtubeId);
  const spotify = platforms.find((p) => p.name === "Spotify")!.url;
  const url = `${SITE_URL}/articles/${ep.slug}`;
  const guest = (GUEST_LINKS as Record<string, GuestLinks | undefined>)[ep.slug];
  const guestProfiles = guest?.links.filter((l) => l.profile).map((l) => l.url) ?? [];
  const host = { "@type": "Person", "@id": `${SITE_URL}/#host`, name: HOST_NAME };
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "PodcastEpisode",
        "@id": `${url}#episode`,
        name: ep.title,
        url,
        description: ep.summary,
        ...(ep.takeaways.length ? { abstract: ep.takeaways.join(" ") } : {}),
        datePublished: ep.date,
        inLanguage: "fr-FR",
        image: ep.youtubeId ? thumbnailOf(ep, "maxres") : `${SITE_URL}/cover.jpg`,
        ...(ep.durationMin ? { timeRequired: `PT${ep.durationMin}M` } : {}),
        author: host,
        ...(ep.guest ? { actor: [host, { "@type": "Person", name: ep.guest, ...(guest ? { description: guest.role } : {}), ...(guestProfiles.length ? { sameAs: guestProfiles } : {}) }] } : { actor: host }),
        partOfSeries: { "@type": "PodcastSeries", "@id": `${SITE_URL}/#podcast`, name: SITE_NAME, url: SITE_URL, webFeed: RSS_URL },
        ...(ep.youtubeId
          ? {
              video: {
                "@type": "VideoObject",
                name: ep.title,
                description: ep.summary || ep.title,
                thumbnailUrl: thumbnailOf(ep, "maxres"),
                uploadDate: ep.date,
                ...(ep.durationMin ? { duration: `PT${ep.durationMin}M` } : {}),
                embedUrl: `https://www.youtube.com/embed/${ep.youtubeId}`,
                contentUrl: `https://www.youtube.com/watch?v=${ep.youtubeId}`,
                inLanguage: "fr-FR",
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: ep.title, item: url },
        ],
      },
    ],
  };
  const related = relatedEpisodes(ep, getAllEpisodes());

  return (
    <div className="flex min-h-full flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <TopBar title={ep.title} />
      <Hero
        cover={ep.youtubeId ? undefined : "/cover.jpg"}
        eyebrow={ep.guest ? `Épisode · avec ${ep.guest}` : "Épisode"}
        title={ep.title}
        size="episode"
        meta={["Génération IA", formatDate(ep.date), formatDuration(ep.durationMin)].filter(Boolean)}
      />

      <div className={wrapClass}>
        <div className="rise flex flex-wrap items-center gap-5 py-6 [animation-delay:.1s]">
          {ep.youtubeId ? (
            <PlayEpisodeButton />
          ) : (
            <a href={spotify} target="_blank" rel="noopener noreferrer" aria-label="Écouter sur Spotify" className={playButtonClass}>
              <PlayIcon className="ml-[3px] size-[22px]" />
            </a>
          )}
          <ShareButton title={ep.title} />
          {/* On mobile the sidebar falls below the article: the platforms come first, link-tree style. */}
          <div className="w-full md:hidden">
            <h2 className="mb-2.5 font-bold">Écouter l&apos;épisode sur</h2>
            <PlatformLinks variant="buttons" items={platforms} />
          </div>
        </div>

        <div className="grid gap-8 pb-20 md:grid-cols-[minmax(0,1fr)_300px] md:gap-12">
          <article className="rise min-w-0 [animation-delay:.15s]">
            {ep.youtubeId && <YouTubePlayer id={ep.youtubeId} title={ep.title} />}
            <div className="max-w-[65ch]">
              <Markdown source={ep.intro} className="mb-4 text-[17px] leading-[1.65] text-[#d9d9d9]" />
            </div>
            {ep.guest && guest && (
              <section className="mt-8 max-w-[65ch] rounded-xl bg-surface p-5">
                <h2 className="text-xl font-bold">{ep.guest}</h2>
                <p className="mt-0.5 text-[15px] text-subdued">{guest.role}</p>
                <ul className="mt-3 space-y-2">
                  {guest.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener"
                        className="text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <NewsletterSignup source={`episode:${ep.slug}`} className="mt-8 max-w-[65ch]" />

            {ep.transcript && (
              <details id="transcription" className="group mt-8 scroll-mt-20 border-t border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between py-[18px] text-lg font-bold [&::-webkit-details-marker]:hidden">
                  Transcription complète
                  <ChevronIcon className="size-5 text-subdued transition-transform group-open:rotate-180" />
                </summary>
                <div className="max-w-[65ch]">
                  <p className="mb-4 text-[13px] text-faint italic">{TRANSCRIPT_NOTE}</p>
                  <Markdown source={ep.transcript} className="mb-3.5 text-[15px] leading-[1.7] text-subdued" />
                </div>
              </details>
            )}

            {related.length > 0 && (
              <section className="mt-10 border-t border-line pt-8">
                <h2 className="mb-3 text-xl font-bold">À écouter ensuite</h2>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug} className="-mx-3">
                      <Link
                        href={`/articles/${r.slug}`}
                        className="group/rel grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3.5 rounded-lg px-3 py-3 transition-colors hover:bg-surface-hover"
                      >
                        <Image
                          src={thumbnailOf(r)}
                          alt=""
                          width={96}
                          height={54}
                          className="aspect-video w-full rounded-sm bg-surface object-cover"
                        />
                        <span className="min-w-0">
                          <span className="block leading-snug font-bold group-hover/rel:underline group-hover/rel:underline-offset-2">
                            {r.title}
                          </span>
                          <span className="text-[13px] text-subdued">
                            {formatDate(r.date)}
                            {r.durationMin > 0 && ` • ${formatDuration(r.durationMin)}`}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          <aside className="self-start rounded-xl bg-surface p-5 md:sticky md:top-21">
            <h2 className="mb-2.5 font-bold">Écouter sur</h2>
            <PlatformLinks variant="list" items={platforms} />
            <h2 className="mt-5 mb-2.5 border-t border-line pt-5 font-bold">Communauté</h2>
            <PlatformLinks variant="list" items={COMMUNITY} />
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}

const STOPWORDS = new Set(
  "avec dans pour plus mais tout tous cette comme leur sans entre vers chez quoi elle elles nous vous sont être avoir fait faire épisode podcast génération guillaume selon estime aussi encore très leurs dont alors donc faut peut parle".split(
    " ",
  ),
);
const words = (text: string) =>
  new Set(
    text
      .toLowerCase()
      .split(/[^\p{L}\d-]+/u)
      .filter((w) => w.length > 3 && !STOPWORDS.has(w)),
  );
const topicWords = (e: Episode) => words(`${e.title} ${e.summary} ${e.takeaways.join(" ")}`);

/**
 * Internal links: the 4 episodes closest in topic (shared words in title,
 * summary and key points; title words count double), recent episodes first
 * on ties since old news ages badly.
 */
function relatedEpisodes(ep: Episode, all: Episode[]) {
  const mine = topicWords(ep);
  const year = Number(ep.date.slice(0, 4));
  return all
    .filter((e) => e.slug !== ep.slug)
    .map((e) => {
      const shared = [...topicWords(e)].filter((w) => mine.has(w)).length;
      const inTitle = [...words(e.title)].filter((w) => mine.has(w)).length;
      const recency = Number(e.date.slice(0, 4)) >= year ? 2 : 0;
      return { e, score: shared + inTitle + recency };
    })
    .sort((a, b) => b.score - a.score || b.e.date.localeCompare(a.e.date))
    .slice(0, 4)
    .map(({ e }) => e);
}
