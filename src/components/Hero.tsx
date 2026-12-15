"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Each scene zooms toward the porch steps.
const DESKTOP = { ar: 2880 / 1614, origin: "48% 66%" };
const PHONE = { ar: 900 / 1600, origin: "40% 66%" };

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
        // The loop is only 832px wide, so hand over to the sharp 4K still before zooming in.
        .to(".walk-stage video", { autoAlpha: 0, duration: 0.12 }, 0)
        .fromTo(".rocker", { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 0.25 }, 0.55)
        .to(".rocker", { scale: 1.25, duration: 0.25 }, 0.8)
        // Through the screen door: Bradley, for real, playing in the lamplight.
        .fromTo(".inside", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 }, 0.95)
        .fromTo(".inside-copy", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.15 }, 1.08)
        .to({}, { duration: 0.15 });
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative h-[420svh] motion-reduce:h-svh" aria-label="Bradley Gaskin">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Scene cfg={DESKTOP} src="/scenes/hero-farmhouse.webp" video className="hidden md:block" />
        <Scene cfg={PHONE} src="/scenes/hero-farmhouse-phone.webp" className="md:hidden" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent via-45% to-black/75" />

        <div className="hero-copy absolute inset-x-0 bottom-[6svh] px-6 text-center">
          <h1 className=" font-title text-[clamp(2.2rem,6vw,4.6rem)] leading-none text-cream drop-shadow-[0_3px_12px_rgba(0,0,0,.6)]">
            Bradley Gaskin
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-cream/90 drop-shadow">
            The new album <em>Unfinished Business</em>, out now.
          </p>
          <div className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-3">
            <a href="#welcome" className="rounded-full bg-gold px-6 py-3 font-semibold text-ink">Listen Now</a>
            <a href="#theater" className="rounded-full border border-cream/80 px-6 py-3 font-semibold text-cream">Watch The Videos</a>
          </div>
          <p className="mt-6 font-hand text-2xl text-cream/80 motion-reduce:hidden">Scroll to walk up the path</p>
        </div>

        <div className="rocker invisible absolute inset-0 motion-reduce:hidden">
          <Image src="/scenes/porch-rocker.webp" alt="An empty rocking chair on the porch, waiting for you" fill sizes="100vw" className="object-cover" />
        </div>

        <div className="inside invisible absolute inset-0 motion-reduce:hidden">
          <Image src="/photos/burn-it-down--holy7767.webp" alt="Bradley Gaskin playing guitar in a lamp-lit room" fill sizes="100vw" className="hidden object-cover md:block" />
          <Image src="/photos/burn-it-down--holy7805.webp" alt="Bradley Gaskin playing guitar beside a lamp" fill sizes="100vw" className="object-cover md:hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />
          <div className="inside-copy absolute inset-x-0 bottom-[10svh] px-6 text-center">
            <p className="font-hand text-3xl text-gold">Come on in. Pull up a chair.</p>
            <a href="#welcome" className="mt-4 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-ink">Have a listen</a>
          </div>
        </div>
      </div>
    </section>
  );
}
