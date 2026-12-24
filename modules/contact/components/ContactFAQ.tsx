"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { contactFAQ as data } from "../data/contact";

export function ContactFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section
      id="contact-faq"
      aria-labelledby={uid}
      className="scroll-mt-24 bg-linear-to-b from-[#FFF4F0] to-white py-16 text-neutral-950 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-9 px-5 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.label}
          </p>
          <h2
            id={uid}
            className="mt-5 text-[clamp(2.5rem,5.3vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.065em]"
          >
            {data.title}{" "}
            <span className="block text-[#EB420A]">{data.accent}</span>
          </h2>
          <p className="mt-5 max-w-sm leading-7 text-neutral-600">
            {data.intro}
          </p>
          <a
            href={data.contact.href}
            className="group mt-7 inline-flex items-center gap-4 rounded-full bg-[#D83803] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/15 transition-colors hover:bg-[#AF2C00] focus-visible:outline-offset-4"
          >
            {data.contact.label}
            <ArrowUpRight
              size={18}
              aria-hidden
              className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
            />
          </a>
        </div>
        <div className="min-w-0 space-y-3">
          {data.items.map(({ question, answer }, i) => {
            const active = open === i;
            const panel = uid + "-answer-" + i;
            return (
              <div
                key={question}
                className={`rounded-2xl border bg-white transition-colors ${active ? "border-[#F69C7E] shadow-[0_10px_32px_#D838030B]" : "border-neutral-200 hover:border-[#F69C7E]"}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-controls={panel}
                    aria-expanded={active}
                    onClick={() => setOpen(active ? null : i)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-4 text-left text-base leading-snug font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-[#D83803] sm:gap-5 sm:px-6 sm:py-5 sm:text-lg"
                  >
                    <span
                      aria-hidden
                      className="hidden w-5 shrink-0 font-mono text-xs font-medium text-[#B42D00] sm:block"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {question}
                    <span
                      aria-hidden
                      className={`ml-auto grid size-8 shrink-0 place-items-center rounded-full transition-colors ${active ? "bg-[#EB420A] text-white" : "bg-[#FFF4F0] text-[#B42D00]"}`}
                    >
                      <Plus
                        size={18}
                        className={`motion-safe:transition-transform motion-safe:duration-300 ${active ? "rotate-45" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panel}
                  aria-hidden={!active}
                  className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-4 pb-6 text-sm leading-6 text-neutral-600 sm:px-16 sm:text-base sm:leading-7">
                      {answer}
                    </p>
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
