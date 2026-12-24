"use client";
import Link from "next/link";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Orbit, Heart } from "lucide-react";
import { featuredProjects as data } from "../data/projects";

type Project = (typeof data.items)[number];

export function Artwork({ p }: { p: Project }) {
  return (
    <div
      aria-hidden
      className={`group relative isolate grid aspect-[1.52] place-items-center overflow-hidden rounded-3xl [container-type:inline-size] ${p.id === "ledger" ? "bg-linear-to-br from-[#FFE3CA] via-[#FFAC7B] to-[#EB420A]" : "bg-linear-to-br from-[#E8E6D8] to-[#91A58B]"}`}
    >
      <div className="absolute -right-1/3 -bottom-full -z-10 aspect-square w-[130%] rounded-full border border-white/40 ring-[6cqw] ring-white/10" />
      <div className="relative h-[76%] w-[84%] overflow-hidden rounded-[3cqw] bg-white shadow-[0_4cqw_7cqw_-3cqw_#29120566] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105">
        {p.id === "ledger" ? (
          <div className="h-full bg-[#1C1B1B] p-[4cqw] text-white">
            <div className="flex items-center justify-between text-[3cqw] font-semibold">
              <span className="flex items-center gap-2">
                <Orbit className="size-[4cqw] text-orange-400" />
                {p.name}
              </span>
              <span className="rounded-full bg-white/10 px-[2cqw] py-[1cqw] text-[2cqw]">
                {p.period}
              </span>
            </div>
            <div className="mt-[4cqw] grid grid-cols-[1.7fr_1fr] gap-[3cqw]">
              <div>
                <p className="text-[2.2cqw] text-stone-300">{p.label}</p>
                <p className="text-[5cqw] font-semibold tracking-tight">
                  {p.value}
                </p>
                <div className="mt-[2cqw] flex h-[15cqw] items-end justify-between">
                  {p.bars.map((h, i) => (
                    <div
                      key={i}
                      style={{ height: h + "%" }}
                      className="w-[12%] rounded-t-[1cqw] bg-linear-to-b from-[#FFAE83] to-[#EB420A]"
                    />
                  ))}
                </div>
                <div className="mt-[1cqw] flex justify-between text-[1.9cqw] text-stone-300">
                  {p.months.map((m) => (
                    <span key={m} className="w-[12%] text-center">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid place-items-center rounded-[2cqw] bg-white/10 py-[2cqw] text-[2cqw]">
                {p.note}
                <div className="grid size-[15cqw] place-items-center rounded-full bg-[conic-gradient(#FF915C_86%,#555_0)]">
                  <span className="grid size-[12cqw] place-items-center rounded-full bg-[#333] text-[2.5cqw] font-semibold">
                    {p.count}
                  </span>
                </div>
                <span>
                  {p.outstanding} · {p.balance}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative h-full bg-[#FAF7EE] p-[4cqw] text-[#293A2B]">
            <div className="flex justify-between border-b border-black/10 pb-[2cqw] font-serif text-[3.5cqw]">
              {p.name}
              <Heart className="size-[4cqw]" />
            </div>
            <p className="mt-[4cqw] text-[1.85cqw] uppercase tracking-wider">
              {p.collection}
            </p>
            <p className="font-serif text-[6cqw] leading-tight">{p.value}</p>
            <p className="text-[2.3cqw]">
              {p.label} · {p.count}
            </p>
            <div className="mt-[4cqw] flex items-center gap-[1cqw] text-[2cqw]">
              <span className="size-[3cqw] rounded-full bg-[#64775B] outline outline-offset-2" />
              <span className="size-[3cqw] rounded-full bg-[#BD7859]" />
              <span className="size-[3cqw] rounded-full bg-[#D4C1A2]" />
              {p.note}
            </div>
            <svg
              viewBox="0 0 160 160"
              className="absolute right-[3%] bottom-[2%] h-[76%]"
            >
              <ellipse cx="80" cy="142" rx="68" ry="9" fill="#E4E4D7" />
              <path
                d="M42 95L34 140M117 95L125 140"
                stroke="#452E21"
                strokeWidth="6"
              />
              <rect
                x="27"
                y="17"
                width="106"
                height="88"
                rx="36"
                fill="#536751"
              />
              <rect
                x="39"
                y="21"
                width="82"
                height="68"
                rx="29"
                fill="#829578"
              />
              <rect
                x="17"
                y="72"
                width="126"
                height="43"
                rx="16"
                fill="#64775B"
              />
              <rect
                x="29"
                y="74"
                width="102"
                height="25"
                rx="12"
                fill="#AAB99C"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export function FeaturedProjects() {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (
      !list.current ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          if (!target.matches(":focus-within"))
            animations.push(
              target.animate(
                [
                  { opacity: 0, transform: "translateY(20px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: 550,
                  delay: i * 110,
                  easing: "ease-out",
                  fill: "backwards",
                },
              ),
            );
        });
    });
    Array.from(list.current.children).forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      animations.forEach((a) => a.cancel());
    };
  }, []);
  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-heading"
      className="bg-linear-to-b from-[#FFF4F0] to-white py-16 text-neutral-950 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase">
          <span aria-hidden className="mr-2 text-[#D83803]"></span>
          {data.label}
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="featured-heading"
            className="text-balance text-[clamp(2.25rem,4.4vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.06em]"
          >
            {data.title} <span className="text-[#EB420A]">{data.accent}</span>
          </h2>
          <p className="max-w-sm leading-7 text-neutral-600">{data.intro}</p>
        </div>
        <ul
          ref={list}
          className="mt-10 grid items-start gap-10 md:grid-cols-2 md:gap-7"
        >
          {data.items.map((p) => {
            return (
              <li key={p.id}>
                <Link className="block rounded-3xl" href={`/projects/${p.id}`}>
                  <Artwork p={p} />
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-3xl font-semibold tracking-tight">
                      {p.name}
                    </h3>
                    <span className="text-sm text-neutral-600">
                      {p.category}
                    </span>
                  </div>
                  <p className="mt-3 leading-7 text-neutral-600">{p.summary}</p>
                  <div className="my-5 flex flex-wrap items-center gap-2 text-xs">
                    <span>{data.stack}</span>
                    {p.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#FFF0E9] px-3 py-1.5 text-[#942800]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-stone-200 py-4 font-semibold text-[#B42D00]">
                    {data.open}
                    <ArrowUpRight
                      aria-hidden
                      className="size-10 rounded-full bg-[#D83803] p-2 text-white"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
