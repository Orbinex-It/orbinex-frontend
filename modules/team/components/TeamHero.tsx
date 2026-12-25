"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Orbit } from "lucide-react";
import { teamHero as data, teamContact } from "../data/team";
import { useEffect, useRef } from "react";

const positions = [
  "hidden sm:block sm:left-[12%] sm:top-[17%] -rotate-12",
  "left-[20%] top-[13%] sm:left-[31%] sm:top-[6%] -rotate-6 z-10",
  "left-1/2 top-0 z-20",
  "left-[80%] top-[13%] sm:left-[69%] sm:top-[6%] rotate-6 z-10",
  "hidden sm:block sm:left-[88%] sm:top-[17%] rotate-12",
];

export function TeamHero() {
  const album = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = album.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const animations = Array.from(
      node.querySelectorAll("[data-photo]"),
      (photo, i) => {
        const offset = (2 - i) * 68;
        return photo.animate(
          [
            { opacity: 0, transform: `translate(${offset}%, 16%) scale(.88)` },
            { opacity: 1, transform: "translate(0, 0) scale(1)" },
          ],
          {
            duration: 900,
            delay: Math.abs(2 - i) * 100,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "backwards",
          },
        );
      },
    );
    const stop = () => animations.forEach((animation) => animation.cancel());
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <section
      aria-labelledby="team-title"
      className="relative isolate overflow-hidden bg-white px-5 pt-12 pb-14 text-center text-[#1b1b20] sm:px-[5vw] lg:pt-16 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_72%,#ffdfce,transparent_58%)]"
      />
      <div className="mx-auto max-w-[1240px]">
        <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[.15em] uppercase">
          <Orbit aria-hidden="true" size={18} className="text-[#eb420a]" />
          {data.label}
        </p>
        <h1
          id="team-title"
          className="mt-5 text-[clamp(2.5rem,6vw,5.75rem)] leading-[1.03] font-medium tracking-[-0.065em] text-balance"
        >
          {data.title}{" "}
          <span className="block text-[#eb420a]">{data.accent}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[600px] text-[15px] leading-relaxed text-balance text-stone-600 sm:text-lg">
          {data.description}
        </p>
        <div
          ref={album}
          aria-hidden="true"
          className="relative mx-auto mt-10 aspect-[1.78] max-w-[1120px] sm:mt-14 sm:aspect-[3.1]"
        >
          {data.photos.map((file, i) => (
            <div
              key={file}
              className={`absolute w-[44%] -translate-x-1/2 hover:z-30 sm:w-[23%] ${positions[i]}`}
            >
              <div
                data-photo=""
                className="aspect-[.96] rounded-[18px] bg-white p-1 shadow-[0_12px_32px_#551e001f] sm:aspect-[.88] sm:rounded-[24px] sm:p-1.5"
              >
                <div className="relative size-full overflow-hidden rounded-[14px] sm:rounded-[18px]">
                  <Image
                    src={file}
                    alt=""
                    fill
                    priority={i === 2}
                    sizes="(max-width: 639px) 44vw, (max-width: 1240px) 21vw, 260px"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-110"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link
          href={teamContact.href}
          className="group mt-7 inline-flex items-center gap-1 rounded-full text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c73805]"
        >
          <span className="grid h-12 place-items-center rounded-full border border-[#eb420a] bg-white px-7 text-[#bc3506] group-hover:bg-[#fff4f0]">
            {data.button}
          </span>
          <span className="grid size-12 place-items-center rounded-full bg-[#eb420a] text-white group-hover:bg-[#d83803]">
            <ArrowUpRight
              aria-hidden="true"
              size={21}
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
