import { industriesContent } from "../data/data";
import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  HeartPulse,
  ShoppingCart,
  Car,
  GraduationCap,
  House,
  ConciergeBell,
  Shirt,
  Pill,
  Plane,
  MonitorCog,
  Layers,
} from "lucide-react";

const icons = {
  Landmark,
  HeartPulse,
  ShoppingCart,
  Car,
  GraduationCap,
  House,
  ConciergeBell,
  Shirt,
  Pill,
  Plane,
  MonitorCog,
  Layers,
};
const industries = industriesContent.industries.map((item) => ({
  ...item,
  icon: icons[item.icon],
  href: "href" in item ? item.href : undefined,
}));

export function HomeIndustries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="scroll-mt-28 bg-white px-5 py-16 text-[#201e1d] sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1216px]">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[.16em] uppercase before:h-px before:w-9 before:bg-[#eb420a]">
          {industriesContent.label}
        </p>
        <div className="mt-5 mb-9 grid gap-5 lg:mb-14 lg:grid-cols-[2.1fr_1fr] lg:items-end lg:gap-12">
          <h2
            id="industries-title"
            className="text-[clamp(2rem,4.05vw,4rem)] leading-[1.06] font-semibold tracking-[-.055em] text-balance uppercase"
          >
            {industriesContent.title}{" "}
            <span className="text-[#eb420a]">{industriesContent.accent}</span>{" "}
            {industriesContent.end}.
          </h2>
          <p className="max-w-md leading-relaxed text-stone-600 lg:pb-1">
            {industriesContent.description}
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {industries.map(({ icon: Icon, title, text, href }) => (
            <li
              key={title}
              className={`group relative isolate flex min-w-0 gap-4 rounded-[1.4rem] border p-5 sm:flex-col sm:gap-6 sm:p-6 motion-safe:transition-all motion-safe:duration-300 ${href ? "border-transparent bg-linear-to-br from-[#ed4c13] via-[#d73803] to-[#aa2600] text-white shadow-[0_8px_24px_#eb420a24] motion-safe:hover:-translate-y-1" : "border-[#ebe7e4] bg-linear-to-br from-white via-white to-[#fff9f6] hover:border-[#f6af98] hover:shadow-[0_10px_32px_#751d000c]"}`}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
              >
                {href ? (
                  <div className="absolute -top-24 -right-20 size-64 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:rotate-12">
                    {Array.from({ length: 12 }, (_, i) => (
                      <span
                        key={i}
                        className="absolute inset-x-0 top-1/4 h-1/2 rounded-[50%] border border-white/25"
                        style={{ transform: `rotate(${i * 8}deg)` }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="absolute inset-0 hidden bg-[radial-gradient(#ec702740_1px,transparent_1px)] bg-size-[10px_10px] opacity-60 [mask-image:radial-gradient(ellipse_55%_65%_at_100%_0%,black,transparent)] group-hover:opacity-100 sm:block" />
                )}
              </div>
              <span
                aria-hidden
                className={`relative grid size-12 shrink-0 place-items-center rounded-[15px] border motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-6 ${href ? "border-white bg-white text-[#d83803]" : "border-[#ffd9ca] bg-linear-to-br from-[#fff9f5] to-[#ffe4d8] text-[#ce3705] shadow-[inset_0_1px_white,0_3px_0_#fff1eb] group-hover:border-[#eb420a] group-hover:from-[#ff6a35] group-hover:to-[#d83803] group-hover:text-white"}`}
              >
                {href ? (
                  <ArrowUpRight className="motion-safe:transition-transform motion-safe:group-hover:rotate-45" />
                ) : (
                  <Icon strokeWidth={1.7} />
                )}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg leading-tight font-semibold tracking-[-.035em] sm:text-xl">
                  {href ? (
                    <Link
                      href={href}
                      className="text-white! after:absolute after:inset-0 after:rounded-[1.4rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#b53205]"
                    >
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                </h3>
                <p
                  className={`mt-2 text-sm leading-[1.6] ${href ? "text-white" : "text-stone-600"}`}
                >
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
