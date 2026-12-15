import Image from "next/image";
import { site } from "@/content/site";
import VideoFacade from "./VideoFacade";

export default function Singles() {
  return (
    <section id="stories" className="scroll-mt-20 bg-night px-6 py-24">
      <div className="mx-auto max-w-6xl space-y-28">
        {site.singles.map((s, i) => (
          <article key={s.title} className="grid items-center gap-10 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <VideoFacade id={s.youtubeId} title={`${s.title} (Official Music Video)`} />
            </div>
            <div>
              <div className="flex items-center gap-5">
                <Image src={s.cover} alt={`${s.title} single cover`} width={120} height={120} className="h-24 w-24 rounded-md shadow-lg md:h-28 md:w-28" />
                <h3 className="font-title text-4xl leading-none md:text-5xl">{s.title}</h3>
              </div>
              <p className="mt-6 text-lg leading-relaxed text-cream/85">{s.description}</p>
              <p className="mt-5 text-sm text-cream/60">
                Written by {s.writers.join(", ")}
                <br />
                Producer: {s.producer}
              </p>
              <a href={s.listenUrl} target="_blank" rel="noopener" className="mt-6 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-ink">
                Listen Here
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
