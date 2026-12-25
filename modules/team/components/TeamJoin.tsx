import { ArrowUpRight, Send } from "lucide-react";
import { teamJoin as data, teamContact } from "../data/team";

const { email } = teamContact;
const { subject, body } = data;
const applyLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function TeamJoin() {
  return (
    <section
      id="join-our-team"
      aria-labelledby="join-title"
      className="mx-auto max-w-7xl scroll-mt-28 bg-white px-5 pt-6 pb-20 sm:px-8 lg:pb-28"
    >
      <div className="group relative isolate grid items-center gap-10 overflow-hidden rounded-[2rem] border border-[#F6AF98]/50 bg-linear-to-br from-white via-[#FFF4F0] to-[#F6AF98] px-6 py-10 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-16">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.16em] text-neutral-800 uppercase">
            {data.label}
          </p>
          <h2
            id="join-title"
            className="mt-5 text-[clamp(2.4rem,5vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.06em] text-neutral-950"
          >
            {data.title}
            <br />
            <span className="text-[#EB420A]">{data.accent}</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-neutral-700">
            {data.description}
          </p>
          <a
            href={applyLink}
            className="group/apply mt-8 inline-flex items-center gap-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83803]"
          >
            <span className="grid h-13 place-items-center rounded-full bg-[#D83803] px-7 font-semibold text-white transition-colors group-hover/apply:bg-[#A82902]">
              {data.button}
            </span>
            <span className="grid size-13 place-items-center rounded-full bg-[#D83803] text-white transition-colors group-hover/apply:bg-[#A82902]">
              <ArrowUpRight
                aria-hidden
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/apply:rotate-45"
              />
            </span>
          </a>
          <p className="mt-5 text-sm leading-6 text-neutral-600">
            {data.prompt}{" "}
            <a
              href={applyLink}
              className="font-medium text-neutral-900 underline decoration-[#F69C7E] underline-offset-4 hover:decoration-[#EB420A] [overflow-wrap:anywhere]"
            >
              {email}
            </a>
          </p>
        </div>

        {/* Paper plane and orbital paths */}
        <div
          aria-hidden
          className="relative mx-auto grid aspect-square w-full max-w-60 place-items-center sm:max-w-72 lg:max-w-96"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute rounded-full border border-[#EB420A]/25 motion-safe:animate-spin motion-safe:[animation-iteration-count:1]"
              style={{
                inset: i * 11 + "%",
                animationDuration: 4 - i * 0.6 + "s",
                animationDirection: i === 1 ? "reverse" : "normal",
              }}
            >
              <span
                className={`absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-[#EB420A] ring-4 ring-white/80 ${i === 1 ? "-left-1.5" : "-right-1.5"}`}
              />
            </div>
          ))}
          <div className="relative grid aspect-square w-[41%] -rotate-12 place-items-center rounded-[28%] border border-white/60 bg-linear-to-br from-[#F69C7E] via-[#EB420A] to-[#D83803] text-white shadow-[0_20px_45px_-10px_#EB420A88] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:rotate-0">
            <Send strokeWidth={1.5} className="size-1/2" />
          </div>
          <span className="absolute top-[9%] left-0 -rotate-12 rounded-full border border-white bg-white/85 px-4 py-2 text-xs font-semibold text-neutral-800 shadow-sm sm:text-sm">
            {data.tagOne}
          </span>
          <span className="absolute right-0 bottom-[9%] rotate-12 rounded-full border border-white bg-white/85 px-4 py-2 text-xs font-semibold text-neutral-800 shadow-sm sm:text-sm">
            {data.tagTwo}
          </span>
        </div>
      </div>
    </section>
  );
}

export default TeamJoin;
