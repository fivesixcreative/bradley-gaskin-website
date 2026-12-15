"use client";

import { useActionState } from "react";
import { sendContact } from "@/app/actions/contact";
import { site } from "@/content/site";

const input = "w-full rounded-lg bg-cream px-4 py-3 text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-gold";

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, null);
  const f = site.contact.fields;
  if (state?.ok) return <p className="mt-10 text-xl text-gold" role="status">{state.message}</p>;
  return (
    <form action={action} className="mt-10 grid gap-4 text-left sm:grid-cols-2">
      <label className="block text-sm text-cream/80">{f.name}
        <input name="name" autoComplete="name" className={`${input} mt-1`} />
      </label>
      <label className="block text-sm text-cream/80">{f.email} *
        <input name="email" type="email" required autoComplete="email" className={`${input} mt-1`} />
      </label>
      <label className="block text-sm text-cream/80 sm:col-span-2">{f.phone}
        <input name="phone" type="tel" autoComplete="tel" className={`${input} mt-1`} />
      </label>
      <label className="block text-sm text-cream/80 sm:col-span-2">{f.comment}
        <textarea name="comment" rows={6} className={`${input} mt-1`} />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="sm:col-span-2">
        <button disabled={pending} className="rounded-full bg-gold px-10 py-3 font-semibold text-ink disabled:opacity-60">
          {pending ? "Sending…" : site.contact.button}
        </button>
        {state && !state.ok && <p className="mt-3 text-sm text-rust" role="alert">{state.message}</p>}
      </div>
    </form>
  );
}
