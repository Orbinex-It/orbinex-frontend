"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { useEffect, useRef } from "react";

export function TeamWorkTogether() {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = content.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (motion.matches) return;

        Array.from(root.children).forEach((element, index) => {
          animations.push(
            element.animate(
              [
                { opacity: 0, transform: "translateY(22px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 600,
                delay: index * 85,
                easing: "cubic-bezier(.2,.75,.2,1)",
                fill: "backwards",
              },
            ),
          );
        });
      },
      { threshold: 0.12 },
    );

    observer.observe(root);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <section
      aria-labelledby="team-project-title"
      className="relative isolate overflow-hidden bg-white px-5 py-20 text-center text-neutral-950 sm:py-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,#FFE1D6,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(#EB420A0D_1px,transparent_1px),linear-gradient(90deg,#EB420A0D_1px,transparent_1px)] bg-size-[48px_48px] [mask-image:linear-gradient(transparent,black)]"
      />
      <div ref={content} className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase">
          <span aria-hidden className="mr-2 text-[#D83803]"></span>
          Let’s work together
        </p>

        <h2
          id="team-project-title"
          className="mt-6 text-[clamp(2.35rem,7vw,6.5rem)] leading-[1.04] font-semibold tracking-[-0.065em]"
        >
          You’ve met our team.
          <span className="block text-[#EB420A]">Tell us your idea.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          What would you like to make easier for your customers? We’ll help you
          decide what to build first, from a simpler checkout to a new mobile
          app.
        </p>

        <div className="mt-9">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83803]"
          >
            <span className="grid h-14 place-items-center rounded-full border border-[#EB420A] bg-white px-7 font-semibold text-[#B82E00] transition-colors group-hover:bg-[#D83803] group-hover:text-white">
              Start a Project
            </span>
            <span className="grid size-14 place-items-center rounded-full bg-[#EB420A] text-white shadow-lg shadow-orange-600/20 transition-colors group-hover:bg-[#D83803]">
              <ArrowUpRight
                aria-hidden
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
              />
            </span>
          </Link>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-x-6 text-sm font-medium text-neutral-700 sm:flex-row">
          <a
            href="mailto:orbinexit19@gmail.com"
            className="inline-flex min-h-11 items-center gap-2 hover:text-[#B82E00] hover:underline"
          >
            <Mail aria-hidden size={17} className="text-[#D83803]" />
            orbinexit19@gmail.com
          </a>
          <span aria-hidden className="hidden h-4 w-px bg-[#F69C7E] sm:block" />
          <a
            href="tel:+8801613543559"
            className="inline-flex min-h-11 items-center gap-2 hover:text-[#B82E00] hover:underline"
          >
            <Phone aria-hidden size={16} className="text-[#D83803]" />
            +880 1613 543559
          </a>
        </div>
      </div>
    </section>
  );
}

export default TeamWorkTogether;
