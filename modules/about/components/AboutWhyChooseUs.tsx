"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  PanelsTopLeft,
  Workflow,
  LifeBuoy,
  Plus,
} from "lucide-react";

const reasons = [
  {
    icon: Compass,
    title: "A clear first release",
    text: "We agree on the smallest version that solves your main problem. You see the scope, timeline and cost before development begins.",
  },
  {
    icon: PanelsTopLeft,
    title: "A prototype you can try",
    text: "Test the key screens on your own device. If a checkout step feels confusing, we can change it before it becomes expensive to rebuild.",
  },
  {
    icon: Workflow,
    title: "Software that fits your tools",
    text: "We connect your website or app to the systems you already use, so your team can stop copying orders, bookings or payments by hand.",
  },
  {
    icon: LifeBuoy,
    title: "A practical handover",
    text: "At launch, we walk your team through everyday tasks, share documentation and agree on how to handle fixes and future updates.",
  },
];

export function AboutWhyChooseUs() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const Icon = reasons[active].icon;

  useEffect(() => {
    const panel = root.current;
    if (!panel || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    let reveal: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        reveal = panel.animate(
          [
            { opacity: 0, transform: "translateY(26px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      },
      { threshold: 0.08 },
    );
    observer.observe(panel);
    function stop() {
      observer.disconnect();
      reveal?.cancel();
    }
    motion.addEventListener("change", stop);
    return () => {
      stop();
      motion.removeEventListener("change", stop);
    };
  }, []);

  return (
    <section
      id="why-choose-us"
      aria-labelledby={id}
      className="scroll-mt-28 bg-white px-5 pb-16 text-[#1b1b20] sm:px-[5vw] lg:pb-24"
    >
      <div
        ref={root}
        className="mx-auto grid max-w-[1240px] items-center gap-9 border-t border-stone-200 pt-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-[6vw] lg:pt-20"
      >
        <div className="lg:col-start-2 lg:row-start-1">
          <p className="text-sm font-medium tracking-widest uppercase">
            <span aria-hidden="true" className="mr-2 text-[#eb420a]"></span>
            Why choose us
          </p>
          <h2
            id={id}
            className="mt-4 text-[clamp(2.25rem,4.1vw,4rem)] leading-[1.06] font-medium tracking-[-0.055em] text-balance"
          >
            Why work with{" "}
            <span className="whitespace-nowrap text-[#eb420a]">
              Orbinex IT?
            </span>
          </h2>
          <div className="mt-8 border-t border-stone-200">
            {reasons.map(({ title, text }, i) => {
              const open = expanded && i === active;
              return (
                <div key={title} className="border-b border-stone-200">
                  <h3>
                    <button
                      type="button"
                      id={id + "-button-" + i}
                      aria-controls={id + "-panel-" + i}
                      aria-expanded={open}
                      onClick={() => {
                        setActive(i);
                        setExpanded(!open);
                      }}
                      className="group flex w-full cursor-pointer items-center gap-3 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d83803] sm:gap-5"
                    >
                      <span
                        aria-hidden="true"
                        className="text-sm font-medium tabular-nums text-[#bd3607]"
                      >
                        0{i + 1}
                      </span>
                      <span className="flex-1 text-[17px] leading-tight font-medium tracking-tight group-hover:text-[#bd3607] sm:text-xl">
                        {title}
                      </span>
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-full motion-safe:transition-colors ${open ? "bg-[#eb420a] text-white" : "bg-[#fff4f0] text-[#c73805]"}`}
                      >
                        <Plus
                          size={19}
                          aria-hidden="true"
                          className={`motion-safe:transition-transform motion-safe:duration-300 ${open ? "rotate-[135deg]" : ""}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={id + "-panel-" + i}
                    role="region"
                    aria-labelledby={id + "-button-" + i}
                    aria-hidden={!open}
                    className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="pb-5 pl-7 text-[15px] leading-relaxed text-stone-600 sm:pr-10 sm:pl-9 sm:text-base">
                        {text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <Link
            href="/contact"
            className="group mt-7 inline-flex items-center gap-1 rounded-full text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c73805]"
          >
            <span className="grid h-12 place-items-center rounded-full border border-[#eb420a] px-6 text-[#bc3506] group-hover:bg-[#fff4f0]">
              Discuss your project
            </span>
            <span className="grid size-12 place-items-center rounded-full bg-[#eb420a] text-white">
              <ArrowUpRight
                size={21}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
              />
            </span>
          </Link>
        </div>
        <div
          aria-hidden="true"
          className="relative hidden aspect-[.94] overflow-hidden rounded-[36px] bg-[radial-gradient(ellipse_at_42%_30%,#ff8047,#eb420a_54%,#b12b00)] text-white lg:col-start-1 lg:row-start-1 lg:block"
        >
          <div className="absolute inset-0 grid place-items-center">
            <svg
              viewBox="0 0 500 500"
              className="w-full scale-110 motion-safe:transition-transform motion-safe:duration-1000"
              style={{ transform: "rotate(" + active * 45 + "deg)" }}
            >
              {Array.from({ length: 32 }, (_, n) => (
                <ellipse
                  key={n}
                  cx="250"
                  cy="250"
                  rx="226"
                  ry="88"
                  transform={`rotate(${n * 3 - 70} 250 250)`}
                  stroke="white"
                  strokeOpacity=".44"
                  fill="none"
                />
              ))}
              <circle cx="462" cy="327" r="8" fill="white" />
              <circle cx="172" cy="462" r="5" fill="white" />
            </svg>
            <div className="absolute grid size-28 place-items-center rounded-full bg-white text-[#d83803] shadow-[0_15px_60px_#85210055]">
              <Icon size={46} strokeWidth={1.5} />
            </div>
          </div>
          <div className="absolute inset-x-8 bottom-7 flex items-center gap-4 text-sm font-medium">
            <span>
              0{active + 1} / 0{reasons.length}
            </span>
            <span className="h-px flex-1 bg-white/35">
              <span
                className="block h-full bg-white motion-safe:transition-[width] motion-safe:duration-500"
                style={{ width: ((active + 1) / reasons.length) * 100 + "%" }}
              />
            </span>
            <span>Orbinex IT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
