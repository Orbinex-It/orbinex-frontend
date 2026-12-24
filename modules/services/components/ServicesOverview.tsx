"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  PanelsTopLeft,
  Smartphone,
  Workflow,
  PenTool,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { servicesOverview as data } from "../data/services";

const icons = {
  web: PanelsTopLeft,
  mobile: Smartphone,
  systems: Workflow,
  design: PenTool,
  shop: ShoppingBag,
  ai: Sparkles,
};

export function ServicesOverview() {
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!grid.current || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          if (motion.matches || target.matches(":focus-within")) return;
          animations.push(
            target.animate(
              [
                { opacity: 0, transform: "translateY(22px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 520,
                delay: (i % 3) * 85,
                easing: "ease-out",
                fill: "backwards",
              },
            ),
          );
        });
    });
    Array.from(grid.current.children).forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <section
      id="our-services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-linear-to-b from-[#FFF4F0] to-white py-16 text-neutral-950 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em]">
          <span aria-hidden className="mr-2 text-[#D83803]"></span>
          {data.label}
        </p>
        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="services-heading"
            className="text-balance text-[clamp(2.25rem,4.4vw,3.8rem)] leading-[1.06] font-semibold tracking-[-0.06em]"
          >
            {data.title} <span className="text-[#EB420A]">{data.accent}</span>
          </h2>
          <p className="max-w-sm leading-7 text-neutral-600">{data.intro}</p>
        </div>
        <ul
          ref={grid}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {data.items.map(({ slug, icon, title, summary }, index) => {
            const Icon = icons[icon];
            return (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-sm transition duration-300 hover:border-[#F69C7E] hover:shadow-xl hover:shadow-orange-900/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83803] motion-safe:hover:-translate-y-1 xl:p-8"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1}
                    className="absolute -top-9 -right-8 -z-10 size-40 -rotate-12 text-[#FFF4F0] group-hover:text-[#FFE4D9] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-0"
                  />
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-[#FFF4F0] text-[#D83803] transition-colors group-hover:bg-[#EB420A] group-hover:text-white">
                      <Icon aria-hidden size={26} />
                    </span>
                    <span
                      aria-hidden
                      className="font-mono text-sm text-neutral-600"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl leading-tight font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-3 mb-7 leading-7 text-neutral-600">
                    {summary}
                  </p>
                  <span className="mt-auto flex items-center justify-between border-t border-neutral-100 pt-4 text-sm font-semibold text-[#B42D00]">
                    {data.link}
                    <ArrowUpRight
                      aria-hidden
                      className="size-9 rounded-full bg-[#FFF4F0] p-2 motion-safe:transition-transform motion-safe:group-hover:rotate-45"
                    />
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
