import Hero from "@/components/Hero";
import SiteHeader from "@/components/SiteHeader";
import Listen from "@/components/Listen";
import { site } from "@/content/site";

// Sections from the storyboard, in order. Each placeholder gets replaced as it is built.
const upcoming = [
  ["stories", "Porch Stories"],
  ["album", "Unfinished Business"],
  ["theater", "Music Video Theater"],
  ["sessions", "Back Porch Sessions"],
  ["goods", "Porch Goods"],
  ["photos", "Photo Wall"],
  ["club", "Join The Front Porch Club"],
] as const;

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <Listen />
      {upcoming.map(([id, title]) => (
        <section key={id} id={id} className="flex min-h-[60svh] items-center justify-center border-t border-white/10 px-6">
          <h2 className="font-title text-5xl text-cream/70">{title}</h2>
        </section>
      ))}
      <footer id="contact" className="border-t border-white/10 px-6 py-16 text-center">
        <h2 className="font-title text-5xl">Before You Go...</h2>
        <blockquote className="mx-auto mt-4 max-w-2xl text-xl italic">&ldquo;{site.footerQuote}&rdquo;</blockquote>
        <p className="mt-10 font-hand text-3xl text-gold">Thanks for stoppin&apos; by.</p>
        <p className="mt-2 text-sm text-cream/60">{site.footer}</p>
      </footer>
    </main>
  );
}
