import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const highlights = [
  { value: "06", label: "Core services" },
  { value: "05", label: "Project stages" },
  { value: "02", label: "Mobile platforms" },
  { value: "01", label: "Team from start to finish" },
];

export function HomeWorkTogether() {
  return (
    <section
      id="work-together"
      aria-labelledby="work-together-title"
      className="scroll-mt-28 bg-white px-5 py-14 text-[#1b1b1b] sm:px-[5vw] lg:py-20"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wide uppercase">
            <span aria-hidden="true" className="mr-1 text-[#eb420a]"></span>
            Let’s work together
          </p>
          <h2
            id="work-together-title"
            className="mt-6 text-[clamp(1.85rem,3.65vw,3.5rem)] leading-[1.16] font-semibold tracking-[-0.05em] text-balance uppercase"
          >
            Bring your idea to life
            <span className="block">
              with Orbinex IT<span className="text-[#eb420a]">.</span>
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[660px] text-[15px] leading-relaxed text-balance text-stone-600 sm:text-base">
            Tell us what you want to build and who it’s for. We’ll help you plan
            the first release, design the experience and launch your website or
            app.
          </p>
          <Link
            href="/contact"
            className="group mt-7 inline-flex items-center gap-1 rounded-full text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d83803]"
          >
            <span className="grid h-12 place-items-center rounded-full border border-[#eb420a] px-7 text-[#c53504] group-hover:bg-[#fff4f0] motion-safe:transition-colors sm:h-13">
              Start a project
            </span>
            <span className="grid size-12 place-items-center rounded-full bg-[#eb420a] text-white group-hover:bg-[#d83803] motion-safe:transition-colors sm:size-13">
              <ArrowUpRight
                aria-hidden="true"
                size={22}
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
              />
            </span>
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {highlights.map(({ value, label }) => (
            <li
              key={label}
              className="group relative flex min-w-0 flex-col justify-end rounded-tl-[2rem] border-t border-l border-[#f4ded6] bg-linear-to-b from-[#fff0ea] via-[#fff9f7] to-white px-3 pt-[clamp(3rem,10vw,10rem)] pb-2 hover:border-[#f69c7e] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:px-6 lg:rounded-tl-[2.25rem]"
            >
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1 size-3 rounded-full border-2 border-[#eb420a] bg-white group-hover:bg-[#eb420a] motion-safe:transition-colors sm:size-3.5"
              />
              <span className="text-[clamp(2.4rem,4.35vw,4.5rem)] leading-none font-semibold tracking-[-0.065em] tabular-nums">
                {value}
              </span>
              <span className="mt-4 min-h-10 text-sm leading-5 text-stone-600 sm:text-base sm:leading-6 sm:min-h-12">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
