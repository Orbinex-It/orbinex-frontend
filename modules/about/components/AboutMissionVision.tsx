"use client";

import { useEffect, useRef } from "react";

const principles = [
  {
    label: "Our mission",
    title: "Make everyday work simpler.",
    text: "We build websites, apps and automations that cut repetitive tasks and help people get things done, from booking a visit to managing an entire order queue.",
  },
  {
    label: "Our vision",
    title: "Give small teams room to grow.",
    text: "We want growing businesses to have the same quality of software as large companies, with tools they can adapt as their customers and teams change.",
  },
];

function Illustration({ vision }: { vision: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 540 190"
      className="w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
    >
      {vision ? (
        <g>
          <circle cx="270" cy="122" r="83" fill="#ffdaae" />
          {Array.from({ length: 23 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${65 + i * 5.6} Q125 ${172 - i * 1.7} 270 ${124 + i * 4} T550 ${58 + i * 6} V200 H-10Z`}
              fill="#d83803"
              stroke="#fff4e9"
              strokeWidth=".95"
            />
          ))}
          <path d="M270 12v26m-13-13h26" stroke="white" strokeWidth="1.5" />
        </g>
      ) : (
        <g transform="translate(270 96)">
          <circle r="63" fill="#ffdfcf" />
          <circle r="36" fill="#eb420a" />
          {Array.from({ length: 17 }, (_, i) => (
            <ellipse
              key={i}
              rx="188"
              ry="48"
              transform={`rotate(${i * 2 - 16})`}
              fill="none"
              stroke="#eb420a"
              strokeOpacity=".6"
              strokeWidth=".85"
            />
          ))}
          <circle cx="179" cy="-54" r="8" fill="#eb420a" />
          <circle cx="-181" cy="48" r="5" fill="#eb420a" />
          <circle r="9" fill="white" />
        </g>
      )}
    </svg>
  );
}

export function AboutMissionVision() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (motion.matches) continue;
          animations.push(
            entry.target.animate(
              [
                { opacity: 0, transform: "translateY(32px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 750,
                delay:
                  window.innerWidth >= 768 &&
                  entry.target.nextElementSibling === null
                    ? 120
                    : 0,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "backwards",
              },
            ),
          );
        }
      },
      { threshold: 0.12 },
    );
    root.current
      .querySelectorAll("article")
      .forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <section
      ref={root}
      id="mission-vision"
      aria-labelledby="purpose-title"
      className="scroll-mt-28 bg-white px-5 pb-16 text-[#1b1b20] sm:px-[5vw] lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] border-t border-stone-200 pt-12 lg:pt-20">
        <div className="mb-9 text-center lg:mb-12">
          <p className="text-sm font-medium tracking-widest uppercase">
            <span aria-hidden="true" className="mr-2 text-[#eb420a]"></span>
            Mission &amp; vision
          </p>
          <h2
            id="purpose-title"
            className="mt-4 text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.055em]"
          >
            What drives <span className="text-[#eb420a]">Orbinex IT</span>
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:gap-7">
          {principles.map(({ label, title, text }, i) => (
            <article
              key={label}
              className={`group flex flex-col overflow-hidden rounded-[28px] lg:rounded-[36px] ${i === 0 ? "border border-[#f6dfd5] bg-linear-to-br from-white to-[#fff0e8]" : "bg-linear-to-br from-[#b92d00] to-[#d83803] text-white"}`}
            >
              <div className="flex-1 px-6 pt-7 pb-4 sm:px-9 sm:pt-9 lg:px-12 lg:pt-12">
                <div
                  className={`flex items-center gap-4 text-xs font-semibold tracking-[.13em] uppercase ${i === 0 ? "text-[#b83205]" : "text-white"}`}
                >
                  <span>{label}</span>
                  <span className="h-px flex-1 bg-current opacity-25" />
                  <span aria-hidden="true">0{i + 1}</span>
                </div>
                <h3 className="mt-7 max-w-[16ch] text-[clamp(1.85rem,3.1vw,2.95rem)] leading-[1.08] font-medium tracking-[-.05em] text-balance">
                  {title}
                </h3>
                <p
                  className={`mt-5 max-w-[50ch] text-[15px] leading-relaxed lg:text-[17px] ${i === 0 ? "text-stone-600" : "text-white"}`}
                >
                  {text}
                </p>
              </div>
              <Illustration vision={i === 1} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
