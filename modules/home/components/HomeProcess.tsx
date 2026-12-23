"use client";

import { useState } from "react";
import { Search, ClipboardList, PenLine, CodeXml, Rocket } from "lucide-react";
import type { HomeData } from "../types";

const steps = [
  {
    icon: Search,
    title: "Explore",
    summary: "We learn how your customers work and where they get stuck.",
    detail:
      "We walk through a real customer task with your team and agree on the problem the first release should solve.",
  },
  {
    icon: ClipboardList,
    title: "Set priorities",
    summary: "We choose the essential features and map out the first release.",
    detail:
      "You get a project plan with milestones, cost estimates and a clear list of what can wait until the next release.",
  },
  {
    icon: PenLine,
    title: "Prototype",
    summary: "We turn key screens into a prototype you can try on any device.",
    detail:
      "You click through the main tasks on mobile and desktop. We revise the screens together before writing production code.",
  },
  {
    icon: CodeXml,
    title: "Build & test",
    summary:
      "We build in small releases and test each feature as it takes shape.",
    detail:
      "We connect your tools, test the main workflows and share a working preview so your team can give feedback.",
  },
  {
    icon: Rocket,
    title: "Launch & refine",
    summary: "We go live, monitor performance and plan the next improvements.",
    detail:
      "We deploy your product, show your team how to run it and use feedback from the first customers to guide updates.",
  },
];

export function HomeProcess({ process }: Pick<HomeData, "process">) {
  const [active, setActive] = useState(4);
  const current = steps[active];
  const ActiveIcon = current.icon;
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-28 bg-[#f8f9f8] px-4 py-14 text-[#242424] sm:px-[5vw] lg:py-20"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-7 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase">
              <span aria-hidden className="mr-2 text-[#eb420a]"></span>
              {process.label}
            </p>
            <h2
              id="process-heading"
              className="mt-5 text-[clamp(2.15rem,4vw,3.75rem)] leading-none font-semibold tracking-[-0.055em] uppercase"
            >
              How we <span className="text-[#eb420a]">work</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-stone-600">
            Follow an Orbinex IT project from the first conversation to the
            first customer and beyond.
          </p>
        </div>
        <div className="relative my-6 grid gap-2 lg:mt-16 lg:mb-10 lg:grid-cols-5 lg:gap-5 lg:px-2">
          <svg
            aria-hidden
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-10 hidden h-20 w-full lg:block"
          >
            <path
              d="M0 64 C100 64 100 12 200 12 S300 64 400 64 S500 12 600 12 S700 64 800 64 S900 12 1000 12"
              stroke="#eb420a"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="62 4 5 4 5 4 5 4 5 4"
              pathLength="500"
            />
          </svg>
          {steps.map(({ icon: Icon, title, summary }, i) => {
            const selected = i === active;
            return (
              <button
                type="button"
                key={title}
                aria-pressed={selected}
                aria-controls="process-detail"
                onClick={() => setActive(i)}
                className={`group relative flex cursor-pointer items-center gap-3 rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d83803] lg:gap-0 lg:text-center ${i % 2 ? "lg:flex-col-reverse lg:pb-14" : "lg:flex-col lg:pt-14"}`}
              >
                <span
                  className={`z-10 grid size-9 shrink-0 place-items-center rounded-full border text-sm font-medium motion-safe:transition-all ${selected ? "border-[#eb420a] bg-[#eb420a] text-white shadow-[0_0_0_4px_#fddacb,0_0_20px_#eb420a55]" : "border-stone-300 bg-white text-stone-500 group-hover:border-[#eb420a]"}`}
                >
                  0{i + 1}
                </span>
                <span
                  aria-hidden
                  className={`hidden h-10 w-px lg:block ${selected ? "bg-[#f69c7e]" : "bg-stone-300"}`}
                />
                <span
                  className={`flex w-full flex-1 items-center gap-3 rounded-2xl border p-3 shadow-[0_5px_20px_#00000008] motion-safe:transition-all motion-safe:duration-300 lg:min-h-[210px] lg:flex-col lg:justify-center lg:gap-2 lg:px-4 lg:py-5 ${selected ? "border-[#eb420a] bg-white" : "border-stone-200 bg-[#fcfcfc] group-hover:border-[#f69c7e]"}`}
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-xl motion-safe:transition-colors lg:mb-2 lg:size-12 ${selected ? "bg-[#eb420a] text-white" : "bg-[#f2f3f4] text-[#d83803]"}`}
                  >
                    <Icon aria-hidden size={21} />
                  </span>
                  <span className="text-base font-semibold tracking-tight">
                    {title}
                  </span>
                  <span className="hidden text-sm leading-relaxed text-stone-600 lg:block">
                    {summary}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-3 rounded-3xl border border-stone-200 bg-white/75 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
          <div
            id="process-detail"
            aria-live="polite"
            aria-atomic="true"
            className="flex flex-1 items-start gap-4 sm:items-center sm:gap-6"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#eb420a] text-white sm:size-14">
              <ActiveIcon aria-hidden size={25} />
            </span>
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-widest text-[#bc3506] uppercase">
                Step 0{active + 1}
                <span className="h-px w-7 bg-stone-200" />
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {current.title}
              </h3>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-stone-600 sm:text-base">
                {current.detail}
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            {steps.map(({ title }, i) => (
              <button
                type="button"
                key={title}
                onClick={() => setActive(i)}
                aria-label={title}
                aria-pressed={i === active}
                aria-controls="process-detail"
                className="grid h-10 min-w-7 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#d83803]"
              >
                <span
                  className={`h-2.5 rounded-full motion-safe:transition-all ${i === active ? "w-8 bg-[#eb420a]" : "w-2.5 bg-stone-300"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
