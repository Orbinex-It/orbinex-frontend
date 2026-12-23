"use client";

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { useEffect, useRef } from "react";

const email = "orbinexit19@gmail.com";

export function AboutWorkTogether() {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = panel.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        node.querySelectorAll("[data-reveal]").forEach((item, index) => {
          animations.push(
            item.animate(
              [
                { opacity: 0, transform: "translateY(20px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 680,
                delay: index * 95,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "backwards",
              },
            ),
          );
        });
        node.querySelectorAll("svg[data-orbit]").forEach((ring, index) => {
          animations.push(
            ring.animate(
              [
                { transform: "rotate(0deg)" },
                { transform: index ? "rotate(-50deg)" : "rotate(50deg)" },
                { transform: "rotate(0deg)" },
              ],
              { duration: 4200, easing: "ease-in-out" },
            ),
          );
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    function stop() {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    }
    motion.addEventListener("change", stop);
    return () => {
      stop();
      motion.removeEventListener("change", stop);
    };
  }, []);

  return (
    <section
      id="about-contact"
      aria-labelledby="about-contact-title"
      className="scroll-mt-28 bg-white px-5 pb-16 sm:px-[5vw] lg:pb-24"
    >
      <div
        ref={panel}
        className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-[#ffdece] bg-[radial-gradient(ellipse_at_center,#fff_10%,#fff8f4_55%,#ffe1d2)] px-4 py-16 text-center text-[#1b1b20] sm:rounded-[36px] sm:py-20 lg:py-24"
      >
        {[
          "-top-24 -left-32 lg:-top-28 lg:-left-52",
          "-right-32 -bottom-24 lg:-right-52 lg:-bottom-28",
        ].map((position) => (
          <svg
            key={position}
            data-orbit=""
            aria-hidden="true"
            viewBox="0 0 440 440"
            className={`pointer-events-none absolute -z-10 size-60 text-[#eb420a] opacity-40 sm:size-72 lg:size-[460px] lg:opacity-65 ${position}`}
          >
            {Array.from({ length: 24 }, (_, i) => (
              <ellipse
                key={i}
                cx="220"
                cy="220"
                rx="205"
                ry="92"
                fill="none"
                stroke="currentColor"
                strokeWidth=".9"
                transform={`rotate(${i * 3 - 60} 220 220)`}
              />
            ))}
            <circle cx="365" cy="365" r="7" fill="currentColor" />
            <circle cx="75" cy="75" r="7" fill="currentColor" />
          </svg>
        ))}
        <p
          data-reveal=""
          className="text-xs font-semibold tracking-[.14em] uppercase sm:text-sm"
        >
          <span aria-hidden="true" className="mr-2 text-[#eb420a]"></span>
          Let’s work together
        </p>
        <h2
          id="about-contact-title"
          data-reveal=""
          className="mt-6 text-[clamp(2rem,5vw,4.75rem)] leading-[1.04] font-medium tracking-[-0.055em] text-balance"
        >
          What would you{" "}
          <span className="block text-[#eb420a]">like to build?</span>
        </h2>
        <p
          data-reveal=""
          className="mx-auto mt-5 max-w-[540px] text-[15px] leading-relaxed text-balance text-stone-600 sm:text-lg"
        >
          Tell us who your product is for and what it should help them do. Our
          team at Orbinex IT will help you plan the first release.
        </p>
        <div
          data-reveal=""
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1 rounded-full text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c73805]"
          >
            <span className="grid h-12 place-items-center rounded-full bg-[#d83803] px-6 text-white transition-colors group-hover:bg-[#b52b00]">
              Start a project
            </span>
            <span className="grid size-12 place-items-center rounded-full bg-[#eb420a] text-white">
              <ArrowUpRight
                aria-hidden="true"
                size={21}
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
              />
            </span>
          </Link>
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-md text-sm font-medium hover:text-[#bf3405] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c73805]"
          >
            <Mail
              aria-hidden="true"
              size={17}
              className="shrink-0 text-[#d83803]"
            />
            <span className="[overflow-wrap:anywhere]">{email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
