"use server";

// Newsletter sign-up: adds the address to the Send Again workspace that
// studio/scripts/send_newsletter.py sends to. The API key stays on the server.

const CONTACTS_API = "https://send-again.com/api/contacts";
const WORKSPACE = "generationia.xyz";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type SubscribeState = { status: "idle" | "ok" | "error"; message?: string };

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  // Honeypot: bots fill every field. Pretend it worked.
  if (String(formData.get("website") ?? "")) return { status: "ok" };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const source = String(formData.get("source") ?? "site").slice(0, 120);
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { status: "error", message: "Cette adresse e-mail ne semble pas valide." };
  }

  const key = process.env.SENDAGAIN_API_KEY;
  if (!key) {
    console.error("Newsletter: SENDAGAIN_API_KEY is not set");
    return { status: "error", message: "L'inscription est momentanément indisponible. Réessayez plus tard." };
  }

  try {
    const res = await fetch(CONTACTS_API, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        workspace: WORKSPACE,
        returnContacts: false,
        contacts: [
          {
            email,
            // Proof of consent (RGPD): when, where, and how.
            fields: { source, subscribed_at: new Date().toISOString(), consent: "formulaire generationia.xyz" },
          },
        ],
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Newsletter: Send Again", res.status, (await res.text()).slice(0, 300));
      return { status: "error", message: "L'inscription a échoué. Réessayez dans un instant." };
    }
    const data = (await res.json()) as { skippedUnsubscribed?: number };
    if (data.skippedUnsubscribed) {
      return {
        status: "error",
        message: "Cette adresse s'est désinscrite auparavant. Écrivez-nous pour la réinscrire.",
      };
    }
    return { status: "ok" };
  } catch (error) {
    console.error("Newsletter: request failed", error);
    return { status: "error", message: "L'inscription a échoué. Réessayez dans un instant." };
  }
}
