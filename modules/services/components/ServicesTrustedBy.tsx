"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Asterisk, Layers, Orbit, Mountain, Box, Waves } from "lucide-react";
import { servicesTrustedBy as data } from "../data/services";

const marks = [Box, Mountain, Orbit, Layers, Asterisk, Waves];

export function ServicesTrustedBy() {
  const row = useRef<HTMLUListElement>(null);
  const preview = data.clients.length === 0;
  const clients = preview
    ? data.samples.map((name) => ({ name, logo: "" }))
    : data.clients;

  useEffect(() => {
    const list = row.current;
    if (!list || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;
      Array.from(list.children).forEach((item, i) => {
        animations.push(
          item.animate(
            [
              { opacity: 0, transform: "translateY(14px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 520,
              delay: (i % 6) * 80,
              easing: "ease-out",
              fill: "backwards",
            },
          ),
        );
      });
    });
    observer.observe(list);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  if (preview && process.env.NODE_ENV === "production") return null;

  return (
    <section
      aria-labelledby="trusted-title"
      className="bg-white px-5 pb-16 sm:px-8 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-[#F6AF98]/35 bg-linear-to-b from-[#FFF4F0] to-white px-3 py-8 sm:px-8 sm:py-10">
        <div className="flex items-center justify-center gap-4">
          <span
            aria-hidden
            className="h-px w-16 bg-linear-to-r from-transparent to-[#F69C7E]"
          />
          <h2
            id="trusted-title"
            className="text-center text-xs font-semibold tracking-[0.16em] text-neutral-900 uppercase"
          >
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.title}
          </h2>
          <span
            aria-hidden
            className="h-px w-16 bg-linear-to-l from-transparent to-[#F69C7E]"
          />
        </div>
        {preview && (
          <p className="mt-2 text-center text-xs text-neutral-600">
            {data.previewLabel}
          </p>
        )}
        <ul ref={row} className="mt-6 flex flex-wrap justify-center gap-y-3">
          {clients.map(({ name, logo }, i) => {
            const Mark = marks[i % marks.length];
            return (
              <li
                key={name}
                className="group flex min-h-16 w-1/2 items-center justify-center px-2 sm:w-1/3 lg:w-1/6"
              >
                {logo ? (
                  <Image
                    src={logo}
                    alt={name}
                    unoptimized
                    width={160}
                    height={56}
                    className="h-12 w-full max-w-36 object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                ) : (
                  <span className="flex items-center gap-1.5 text-sm font-bold tracking-tight text-neutral-700 group-hover:text-[#D83803] motion-safe:transition-colors sm:text-lg">
                    <Mark
                      aria-hidden
                      className="size-5 shrink-0 text-[#EB420A] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-12 sm:size-7"
                    />
                    {name}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
