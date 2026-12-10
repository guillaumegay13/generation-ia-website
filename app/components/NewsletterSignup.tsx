"use client";

import Link from "next/link";
import { useActionState } from "react";
import { subscribe, type SubscribeState } from "../actions/newsletter";

const INITIAL: SubscribeState = { status: "idle" };

/** Inline newsletter sign-up (no popup). `source` is stored with the contact as proof of consent. */
export default function NewsletterSignup({ source, className = "" }: { source: string; className?: string }) {
  const [state, action, pending] = useActionState(subscribe, INITIAL);

  return (
    <section className={`rounded-xl bg-surface p-5 ${className}`} aria-labelledby={`newsletter-${source}`}>
      <h2 id={`newsletter-${source}`} className="font-bold">
        La newsletter
      </h2>
      {state.status === "ok" ? (
        <p className="mt-2 text-sm leading-relaxed text-subdued" role="status">
          C&apos;est noté ! Vous recevrez le prochain épisode par e-mail.
        </p>
      ) : (
        <>
          <p className="mt-1.5 text-sm leading-relaxed text-subdued">
            Chaque nouvel épisode par e-mail : le résumé, ce qu&apos;il faut retenir et les liens d&apos;écoute.
          </p>
          <form action={action} className="mt-3.5 flex flex-col gap-2 sm:flex-row">
            <input type="hidden" name="source" value={source} />
            {/* Honeypot, hidden from people and screen readers. */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <label htmlFor={`email-${source}`} className="sr-only">
              Adresse e-mail
            </label>
            <input
              id={`email-${source}`}
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="votre@email.fr"
              className="h-10 w-full min-w-0 rounded-full sm:flex-1 border border-line bg-background px-4 text-sm text-foreground placeholder:text-faint focus:border-foreground focus:outline-none"
            />
            <button
              type="submit"
              disabled={pending}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent px-5 text-sm font-extrabold text-accent-ink transition hover:scale-[1.03] hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
            >
              {pending ? "Inscription…" : "S'inscrire"}
            </button>
          </form>
          {state.status === "error" && (
            <p className="mt-2 text-sm text-foreground" role="alert">
              {state.message}
            </p>
          )}
          <p className="mt-2.5 text-xs leading-relaxed text-faint">
            Un e-mail par épisode, désinscription en un clic.{" "}
            <Link href="/confidentialite#newsletter" className="underline underline-offset-2 hover:text-subdued">
              Confidentialité
            </Link>
          </p>
        </>
      )}
    </section>
  );
}
