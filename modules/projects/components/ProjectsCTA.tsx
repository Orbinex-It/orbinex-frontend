import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { projectsCTA as data } from "../data/projects";

export function ProjectsCTA() {
  return (
    <section
      aria-labelledby="projects-cta-title"
      id="projects-cta"
      className="bg-white pb-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#ffdbcc] bg-linear-to-br from-[#fffbf9] via-[#fff4f0] to-[#ffd6c4] px-6 py-10 sm:p-12 lg:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-[-3%] hidden aspect-square w-[47%] -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle,#ff985d80,transparent_69%)] lg:grid"
          >
            {[42, 60, 78, 96, 114].map((size, i) => (
              <div
                key={size}
                style={{
                  width: size + "%",
                  animationDuration: 32 + i * 6 + "s",
                }}
                className="absolute aspect-square rounded-full border border-[#eb420a]/20 motion-safe:animate-spin even:[animation-direction:reverse]"
              >
                <span className="absolute top-[14.65%] left-[14.65%] size-3 -translate-1/2 rounded-full bg-[#eb420a] ring-4 ring-white/60" />
              </div>
            ))}
            <svg
              viewBox="0 0 240 220"
              className="relative w-[47%] drop-shadow-[0_18px_16px_#b6360033] motion-safe:animate-[bounce_6s_infinite]"
            >
              <path fill="#ff9064" d="M8 92 230 14 76 123Z" />
              <path fill="#9d2900" d="M76 123 230 14 88 188Z" />
              <path fill="#ffb394" d="M88 188 106 136 148 145Z" />
              <path fill="#eb420a" d="M106 136 230 14 186 204Z" />
            </svg>
          </div>
          <p className="text-xs font-semibold tracking-[.14em] text-stone-700 uppercase">
            <span className="mr-2 text-[#d83803]"></span>
            {data.label}
          </p>
          <h2
            id="projects-cta-title"
            className="mt-6 text-[clamp(1.9rem,6vw,5rem)] leading-[1.02] font-semibold tracking-[-.065em] text-[#201e1d]"
          >
            {data.title}{" "}
            <span className="block text-[#eb420a]">{data.accent}</span>
          </h2>
          <p className="mt-6 max-w-md leading-7 text-stone-600">
            {data.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href={data.href}
              className="group inline-flex items-center gap-4 rounded-full bg-[#d83803] px-6 py-4 font-medium text-white shadow-lg shadow-orange-600/15 hover:bg-[#ad2a00] motion-safe:transition-all motion-safe:hover:-translate-y-1"
            >
              {data.action}
              <ArrowUpRight
                aria-hidden
                size={20}
                className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
              />
            </Link>
            <a
              href={`mailto:${data.email}`}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-stone-800 underline-offset-4 hover:underline"
            >
              <Mail aria-hidden size={17} />
              {data.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
