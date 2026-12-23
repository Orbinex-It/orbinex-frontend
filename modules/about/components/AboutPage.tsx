"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const rows = [
  [1, 3, 2, 4, 5, 6],
  [7, 10, 9, 8, 11, 12],
];
const heights = [
  "h-[55%]",
  "h-[82%]",
  "h-full",
  "h-[94%]",
  "h-[62%]",
  "h-[79%]",
];

export function AboutHero() {
  const gallery = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = gallery.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tracks = Array.from(
      node.querySelectorAll<HTMLElement>("[data-track]"),
    );
    const animations = tracks.map((track, i) =>
      track.animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
        {
          duration: 38000,
          iterations: Infinity,
          direction: i ? "reverse" : "normal",
          easing: "linear",
        },
      ),
    );
    const reset = () => {
      setPaused(false);
      sync();
    };
    const sync = () =>
      animations.forEach((animation) => {
        if (motion.matches) animation.pause();
        else animation.play();
      });
    sync();
    motion.addEventListener("change", reset);
    return () => {
      motion.removeEventListener("change", reset);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  function toggle() {
    const animations = gallery.current?.getAnimations({ subtree: true }) ?? [];
    for (const animation of animations) {
      if (paused) animation.play();
      else animation.pause();
    }
    setPaused(!paused);
  }

  return (
    <section
      aria-labelledby="about-heading"
      className="overflow-hidden bg-white pt-14 pb-10 text-center text-[#1b1b20] md:pt-20 md:pb-16"
    >
      <div className="mx-auto max-w-5xl px-5">
        <h1
          id="about-heading"
          className="text-[clamp(2.15rem,5vw,5.25rem)] leading-[1.04] font-medium tracking-[-0.065em] text-balance"
        >
          Meet the people behind{" "}
          <span className="block text-[#eb420a]">Orbinex IT</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[660px] text-[15px] leading-relaxed text-balance text-stone-600 sm:text-lg">
          We’re a team of designers and developers in Dhaka. We work with you to
          turn everyday business challenges into websites, apps and custom
          software.
        </p>
      </div>
      <div
        ref={gallery}
        aria-hidden="true"
        className="mx-auto mt-10 grid max-w-[1700px] gap-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] sm:mt-16 sm:gap-5"
      >
        {rows.map((row, i) => (
          <div key={row[0]} data-track="" className="flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex h-[clamp(185px,24vw,400px)] items-center gap-3 pr-3 sm:gap-5 sm:pr-5"
              >
                {row.map((id, j) => (
                  <div
                    key={id}
                    className={`relative w-[clamp(130px,16vw,280px)] shrink-0 overflow-hidden rounded-2xl bg-[#fff4f0] sm:rounded-3xl ${heights[(j + i * 3) % 6]}`}
                  >
                    <Image
                      src={`/images/about/${id}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 812px) 130px, (max-width: 1750px) 16vw, 280px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
