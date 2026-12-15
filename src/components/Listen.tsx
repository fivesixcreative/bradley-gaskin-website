import { site } from "@/content/site";

// Listening stays on the page: the same Spotify playlist embedded on his current site.
const SPOTIFY_EMBED = site.links.spotifyPlaylistEmbed;

export default function Listen() {
  return (
    <section id="welcome" className="scroll-mt-20 bg-night px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-title text-5xl leading-none md:text-6xl">Greatest Hits</h2>
          <p className="mt-5 text-lg text-cream/80">{site.welcomeMessage}</p>
        </div>
        <iframe
          title="Listen to Bradley Gaskin on Spotify"
          src={SPOTIFY_EMBED}
          className="h-[352px] w-full rounded-xl border-0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </section>
  );
}
