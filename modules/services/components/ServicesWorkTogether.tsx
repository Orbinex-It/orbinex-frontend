"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { servicesWorkTogether as data } from "../data/services";

export function ServicesWorkTogether() {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = content.current;
    if (!block || !("IntersectionObserver" in window)) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        block.matches(":focus-within")
      )
        return;
      Array.from(block.children).forEach((child, i) => {
        animations.push(
          child.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 550,
              delay: i * 85,
              easing: "ease-out",
              fill: "backwards",
            },
          ),
        );
      });
    });
    observer.observe(block);
    return () => {
      observer.disconnect();
      animations.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <section
      aria-labelledby="services-cta-title"
      className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28"
    >
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#F6AF98]/60 bg-[radial-gradient(ellipse_at_top,#fff_12%,#FFF4F0_64%,#FFD6C6)] px-4 py-14 text-center text-neutral-950 sm:py-20">
        {[false, true].map((right) => (
          <svg
            key={String(right)}
            aria-hidden
            viewBox="0 0 320 500"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute inset-y-0 -z-10 h-full w-[18%] opacity-50 sm:w-[24%] sm:opacity-90 ${right ? "right-0 rotate-180" : "left-0"}`}
          >
            {Array.from({ length: 14 }, (_, i) => (
              <path
                key={i}
                d={`M -10 ${100 + i * 14} C ${215 + i * 13} ${-70 + i * 25}, ${-115 + i * 11} 470, 300 530`}
                fill="none"
                stroke="#F6764C"
                strokeOpacity=".44"
              />
            ))}
          </svg>
        ))}
        <div ref={content} className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.label}
          </p>
          <h2
            id="services-cta-title"
            className="mt-6 text-[clamp(2.3rem,6.2vw,5.75rem)] leading-[1.02] font-semibold tracking-[-0.065em]"
          >
            {data.title}{" "}
            <span className="block text-[#EB420A]">{data.accent}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-balance leading-7 text-neutral-700 sm:text-lg">
            {data.description}
          </p>
          <div className="mt-8">
            <a
              href={data.action.href}
              className="group inline-flex gap-1 rounded-full font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83803]"
            >
              <span className="grid h-14 place-items-center rounded-full bg-[#D83803] px-7 transition-colors group-hover:bg-[#AA2900]">
                {data.action.label}
              </span>
              <span className="grid size-14 place-items-center rounded-full bg-[#D83803] transition-colors group-hover:bg-[#AA2900]">
                <ArrowUpRight
                  aria-hidden
                  className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
                />
              </span>
            </a>
          </div>
          <div className="mt-6 flex flex-col items-center justify-center gap-x-6 text-sm font-medium sm:flex-row">
            <a
              href={`mailto:${data.email}`}
              className="inline-flex min-h-11 items-center gap-2 hover:text-[#B42D00] hover:underline"
            >
              <Mail aria-hidden size={17} className="text-[#D83803]" />
              {data.email}
            </a>
            <span
              aria-hidden
              className="hidden h-4 w-px bg-[#F69C7E] sm:block"
            />
            <a
              href={`tel:${data.phone.replace(/\s/g, "")}`}
              className="inline-flex min-h-11 items-center gap-2 hover:text-[#B42D00] hover:underline"
            >
              <Phone aria-hidden size={16} className="text-[#D83803]" />
              {data.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
