"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { servicesTechnologies as data } from "../data/services";

type Tool = readonly [string, string];
const tools: Tool[] = data.groups.flatMap<Tool>((group) => group.items);

function Logo({ id }: { id: string }) {
  return (
    <Image
      unoptimized
      src={data.logoPath + id + ".svg"}
      alt=""
      width={36}
      height={36}
      className="size-full object-contain"
    />
  );
}

export function TechnologyOrbit({
  items = tools,
  className = "",
}: {
  items?: readonly Tool[];
  className?: string;
}) {
  const [paused, setPaused] = useState(false);
  const count = Math.round(items.length * 0.43);
  const rings = [items.slice(0, count), items.slice(count)];
  return (
    <div className={className}>
      <div className="relative mx-auto max-w-[490px]">
        <div
          aria-hidden="true"
          data-paused={paused}
          className="group/orbit relative grid aspect-square place-items-center overflow-clip rounded-full bg-[radial-gradient(circle,#FFD9C5,transparent_69%)] [container-type:inline-size]"
        >
          <Image
            src={data.planet}
            alt=""
            width={320}
            height={320}
            className="w-[54%] drop-shadow-xl"
          />
          {rings.map((ring, n) => {
            const speed = n ? "52s" : "36s";
            const spin =
              "motion-safe:animate-spin group-hover/orbit:[animation-play-state:paused] group-data-[paused=true]/orbit:[animation-play-state:paused]";
            return (
              <div
                key={n}
                className={`absolute rounded-full border border-[#F6AF98] ${spin} ${n ? "inset-[6%] border-dashed" : "inset-[18%]"}`}
                style={{
                  animationDuration: speed,
                  animationDirection: n ? "reverse" : "normal",
                }}
              >
                {ring.map(([id], i) => {
                  const angle = (360 * i) / ring.length + (n ? 28 : -18);
                  return (
                    <div
                      key={id}
                      className="absolute inset-0"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <div
                        className="absolute top-0 left-1/2 size-[10cqw] -translate-1/2"
                        style={{ transform: `rotate(${-angle}deg)` }}
                      >
                        <div
                          className={`grid size-full place-items-center rounded-full border border-[#F6AF98]/70 bg-white p-[2.1cqw] shadow-[0_6px_20px_#751D0015] ${spin}`}
                          style={{
                            animationDuration: speed,
                            animationDirection: n ? "normal" : "reverse",
                          }}
                        >
                          <Logo id={id} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? data.play : data.pause}
          title={paused ? data.play : data.pause}
          className="absolute right-0 bottom-0 grid size-11 cursor-pointer place-items-center rounded-full border border-orange-200 bg-white text-[#B42D00] hover:bg-orange-50 motion-reduce:hidden"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </div>
  );
}

export function ServicesTechnologies() {
  const [selected, setSelected] = useState<string>(data.all);
  const items: readonly Tool[] =
    data.groups.find((g) => g.name === selected)?.items ?? tools;
  return (
    <section
      aria-labelledby="technology-heading"
      className="bg-linear-to-b from-[#FFF4F0] to-white py-16 text-neutral-950 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.label}
          </p>
          <h2
            id="technology-heading"
            className="mt-4 text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[1.08] font-semibold tracking-[-0.06em]"
          >
            {data.title} <span className="text-[#EB420A]">{data.accent}</span>
          </h2>
          <p className="mt-4 max-w-md leading-7 text-neutral-600">
            {data.intro}
          </p>
          <div
            role="group"
            aria-label={data.filterLabel}
            className="mt-7 flex flex-wrap gap-2"
          >
            {[data.all, ...data.groups.map((g) => g.name)].map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={selected === name}
                onClick={() => setSelected(name)}
                className="min-h-11 cursor-pointer rounded-full border border-neutral-200 bg-white px-3 text-sm font-medium transition-colors hover:border-[#EB420A] focus-visible:outline-offset-2 aria-pressed:border-[#D83803] aria-pressed:bg-[#D83803] aria-pressed:text-white"
              >
                {name}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="mt-6 lg:min-h-76"
          >
            <ul
              key={selected}
              className="grid grid-cols-2 gap-2 sm:grid-cols-3"
            >
              {items.map(([id, name], i) => (
                <li
                  key={id}
                  style={{ transitionDelay: i * 24 + "ms" }}
                  className="motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0 motion-safe:transition-[opacity,translate] motion-safe:duration-300"
                >
                  <div className="group flex min-h-13 items-center gap-2 rounded-2xl border border-black/5 bg-white px-2.5 text-sm font-medium shadow-sm hover:border-[#F6AF98]">
                    <span className="size-6 shrink-0 motion-safe:transition-transform motion-safe:group-hover:scale-110">
                      <Logo id={id} />
                    </span>
                    {name}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <TechnologyOrbit items={items} />
      </div>
    </section>
  );
}
