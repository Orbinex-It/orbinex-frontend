"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  PackageCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";

import { servicesHero as hero } from "../data/services";

const icons = { ShoppingBag, PackageCheck, Truck };
const { steps } = hero.demo;

export function ServicesHero() {
  const [active, setActive] = useState(0);
  const Icon = icons[steps[active].icon];

  return (
    <section
      aria-labelledby="services-title"
      className="overflow-hidden bg-white text-neutral-950"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {hero.label}
          </p>
          <h1
            id="services-title"
            className="mt-6 text-[clamp(2.35rem,6vw,5rem)] leading-[1.03] font-semibold tracking-[-0.065em]"
          >
            {hero.title}
            <span className="block text-[#EB420A]">{hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold">
            <Link
              href={hero.primary.href}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D83803] px-6 py-4 text-white shadow-lg shadow-orange-600/15 transition-colors hover:bg-[#B12D02] focus-visible:outline-offset-4"
            >
              {hero.primary.label}
              <ArrowUpRight
                aria-hidden
                size={19}
                className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
              />
            </Link>
            <Link
              href={hero.secondary.href}
              className="inline-flex min-h-11 items-center gap-2 underline decoration-[#F69C7E] underline-offset-8 hover:text-[#B12D02]"
            >
              {hero.secondary.label} <ArrowUpRight aria-hidden size={17} />
            </Link>
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] bg-linear-to-br from-[#FFF4F0] via-[#FFD5C5] to-[#F6764C] px-4 py-8 sm:p-10">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(#FFFFFF55_1px,transparent_1px),linear-gradient(90deg,#FFFFFF55_1px,transparent_1px)] bg-size-[32px_32px]"
          />
          <div
            aria-hidden
            className="absolute -right-20 -bottom-36 -z-10 size-96 rounded-full border border-white/60 ring-[40px] ring-white/20"
          />
          <div className="rounded-3xl border border-white bg-white/95 p-5 shadow-[0_20px_55px_-22px_#751D0060] sm:p-7">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-neutral-600">
              <span>{hero.demo.label}</span>
              <span className="font-mono">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(steps.length).padStart(2, "0")}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              {hero.demo.title}
            </h2>
            <p className="mt-1 text-sm text-neutral-600">{hero.demo.hint}</p>
            <div
              role="group"
              aria-label={hero.demo.groupLabel}
              className="my-5 grid gap-2"
            >
              {steps.map(({ name, icon }, i) => {
                const StepIcon = icons[icon];
                return (
                  <button
                    type="button"
                    key={name}
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                    className="flex items-center gap-3 rounded-xl border border-neutral-200 px-3 py-3 text-left text-sm font-medium transition-colors hover:border-[#F6764C] aria-pressed:border-[#EB420A] aria-pressed:bg-[#FFF4F0] aria-pressed:text-[#A92C00]"
                  >
                    <StepIcon aria-hidden size={19} />
                    {name}
                    {active === i && (
                      <Check aria-hidden className="ml-auto" size={16} />
                    )}
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden
              className="h-1 overflow-hidden rounded-full bg-orange-100"
            >
              <div
                className="h-full origin-left bg-[#EB420A] motion-safe:transition-transform motion-safe:duration-500"
                style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
              />
            </div>
            <div
              aria-live="polite"
              aria-atomic="true"
              className="mt-5 flex min-h-20 items-start gap-3"
            >
              <span
                key={active}
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#D83803] text-white motion-safe:animate-[bounce_0.55s_ease-out_1]"
              >
                <Icon aria-hidden size={20} />
              </span>
              <p className="text-sm leading-6 text-neutral-700">
                {steps[active].detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesHero;
