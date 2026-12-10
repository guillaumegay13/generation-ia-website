import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { CONTACT_EMAIL, HOST_NAME, SITE_NAME, alternatesFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Comment le site ${SITE_NAME} traite vos données.`,
  alternates: alternatesFor("/confidentialite"),
};

export default function Confidentialite() {
  return (
    <LegalPage title="Politique de confidentialité" updated="10 décembre 2026">
      <p className="mt-8">
        En bref : ce site ne dépose aucun cookie et ne mesure son audience que de façon anonyme. La seule donnée
        qu&apos;il vous demande est votre adresse e-mail, si vous vous inscrivez à la newsletter.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        {HOST_NAME} — <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>

      <h2>Mesure d&apos;audience</h2>
      <p>
        Le site utilise Vercel Web Analytics pour compter les visites. Cet outil ne dépose pas de cookie et ne
        permet pas de vous identifier : les visiteurs sont distingués par une empreinte calculée à partir de la
        requête, supprimée au bout de 24 heures. Seules des statistiques agrégées sont conservées : page visitée,
        site de provenance, pays, type d&apos;appareil, navigateur et système d&apos;exploitation.
      </p>
      <p>
        Base légale : intérêt légitime à connaître l&apos;audience du site (art. 6.1.f du RGPD). Cette mesure étant
        anonyme et sans cookie, elle ne nécessite pas votre consentement.
      </p>

      <h2 id="newsletter">Newsletter</h2>
      <p>
        Si vous vous inscrivez, nous conservons votre adresse e-mail, ainsi que la date et la page de votre
        inscription, pour vous envoyer un e-mail à chaque nouvel épisode. Rien d&apos;autre, et votre adresse
        n&apos;est jamais vendue ni partagée.
      </p>
      <p>
        Base légale : votre consentement (art. 6.1.a du RGPD), donné en remplissant le formulaire. Vous pouvez le
        retirer à tout moment avec le lien « Se désinscrire » présent dans chaque e-mail : votre adresse est alors
        supprimée de la liste. Seule une trace de la désinscription est gardée, pour ne plus jamais vous écrire.
      </p>
      <p>
        Les e-mails sont envoyés avec Send Again, via Amazon Web Services (Amazon SES, région Paris). Pour mesurer
        l&apos;audience de la newsletter, l&apos;outil enregistre l&apos;ouverture des e-mails et les clics sur leurs
        liens. Vos données sont conservées tant que vous êtes inscrit, et supprimées à votre désinscription.
      </p>

      <h2>Hébergement</h2>
      <p>
        Comme tout hébergeur, Vercel traite techniquement votre adresse IP pour vous afficher le site et le
        protéger contre les abus. Vercel peut traiter ces données aux États-Unis, dans le cadre du Data Privacy
        Framework UE–États-Unis et de clauses contractuelles types.
      </p>

      <h2>Vidéos YouTube</h2>
      <p>
        Les vidéos des épisodes ne se chargent que lorsque vous cliquez sur « Lire », via le mode « confidentialité
        renforcée » de YouTube (youtube-nocookie.com). À partir de ce clic, YouTube (Google) peut collecter des
        données selon sa propre{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          politique de confidentialité
        </a>
        .
      </p>

      <h2>Liens externes</h2>
      <p>
        Les liens vers Spotify, Apple Podcasts, Deezer, YouTube, Discord ou LinkedIn mènent vers des services
        tiers, qui appliquent leurs propres règles.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition et de
        limitation sur vos données. Écrivez à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Vous pouvez
        aussi déposer une réclamation auprès de la{" "}
        <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">
          CNIL
        </a>
        .
      </p>
    </LegalPage>
  );
}
