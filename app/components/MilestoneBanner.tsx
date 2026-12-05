import Link from "next/link";
import { getAllEpisodes } from "@/lib/episodes";
import { DOWNLOADS } from "@/lib/site";

/** Slim milestone strip above the top bar, on every page. */
export default function MilestoneBanner() {
  const latest = getAllEpisodes()[0];
  return (
    <div data-print-hide className="relative z-[60] border-b border-line bg-surface px-4 py-2 text-center text-[13px] text-subdued">
      Merci ! Le podcast a dépassé les <b className="font-extrabold whitespace-nowrap text-accent">{DOWNLOADS} téléchargements</b>
      {latest && (
        <>
          <span className="mx-2 opacity-50">·</span>
          <Link
            href={`/articles/${latest.slug}`}
            className="font-bold whitespace-nowrap text-foreground underline-offset-2 hover:underline"
          >
            Écouter le dernier épisode →
          </Link>
        </>
      )}
    </div>
  );
}
