"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Where Bradley stands in each scene, in % of the image (measured from the storyboard).
const DESKTOP = { ar: 2880 / 1614, left: 44, bottom: 41.4, width: 8.6, origin: "48% 66%" };
const PHONE = { ar: 900 / 1600, left: 25.5, bottom: 41.4, width: 27, origin: "40% 66%" };

function Scene({ cfg, src, video, className }: { cfg: typeof DESKTOP; src: string; video?: boolean; className: string }) {
  return (
    <div className={`walk-scene absolute inset-0 overflow-hidden ${className}`}>
      <div className="cover-stage walk-stage" style={{ ["--ar" as string]: cfg.ar, transformOrigin: cfg.origin }}>
        <Image src={src} alt="An old white farmhouse at golden hour, a dirt path leading up to the front porch" fill preload fetchPriority="high" sizes="100vw" className="object-cover" />
        {video && (
          <video
            className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
            src="/video/hero-loop.mp4"
            poster="/video/hero-loop-poster.webp"
            autoPlay muted loop playsInline aria-hidden="true"
          />
        )}
        <Image
          src="/brand/bradley-hero-cutout.png"
          alt="Bradley Gaskin standing at the top of the porch steps"
          width={701} height={1069}
          className="hero-figure absolute h-auto [filter:sepia(.25)_brightness(.92)]"
          style={{ left: `${cfg.left}%`, bottom: `${cfg.bottom}%`, width: `${cfg.width}%` }}
        />
      </div>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.to(".hero-copy", { autoAlpha: 0, y: -40, duration: 0.25 }, 0)
        .to(".walk-stage", { scale: 3.4, ease: "power1.in", duration: 0.75 }, 0)
        .to(".hero-figure", { autoAlpha: 0, duration: 0.2 }, 0.2)
        // The loop is only 832px wide, so hand over to the sharp 4K still before zooming in.
        .to(".walk-stage video", { autoAlpha: 0, duration: 0.12 }, 0)
        .fromTo(".rocker", { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 0.3 }, 0.6)
        .fromTo(".rocker-copy", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.8);
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative h-[320svh] motion-reduce:h-svh" aria-label="Welcome to the front porch">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Scene cfg={DESKTOP} src="/scenes/hero-farmhouse.webp" video className="hidden md:block" />
        <Scene cfg={PHONE} src="/scenes/hero-farmhouse-phone.webp" className="md:hidden" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent via-45% to-black/75" />

        <Image src="/brand/bradley-gaskin-logo-02.png" alt="Bradley Gaskin" width={3762} height={1379} preload className="hero-copy absolute left-1/2 top-[4svh] h-auto w-[min(56vw,300px)] -translate-x-1/2 drop-shadow-lg" />
        <div className="hero-copy absolute inset-x-0 bottom-[6svh] px-6 text-center">
          <h1 className=" font-title text-[clamp(2.2rem,6vw,4.6rem)] leading-none text-cream drop-shadow-[0_3px_12px_rgba(0,0,0,.6)]">
            Front Porch Country
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-cream/90 drop-shadow">
            For folks who still love a good story.
          </p>
          <div className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-3">
            <a href={site.album.listenUrl} className="rounded-full bg-gold px-6 py-3 font-semibold text-ink">Listen Now</a>
            <a href="#welcome" className="rounded-full border border-cream/80 px-6 py-3 font-semibold text-cream">Pull Up A Chair</a>
          </div>
          <p className="mt-6 font-hand text-2xl text-cream/80 motion-reduce:hidden">Scroll to walk up the path</p>
        </div>

        <div className="rocker invisible absolute inset-0 motion-reduce:hidden">
          <Image src="/scenes/porch-rocker.webp" alt="An empty rocking chair on the porch, waiting for you" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="rocker-copy absolute inset-x-0 bottom-[12svh] px-6 text-center">
            <p className="font-hand text-3xl text-gold">This one&apos;s yours.</p>
            <a href="#welcome" className="mt-4 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-ink">Pull up a chair</a>
          </div>
        </div>
      </div>
    </section>
  );
}
