"use client";
import Link from "next/link";

import { useState, useId } from "react";
import { Armchair, Plane, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { allProjects as data } from "../data/projects";

type Project = (typeof data.items)[number];
const filters = [data.all, ...new Set(data.items.map((p) => p.category))];

export function Preview({ p }: { p: Project }) {
  return (
    <span
      aria-hidden
      className="relative isolate grid aspect-[1.52] place-items-center overflow-hidden rounded-3xl [container-type:inline-size]"
      style={{ backgroundColor: p.color, color: p.ink }}
    >
      <span className="absolute -right-[18%] -top-[45%] -z-10 size-[80cqw] rounded-full border border-white/50 ring-[8cqw] ring-white/15" />
      <span className="flex h-[76%] w-[75%] flex-col justify-between rounded-[4cqw] bg-white/95 p-[4cqw] shadow-[0_5cqw_8cqw_-4cqw_#26150966] motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105 group-hover:-rotate-2">
        <span className="flex items-center justify-between text-[3cqw] font-semibold">
          {p.name}
          <span className="h-[1.6cqw] w-[7cqw] rounded-full bg-current" />
        </span>
        <span className="flex items-center justify-between">
          <span>
            <span className="block text-[2.8cqw]">{p.label}</span>
            <span className="block text-[5cqw] font-semibold tracking-tight">
              {p.metric}
            </span>
          </span>
          {p.kind === "bars" && (
            <span className="flex h-[20cqw] items-end gap-[1cqw]">
              {[38, 62, 44, 80, 58, 100].map((h) => (
                <span
                  key={h}
                  style={{ height: h + "%" }}
                  className="w-[3cqw] rounded-t-full bg-current"
                />
              ))}
            </span>
          )}
          {p.kind === "ring" && (
            <span className="size-[23cqw] rotate-45 rounded-full border-[4cqw] border-t-black/10" />
          )}
          {p.kind === "shop" && (
            <Armchair
              className="size-[24cqw]"
              fill={p.color}
              strokeWidth={1.2}
            />
          )}
          {p.kind === "route" && (
            <Plane className="size-[17cqw]" fill={p.color} />
          )}
          {p.kind === "type" && (
            <span className="flex -space-x-[4cqw]">
              {[p.ink, p.color, "#ee6743"].map((c) => (
                <span
                  key={c}
                  className="size-[12cqw] rounded-full border border-white"
                  style={{ background: c }}
                />
              ))}
            </span>
          )}
          {p.kind === "tasks" && (
            <span className="grid gap-[2cqw]">
              {[1, 2, 3].map((i) => (
                <span key={i} className="flex items-center gap-[2cqw]">
                  <CheckCircle2 className="size-[4cqw]" />
                  <span className="h-[2cqw] w-[17cqw] rounded-full bg-current opacity-40" />
                </span>
              ))}
            </span>
          )}
        </span>
        <span
          className="h-[2cqw] rounded-full"
          style={{ background: p.color }}
        />
      </span>
    </span>
  );
}

export function AllProjects() {
  const [filter, setFilter] = useState<string>(data.all);
  const id = useId();
  const items = data.items.filter(
    (p) => filter === data.all || filter === p.category,
  );
  return (
    <section
      id="all-projects"
      aria-labelledby={id}
      className="scroll-mt-24 bg-white py-16 text-[#201e1d] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-sm font-medium uppercase tracking-widest">
          <span className="text-[#EB420A]"></span>
          {data.label}
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <h2
            id={id}
            className="text-4xl font-semibold tracking-[-.055em] sm:text-6xl"
          >
            {data.title} <span className="text-[#EB420A]">{data.accent}</span>
          </h2>
          <p aria-live="polite" className="text-sm text-stone-600">
            {items.length} {items.length === 1 ? data.single : data.count}
          </p>
        </div>
        <div
          role="group"
          aria-label={data.filter}
          className="my-8 flex flex-wrap gap-2"
        >
          {filters.map((f) => (
            <button
              type="button"
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
              }}
              className="cursor-pointer rounded-full border border-stone-200 px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#EB420A] aria-pressed:border-[#EB420A] aria-pressed:bg-[#EB420A] aria-pressed:text-black focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-5"
            >
              {f}
            </button>
          ))}
        </div>
        <ul
          key={filter}
          className="grid items-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((p, i) => {
            return (
              <li
                key={p.name}
                className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500 motion-safe:fill-mode-both"
                style={{ animationDelay: i * 55 + "ms" }}
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Preview p={p} />
                  <span className="mt-4 flex items-center justify-between">
                    <span>
                      <span className="block text-xl font-semibold tracking-tight">
                        {p.name}
                      </span>
                      <span className="text-sm text-stone-600">
                        {p.category}
                      </span>
                    </span>
                    <span className="grid size-10 place-items-center rounded-full border border-orange-200 text-[#D83803] group-hover:bg-[#FFF4F0]">
                      <ArrowUpRight aria-hidden size={19} />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
