import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { getAllEpisodes } from "@/lib/episodes";
import TopBar from "../components/TopBar";
import { AUDIENCE, FORMATS, GUESTS, MEDIA_KIT_URL } from "@/lib/partners";
import { CONTACT_EMAIL, DOWNLOADS, HOST_NAME, SITE_NAME, alternatesFor } from "@/lib/site";

// The media kit: a responsive page on screen, 2 A4 pages in print.
// `npm run mediakit` prints it to public/media-kit-generation-ia.pdf. Same data as /partenariats.
const DESCRIPTION = `Kit média de ${SITE_NAME} : audience, invités, formats de partenariat et contact.`;
export const metadata: Metadata = {
  title: "Media kit",
  description: DESCRIPTION,
  alternates: alternatesFor("/media-kit"),
  openGraph: { title: `Media kit — ${SITE_NAME}`, description: DESCRIPTION, url: "/media-kit", images: ["/og.jpg"] },
};

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

function Sheet({ children }: { children: ReactNode }) {
  return (
    <section className="relative mx-auto flex w-full max-w-[210mm] flex-col overflow-hidden bg-background px-5 py-8 sm:rounded-xl sm:px-[16mm] sm:py-[14mm] print:h-[297mm] print:w-[210mm] print:max-w-none print:rounded-none print:px-[16mm] print:py-[14mm] print:break-after-page">
      {children}
    </section>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[10px] font-extrabold tracking-[.1em] text-accent uppercase">{children}</p>;
}

function Footer({ page }: { page: number }) {
  return (
    <div className="mt-10 flex justify-between border-t border-line pt-3 text-[10px] text-faint print:mt-auto">
      <span>{SITE_NAME} · kit média</span>
      <span>generationia.xyz/partenariats · {page}/2</span>
    </div>
  );
}

export default function MediaKit() {
  const episodes = getAllEpisodes();
  const now = new Date();
  const edition = `${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  const pct = (title: string, label: string) =>
    Math.floor(AUDIENCE.find((a) => a.title === title)!.rows.find((r) => r.label === label)!.pct);
  const facts = [
    { n: `${pct("Pays", "France")} %`, l: "de l'audience en France, 94 % dans des pays francophones" },
    { n: "93 %", l: "d'écoute sur mobile : transports, sport, voiture" },
    { n: "77 %", l: "des écoutes en semaine, le matin et en fin de journée" },
    { n: `${pct("Plateformes", "Spotify")} %`, l: `sur Spotify, ${pct("Plateformes", "Apple")} % sur Apple Podcasts` },
  ];

  return (
    <div className="flex min-h-full flex-col">
      <style>{"@page { size: A4; margin: 0; }"}</style>
      <div data-print-hide>
        <TopBar title="Media kit" />
      </div>
      <div data-print-hide className="mx-auto flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 pt-2 pb-6 sm:px-0">
        <h1 className="text-2xl font-bold tracking-tight">Media kit</h1>
        <a
          href={MEDIA_KIT_URL}
          download
          className="inline-flex h-10 items-center rounded-full bg-accent px-5 text-sm font-extrabold text-accent-ink transition hover:scale-[1.03] hover:bg-accent-hover"
        >
          Télécharger le PDF
        </a>
      </div>
      <div className="flex flex-col gap-6 pb-16 sm:px-4 print:gap-0 print:p-0">

      <Sheet>
        <div className="-mx-5 -mt-8 mb-8 bg-linear-to-b from-hero-from via-hero-via to-background px-5 pt-8 pb-8 sm:-mx-[16mm] sm:-mt-[14mm] sm:px-[16mm] sm:pt-[14mm] print:-mx-[16mm] print:-mt-[14mm] print:px-[16mm] print:pt-[14mm]">
          <div className="flex items-start justify-between">
            <p className="font-display text-lg uppercase">
              Génération <span className="text-accent">IA</span>
            </p>
            <p className="text-[11px] font-bold text-white/75">Kit média · {edition}</p>
          </div>
          <div className="mt-10 grid items-end gap-8 sm:grid-cols-[1fr_44mm] print:grid-cols-[1fr_44mm]">
            <div>
              <h2 className="font-display text-[40px] leading-[.95] sm:text-[52px] print:text-[52px]">
                Parlez à ceux qui <span className="text-accent">font</span>{" "}l&apos;IA.
              </h2>
              <p className="mt-4 max-w-[52ch] text-[13px] leading-relaxed text-white/85">
                Le podcast francophone qui décrypte l&apos;IA générative sans jargon, avec des invités qui la construisent :
                dirigeants, chercheurs, fondateurs. Des conversations longues, pour un public curieux qui veut comprendre et
                agir.
              </p>
            </div>
            <Image src="/cover.jpg" alt="" width={240} height={240} className="hidden w-[44mm] rounded-lg sm:block print:block shadow-[0_8px_30px_rgba(0,0,0,.5)]" />
          </div>
        </div>

        <Kicker>En chiffres</Kicker>
        <div className="flex flex-col gap-3 rounded-xl bg-surface px-6 py-6 sm:flex-row sm:items-end sm:gap-6 sm:px-7 print:flex-row print:items-end print:gap-6 print:px-7">
          <b className="shrink-0 font-display text-[64px] leading-[.85] font-normal whitespace-nowrap sm:text-[88px] print:text-[88px]">
            {DOWNLOADS}
            <span className="text-accent">+</span>
          </b>
          <p className="pb-1 text-[13px] leading-snug text-subdued">
            téléchargements depuis le lancement, sur {episodes.length} épisodes. Spotify, Apple Podcasts, Deezer, YouTube et
            toutes les applications de podcast.
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 print:grid-cols-4">
          {facts.map((f) => (
            <div key={f.n + f.l} className="rounded-xl bg-surface px-4 py-4">
              <b className="block font-display text-[30px] leading-none font-normal">{f.n}</b>
              <span className="mt-2 block text-[11px] leading-snug text-subdued">{f.l}</span>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Kicker>Ils sont passés au micro</Kicker>
          <div className="grid gap-3 sm:grid-cols-3 print:grid-cols-3">
            {GUESTS.map((g) => (
              <div key={g.slug} className="rounded-xl bg-surface px-4 py-3.5">
                <h3 className="text-[13px] font-extrabold">{g.name}</h3>
                <p className="mt-1 text-[11px] leading-snug text-guest">{g.role}</p>
                <p className="mt-1.5 text-[10.5px] leading-snug text-subdued">« {g.episode} »</p>
              </div>
            ))}
          </div>
        </div>

        <Footer page={1} />
      </Sheet>

      <Sheet>
        <Kicker>Formats</Kicker>
        <h2 className="mb-2 text-[26px] leading-tight font-extrabold">Trois façons de travailler ensemble.</h2>
        <p className="mb-6 text-[12.5px] text-subdued">
          Tarifs sur demande, selon le format et la durée. Chaque partenariat est annoncé clairement aux auditeurs.
        </p>
        <div className="grid gap-3">
          {FORMATS.map((f, i) => (
            <div key={f.name} className="grid grid-cols-[48px_1fr] items-start rounded-xl sm:grid-cols-[18mm_1fr] bg-surface px-6 py-5">
              <span className="font-display text-[40px] leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[16px] font-extrabold">{f.name}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-subdued">{f.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9">
          <Kicker>L&apos;hôte</Kicker>
          <div className="grid grid-cols-[72px_1fr] items-center gap-4 sm:grid-cols-[30mm_1fr] sm:gap-6 print:grid-cols-[30mm_1fr] print:gap-6">
            <Image src="/host.jpg" alt={HOST_NAME} width={240} height={240} className="size-[72px] rounded-full sm:size-[30mm] print:size-[30mm] object-cover" />
            <div>
              <h3 className="text-[18px] font-extrabold">{HOST_NAME}</h3>
              <p className="mt-0.5 text-[12px] font-bold text-accent">Hôte du podcast · consultant indépendant en IA</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-subdued">
                Un regard technique et crédible sur l&apos;IA générative : les outils, les usages et les enjeux, expliqués par
                un ingénieur du domaine qui les utilise au quotidien.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-9 rounded-2xl border border-[#6b4615] bg-linear-160 from-[#5a3a10] to-hero-deep to-70% px-6 py-7 sm:px-8">
          <h2 className="font-display text-[36px] leading-none">Travaillons ensemble.</h2>
          <p className="mt-3 max-w-[60ch] text-[12.5px] leading-relaxed text-white/80">
            Dites-moi votre produit, votre cible et vos dates : je vous réponds avec une proposition et les tarifs.
          </p>
          <p className="mt-5 text-[14px] font-extrabold break-words sm:text-[15px]">
            <span className="text-accent">{CONTACT_EMAIL}</span>
            <span className="mx-3 text-white/40">·</span>
            generationia.xyz/partenariats
          </p>
        </div>

        <Footer page={2} />
      </Sheet>
      </div>
    </div>
  );
}
