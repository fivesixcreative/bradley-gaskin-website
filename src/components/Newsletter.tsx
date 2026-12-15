"use client";

import { useActionState } from "react";
import { signup } from "@/app/actions/newsletter";
import { site } from "@/content/site";

export default function Newsletter() {
  const [state, action, pending] = useActionState(signup, null);
  const n = site.newsletter;
  return (
    <section id="newsletter" className="scroll-mt-20 bg-[#1d150e] px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-title text-5xl leading-none md:text-6xl">{n.heading}</h2>
        <p className="mt-5 text-lg text-cream/85">{n.text}</p>
        {state?.ok ? (
          <p className="mt-8 text-xl text-gold" role="status">{state.message}</p>
        ) : (
          <form action={action} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="nl-email" className="sr-only">Email</label>
            <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="Email"
              className="flex-1 rounded-full bg-cream px-6 py-3 text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-gold" />
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button disabled={pending} className="rounded-full bg-gold px-7 py-3 font-semibold text-ink disabled:opacity-60">
              {pending ? "Saving…" : n.button}
            </button>
          </form>
        )}
        {state && !state.ok && <p className="mt-3 text-sm text-rust" role="alert">{state.message}</p>}
        <p className="mt-4 text-xs text-cream/50">{n.disclaimer}</p>
      </div>
    </section>
  );
}
