import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Orbit } from "lucide-react";

export function AboutWhoWeAre() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-title"
      className="scroll-mt-28 bg-white px-5 pb-16 text-[#1b1b20] sm:px-[5vw] lg:pb-24"
    >
      <div className="mx-auto grid max-w-[1240px] items-center gap-9 border-t border-stone-200 pt-12 lg:grid-cols-2 lg:gap-[6vw] lg:pt-20">
        <div className="lg:order-last">
          <p className="text-sm font-medium tracking-widest uppercase">
            <span aria-hidden="true" className="mr-2 text-[#eb420a]"></span>
            Who we are
          </p>
          <h2
            id="who-we-are-title"
            className="mt-5 text-[clamp(2.25rem,4.1vw,4rem)] leading-[1.06] font-medium tracking-[-0.055em] text-balance"
          >
            One team for{" "}
            <span className="text-[#eb420a]">design and development.</span>
          </h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-base leading-relaxed text-stone-600 lg:text-[17px]">
            <p>
              At Orbinex IT, designers and engineers work side by side. The
              people who sketch your first screens stay involved as we build,
              test and launch your product.
            </p>
            <p>
              We start with a task your customers or team do every day, like
              booking an appointment or tracking an order. Then we build a
              prototype you can try and refine it with you before we write the
              full application.
            </p>
          </div>
          <Link
            href="/team"
            className="group mt-8 inline-flex items-center gap-1 rounded-full text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c73805]"
          >
            <span className="grid h-12 place-items-center rounded-full border border-[#eb420a] px-6 text-[#bc3506] transition-colors group-hover:bg-[#fff4f0]">
              Meet our team
            </span>
            <span className="grid size-12 place-items-center rounded-full bg-[#eb420a] text-white group-hover:bg-[#d83803]">
              <ArrowUpRight
                aria-hidden="true"
                size={21}
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
              />
            </span>
          </Link>
        </div>

        <figure className="group relative isolate aspect-[5/4] overflow-hidden rounded-[28px] bg-[#fff4f0] sm:aspect-[16/9] lg:aspect-[1.06] lg:rounded-[36px]">
          <Image
            src="/images/about/2.jpg"
            alt=""
            fill
            sizes="(min-width: 1440px) 580px, (min-width: 1024px) 42vw, 92vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent"
          />
          <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 text-white sm:inset-x-8 sm:bottom-8">
            <span className="inline-flex items-center gap-2 text-sm font-medium sm:text-base">
              <MapPin aria-hidden="true" size={18} />
              Dhaka, Bangladesh
            </span>
            <span className="grid size-12 place-items-center rounded-full bg-[#eb420a] sm:size-16">
              <Orbit aria-hidden="true" className="size-6 sm:size-8" />
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
