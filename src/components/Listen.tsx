import { site } from "@/content/site";

// Listening stays on the page: the same Spotify playlist embedded on his current site.
const SPOTIFY_EMBED = site.links.spotifyPlaylistEmbed;

export default function Listen() {
  return (
    <section id="welcome" className="scroll-mt-20 bg-night px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-hand text-3xl text-gold">Pull up a chair</p>
          <h2 className="mt-2 font-title text-5xl leading-none md:text-6xl">Have a listen</h2>
          <p className="mt-5 text-lg text-cream/80">
            The new album <em>Unfinished Business</em> and the songs that got Bradley here. Press play and stay a while.
          </p>
        </div>
        <iframe
          title="Listen to Bradley Gaskin on Spotify"
          src={SPOTIFY_EMBED}
          className="h-[452px] w-full rounded-xl border-0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </section>
  );
}
