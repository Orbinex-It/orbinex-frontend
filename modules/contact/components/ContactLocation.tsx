import { ArrowUpRight, MapPin, Phone, Navigation } from "lucide-react";
import { contact, officeLocation as data } from "../data/contact";

export function ContactLocation() {
  const query = encodeURIComponent(data.query);
  const maps = "https://www.google.com/maps/search/?api=1&query=" + query;
  return (
    <section
      id="office-location"
      aria-labelledby="location-heading"
      className="scroll-mt-28 bg-linear-to-b from-[#fff4f0] to-white pb-16 text-[#201e1d] lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative isolate grid overflow-hidden rounded-[1.75rem] border border-[#f4dfd6] bg-white p-2.5 shadow-[0_24px_70px_-38px_#75200033] sm:p-4 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative isolate overflow-hidden px-3 py-6 sm:px-7 sm:py-9 lg:py-12 lg:pr-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 -left-32 -z-10 size-80 rounded-full bg-[#fff4f0] blur-3xl"
            />
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[.16em] uppercase before:h-px before:w-9 before:bg-[#eb420a]">
              {data.label}
            </p>
            <h2
              id="location-heading"
              className="mt-5 text-[clamp(2.1rem,4.1vw,3.8rem)] leading-[1.06] font-semibold tracking-[-.065em] text-balance"
            >
              {data.title} <span className="text-[#eb420a]">{data.accent}</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-stone-600 sm:text-base">
              {data.note}
            </p>
            <div className="my-6 flex items-center gap-3 border-y border-stone-100 py-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[#ffdacb] bg-linear-to-br from-[#fff9f5] to-[#ffe4d8] text-[#cf3805]">
                <MapPin aria-hidden size={21} />
              </span>
              <address className="text-base font-semibold tracking-tight not-italic sm:text-lg">
                {contact.location}
              </address>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={maps}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#d83803] px-5 text-sm font-semibold text-white! hover:bg-[#ae2e00] focus-visible:outline-offset-4 motion-safe:transition-colors max-sm:w-full"
              >
                {data.open}
                <ArrowUpRight
                  size={18}
                  aria-hidden
                  className="motion-safe:transition-transform group-hover:rotate-45"
                />
              </a>
              <a
                href={"tel:" + contact.phone.replace(/[^+\d]/g, "")}
                title={contact.phone}
                className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold hover:text-[#b93000] focus-visible:outline-offset-4 max-sm:w-full"
              >
                <Phone aria-hidden size={16} className="text-[#d83803]" />
                {data.call}
              </a>
            </div>
          </div>
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-stone-200 bg-stone-50">
            <iframe
              className="block h-72 w-full flex-1 basis-72 border-0 sm:basis-96 lg:basis-80"
              title={data.titleMap}
              src={`https://www.google.com/maps?q=${query}&z=${data.zoom}&output=embed`}
              loading="eager"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <a
              href={
                "https://www.google.com/maps/dir/?api=1&destination=" + query
              }
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-14 items-center gap-3 bg-white px-5 text-sm font-semibold text-[#b93000]! hover:bg-[#fff4f0] focus-visible:outline-offset-[-4px]"
            >
              <Navigation aria-hidden size={17} />
              Get directions
              <ArrowUpRight
                aria-hidden
                size={18}
                className="ml-auto motion-safe:transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
