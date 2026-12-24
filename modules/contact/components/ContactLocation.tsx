"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Phone, Map as MapIcon, X } from "lucide-react";
import { contact, officeLocation as data } from "../data/contact";

const query = encodeURIComponent(data.query);

export function ContactLocation() {
  const [loaded, setLoaded] = useState(false);
  return (
    <section
      aria-labelledby="location-heading"
      className="bg-linear-to-b from-[#FFF4F0] to-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pb-28">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="mr-2 text-[#D83803]"></span>
            {data.label}
          </p>
          <h2
            id="location-heading"
            className="mt-5 text-[clamp(2.25rem,4.4vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.06em]"
          >
            {data.title} <span className="text-[#EB420A]">{data.accent}</span>
          </h2>
          <address className="mt-6 flex items-center gap-2 font-semibold not-italic">
            <MapPin aria-hidden className="size-5 shrink-0 text-[#D83803]" />
            {contact.location}
          </address>
          <p className="mt-3 max-w-md leading-7 text-neutral-600">
            {data.note}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
            <a
              href={"tel:" + contact.phone.replace(/\s/g, "")}
              className="inline-flex items-center gap-2 rounded-full bg-[#D83803] px-5 py-4 text-white transition-colors hover:bg-[#AB2D00]"
            >
              <Phone aria-hidden size={16} />
              {data.call}
            </a>
            <a
              href={"https://www.google.com/maps/search/?api=1&query=" + query}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 hover:text-[#B42D00]"
            >
              {data.open}
              <ArrowUpRight
                aria-hidden
                size={17}
                className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
              />
            </a>
          </div>
        </div>
        <div className="relative isolate h-80 overflow-hidden rounded-[1.75rem] border border-orange-200 bg-[#FFF1E6] shadow-[0_18px_48px_-30px_#75200055] sm:h-96">
          {loaded ? (
            <iframe
              title={data.titleMap}
              src={`https://www.google.com/maps?q=${query}&z=${data.zoom}&output=embed`}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            <div aria-hidden className="absolute inset-0">
              <svg
                viewBox="0 0 650 400"
                preserveAspectRatio="xMidYMid slice"
                className="size-full"
              >
                <defs>
                  <pattern
                    id="ox-streets"
                    width="100"
                    height="66"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-18)"
                  >
                    <rect width="95" height="61" rx="6" fill="#F4E9DC" />
                    <path
                      d="M0 63H100M98 0V66M48 0V66"
                      stroke="white"
                      strokeWidth="5"
                    />
                  </pattern>
                </defs>
                <rect width="650" height="400" fill="url(#ox-streets)" />
                <path
                  d="M64 115L184 76L214 166L94 205ZM425 311L550 270L590 396L465 437Z"
                  fill="#CEE2CA"
                />
                <path
                  d="M595 -20Q495 80 570 170T624 450"
                  stroke="#B9DEEB"
                  strokeWidth="42"
                  fill="none"
                />
                <path
                  d="M-10 315L665 95M195 -30L356 460M400 -15L486 248L676 311M-20 98L329 -15"
                  stroke="white"
                  strokeWidth="17"
                  fill="none"
                />
                <path
                  d="M-10 315L325 206L450 165L391 -20"
                  stroke="#EB420A"
                  opacity=".55"
                  strokeDasharray="3 9"
                  strokeLinecap="round"
                  strokeWidth="4"
                  fill="none"
                />
              </svg>
              <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-stone-700">
                {data.caption}
              </span>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2">
                <div className="size-14 -translate-y-1/2 rounded-full border border-orange-500/40 bg-orange-500/20 ring-8 ring-orange-500/10" />
                <MapPin
                  className="absolute bottom-full left-1/2 size-16 -translate-x-1/2 fill-[#EB420A] text-white drop-shadow-lg motion-safe:animate-[bounce_1.5s_ease-in-out_2]"
                  strokeWidth={1.3}
                />
              </div>
            </div>
          )}
          <button
            type="button"
            aria-expanded={loaded}
            onClick={() => setLoaded((v) => !v)}
            className={`absolute z-10 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold shadow-lg transition-colors hover:text-[#D83803] ${loaded ? "top-3 left-1/2 -translate-x-1/2" : "bottom-7 left-1/2 w-max max-w-full -translate-x-1/2"}`}
          >
            {loaded ? (
              <X aria-hidden size={16} />
            ) : (
              <MapIcon aria-hidden size={18} className="text-[#D83803]" />
            )}
            {loaded ? data.close : data.load}
          </button>
        </div>
      </div>
    </section>
  );
}
