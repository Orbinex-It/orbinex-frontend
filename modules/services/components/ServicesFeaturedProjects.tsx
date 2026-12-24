"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Orbit, ShoppingBag } from "lucide-react";
import { servicesFeaturedProjects as data } from "../data/services";

type Project = (typeof data.items)[number];

function Mockup({ project: p }: { project: Project }) {
  const finance = p.kind === "finance";
  return (
    <div
      aria-hidden
      className={`grid aspect-[1.55] place-items-center overflow-hidden rounded-3xl [container-type:inline-size] ${finance ? "bg-linear-to-br from-[#FFE5D6] to-[#F6764C]" : "bg-linear-to-br from-[#E5ECE1] to-[#9EB19D]"}`}
    >
      <div
        className={`relative h-[77%] w-[80%] rounded-[3cqw] p-[4cqw] shadow-xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-0 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:rotate-0 ${finance ? "rotate-3 bg-white" : "-rotate-3 bg-[#FCF9F0]"}`}
      >
        <div className="flex items-center justify-between border-b border-black/10 pb-[2cqw] text-[3cqw] font-semibold">
          <span className="flex items-center gap-1">
            {finance && <Orbit className="size-[4cqw] text-[#EB420A]" />}
            {p.name}
          </span>
          {p.kind === "finance" ? (
            <span className="text-[2cqw] font-medium">{p.preview.period}</span>
          ) : (
            <ShoppingBag className="size-[3cqw]" />
          )}
        </div>
        {p.kind === "finance" ? (
          <>
            <div className="mt-[3cqw] text-[2.4cqw] text-neutral-600">
              {p.preview.label}
            </div>
            <div className="text-[5cqw] font-semibold tracking-tight">
              {p.preview.value}
            </div>
            <div className="flex h-[18cqw] items-end justify-between border-b border-neutral-200">
              {p.preview.bars.map((height, i) => (
                <span
                  key={i}
                  style={{ height: height + "%" }}
                  className="w-[12%] origin-bottom rounded-t-[1cqw] bg-[#FFD6C6] last:bg-[#EB420A] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-y-110"
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mt-[6cqw] text-[2.4cqw]">{p.preview.label}</div>
            <div className="font-serif text-[7cqw]">{p.preview.value}</div>
            <div className="mt-[2cqw] flex items-center gap-2 text-[2.1cqw]">
              <span className="size-[2cqw] rounded-full bg-[#536751]" />
              {p.preview.finish}
            </div>
            <svg
              viewBox="0 0 160 160"
              className="absolute right-[4%] bottom-[2%] h-[74%]"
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
      </div>
    </div>
  );
}

export function ServicesFeaturedProjects() {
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
                  { opacity: 0, transform: "translateY(24px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: 550,
                  delay: i * 100,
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
      aria-labelledby="featured-projects-title"
      className="mx-auto max-w-7xl bg-white px-5 pb-20 text-neutral-950 sm:px-8 lg:pb-28"
    >
      <p className="text-xs font-semibold tracking-[0.16em] uppercase">
        <span aria-hidden className="mr-2 text-[#D83803]"></span>
        {data.label}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-5">
        <h2
          id="featured-projects-title"
          className="text-balance text-[clamp(2.25rem,4.4vw,3.8rem)] leading-[1.08] font-semibold tracking-[-0.06em]"
        >
          {data.title} <span className="text-[#EB420A]">{data.accent}</span>
        </h2>
        <Link
          href={data.all.href}
          className="inline-flex items-center gap-3 rounded-full border border-[#EB420A] px-5 py-3 text-sm font-semibold text-[#B42D00] transition-colors hover:bg-[#D83803] hover:text-white"
        >
          {data.all.label}
          <ArrowUpRight aria-hidden size={18} />
        </Link>
      </div>
      <ul ref={list} className="mt-10 grid gap-10 md:grid-cols-2 md:gap-7">
        {data.items.map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className="group flex h-full flex-col rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83803]"
            >
              <Mockup project={p} />
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-3xl font-semibold tracking-tight">
                  {p.name}
                </h3>
                <span className="text-sm text-neutral-600">{p.category}</span>
              </div>
              <p className="mt-3 mb-5 leading-7 text-neutral-600">
                {p.description}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-2 text-xs">
                <span className="mr-1 text-neutral-600">{data.stackLabel}</span>
                {p.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#FFF4F0] px-3 py-1.5 text-[#8C2606]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-4 text-sm font-semibold text-[#B42D00]">
                {data.view}
                <ArrowUpRight
                  aria-hidden
                  className="size-10 rounded-full bg-[#FFF4F0] p-2 group-hover:bg-[#D83803] group-hover:text-white motion-safe:transition motion-safe:group-hover:rotate-45"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
