"use server";

export type ContactState = { ok: boolean; message: string } | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Emails the contact form to CONTACT_TO_EMAIL through Resend (RESEND_API_KEY).
// Optional CONTACT_FROM_EMAIL once a sending domain is verified in Resend.
export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  if (form.get("company")) return { ok: true, message: "Message sent." }; // bots fill the hidden field
  const name = clip(form.get("name"), 120);
  const email = clip(form.get("email"), 254).toLowerCase();
  const phone = clip(form.get("phone"), 40);
  const comment = clip(form.get("comment"), 5000);
  if (!EMAIL.test(email)) return { ok: false, message: "Please enter a valid email address." };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return { ok: false, message: "The contact form isn't connected yet. Please try again soon." };

  const rows: [string, string][] = [["Name", name], ["Email", email], ["Phone number", phone], ["Comment", comment]];
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Bradley Gaskin Website <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()),
        reply_to: email,
        subject: `Website contact from ${name || email}`,
        text: rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
        html: rows.map(([k, v]) => `<p><strong>${k}:</strong> ${esc(v || "-").replace(/\n/g, "<br>")}</p>`).join(""),
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true, message: "Message sent." };
  } catch {
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
