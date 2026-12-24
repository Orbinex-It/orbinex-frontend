"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Quote, Star } from "lucide-react";
import { servicesTestimonials as data } from "../data/services";

const demo = data.reviews.length === 0;
const slides =
  demo && process.env.NODE_ENV === "development" ? data.samples : data.reviews;
const total = slides.length;
const control =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-[#F6AF98] bg-white text-[#B42D00] transition-colors hover:bg-orange-50 focus-visible:outline-offset-2";

export function ServicesTestimonials() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const start = useRef<number | null>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!playing || hover || total < 2) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % total),
      data.interval,
    );
    return () => window.clearInterval(timer);
  }, [playing, hover]);
  const review = slides[index];
  if (!review) return null;
  function select(i: number) {
    setPlaying(false);
    setIndex((i + total) % total);
  }
  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-7xl bg-white px-5 py-16 text-neutral-950 sm:px-8 lg:py-24"
    >
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.label}
          </p>
          <h2
            id="reviews-heading"
            className="mt-4 text-[clamp(2.25rem,4.4vw,3.8rem)] leading-[1.08] font-semibold tracking-[-0.06em]"
          >
            {data.title} <span className="text-[#EB420A]">{data.accent}</span>
          </h2>
        </div>
        {demo && (
          <span className="rounded-full bg-[#FFF4F0] px-3 py-2 text-xs text-[#9A2A04]">
            {data.demo}
          </span>
        )}
      </div>
      <div className="overflow-hidden rounded-[2rem] border border-orange-100 bg-linear-to-br from-white to-[#FFF4F0] p-3 sm:p-6">
        <div className="grid gap-5 md:grid-cols-[2fr_3fr] lg:gap-10">
          <div className="relative isolate grid min-h-56 place-items-end overflow-hidden rounded-3xl bg-linear-to-br from-[#FFE5D6] via-[#F69C7E] to-[#EB420A] md:min-h-96">
            {[58, 76, 94].map((w) => (
              <span
                key={w}
                aria-hidden
                style={{ width: w + "%" }}
                className="absolute top-[46%] left-1/2 -z-10 aspect-square -translate-1/2 rounded-full border border-white/50"
              />
            ))}
            <Image
              key={review.image}
              src={review.image}
              alt=""
              width={600}
              height={650}
              className="absolute inset-0 size-full object-contain object-bottom motion-safe:transition motion-safe:duration-700 motion-safe:starting:scale-95 motion-safe:starting:opacity-0"
            />
            <Quote
              aria-hidden
              className="absolute top-4 left-4 size-11 rounded-full bg-white p-3 text-[#D83803]"
              fill="currentColor"
            />
          </div>
          <div className="flex min-w-0 flex-col justify-center px-2 pb-2 sm:p-5 lg:pr-10">
            <div
              aria-live={playing ? "off" : "polite"}
              aria-atomic="true"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onTouchStart={(e) => {
                start.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (start.current === null) return;
                const dx = e.changedTouches[0].clientX - start.current;
                start.current = null;
                if (Math.abs(dx) > 50) select(index + (dx < 0 ? 1 : -1));
              }}
            >
              <figure
                key={index}
                className="motion-safe:transition-[translate,opacity] motion-safe:duration-500 motion-safe:starting:translate-x-5 motion-safe:starting:opacity-0"
              >
                <div
                  role="img"
                  aria-label={review.rating + " " + data.stars}
                  className="flex gap-1"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      aria-hidden
                      key={n}
                      size={20}
                      className={
                        n <= review.rating
                          ? "fill-[#EB420A] text-[#EB420A]"
                          : "text-stone-400"
                      }
                    />
                  ))}
                </div>
                <blockquote className="my-6 text-[clamp(1.18rem,2vw,1.8rem)] leading-snug font-medium tracking-[-0.03em]">
                  “{review.quote}”
                </blockquote>
                <figcaption>
                  <p className="text-lg font-semibold">{review.name}</p>
                  <p className="text-sm text-neutral-600">
                    {review.role} · {review.company}
                  </p>
                </figcaption>
              </figure>
            </div>
            {total > 1 && (
              <div
                className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-orange-200 pt-4"
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") select(index - 1);
                  if (e.key === "ArrowRight") select(index + 1);
                }}
              >
                <div className="flex flex-wrap">
                  {slides.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      aria-label={data.jump + " " + (i + 1)}
                      aria-pressed={index === i}
                      onClick={() => select(i)}
                      className="grid h-11 min-w-6 cursor-pointer place-items-center"
                    >
                      <span
                        className={`h-2 rounded-full motion-safe:transition-all ${index === i ? "w-7 bg-[#EB420A]" : "w-2 bg-orange-200"}`}
                      />
                    </button>
                  ))}
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    className={control}
                    aria-label={playing ? data.pause : data.play}
                    onClick={() => setPlaying(!playing)}
                  >
                    {playing ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  <button
                    type="button"
                    className={control}
                    aria-label={data.previous}
                    onClick={() => select(index - 1)}
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#D83803] text-white hover:bg-[#B42D00]"
                    aria-label={data.next}
                    onClick={() => select(index + 1)}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
