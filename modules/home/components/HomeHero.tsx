import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import type { HomeData } from "../types";

export function HomeHero({ hero }: Pick<HomeData, "hero">) {
  return (
    <section className="bg-[radial-gradient(ellipse_at_78%_60%,#e1e3ff,transparent_48%),linear-gradient(110deg,#fafbff,#f3f3ff)]">
      <Container className="grid max-w-7xl items-center gap-6 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700 sm:text-sm">
            <span className="h-px w-7 bg-current" />{hero.label}
          </p>
          <h1 className="mt-6 text-[clamp(2.1rem,8.9vw,4.5rem)] leading-[1.08] font-semibold tracking-[-0.065em] lg:text-[clamp(3.25rem,5.15vw,4.5rem)]">
            {hero.title} <span className="block text-indigo-600">{hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">{hero.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 text-sm font-semibold">
            <a href="#contact" className="flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-4 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">
              {hero.primary}<ArrowUpRight aria-hidden size={18} />
            </a>
            <a href="#services" className="flex items-center gap-2 hover:text-indigo-700">
              {hero.secondary}<ArrowDown aria-hidden size={16} />
            </a>
          </div>
        </div>
        <Image src="/orbit.svg" alt="" width={600} height={520} priority className="mx-auto w-full max-w-sm lg:max-w-none" />
      </Container>
    </section>
  );
}
