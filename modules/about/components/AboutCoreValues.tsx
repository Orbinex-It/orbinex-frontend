"use client";

import { useEffect, useRef } from "react";
import {
  Ear,
  MessagesSquare,
  Users,
  ScanEye,
  ShieldCheck,
  Sprout,
} from "lucide-react";

const values = [
  {
    icon: Ear,
    title: "Listen first",
    text: "Before we sketch a screen, we ask people to show us where they lose time in their daily work.",
  },
  {
    icon: MessagesSquare,
    title: "Speak plainly",
    text: "If a feature changes the cost or launch date, we explain the trade-offs before you decide.",
  },
  {
    icon: Users,
    title: "Build together",
    text: "We share working prototypes so your team can try the product while changes are still easy to make.",
  },
  {
    icon: ScanEye,
    title: "Care for the details",
    text: "We check the little things, like whether a customer can finish checkout on a small screen.",
  },
  {
    icon: ShieldCheck,
    title: "Take ownership",
    text: "When something breaks, we trace the cause, fix it and add a test to catch it next time.",
  },
  {
    icon: Sprout,
    title: "Keep learning",
    text: "After launch, we look at support questions and real usage to decide what to improve next.",
  },
];

export function AboutCoreValues() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          animations.push(
            entry.target.animate(
              [
                { opacity: 0, transform: "translateY(24px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 620,
                delay,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "backwards",
              },
            ),
          );
          delay += 80;
        }
      },
      { threshold: 0.12 },
    );

    for (const card of list.current.children) observer.observe(card);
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
      id="core-values"
      aria-labelledby="values-title"
      className="scroll-mt-28 bg-white px-5 pb-16 text-[#1b1b20] sm:px-[5vw] lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] border-t border-stone-200 pt-12 lg:pt-20">
        <div className="mb-9 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium tracking-widest uppercase">
              <span aria-hidden="true" className="mr-2 text-[#eb420a]"></span>
              Our core values
            </p>
            <h2
              id="values-title"
              className="mt-4 text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.055em]"
            >
              What we <span className="text-[#eb420a]">stand for</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-stone-600">
            Here’s what you can expect from Orbinex IT, from our first
            conversation to the updates after launch.
          </p>
        </div>

        <ul
          ref={list}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {values.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <div className="group relative h-full overflow-hidden rounded-[28px] border border-[#f1e4df] bg-linear-to-br from-white to-[#fff6f1] p-6 hover:border-[#f6af98] hover:shadow-[0_16px_40px_#eb420a0d] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 xl:p-8">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 100"
                  className="pointer-events-none absolute -top-4 -right-7 w-44 text-[#eb420a]/25 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:rotate-12"
                >
                  {Array.from({ length: 10 }, (_, n) => (
                    <ellipse
                      key={n}
                      cx="95"
                      cy="36"
                      rx="78"
                      ry="25"
                      transform={`rotate(${index * 15 + n * 3 - 35} 95 36)`}
                      stroke="currentColor"
                      strokeWidth=".8"
                      fill="none"
                    />
                  ))}
                </svg>
                <span className="relative grid size-12 place-items-center rounded-2xl bg-[#ffe9df] text-[#ce3703] group-hover:bg-[#eb420a] group-hover:text-white motion-safe:transition-colors motion-safe:duration-300">
                  <Icon aria-hidden="true" size={24} strokeWidth={1.8} />
                </span>
                <h3 className="mt-9 text-2xl font-medium tracking-[-0.04em]">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
