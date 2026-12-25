import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/shared/SocialLinks";
import type { HomeData } from "../types";

const photos = [
  ["outer", "left-[16%] h-[83%] w-[32%] opacity-[.63]"],
  [
    "inner",
    "left-[27%] sm:left-[32%] h-[90%] w-[36%] z-[3] [animation-delay:-2.2s]",
  ],
  [
    "center",
    "left-1/2 h-full w-[60%] sm:w-[40%] z-[4] shadow-[0_14px_32px_#42110018] [animation-delay:-4s] [animation-duration:5s]",
  ],
  [
    "right",
    "left-[73%] sm:left-[68%] h-[90%] w-[36%] z-[3] [animation-delay:-6s]",
  ],
  [
    "far-right",
    "left-[84%] h-[83%] w-[32%] opacity-[.63] [animation-delay:-1s]",
  ],
] as const;

export function HomeHero({ hero }: Pick<HomeData, "hero">) {
  return (
    <section className="relative isolate flex h-[calc(100svh_-_var(--ox-header-height,84px))] min-h-min flex-col items-center justify-center gap-[clamp(9px,2svh,24px)] overflow-hidden bg-white px-4 py-[clamp(6px,2svh,28px)] text-center sm:h-[calc(100svh_-_var(--ox-header-height,104px))] [@media(max-height:650px)]:gap-2 [@media(max-height:650px)]:py-1.5">
      <div
        aria-hidden
        className="orbinex-grid pointer-events-none absolute inset-0 -z-10"
      />
      <h1 className="m-0 shrink-0 text-[length:min(14vw,8svh)] leading-none font-normal tracking-[-.065em] text-[#222] sm:text-[length:min(7.3vw,14svh,144px)]">
        WE BUILD SOFTWARE
      </h1>
      <div className="grid min-h-[134px] w-full basis-[60vw] grid-cols-[100%] place-items-center [container-type:size] sm:min-h-[150px] sm:basis-[min(40vw,43svh)] lg:basis-[47svh]">
        <div className="relative aspect-[1.6] w-[min(93%,calc(160cqh_-_22px))] [container-type:inline-size] sm:aspect-[2.6] sm:w-[min(95%,calc(260cqh_-_36px))] lg:w-[min(100%,64vw,1200px,calc(260cqh_-_36px))]">
          {photos.map(([name, position]) => (
            <div
              key={name}
              className={`absolute top-1/2 [transform:translate(-50%,-50%)] overflow-hidden rounded-[clamp(12px,2vw,28px)] bg-[#fff4f0] motion-safe:animate-hero-float ${position}`}
            >
              <Image
                src={`/images/hero/${name}.png`}
                alt=""
                fill
                priority={name === "center"}
                sizes="(max-width: 640px) 55vw, (max-width: 1440px) 32vw, 440px"
                className={
                  name === "right"
                    ? "object-cover -scale-x-100"
                    : "object-cover"
                }
              />
              {name === "center" && (
                <Link
                  href="/projects"
                  className="absolute inset-0 flex flex-col items-start justify-end bg-linear-to-b from-transparent from-50% to-[#100500df] p-[6%] text-white! focus-visible:outline-offset-[-5px]"
                >
                  <strong className="text-[length:clamp(16px,2.6cqw,32px)] font-semibold">
                    Orbit One ↗
                  </strong>
                  <small className="text-[length:clamp(11px,1.3cqw,16px)]">
                    Concept · Mobile design
                  </small>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
      <p className="m-0 max-w-[54ch] shrink-0 text-sm leading-[1.4] text-balance text-[#403733] sm:text-[length:clamp(15px,2.3svh,20px)] [@media(max-height:650px)]:text-sm!">
        {hero.description}
      </p>
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] sm:text-sm">
        <Link
          className="orbinex-button max-sm:min-h-10! max-sm:px-3.5! max-sm:py-2.5! max-sm:text-[13px]!"
          href="/contact"
        >
          {hero.primary} ↗
        </Link>
        <Link className="font-medium hover:text-brand-text" href="/services">
          {hero.secondary} →
        </Link>
      </div>
      <SocialLinks variant="hero" className="shrink-0" />
    </section>
  );
}
