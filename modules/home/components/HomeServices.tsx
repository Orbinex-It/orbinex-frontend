"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  CodeXml,
  PenTool,
  ShoppingBag,
  Smartphone,
  Workflow,
  Check,
  Layers,
  Zap,
} from "lucide-react";
import type { HomeData } from "../types";

const themes = [
  [CodeXml, "Web", "Frontend & backend", "#eb420a"],
  [Smartphone, "Mobile", "iOS & Android", "#4960d8"],
  [Workflow, "Integration", "APIs & connected systems", "#008578"],
  [PenTool, "Design", "Research & prototyping", "#9638bf"],
  [ShoppingBag, "Commerce", "Storefronts & checkout", "#267445"],
  [BrainCircuit, "Automation", "AI & workflows", "#cb4906"],
] as const;

function themeIndex(key: string) {
  if (/e.?commerce|shop|cart/.test(key)) return 4;
  if (/mobile|android/.test(key)) return 1;
  if (/design|uiux/.test(key)) return 3;
  if (/automation|^ai\b|brain/.test(key)) return 5;
  if (/integration|system|api/.test(key)) return 2;
  return 0;
}

function Artwork({ index }: { index: number }) {
  const [Icon, name, , accent] = themes[index];
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[5/3] w-full max-w-[480px] select-none [container-type:inline-size]"
      style={{ color: accent }}
    >
      <div className="absolute inset-[12%] rounded-full bg-current opacity-15 blur-2xl" />
      <div className="absolute inset-x-[19%] bottom-[5%] h-[16%] rounded-[50%] bg-current opacity-20 blur-lg" />
      <div className="absolute top-[15%] left-[4%] w-[32%] -rotate-6 rounded-[2cqw] border border-black/5 bg-white p-[2.5cqw] shadow-lg">
        <div className="flex gap-[1cqw]">
          {[1, 2, 3].map((i) => (
            <span key={i} className="size-[1.5cqw] rounded-full bg-current" />
          ))}
        </div>
        <div className="mt-[2cqw] flex h-[12cqw] items-end gap-[1cqw]">
          {[32, 64, 43, 80, 55, 100].map((h) => (
            <div
              key={h}
              className="flex-1 rounded-t-sm bg-current"
              style={{ height: h + "%", opacity: 0.25 + h / 140 }}
            />
          ))}
        </div>
      </div>
      <div className="absolute right-[4%] top-[14%] w-[27%] rotate-6 rounded-[2cqw] bg-white p-[2cqw] shadow-lg">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-[1cqw] py-[1cqw]">
            <Check className="size-[3cqw]" />
            <div className="h-[1cqw] w-3/4 rounded-full bg-stone-200" />
          </div>
        ))}
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {index === 2 || index === 5 ? (
          <div className="relative grid size-[32cqw] rotate-45 place-items-center rounded-[6cqw] border-[1cqw] border-white/30 bg-current shadow-[1.5cqw_1.5cqw_0_#222,3cqw_3cqw_0_#ddd]">
            <Icon className="size-[17cqw] -rotate-45 text-white" />
          </div>
        ) : (
          <div
            className={
              index === 1
                ? "relative h-[51cqw] w-[26cqw] rotate-[8deg] rounded-[4cqw] bg-neutral-900 p-[1cqw] shadow-xl"
                : "relative w-[52cqw] -rotate-3 rounded-[2cqw] bg-neutral-900 p-[1.3cqw] shadow-xl"
            }
          >
            <div className="flex h-full flex-col overflow-hidden rounded-[1.4cqw] bg-white p-[2cqw]">
              <div className="mb-[1.5cqw] flex items-center gap-[1cqw] text-[2cqw] font-semibold">
                <Layers className="size-[3cqw]" /> {name}
              </div>
              <div className="relative grid min-h-[18cqw] flex-1 place-items-center overflow-hidden rounded-[1cqw] bg-current">
                <div className="absolute -top-1/2 -right-1/4 size-[28cqw] rounded-full bg-white/20" />
                <Icon className="size-[11cqw] text-white" />
              </div>
              <div className="mt-[2cqw] flex gap-[1cqw]">
                {[1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="h-[3cqw] flex-1 rounded-sm bg-stone-100"
                  />
                ))}
              </div>
            </div>
            {index !== 1 && (
              <div className="absolute -bottom-[1.6cqw] -left-[9%] h-[2cqw] w-[118%] rounded-b-full bg-linear-to-b from-neutral-300 to-neutral-500" />
            )}
          </div>
        )}
      </div>
      <div className="absolute right-[10%] bottom-[10%] grid size-[14cqw] rotate-6 place-items-center rounded-[3cqw] bg-white shadow-xl">
        <Zap className="size-[7cqw]" fill="currentColor" />
      </div>
      <div className="absolute bottom-[16%] left-[9%] grid size-[11cqw] -rotate-6 place-items-center rounded-[3cqw] bg-current shadow-lg">
        <Icon className="size-[6cqw] text-white" />
      </div>
    </div>
  );
}

export function HomeServices({ services }: Pick<HomeData, "services">) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll("li"));
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    function measure() {
      const top = window.innerWidth >= 768 ? 112 : 88;
      const fits =
        media.matches &&
        cards.every(
          (card) => card.offsetHeight + top + 24 <= window.innerHeight,
        );
      for (const card of cards) {
        card.style.position = fits ? "sticky" : "relative";
        card.style.top = fits ? top + "px" : "auto";
      }
      cancelAnimationFrame(frame);
      update();
    }
    function update() {
      frame = 0;
      const rects = cards.map((card) => card.getBoundingClientRect());
      cards.forEach((card, i) => {
        const next = rects[i + 1];
        const overlap =
          next && card.style.position === "sticky"
            ? Math.min(
                1,
                Math.max(0, (rects[i].bottom - next.top) / rects[i].height),
              )
            : 0;
        const panel = card.firstElementChild as HTMLElement;
        panel.style.transform = overlap
          ? "scale(" + (1 - overlap * 0.045) + ")"
          : "";
        panel.style.filter = overlap
          ? "brightness(" + (1 - overlap * 0.1) + ")"
          : "";
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(measure);
    cards.forEach((card) => observer.observe(card));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    media.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      media.removeEventListener("change", measure);
    };
  }, [services.items]);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="isolate scroll-mt-28 bg-white px-4 py-16 text-[#201e1d] sm:px-[5vw] lg:py-24"
    >
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-semibold tracking-widest uppercase">
          <span aria-hidden className="mr-2 text-[#eb420a]"></span>
          {services.label}
        </p>
        <h2
          id="services-title"
          className="mt-5 mb-10 max-w-[20ch] text-[clamp(2.25rem,4.4vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.055em] uppercase"
        >
          {services.title.replace(/\.$/, "")}
          <span className="text-[#eb420a]">.</span>
        </h2>
        <ol ref={list} className="relative grid list-none gap-8 md:gap-12">
          {services.items.map(({ title, icon, description }, i) => {
            const index = themeIndex((icon + " " + title).toLowerCase());
            const words = title.split(" ");
            return (
              <li
                key={title}
                className="relative min-w-0 self-start scroll-mt-28"
                onFocus={(event) => {
                  if (event.target.matches(":focus-visible")) {
                    const card = event.currentTarget;
                    const y =
                      card.parentElement!.getBoundingClientRect().top +
                      card.offsetTop;
                    if (card.style.position === "sticky")
                      window.scrollBy({ top: y - 112, behavior: "instant" });
                  }
                }}
              >
                <article className="grid origin-top items-center gap-5 rounded-[26px] border border-stone-200 bg-[#fffefd] p-5 shadow-[0_12px_38px_#4211000c] sm:p-8 md:grid-cols-[1.08fr_1fr] md:gap-10 lg:min-h-[min(490px,65svh)] lg:p-12">
                  <div className="flex h-full flex-col">
                    <span
                      aria-hidden
                      className="mb-3 text-2xl font-medium tracking-tight"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-auto text-[clamp(1.6rem,3vw,3rem)] leading-[1.1] font-medium tracking-[-0.05em] md:order-2">
                      <span className="text-[#d83803]">{words[0]}</span>{" "}
                      {words.slice(1).join(" ")}
                    </h3>
                    <p className="mt-2 text-sm text-stone-600 md:order-3">
                      {themes[index][2]}
                    </p>
                    <p className="my-4 max-w-[56ch] text-[15px] leading-relaxed text-stone-700 md:order-1 md:mt-0 md:mb-10 lg:text-base">
                      {description}
                    </p>
                    <Link
                      href="/contact"
                      aria-label={"Discuss " + title}
                      className="group order-4 mt-4 flex items-center justify-between border-t border-stone-200 pt-4 text-sm font-medium hover:text-[#d83803] focus-visible:outline-2 focus-visible:outline-[#eb420a]"
                    >
                      Talk to our experts
                      <ArrowUpRight
                        aria-hidden
                        size={20}
                        className="motion-safe:transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>
                  </div>
                  <Artwork index={index} />
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
