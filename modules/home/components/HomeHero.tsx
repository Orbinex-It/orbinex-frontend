"use client";
import { useState, useRef, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { hero } from "../data/data";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const photos = ["center", "inner", "right", "outer", "far-right"] as const;
type Photo = (typeof photos)[number];
const slots = [
  "left-1/2 h-full w-[60%] sm:w-[40%] shadow-[0_14px_32px_#42110018]",
  "left-[27%] sm:left-[32%] h-[90%] w-[36%]",
  "left-[73%] sm:left-[68%] h-[90%] w-[36%]",
  "left-[16%] h-[83%] w-[32%]",
  "left-[84%] h-[83%] w-[32%]",
];
function Carousel() {
  const [order, setOrder] = useState<readonly Photo[]>(photos);
  const [drag, setDrag] = useState<{ name: Photo; dx: number } | null>(null);
  const gesture = useRef<{
    id: number;
    name: Photo;
    x: number;
    width: number;
  } | null>(null);
  const moved = useRef(false);
  function cycle(name: Photo) {
    setOrder((old) => {
      const rest = old.filter((photo) => photo !== name);
      if (old[0] !== name) rest.push(rest.shift()!);
      return [...rest, name];
    });
  }
  function start(e: PointerEvent<HTMLDivElement>, name: Photo) {
    if (e.button !== 0 || !e.isPrimary || gesture.current) return;
    moved.current = false;
    (e.target as Element).setPointerCapture(e.pointerId);
    gesture.current = {
      id: e.pointerId,
      name,
      x: e.clientX,
      width: e.currentTarget.clientWidth,
    };
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (Math.abs(dx) < 5 && !moved.current) return;
    moved.current = true;
    setDrag({ name: g.name, dx });
  }
  function end(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    setDrag(null);
    if (
      e.type === "pointerup" &&
      Math.abs(e.clientX - g.x) > Math.min(62, g.width * 0.18)
    ) {
      moved.current = true;
      cycle(g.name);
    }
  }
  return (
    <div
      role="group"
      aria-label="Project gallery. Swipe or use arrow keys to cycle images."
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          cycle(order[0]);
        }
      }}
      className="absolute inset-0 touch-pan-y select-none rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
    >
      {photos.map((name) => {
        const rank = order.indexOf(name);
        const top = rank === 0;
        const held = drag?.name === name;
        const dx = held ? drag.dx : 0;
        return (
          <div
            key={name}
            data-photo={name}
            data-rank={rank}
            onPointerDown={(e) => start(e, name)}
            onPointerMove={move}
            onPointerUp={end}
            onLostPointerCapture={end}
            onPointerCancel={end}
            onDragStart={(e) => e.preventDefault()}
            onClickCapture={(e) => {
              if (moved.current && e.detail) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
            style={{
              zIndex: held ? 10 : 5 - rank,
              transform: `translate(-50%,-50%) translateX(${dx}px) rotate(${Math.max(-10, Math.min(10, dx / 16))}deg)`,
            }}
            className={`absolute top-1/2 overflow-hidden rounded-[clamp(12px,2vw,28px)] bg-white ${slots[rank]} ${held ? "cursor-grabbing" : "cursor-grab motion-safe:transition-[left,width,height,transform,box-shadow] motion-safe:duration-500 motion-safe:ease-out"}`}
          >
            <Image
              src={hero.photos[name]}
              alt=""
              fill
              priority={name === "center"}
              draggable={false}
              sizes="(max-width:640px) 56vw, 32vw"
              className={`pointer-events-none object-cover motion-safe:transition-[opacity,filter] motion-safe:duration-500 ${rank >= 3 && !held ? "opacity-50 grayscale" : "opacity-100"} ${name === "right" && !top ? "-scale-x-100" : ""}`}
            />
            {top && (
              <Link
                draggable={false}
                href={hero.project.href}
                className="absolute inset-x-0 bottom-0 flex flex-col items-start bg-linear-to-b from-transparent to-[#100500df] p-[6%] pt-[18%] text-white! focus-visible:outline-offset-[-5px]"
              >
                <strong className="text-[length:clamp(16px,2.6cqw,32px)] font-semibold">
                  {hero.project.title} ↗
                </strong>
                <small className="text-[length:clamp(11px,1.3cqw,16px)]">
                  {hero.project.caption}
                </small>
              </Link>
            )}
          </div>
        );
      })}
      <span aria-live="polite" className="sr-only">
        Image {photos.indexOf(order[0]) + 1} of {photos.length}
      </span>
    </div>
  );
}
export function HomeHero(_props: { hero?: unknown }) {
  return (
    <section className="relative isolate flex h-[calc(100svh_-_var(--ox-header-height,84px))] min-h-min flex-col items-center justify-center gap-[clamp(9px,2svh,24px)] overflow-hidden bg-white px-4 py-[clamp(6px,2svh,28px)] text-center sm:h-[calc(100svh_-_var(--ox-header-height,104px))] [@media(max-height:650px)]:gap-2 [@media(max-height:650px)]:py-1.5">
      <div
        aria-hidden
        className="bg-[linear-gradient(#eb420a0a_1px,transparent_1px),linear-gradient(90deg,#eb420a0a_1px,transparent_1px)] bg-size-[52px_52px] [mask-image:radial-gradient(ellipse,black,transparent_78%)] pointer-events-none absolute inset-0 -z-10"
      />
      <h1 className="m-0 shrink-0 text-[length:min(14vw,8svh)] leading-none font-medium tracking-[-.065em] text-[#222] sm:text-[length:min(7.3vw,14svh,144px)]">
        {hero.title}{" "}
        <span className="bg-linear-to-r from-[#EB420A] to-[#D83803] bg-clip-text text-transparent">
          {hero.accent}
        </span>
      </h1>
      <div className="grid min-h-[134px] w-full basis-[60vw] grid-cols-[100%] place-items-center [container-type:size] sm:min-h-[150px] sm:basis-[min(40vw,43svh)] lg:basis-[47svh]">
        <div className="relative aspect-[1.6] w-[min(93%,calc(160cqh_-_22px))] [container-type:inline-size] sm:aspect-[2.6] sm:w-[min(95%,calc(260cqh_-_36px))] lg:w-[min(100%,64vw,1200px,calc(260cqh_-_36px))]">
          <Carousel />
        </div>
      </div>
      <p className="m-0 max-w-[54ch] shrink-0 text-sm leading-[1.4] text-balance text-[#403733] sm:text-[length:clamp(15px,2.3svh,20px)] [@media(max-height:650px)]:text-sm!">
        {hero.description}
      </p>
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] sm:text-sm">
        <Link
          href={hero.contact}
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D83803] px-4 py-3 font-semibold text-white! shadow-lg shadow-orange-600/20 hover:bg-[#B42D00] hover:text-white! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 motion-safe:transition-all motion-safe:hover:-translate-y-0.5 sm:px-6"
        >
          <span className="text-white!">{hero.primary}</span>
          <ArrowUpRight
            aria-hidden
            size={18}
            className="motion-safe:transition-transform group-hover:rotate-45"
          />
        </Link>
        <Link
          className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-stone-800 hover:text-[#bc3200]"
          href={hero.services}
        >
          {hero.secondary}
          <ArrowRight
            aria-hidden
            size={16}
            className="motion-safe:transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
      <SocialLinks variant="hero" className="shrink-0" />
    </section>
  );
}
