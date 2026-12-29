import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contact as c } from "../data/contact";

export function ContactHero() {
  const links = [
    { Icon: Mail, label: c.labels[0], text: c.email, url: "mailto:" + c.email },
    {
      Icon: Phone,
      label: c.labels[1],
      text: c.phone,
      url: "tel:" + c.phone.replace(/\s/g, ""),
    },
    {
      Icon: MapPin,
      label: c.labels[2],
      text: c.location,
      url:
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(c.location),
      external: true,
    },
  ];
  return (
    <section
      aria-labelledby="contact-title"
      className="min-w-0 text-[#201e1d] lg:pt-4 motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:starting:translate-y-3 motion-safe:starting:opacity-0"
    >
      <div className="group relative isolate">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[.16em] uppercase before:h-px before:w-9 before:bg-[#eb420a]">
          {c.label}
        </p>
        <svg
          aria-hidden="true"
          viewBox="0 0 200 120"
          className="pointer-events-none absolute top-0 right-0 w-[27%] max-w-36 overflow-visible"
        >
          <path
            d="M1 98 C45 112 105 78 76 61 C54 49 51 103 100 79 Q120 69 136 46"
            stroke="#eb420a"
            strokeOpacity=".65"
            strokeWidth="1.6"
            strokeDasharray="4 6"
            fill="none"
            strokeLinecap="round"
          />
          <g className="drop-shadow-[0_7px_6px_#eb420a33] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1">
            <path d="M102 26 188 3 157 78 139 44Z" fill="#eb420a" />
            <path d="M102 26 188 3 139 44Z" fill="#ff895e" />
            <path d="M139 44 188 3 130 37 126 61Z" fill="#a82c00" />
            <path d="M139 44 126 61 144 53Z" fill="#ffb598" />
            <path d="M139 44 188 3 157 78Z" fill="#f55019" />
          </g>
        </svg>
        <h1
          id="contact-title"
          className="mt-6 text-[clamp(2.15rem,10vw,4.5rem)] leading-[1.06] font-semibold tracking-[-.065em] lg:text-[clamp(2.9rem,4.4vw,4.1rem)]"
        >
          {c.title}
          <span className="block text-[#eb420a]">{c.accent}</span>
        </h1>
      </div>
      <p className="mt-5 max-w-[43ch] text-base leading-relaxed text-stone-600 sm:text-lg">
        {c.intro}
      </p>
      <address className="mt-7 grid max-w-lg gap-3 not-italic sm:mt-10">
        {links.map(({ Icon, label, text, url, external }) => (
          <a
            key={url}
            href={url}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="group flex min-w-0 items-center gap-3 rounded-[1.35rem] border border-[#ede5df] bg-white/90 p-3.5 shadow-[0_5px_18px_#42110005] hover:border-[#f6af98] hover:shadow-[0_10px_24px_#eb420a10] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c53705] motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 sm:gap-4 sm:p-5"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-[#ffd8c9] bg-linear-to-br from-[#fff9f5] to-[#ffe2d5] text-[#c73502] group-hover:from-[#f55019] group-hover:to-[#d83803] group-hover:text-white sm:size-13">
              <Icon size={22} strokeWidth={1.7} aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium text-stone-600 sm:text-sm">
                {label}
              </span>
              <span className="mt-1 block text-sm font-semibold tracking-tight text-stone-900 [overflow-wrap:anywhere] group-hover:text-[#b93000] sm:text-lg">
                {text}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="ml-auto size-5 shrink-0 text-stone-500 group-hover:text-[#d83803] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
            />
          </a>
        ))}
      </address>
    </section>
  );
}
