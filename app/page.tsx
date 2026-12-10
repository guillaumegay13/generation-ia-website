import Image from "next/image";
import { Fragment } from "react";
import Link from "next/link";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NewsletterSignup from "./components/NewsletterSignup";
import { PlayIcon } from "./components/icons";
import PlatformLinks, { BrandMark, COMMUNITY } from "./components/PlatformLinks";
import TopBar from "./components/TopBar";
import { pillClass, playButtonClass, wrapClass } from "./components/ui";
import { formatDate, formatDuration, getAllEpisodes, thumbnailOf, type Episode } from "@/lib/episodes";
import { FAQ } from "@/lib/faq";
import { DOWNLOADS, HOST_GITHUB, HOST_LINKEDIN, HOST_NAME, HOST_X, RSS_URL, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, jsonLd } from "@/lib/site";
import { PLATFORMS } from "./components/PlatformLinks";

const ABOUT = SITE_DESCRIPTION;

function Badge({ tone, children }: { tone: "new" | "guest"; children: React.ReactNode }) {
  return (
    <span
      className={`mr-1.5 mb-1.5 inline-block rounded-sm px-[7px] py-0.5 text-[11px] font-bold tracking-wider uppercase ${
        tone === "new" ? "bg-accent/12 text-accent" : "bg-guest/12 text-guest"
      }`}
    >
      {children}
    </span>
  );
}

function EpisodeRow({ ep, isLatest, index }: { ep: Episode; isLatest: boolean; index: number }) {
  return (
    <li className="group/row relative -mx-3 border-line [&+&]:border-t">
      <Link
        href={`/articles/${ep.slug}`}
        style={{ animationDelay: `${Math.min(0.12 + index * 0.03, 0.5)}s` }}
        className="rise grid grid-cols-[96px_minmax(0,1fr)] gap-3.5 rounded-lg px-3 py-4 transition-colors hover:bg-surface-hover sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-[18px]"
      >
        <Image
          src={thumbnailOf(ep)}
          alt=""
          width={140}
          height={79}
          className="aspect-video w-full rounded-sm bg-surface object-cover"
        />
        <div className="min-w-0">
          {isLatest && <Badge tone="new">Nouveau</Badge>}
          {ep.guest && <Badge tone="guest">Invité · {ep.guest}</Badge>}
          <h3 className="mb-1 leading-snug font-bold group-hover/row:underline group-hover/row:underline-offset-2">
            {ep.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-[1.45] text-subdued">{ep.summary}</p>
          <div className="mt-2.5 flex items-center gap-3.5 text-[13px] text-subdued">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform group-hover/row:scale-105">
              <PlayIcon className="ml-0.5 size-3" />
            </span>
            <span>{formatDate(ep.date)}</span>
            {ep.durationMin > 0 && (
              <span>
                <span className="mr-1.5 opacity-70">•</span>
                {formatDuration(ep.durationMin)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function Home() {
  const episodes = getAllEpisodes();
  const latest = episodes[0];
  const community = (name: string) => COMMUNITY.find((p) => p.name === name)!;
  const discord = community("Discord");
  const socials = [community("TikTok"), community("Instagram")];
  const hostLinks = [community("LinkedIn"), community("GitHub"), community("X")];
  const hours = Math.round(episodes.reduce((sum, e) => sum + e.durationMin, 0) / 60);

  const host = {
    "@type": "Person",
    "@id": `${SITE_URL}/#host`,
    name: HOST_NAME,
    jobTitle: "Consultant indépendant en intelligence artificielle",
    sameAs: [HOST_LINKEDIN, HOST_GITHUB, HOST_X],
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "fr-FR",
        publisher: { "@id": `${SITE_URL}/#host` },
      },
      host,
      {
        "@type": "PodcastSeries",
        "@id": `${SITE_URL}/#podcast`,
        name: SITE_NAME,
        description: `${SITE_TAGLINE} ${SITE_DESCRIPTION}`,
        url: SITE_URL,
        image: `${SITE_URL}/cover.jpg`,
        inLanguage: "fr-FR",
        genre: ["Technologie", "Intelligence artificielle"],
        startDate: episodes[episodes.length - 1]?.date,
        numberOfEpisodes: episodes.length,
        webFeed: RSS_URL,
        author: { "@id": `${SITE_URL}/#host` },
        sameAs: [...PLATFORMS, ...socials].map((p) => p.url),
        interactionStatistic: {
          "@type": "InteractionCounter",
          interactionType: "https://schema.org/ListenAction",
          userInteractionCount: Number(DOWNLOADS.replace(/\D/g, "")),
        },
        episode: episodes.slice(0, 10).map((e) => ({
          "@type": "PodcastEpisode",
          name: e.title,
          url: `${SITE_URL}/articles/${e.slug}`,
          datePublished: e.date,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-full flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
      <TopBar />
      <Hero
        cover="/cover.jpg"
        eyebrow="Podcast"
        title="Génération IA"
        meta={["Guillaume Gay", `${episodes.length} épisodes`, `${hours} h d'écoute`]}
      />

      <div className={wrapClass}>
        <div className="rise flex flex-wrap items-center gap-3.5 py-4 [animation-delay:.1s] sm:gap-5 sm:py-6">
          <Link href={`/articles/${latest.slug}`} aria-label="Écouter le dernier épisode" className={playButtonClass}>
            <PlayIcon className="ml-[3px] size-[22px]" />
          </Link>
          <a
            href="https://www.youtube.com/@guillaumegay9547?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className={pillClass}
          >
            S&apos;abonner
          </a>
          <div className="hidden md:ml-auto md:block">
            <PlatformLinks variant="icons" />
          </div>
          {/* Mobile visitors mostly come from the TikTok/Instagram bio link: big link-tree buttons. */}
          <div className="w-full md:hidden">
            <h2 className="mb-2.5 font-bold">Écouter sur</h2>
            <PlatformLinks variant="buttons" />
          </div>
        </div>

        <div className="rise mb-8 flex flex-col gap-4 rounded-xl border border-[#6b4615] bg-linear-160 from-[#5a3a10] to-hero-deep to-70% px-5 py-4 [animation-delay:.12s] sm:flex-row sm:items-center">
          <p className="text-[15px] leading-snug">
            <b>Marque, expert ou passionné d&apos;IA ?</b>{" "}
            <span className="text-white/75">Sponsorisez le podcast ou proposez un invité.</span>
          </p>
          <div className="flex shrink-0 gap-2.5 sm:ml-auto">
            <Link
              href="/partenariats"
              className="inline-flex h-9 items-center rounded-full bg-accent px-4 text-sm font-extrabold text-accent-ink transition hover:scale-[1.03] hover:bg-accent-hover"
            >
              Partenariat
            </Link>
            <Link
              href="/partenariats#contact"
              className="inline-flex h-9 items-center rounded-full border border-white/45 px-4 text-sm font-bold transition hover:scale-[1.03] hover:border-foreground"
            >
              Proposer un invité
            </Link>
          </div>
        </div>

        <div className="grid gap-6 pb-14 md:grid-cols-[minmax(0,1fr)_300px] md:gap-12">
          <section>
            <h2 className="mt-2 mb-3 text-2xl font-bold tracking-tight">Tous les épisodes</h2>
            <ol>
              {episodes.map((ep, i) => (
                <Fragment key={ep.slug}>
                  <EpisodeRow ep={ep} isLatest={i === 0} index={i} />
                  {/* On mobile the sidebar falls below the whole list: show the sign-up after a few episodes. */}
                  {i === 2 && (
                    <li className="py-4 md:hidden">
                      <NewsletterSignup source="accueil-mobile" />
                    </li>
                  )}
                </Fragment>
              ))}
            </ol>
          </section>

          <div className="rise flex flex-col gap-4 self-start [animation-delay:.15s] md:sticky md:top-21">
          <NewsletterSignup source="accueil" className="hidden md:block" />
          <aside className="rounded-xl bg-surface p-5">
            <h2 className="mb-2.5 font-bold">À propos</h2>
            <p className="text-sm leading-relaxed text-subdued">{ABOUT}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Tech", "Société", "Français"].map((tag) => (
                <span key={tag} className="rounded-full bg-surface-hover px-2.5 py-1.5 text-xs font-semibold text-subdued">
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={discord.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2.5 rounded-full bg-surface-hover px-4 py-2.5 text-sm font-bold transition-colors hover:bg-line"
            >
              <BrandMark p={discord} colored />
              {discord.label}
            </a>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {socials.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={p.label}
                  title={p.label}
                  className="flex items-center justify-center gap-2 rounded-full bg-surface-hover px-3 py-2.5 text-sm font-bold transition-colors hover:bg-line"
                >
                  <BrandMark p={p} colored />
                  {p.name}
                </a>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-line pt-4">
              <Image
                src="/cover.jpg"
                alt=""
                width={44}
                height={44}
                className="size-11 shrink-0 rounded-full object-cover object-[70%_20%]"
              />
              <div>
                <p className="text-sm font-bold">Guillaume Gay</p>
                <p className="text-[13px] text-subdued">Hôte du podcast</p>
              </div>
              <div className="ml-auto flex">
                {hostLinks.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={p.label}
                    title={p.label}
                    className="grid size-9 place-items-center rounded-full transition-colors hover:bg-surface-hover"
                  >
                    <BrandMark p={p} colored />
                  </a>
                ))}
              </div>
            </div>
          </aside>
          </div>
        </div>

        <section id="faq" className="scroll-mt-20 border-t border-line pt-10 pb-20">
          <h2 className="mb-4 text-2xl font-bold tracking-tight">Questions fréquentes</h2>
          <div className="grid gap-x-12 md:grid-cols-2">
            {FAQ.map((f) => (
              <div key={f.q} className="border-b border-line py-4">
                <h3 className="mb-1.5 font-bold">{f.q}</h3>
                <p className="text-sm leading-relaxed text-subdued">
                  {f.a.includes("page Partenariats") ? (
                    <>
                      {f.a.replace("page Partenariats.", "")}
                      <Link href="/partenariats" className="font-bold text-foreground underline underline-offset-2">
                        page Partenariats
                      </Link>
                      .
                    </>
                  ) : (
                    f.a
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
