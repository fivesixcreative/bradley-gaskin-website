"use server";

import { createHash } from "node:crypto";

export type SignupState = { ok: boolean; message: string } | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Adds (or updates) the email in the Mailchimp audience, tagged "Website".
// Env: MAILCHIMP_API_KEY (ends in -usXX), MAILCHIMP_AUDIENCE_ID,
// optional MAILCHIMP_DOUBLE_OPT_IN=true to send a confirmation email first.
export async function signup(_: SignupState, form: FormData): Promise<SignupState> {
  if (form.get("company")) return { ok: true, message: "Thanks!" }; // bots fill the hidden field
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return { ok: false, message: "Please enter a valid email address." };

  const key = process.env.MAILCHIMP_API_KEY;
  const list = process.env.MAILCHIMP_AUDIENCE_ID;
  if (!key || !list) return { ok: false, message: "Signup isn't connected yet. Please try again soon." };

  const dc = key.split("-")[1];
  const hash = createHash("md5").update(email).digest("hex");
  const base = `https://${dc}.api.mailchimp.com/3.0/lists/${list}/members/${hash}`;
  const auth = `Basic ${Buffer.from(`anystring:${key}`).toString("base64")}`;
  const doubleOptIn = process.env.MAILCHIMP_DOUBLE_OPT_IN === "true";

  try {
    const res = await fetch(base, {
      method: "PUT",
      headers: { Authorization: auth, "Content-Type": "application/json" },
      body: JSON.stringify({ email_address: email, status_if_new: doubleOptIn ? "pending" : "subscribed" }),
    });
    if (!res.ok) {
      console.error("Mailchimp", res.status, await res.text());
      return { ok: false, message: "Something went wrong. Please try again." };
    }
    await fetch(`${base}/tags`, {
      method: "POST",
      headers: { Authorization: auth, "Content-Type": "application/json" },
      body: JSON.stringify({ tags: [{ name: "Website", status: "active" }] }),
    });
    return { ok: true, message: doubleOptIn ? "Check your inbox to confirm." : "You're in. Welcome to the country!" };
  } catch (e) {
    console.error(e);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
