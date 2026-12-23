"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

// Demo profiles. Replace the names, roles, bios and photos before publishing.
// For local photos, use a path like "/images/team/leadership/ceo.png".
const leaders = [
  {
    name: "Arif Hasan",
    role: "Founder & CEO",
    photo: "/images/team/leadership/ceo.png",
    bio: "Arif works with clients to define the problem, set priorities and agree on what a successful first release looks like.",
  },
  {
    name: "Sara Ahmed",
    role: "Head of Product Design",
    photo: "/images/team/leadership/design.png",
    bio: "Sara leads user research and prototyping. She watches people try early designs and helps the team simplify the steps that slow them down.",
  },
  {
    name: "Rayhan Karim",
    role: "Chief Technology Officer",
    photo: "/images/team/leadership/cto.png",
    bio: "Rayhan guides engineering decisions, reviews critical changes and helps developers keep each release reliable as the product grows.",
  },
];

function Profile({ leader }: { leader: (typeof leaders)[number] }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = useId();

  return (
    <li>
      <article className="group overflow-hidden rounded-[28px] border border-stone-200 bg-white p-2 hover:border-[#f6af98] hover:shadow-[0_14px_44px_#eb420a12] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1">
        <div className="relative grid aspect-[1/1.04] place-items-center overflow-hidden rounded-[21px] isolate bg-linear-to-br from-[#fff4f0] via-[#f6af98] to-[#eb420a]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_95%,#eb420a,transparent_66%)]"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 400 416"
            className="pointer-events-none absolute inset-0 size-full text-white/60 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110"
          >
            {Array.from({ length: 9 }, (_, n) => (
              <ellipse
                key={n}
                cx="200"
                cy="212"
                rx={225 + n * 6}
                ry={109 + n * 8}
                transform="rotate(-36 200 212)"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            ))}
            <circle cx="354" cy="68" r="5" fill="white" />
            <circle cx="43" cy="345" r="4" fill="white" />
          </svg>
          {failed || !leader.photo ? (
            <span
              aria-hidden="true"
              className="relative grid aspect-square w-1/2 place-items-center rounded-full bg-white/90 text-6xl font-medium text-[#9b2a00]"
            >
              {leader.name
                .split(" ")
                .map((word) => word[0])
                .slice(0, 2)
                .join("")}
            </span>
          ) : (
            <Image
              src={leader.photo}
              alt=""
              fill
              sizes="(min-width: 1400px) 400px, (min-width: 768px) 30vw, 92vw"
              onError={() => setFailed(true)}
              className="object-cover object-top origin-bottom drop-shadow-[0_8px_12px_#751d001f] md:grayscale md:group-hover:grayscale-0 md:group-focus-within:grayscale-0 motion-safe:transition-all motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"
            />
          )}
        </div>
        <h3>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((old) => !old)}
            className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl px-3 py-5 text-left focus-visible:outline-2 focus-visible:outline-[#d83803] xl:px-5"
          >
            <span>
              <span className="block text-[clamp(1.25rem,1.8vw,1.65rem)] leading-tight font-medium tracking-[-0.04em]">
                {leader.name}
              </span>
              <span className="mt-1.5 block text-sm font-normal text-stone-600">
                {leader.role}
              </span>
              <span className="sr-only">Biography</span>
            </span>
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-full motion-safe:transition-colors ${open ? "bg-[#eb420a] text-white" : "bg-[#fff0e9] text-[#c73805] group-hover:bg-[#eb420a] group-hover:text-white"}`}
            >
              <Plus
                aria-hidden="true"
                size={21}
                className={`motion-safe:transition-transform motion-safe:duration-300 ${open ? "rotate-45" : ""}`}
              />
            </span>
          </button>
        </h3>
        <div
          id={id}
          aria-hidden={!open}
          className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="min-h-0 overflow-hidden">
            <p className="mx-3 border-t border-stone-200 pt-4 pb-5 text-[15px] leading-relaxed text-stone-600 xl:mx-5">
              {leader.bio}
            </p>
          </div>
        </div>
      </article>
    </li>
  );
}

export function TeamLeadership() {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const node = list.current;
    if (!node || !("IntersectionObserver" in window)) return;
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
                { opacity: 0, transform: "translateY(28px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 680,
                delay,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "backwards",
              },
            ),
          );
          delay += 110;
        }
      },
      { threshold: 0.1 },
    );
    for (const item of Array.from(node.children)) observer.observe(item);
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
      id="leadership"
      aria-labelledby="leadership-title"
      className="scroll-mt-28 bg-white px-5 pb-16 text-[#1b1b20] sm:px-[5vw] lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] border-t border-stone-200 pt-12 lg:pt-20">
        <div className="mb-9 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium tracking-widest uppercase">
              <span aria-hidden="true" className="mr-2 text-[#eb420a]"></span>
              Orbinex IT
            </p>
            <h2
              id="leadership-title"
              className="mt-4 text-[clamp(2.15rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.055em]"
            >
              Our <span className="text-[#eb420a]">leadership</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-stone-600">
            Meet the people guiding our work across business, product design and
            engineering.
          </p>
        </div>
        <ul
          ref={list}
          className="grid items-start gap-5 md:grid-cols-3 xl:gap-7"
        >
          {leaders.map((leader) => (
            <Profile key={leader.name} leader={leader} />
          ))}
        </ul>
      </div>
    </section>
  );
}
