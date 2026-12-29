"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { teamMembers as data } from "../data/team";
import { useEffect, useId, useRef, useState } from "react";

const { members } = data;
const portraitZoom: Record<string, number> = {
  "/images/team/members/1.png": 1.18,
  "/images/team/members/2.png": 1.07,
  "/images/team/members/3.png": 1.28,
  "/images/team/members/4.png": 1.2,
};

const departments = [
  data.all,
  ...Array.from(new Set(members.map((m) => m.department))),
];

function Profile({ member }: { member: (typeof members)[number] }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = useId();
  const zoom = portraitZoom[member.photo] ?? 1.17;

  return (
    <li className="min-w-0">
      <article className="group h-full overflow-hidden rounded-[28px] border border-stone-200 bg-white p-2 hover:border-[#f6af98] hover:shadow-[0_14px_44px_#eb420a12] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1">
        <div className="relative grid aspect-[1/1.16] place-items-center overflow-hidden rounded-[21px] isolate bg-linear-to-br from-[#fff4f0] via-[#f6af98] to-[#eb420a]">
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
          {failed || !member.photo ? (
            <span
              aria-hidden="true"
              className="relative grid aspect-square w-1/2 place-items-center rounded-full bg-white/90 text-6xl font-medium text-[#9b2a00]"
            >
              {member.name
                .split(" ")
                .map((word) => word[0])
                .slice(0, 2)
                .join("")}
            </span>
          ) : (
            <Image
              src={member.photo}
              alt=""
              fill
              sizes="(min-width: 1400px) 300px, (min-width: 1024px) 23vw, (min-width: 560px) 45vw, 92vw"
              onError={() => setFailed(true)}
              style={{ transformOrigin: "50% 6%", transform: `scale(${zoom})` }}
              className="object-contain object-bottom pt-[5%] drop-shadow-[0_8px_12px_#751d001f] grayscale-0 group-hover:grayscale md:group-focus-within:grayscale motion-safe:transition-[filter] motion-safe:duration-700"
            />
          )}
        </div>
        <h3>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((old) => !old)}
            className="flex w-full cursor-pointer items-start justify-between gap-2 rounded-2xl px-2 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#d83803] xl:px-3"
          >
            <span className="min-w-0">
              <span className="block text-base leading-[1.3] font-semibold tracking-[-0.025em] wrap-anywhere xl:text-[17px]">
                {member.name}
              </span>
              <span className="mt-1.5 block text-sm leading-5 wrap-anywhere font-normal text-stone-600">
                {member.role}
              </span>
              <span className="sr-only">{data.bioLabel}</span>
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
              {member.bio}
            </p>
          </div>
        </div>
      </article>
    </li>
  );
}

export function TeamMembers() {
  const [active, setActive] = useState(data.all);
  const visible =
    active === data.all
      ? members
      : members.filter((m) => m.department === active);
  const gridId = useId();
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
          delay = Math.min(delay + 75, 300);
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
  }, [active]);

  return (
    <section
      id="team-members"
      aria-labelledby="team-members-heading"
      className="scroll-mt-28 bg-white px-5 pb-16 text-[#1b1b20] sm:px-[5vw] lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] border-t border-stone-200 pt-12 lg:pt-20">
        <div className="text-center">
          <p className="text-sm font-medium tracking-widest uppercase">
            {data.label}
          </p>
          <h2
            id="team-members-heading"
            className="mt-4 text-[clamp(2.15rem,4.4vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.055em]"
          >
            {data.title} <span className="text-[#eb420a]">{data.accent}</span>
          </h2>
        </div>
        <div
          role="group"
          aria-label={data.filter}
          className="mx-auto mt-7 mb-9 flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-3xl bg-stone-100 p-1.5 sm:rounded-full"
        >
          {departments.map((dept) => {
            const selected = dept === active;
            return (
              <button
                type="button"
                key={dept}
                aria-pressed={selected}
                aria-controls={gridId}
                onClick={() => setActive(dept)}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d83803] motion-safe:transition-colors sm:px-5 ${selected ? "bg-[#d83803] text-white shadow-sm" : "text-stone-700 hover:bg-white hover:text-[#c73805]"}`}
              >
                {dept}
              </button>
            );
          })}
        </div>
        <p className="sr-only" role="status">
          {visible.length} {data.status}, {active}
        </p>
        <ul
          ref={list}
          id={gridId}
          key={active}
          className="grid auto-rows-fr items-stretch gap-5 min-[560px]:grid-cols-2 lg:grid-cols-4"
        >
          {visible.map((member) => (
            <Profile key={member.name + member.role} member={member} />
          ))}
        </ul>
      </div>
    </section>
  );
}
