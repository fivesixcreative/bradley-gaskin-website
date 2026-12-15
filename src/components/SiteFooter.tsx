import { site } from "@/content/site";

const listen = [
  ["Spotify", site.links.spotify],
  ["Apple Music", site.links.appleMusic],
  ["Amazon Music", site.links.amazonMusic],
  ["Pandora", site.links.pandora],
] as const;
const follow = [
  ["YouTube", site.links.youtube],
  ["TikTok", site.links.tiktok],
  ["Instagram", site.links.instagram],
  ["Facebook", site.links.facebook],
] as const;

export default function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-white/10 bg-night px-6 py-20 text-center">
      <h2 className="font-title text-5xl md:text-6xl">Before You Go...</h2>
      <blockquote className="mx-auto mt-5 max-w-2xl text-xl italic text-cream/90">&ldquo;{site.footerQuote}&rdquo;</blockquote>
      <div className="mx-auto mt-12 flex max-w-3xl flex-col justify-center gap-8 sm:flex-row sm:gap-20">
        {[["Listen", listen], ["Follow", follow]].map(([label, links]) => (
          <div key={label as string}>
            <p className="text-xs uppercase tracking-[0.25em] text-cream/50">{label as string}</p>
            <ul className="mt-3 space-y-2">
              {(links as typeof listen).map(([name, href]) => (
                <li key={name}><a href={href ?? "#"} target="_blank" rel="noopener" className="text-cream/85 hover:text-gold">{name}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-14 font-hand text-3xl text-gold">Thanks for stoppin&apos; by.</p>
      <p className="mt-2 text-sm text-cream/60">
        © 2026, Bradley Gaskin | <a href={site.labelUrl} target="_blank" rel="noopener" className="hover:text-cream">30A Life Music</a>
      </p>
    </footer>
  );
}
