"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ClipboardList,
  MonitorPlay,
  SlidersHorizontal,
  KeyRound,
  Plus,
} from "lucide-react";
import { servicesWhyChooseUs as data } from "../data/services";

const icons = {
  scope: ClipboardList,
  review: MonitorPlay,
  changes: SlidersHorizontal,
  handover: KeyRound,
};

export function ServicesWhyChooseUs() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section
      aria-labelledby={uid}
      className="bg-white px-5 pb-16 text-neutral-950 sm:px-8 lg:pb-24"
    >
      <div className="relative isolate mx-auto grid max-w-7xl items-start gap-9 overflow-hidden rounded-[2rem] border border-orange-100 bg-linear-to-br from-[#FFF4F0] via-[#FFFAF8] to-white px-4 py-9 sm:p-10 lg:grid-cols-[4fr_5fr] lg:gap-14 lg:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-64 -left-32 -z-10 size-[32rem] rounded-full border border-[#F69C7E]/40 bg-linear-to-tr from-[#F6764C]/30 to-transparent ring-[44px] ring-[#F6AF98]/10"
        />
        <div className="px-1 lg:pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em]">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.label}
          </p>
          <h2
            id={uid}
            className="mt-5 text-[clamp(2.15rem,4.6vw,4.25rem)] leading-[1.04] font-semibold tracking-[-0.06em]"
          >
            {data.title}{" "}
            <span className="block text-[#EB420A]">{data.accent}</span>
          </h2>
          <p className="mt-5 max-w-md leading-7 text-neutral-600">
            {data.intro}
          </p>
          <Link
            href={data.action.href}
            className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#D83803] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B42D00] focus-visible:outline-offset-4"
          >
            {data.action.label}
            <ArrowUpRight
              aria-hidden
              size={19}
              className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
            />
          </Link>
        </div>
        <div className="min-w-0 space-y-3">
          {data.items.map((item, i) => {
            const Icon = icons[item.icon];
            const active = i === open;
            const panel = uid + "-panel-" + i;
            return (
              <div
                key={item.icon}
                className={`rounded-2xl border bg-white transition-colors ${active ? "border-[#F69C7E] shadow-xl shadow-orange-900/5" : "border-neutral-200 hover:border-[#F6AF98]"}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={active}
                    aria-controls={panel}
                    onClick={() => setOpen(active ? null : i)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl p-4 text-left text-base leading-snug font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-[#D83803] sm:gap-4 sm:p-5 sm:text-lg"
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors ${active ? "bg-[#EB420A] text-white" : "bg-[#FFF4F0] text-[#D83803]"}`}
                    >
                      <Icon aria-hidden size={20} />
                    </span>
                    {item.title}
                    <Plus
                      aria-hidden
                      size={19}
                      className={`ml-auto shrink-0 motion-safe:transition-transform motion-safe:duration-300 ${active ? "rotate-45 text-[#D83803]" : "text-neutral-500"}`}
                    />
                  </button>
                </h3>
                <div
                  id={panel}
                  aria-hidden={!active}
                  className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-4 pb-5 sm:pr-7 sm:pl-19">
                      <p className="text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
                        {item.body}
                      </p>
                      <p className="mt-4 flex items-start gap-2 border-t border-orange-100 pt-4 text-sm font-medium text-neutral-800">
                        <Check
                          aria-hidden
                          className="size-5 shrink-0 text-[#D83803]"
                        />
                        {item.takeaway}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
