import Image from "next/image";
import { site } from "@/content/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-black px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.2fr]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-2xl">
          <Image src="/photos/lessons-from-a-loser--about.webp" alt="Bradley Gaskin standing under a stained-glass lamp" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-title text-5xl leading-none tracking-[0.2em] md:text-6xl">{site.about.heading}</h2>
          <p className="mt-6 text-lg leading-relaxed text-cream/85">{site.about.bio}</p>
        </div>
      </div>
    </section>
  );
}
