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

const industries = [
  {
    icon: Landmark,
    title: "FinTech",
    text: "Payment portals and tools for reconciling transactions.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    text: "Patient portals, appointment booking and reminders.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce",
    text: "Online stores with checkout and order tracking.",
  },
  {
    icon: Car,
    title: "Automotive",
    text: "Vehicle listings and service booking systems.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    text: "Online classrooms and student progress reports.",
  },
  {
    icon: House,
    title: "Real Estate",
    text: "Property searches, virtual tours and viewing requests.",
  },
  {
    icon: ConciergeBell,
    title: "Hospitality",
    text: "Room reservations and guest check-in tools.",
  },
  {
    icon: Shirt,
    title: "RMG & Apparel",
    text: "Production schedules and garment order tracking.",
  },
  {
    icon: Pill,
    title: "Pharmacy",
    text: "Stock monitoring, expiry alerts and refill requests.",
  },
  {
    icon: Plane,
    title: "Aviation",
    text: "Crew scheduling and flight operations dashboards.",
  },
  {
    icon: MonitorCog,
    title: "Technology",
    text: "SaaS dashboards, developer tools and API integrations.",
  },
  {
    icon: Layers,
    title: "More Industries",
    text: "Tell us what your team needs to get done.",
    href: "/contact",
  },
];

export function HomeIndustries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="scroll-mt-28 bg-white px-4 py-14 text-[#1b1c21] sm:px-[5vw] lg:py-20"
    >
      <div className="mx-auto max-w-[1240px]">
        <p className="text-sm font-medium tracking-wide text-[#c73805] uppercase">
          <span aria-hidden></span>Industries we serve
        </p>
        <div className="mt-3 mb-9 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <h2
            id="industries-title"
            className="text-[clamp(1.9rem,3.25vw,3.1rem)] leading-[1.14] font-bold tracking-[-0.045em] uppercase"
          >
            Software built for{" "}
            <span className="text-[#eb420a]">
              how
              <br className="hidden sm:block" /> your industry
            </span>{" "}
            works
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-slate-600 lg:mt-1 lg:w-[32%] lg:text-lg">
            From clinic bookings to factory orders, Orbinex IT builds tools
            around the way your team works.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {industries.map(({ icon: Icon, title, text, href }) => (
            <li
              key={title}
              className="group relative flex items-start gap-4 rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_#18181b08] hover:border-[#f6af98] hover:shadow-[0_10px_28px_#eb420a12] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:flex-col sm:gap-6 sm:p-6 xl:p-7"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff4f0] text-[#d83803] group-hover:bg-[#eb420a] group-hover:text-white motion-safe:transition-colors sm:size-12">
                <Icon aria-hidden size={23} strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="text-lg leading-tight font-semibold tracking-tight">
                  {href ? (
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-[#bc3506] after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {title}
                      <ArrowUpRight aria-hidden size={18} />
                    </Link>
                  ) : (
                    title
                  )}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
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
