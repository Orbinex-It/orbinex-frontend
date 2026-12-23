"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const demo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&q=80`;

// Replace demo("...") with "/images/team/life/1.jpg" etc.
const photos = [
  { src: demo("1522071820081-009f0129c71c"), title: "Around the table" },
  { src: demo("1552664730-d307ca884978"), title: "Whiteboard sessions" },
  { src: demo("1497366754035-f200968a6e72"), title: "Our workspace" },
  { src: demo("1556761175-4b46a572b786"), title: "Sharing ideas" },
  { src: demo("1521737711867-e3b97375f902"), title: "Better together" },
];

const control =
  "grid size-11 place-items-center rounded-full border border-orange-200 bg-white text-neutral-900 transition-colors hover:border-[#EB420A] hover:text-[#D83803] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB420A]";

export function TeamLife() {
  const rail = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    if (rail.current) observer.observe(rail.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  function move(direction: number) {
    const el = rail.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    const positions = Array.from(el.children, (card) =>
      Math.min((card as HTMLElement).offsetLeft, end),
    );
    const next =
      direction > 0
        ? (positions.find((x) => x > el.scrollLeft + 2) ?? 0)
        : (positions.reverse().find((x) => x < el.scrollLeft - 2) ?? end);
    el.scrollTo({ left: next, behavior: "auto" });
  }

  useEffect(() => {
    if (!playing || !visible || hover) return;
    const timer = window.setInterval(() => move(1), 3600);
    return () => window.clearInterval(timer);
  }, [playing, visible, hover]);

  return (
    <section
      aria-labelledby="life-title"
      className="overflow-hidden bg-linear-to-b from-white via-[#FFF4F0] to-white py-16 text-neutral-950 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="mr-2 text-[#D83803]"></span>Life at Orbinex IT
            </p>
            <h2
              id="life-title"
              className="mt-4 text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.06em]"
            >
              Life beyond <span className="text-[#EB420A]">the code.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600">
              A sketch on the whiteboard, a second pair of eyes on a tricky bug,
              a coffee break that turns into a new idea. This is how we work
              together.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={control}
              aria-label="Previous photo"
              onClick={() => {
                setPlaying(false);
                move(-1);
              }}
            >
              <ArrowLeft size={19} />
            </button>
            <button
              type="button"
              className="grid size-12 place-items-center rounded-full bg-[#D83803] text-white shadow-lg shadow-orange-600/15 hover:bg-[#B42D00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB420A]"
              aria-label={playing ? "Pause gallery" : "Play gallery"}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? (
                <Pause size={17} fill="currentColor" />
              ) : (
                <Play size={17} fill="currentColor" />
              )}
            </button>
            <button
              type="button"
              className={control}
              aria-label="Next photo"
              onClick={() => {
                setPlaying(false);
                move(1);
              }}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        <div
          ref={rail}
          role="region"
          aria-label="Team photo gallery"
          tabIndex={0}
          onFocus={() => setPlaying(false)}
          onPointerDown={() => setPlaying(false)}
          onPointerEnter={(e) => setHover(e.pointerType === "mouse")}
          onPointerLeave={() => setHover(false)}
          className="relative mt-9 flex h-[clamp(19rem,33vw,27rem)] snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain rounded-3xl focus-visible:outline-2 focus-visible:outline-[#EB420A] motion-safe:scroll-smooth md:gap-6 [scrollbar-width:none]"
        >
          {photos.map(({ src, title }, i) => (
            <figure
              key={src}
              className={`group relative shrink-0 snap-start overflow-hidden rounded-3xl bg-orange-100 motion-safe:transition-all motion-safe:duration-700 ${visible ? "" : "motion-safe:translate-y-6 motion-safe:opacity-0"} ${i % 2 ? "h-[86%] w-[70%] sm:w-[39%] lg:w-[24%]" : "h-full w-[85%] sm:w-[54%] lg:w-[42%]"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Image
                unoptimized
                fill
                src={src}
                alt=""
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-black/85 to-transparent px-5 pt-24 pb-6 text-base font-medium text-white">
                <span className="h-0.5 w-6 bg-[#F6764C]" />
                {title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamLife;
