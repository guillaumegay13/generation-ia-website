import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import PlatformLinks from "../components/PlatformLinks";
import TopBar from "../components/TopBar";
import { pillClass, wrapClass } from "../components/ui";
import { SITE_NAME, alternatesFor } from "@/lib/site";

// Send Again unsubscribes the contact itself, then redirects here (origin of
// the workspace website URL + "/unsubscribe"). This page only confirms it.
export const metadata: Metadata = {
  title: "Désinscription confirmée",
  description: `Vous ne recevrez plus la newsletter de ${SITE_NAME}.`,
  alternates: alternatesFor("/unsubscribe"),
  robots: { index: false, follow: true },
};

export default function Unsubscribe() {
  return (
    <div className="flex min-h-full flex-col">
      <TopBar title="Désinscription" />
      <main className={`${wrapClass} max-w-3xl flex-1 pt-6 pb-20`}>
        <h1 className="font-display text-[clamp(36px,6vw,56px)] leading-none">Désinscription confirmée</h1>
        <p className="mt-6 leading-relaxed text-subdued">
          Vous ne recevrez plus la newsletter de {SITE_NAME}. Votre adresse a été supprimée de notre liste.
        </p>
        <p className="mt-4 leading-relaxed text-subdued">
          Les épisodes restent disponibles sur votre application de podcast :
        </p>
        <div className="mt-6 max-w-md">
          <PlatformLinks variant="buttons" />
        </div>
        <Link href="/" className={`${pillClass} mt-8`}>
          Voir les épisodes
        </Link>
      </main>
      <Footer />
    </div>
  );
}
