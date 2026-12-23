"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PenTool, CodeXml, ListChecks } from "lucide-react";
import { useEffect, useRef } from "react";

const roles = [
  {
    name: "Product design",
    icon: PenTool,
    photo: "/images/about/6.jpg",
    text: "Our designers map the steps a customer takes and turn them into a prototype you can try.",
  },
  {
    name: "Engineering",
    icon: CodeXml,
    photo: "/images/about/8.jpg",
    text: "Our developers bring the prototype to life and connect it to the tools your team already uses.",
  },
  {
    name: "Quality assurance",
    icon: ListChecks,
    photo: "/images/about/9.jpg",
    text: "Our testers try the same steps on different devices and check what happens when things go wrong.",
  },
];

export function AboutMeetTeam() {
  const cards = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = cards.current;
    if (!list || !("IntersectionObserver" in window)) return;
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
                duration: 650,
                delay,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "backwards",
              },
            ),
          );
          delay += 110;
        }
      },
      { threshold: 0.12 },
    );
    for (const card of list.children) observer.observe(card);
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
      id="meet-our-team"
      aria-labelledby="meet-team-title"
      className="scroll-mt-28 bg-white px-5 pb-16 text-[#1b1b20] sm:px-[5vw] lg:pb-24"
    >
      <div className="mx-auto grid max-w-[1240px] gap-8 border-t border-stone-200 pt-12 md:grid-cols-[1fr_auto] md:items-end lg:gap-12 lg:pt-20">
        <div>
          <p className="text-sm font-medium tracking-widest uppercase">
            <span aria-hidden="true" className="mr-2 text-[#eb420a]"></span>
            Meet our team
          </p>
          <h2
            id="meet-team-title"
            className="mt-4 text-[clamp(2.25rem,4.1vw,4rem)] leading-[1.06] font-medium tracking-[-0.055em] text-balance"
          >
            Who you’ll <span className="text-[#eb420a]">work with</span>
          </h2>
        </div>

        <Link
          href="/team"
          className="group row-start-3 inline-flex items-center gap-1 justify-self-center rounded-full text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c73805] md:col-start-2 md:row-start-1 md:justify-self-end"
        >
          <span className="grid h-12 place-items-center rounded-full border border-[#eb420a] px-6 text-[#bc3506] group-hover:bg-[#fff4f0]">
            Meet the full team
          </span>
          <span className="grid size-12 place-items-center rounded-full bg-[#eb420a] text-white group-hover:bg-[#d83803]">
            <ArrowUpRight
              aria-hidden="true"
              size={21}
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
            />
          </span>
        </Link>

        <ul
          ref={cards}
          className="grid gap-8 md:col-span-2 md:grid-cols-3 md:gap-5 lg:gap-7"
        >
          {roles.map(({ name, icon: Icon, photo, text }) => (
            <li key={name} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] bg-[#fff4f0] sm:aspect-[16/9] md:aspect-[4/3]">
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="(min-width: 1440px) 400px, (min-width: 768px) 30vw, 92vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 rounded-tr-[26px] bg-white pt-2.5 pr-2.5"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#fff0ea] text-[#d83803] group-hover:bg-[#eb420a] group-hover:text-white motion-safe:transition-colors motion-safe:duration-300">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-medium tracking-[-0.04em]">
                {name}
              </h3>
              <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-stone-600">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
