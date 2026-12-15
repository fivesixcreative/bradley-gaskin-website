import Hero from "@/components/Hero";
import SiteHeader from "@/components/SiteHeader";
import Listen from "@/components/Listen";
import Merch from "@/components/merch/Merch";
import Tour from "@/components/Tour";
import Singles from "@/components/Singles";
import { CartProvider } from "@/components/merch/CartProvider";
import CartDrawer from "@/components/merch/CartDrawer";
import { site } from "@/content/site";

// Sections from the storyboard, in order. Each placeholder gets replaced as it is built.
const upcoming = [
  ["album", "Unfinished Business"],
  ["theater", "Music Video Theater"],
  ["sessions", "Back Porch Sessions"],
  ["photos", "Photo Wall"],
  ["club", "Join The Front Porch Club"],
] as const;

export default function Home() {
  return (
    <CartProvider>
    <main>
      <SiteHeader />
      <Hero />
      <Listen />
      <Singles />
      <Tour />
      <Merch />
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
    <CartDrawer />
    </CartProvider>
  );
}
