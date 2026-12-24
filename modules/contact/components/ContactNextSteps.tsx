"use client";

import { useEffect, useRef } from "react";
import {
  MailOpen,
  MessagesSquare,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";
import { contactNextSteps as data } from "../data/contact";

const icons = { message: MailOpen, call: MessagesSquare, plan: ClipboardCheck };

export function ContactNextSteps() {
  const list = useRef<HTMLOListElement>(null);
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
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          animations.push(
            target.animate(
              [
                { opacity: 0, transform: "translateY(20px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 550,
                delay: i * 120,
                fill: "backwards",
                easing: "ease-out",
              },
            ),
          );
        });
    });
    Array.from(list.current.children).forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      animations.forEach((a) => a.cancel());
    };
  }, []);
  return (
    <section
      aria-labelledby="next-steps-heading"
      className="bg-white text-neutral-950"
    >
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="flex flex-col gap-5 border-t border-orange-100 pt-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">
              <span aria-hidden className="mr-2 text-[#D83803]"></span>
              {data.label}
            </p>
            <h2
              id="next-steps-heading"
              className="mt-4 text-balance text-[clamp(2.25rem,4.4vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.06em]"
            >
              {data.title} <span className="text-[#EB420A]">{data.accent}</span>
            </h2>
          </div>
          <p className="max-w-md leading-7 text-neutral-600">{data.intro}</p>
        </div>
        <ol ref={list} className="mt-10 grid gap-7 lg:grid-cols-3">
          {data.items.map(({ icon, title, description }, i) => {
            const Icon = icons[icon];
            return (
              <li key={icon} className="group relative">
                <div className="relative isolate h-full overflow-hidden rounded-3xl border border-[#F6AF98]/50 bg-linear-to-br from-[#FFF4F0] to-white p-6 shadow-[0_10px_32px_#75200006] transition duration-300 group-hover:border-[#F6764C] group-hover:shadow-lg group-hover:shadow-orange-900/5 motion-safe:group-hover:-translate-y-1 xl:p-8">
                  <span
                    aria-hidden
                    className="absolute -top-32 -right-20 -z-10 size-48 rounded-full border border-[#F6AF98]/50 ring-[18px] ring-orange-100/40 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110"
                  />
                  <div className="flex items-center gap-4">
                    <span className="grid size-13 place-items-center rounded-2xl bg-[#EB420A] text-white shadow-lg shadow-orange-600/15 motion-safe:transition-transform motion-safe:group-hover:-rotate-6">
                      <Icon aria-hidden size={24} />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#B42D00] uppercase">
                      {data.step} {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-3 leading-7 text-neutral-600">
                    {description}
                  </p>
                </div>
                {i < data.items.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-full left-1/2 z-10 grid size-10 translate-y-[calc(-50%+14px)] -translate-x-1/2 rotate-90 place-items-center rounded-full border border-orange-200 bg-white text-[#D83803] shadow-sm lg:top-1/2 lg:left-full lg:translate-x-[calc(-50%+14px)] lg:-translate-y-1/2 lg:rotate-0"
                  >
                    <ArrowRight size={18} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
