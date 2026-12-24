"use client";
import Link from "next/link";

import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Orbit,
  ShoppingBag,
  Check,
} from "lucide-react";
import { projectsHero as data } from "../data/projects";

export function ProjectsHero() {
  const [index, setIndex] = useState(0);
  const project = data.items[index];
  useEffect(() => {
    const sync = () => {
      const i = data.items.findIndex(
        (item) => item.id === window.location.hash.slice(1),
      );
      if (i >= 0) setIndex(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <section
      className="bg-white text-neutral-950"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-24">
        <div className="motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:starting:translate-y-4 motion-safe:starting:opacity-0">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.label}
          </p>
          <h1
            id="projects-heading"
            className="mt-6 text-[clamp(2.4rem,9.4vw,5rem)] leading-[1.03] font-semibold tracking-[-0.067em] lg:text-[clamp(3rem,5.05vw,4.6rem)]"
          >
            {data.title}{" "}
            <span className="block text-[#EB420A]">{data.accent}</span>
          </h1>
          <p className="mt-6 max-w-md leading-7 text-neutral-600 sm:text-lg">
            {data.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <a
              href={data.contact.href}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D83803] px-5 py-4 text-white shadow-lg shadow-orange-600/15 hover:bg-[#AD2A00] sm:px-7"
            >
              {data.contact.label}
              <ArrowUpRight
                aria-hidden
                size={18}
                className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
              />
            </a>
            <a
              href={data.services.href}
              className="inline-flex min-h-11 items-center gap-2 hover:text-[#B42D00]"
            >
              {data.services.label}
              <ArrowRight aria-hidden size={17} />
            </a>
          </div>
        </div>
        <div className="min-w-0">
          <Link
            href={`/projects/${project.id}`}
            aria-label={project.name}
            className={`group relative isolate grid aspect-[1.27] place-items-center overflow-hidden rounded-[1.75rem] [container-type:inline-size] ${project.id === "ledger" ? "bg-linear-to-br from-[#FFE8D9] via-[#FFAC80] to-[#EB420A]" : "bg-linear-to-br from-[#F1EBD9] to-[#91A58B]"}`}
          >
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(#fff3_1px,transparent_1px),linear-gradient(90deg,#fff3_1px,transparent_1px)] bg-size-[7cqw_7cqw]"
            />
            <div
              aria-hidden
              className="absolute -right-1/4 -bottom-1/2 -z-10 aspect-square w-full rounded-full border border-white/40 ring-[5cqw] ring-white/10"
            />
            <div
              key={project.id}
              aria-hidden
              className="relative h-[70%] w-[79%] -rotate-3 rounded-[3cqw] bg-white p-[4cqw] shadow-[0_5cqw_9cqw_-3cqw_#42110055] motion-safe:transition-all motion-safe:duration-500 motion-safe:group-hover:rotate-0 motion-safe:starting:translate-y-5 motion-safe:starting:opacity-0"
            >
              <div className="flex items-center justify-between border-b border-stone-100 pb-[2cqw] text-[3cqw] font-bold">
                <span className="flex items-center gap-1">
                  {project.id === "ledger" && (
                    <Orbit className="size-[4cqw] text-[#EB420A]" />
                  )}
                  {project.name}
                </span>
                {project.id === "ledger" ? (
                  <span className="rounded-full bg-stone-100 px-[2cqw] py-[.6cqw] text-[2cqw] font-medium">
                    {project.period}
                  </span>
                ) : (
                  <ShoppingBag className="size-[3cqw]" />
                )}
              </div>
              {project.id === "ledger" ? (
                <>
                  <p className="mt-[3cqw] text-[2.4cqw] text-stone-500">
                    {project.label}
                  </p>
                  <p className="text-[6cqw] font-semibold tracking-tight">
                    {project.value}
                  </p>
                  <div className="flex h-[19cqw] items-end justify-between border-b border-stone-200">
                    {project.bars.map((height, i) => (
                      <span
                        key={i}
                        style={{
                          height: height + "%",
                          transitionDelay: i * 60 + "ms",
                        }}
                        className="w-[12%] origin-bottom rounded-t-[1cqw] bg-[#FFD5BF] last:bg-[#EB420A] motion-safe:transition-transform motion-safe:duration-500 motion-safe:starting:scale-y-0"
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-center text-[2cqw] text-stone-500">
                    {project.months.map((m) => (
                      <span key={m} className="w-[12%]">
                        {m}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <p className="mt-[7cqw] text-[2.5cqw]">{project.label}</p>
                  <p className="font-serif text-[7cqw]">{project.value}</p>
                  <p className="text-[2.4cqw]">{project.count}</p>
                  <svg
                    viewBox="0 0 160 160"
                    className="absolute right-[3%] bottom-[4%] h-[73%]"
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
                </>
              )}
              <div className="absolute top-[28%] -right-[6%] flex rotate-6 items-center gap-[2cqw] rounded-[2cqw] bg-neutral-950 p-[2cqw] text-[2.2cqw] text-white shadow-xl motion-safe:transition-transform motion-safe:group-hover:-translate-y-2">
                <Check className="size-[4cqw] rounded-full bg-[#EB420A] p-[.6cqw]" />
                {project.note} {project.id === "ledger" && project.count}
              </div>
            </div>
          </Link>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div aria-live="polite">
              <h2 className="text-xl font-semibold tracking-tight">
                <Link href={`/projects/${project.id}`}>{project.name} ↗</Link>
              </h2>
              <p className="text-sm text-neutral-600">{project.category}</p>
            </div>
            <div
              role="group"
              aria-label={data.selector}
              className="flex rounded-full bg-stone-100 p-1"
            >
              {data.items.map((item, i) => (
                <a
                  href={"#" + item.id}
                  key={item.id}
                  onClick={() => setIndex(i)}
                  aria-current={index === i ? "true" : undefined}
                  className="rounded-full px-4 py-3 text-sm font-semibold transition-colors hover:text-[#B42D00] aria-current:bg-white aria-current:text-[#B42D00] aria-current:shadow-sm"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
