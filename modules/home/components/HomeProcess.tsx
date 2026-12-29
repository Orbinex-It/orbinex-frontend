"use client";

import { process } from "../data/data";
import { useState } from "react";
import { Search, ClipboardList, PenLine, CodeXml, Rocket } from "lucide-react";

const icons = { Search, ClipboardList, PenLine, CodeXml, Rocket };
const steps = process.steps.map((item) => ({
  ...item,
  icon: icons[item.icon],
  href: "href" in item ? item.href : undefined,
}));

export function HomeProcess() {
  const [active, setActive] = useState(0);
  const current = steps[active];
  const Icon = current.icon;
  const number = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-28 bg-white px-5 py-16 text-[#201e1d] sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1216px]">
        <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[.16em] uppercase before:h-px before:w-9 before:bg-[#eb420a]">
              {process.label}
            </p>
            <h2
              id="process-heading"
              className="mt-5 text-[clamp(2.25rem,4.4vw,4.5rem)] leading-none font-semibold tracking-[-.055em] uppercase"
            >
              {process.title.trim()}{" "}
              <span className="text-[#eb420a]">{process.accent}.</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-stone-600">
            {process.description}
          </p>
        </div>
        <div className="grid gap-7 lg:grid-cols-[1fr_1.12fr] lg:gap-16">
          <ol className="divide-y divide-stone-200 border-y border-stone-200">
            {steps.map(({ title, summary, detail, icon: StepIcon }, i) => {
              const selected = i === active;
              return (
                <li key={title}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls="process-preview"
                    onClick={() => setActive(i)}
                    className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-[#eb420a] sm:gap-6"
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums transition-colors sm:size-12 ${selected ? "bg-[#d83803] text-white shadow-lg shadow-orange-600/20" : "bg-stone-100 text-stone-600 group-hover:bg-[#fff0e9]"}`}
                    >
                      {number(i)}
                    </span>
                    <span
                      className={`flex-1 text-xl font-medium tracking-[-.04em] transition-colors group-hover:text-[#c83705] sm:text-2xl ${selected ? "text-[#c83705]" : ""}`}
                    >
                      {title}
                    </span>
                    <StepIcon
                      aria-hidden
                      className={selected ? "text-[#eb420a]" : "text-stone-400"}
                    />
                  </button>
                  <div
                    aria-hidden={!selected}
                    className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ${selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pl-14 text-[15px] leading-relaxed text-stone-600 sm:pl-[72px]">
                        <p>{summary}</p>
                        <p className="mt-2 lg:hidden">{detail}</p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div
            id="process-preview"
            className="relative isolate hidden flex-col overflow-hidden rounded-[2rem] border border-[#ffddd0] bg-[radial-gradient(ellipse_at_70%_16%,#ffba96,#ffede2_50%,#fff9f6_80%)] p-9 lg:flex"
          >
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(#c4481626_1px,transparent_1px)] bg-size-[16px_16px] [mask-image:linear-gradient(black,transparent_75%)]"
            />
            <div className="flex items-center justify-between text-xs font-semibold tracking-widest text-[#993006] uppercase">
              <span>
                {process.step.replace(/0$/, "").trim()} {number(active)}
              </span>
              <div className="flex gap-1.5">
                {steps.map((s, i) => (
                  <span
                    key={s.title}
                    className={`h-1.5 w-6 rounded-full transition-colors ${i <= active ? "bg-[#eb420a]" : "bg-white"}`}
                  />
                ))}
              </div>
            </div>
            <div
              aria-hidden
              className="relative grid min-h-64 flex-1 place-items-center"
            >
              {Array.from({ length: 13 }, (_, i) => (
                <div
                  key={i}
                  className="absolute h-32 w-[69%] rounded-[100%] border border-[#eb420a]/35 motion-safe:transition-transform motion-safe:duration-700"
                  style={{
                    transform: `rotate(${i * 5 - 45 + active * 36}deg)`,
                  }}
                />
              ))}
              <div className="relative grid size-28 -rotate-6 place-items-center rounded-[32%] border-4 border-white/60 bg-linear-to-br from-[#ff9861] via-[#ef480d] to-[#b62900] text-white shadow-[0_18px_36px_#c4400540,inset_0_2px_4px_#ffffff80]">
                <Icon
                  key={active}
                  size={54}
                  strokeWidth={1.4}
                  className="motion-safe:animate-in motion-safe:zoom-in-75 motion-safe:duration-500"
                />
              </div>
            </div>
            <div
              aria-live="polite"
              aria-atomic="true"
              className="relative rounded-3xl border border-white bg-white/90 p-6 shadow-sm backdrop-blur-md"
            >
              <div
                key={active}
                className="motion-safe:animate-in motion-safe:slide-in-from-bottom-2 motion-safe:fade-in motion-safe:duration-300"
              >
                <h3 className="text-2xl font-semibold tracking-tight">
                  {current.title}
                </h3>
                <p className="mt-2 leading-relaxed text-stone-600">
                  {current.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
