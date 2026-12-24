import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contact as c } from "../data/contact";

export function ContactHero() {
  const links = [
    { Icon: Mail, text: c.email, url: "mailto:" + c.email },
    { Icon: Phone, text: c.phone, url: "tel:" + c.phone.replace(/\s/g, "") },
    {
      Icon: MapPin,
      text: c.location,
      url:
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(c.location),
    },
  ];
  return (
    <section className="min-w-0 motion-safe:transition-[opacity,translate] motion-safe:duration-700 lg:pt-6 motion-safe:starting:translate-y-4 motion-safe:starting:opacity-0">
      <p className="text-xs font-semibold uppercase tracking-[0.16em]">
        <span aria-hidden className="mr-2 text-[#D83803]"></span>
        {c.label}
      </p>
      <h1 className="mt-5 text-[clamp(2.3rem,8vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.065em] lg:text-[clamp(3rem,4.7vw,4.25rem)]">
        {c.title} <span className="block text-[#EB420A]">{c.accent}</span>
      </h1>
      <p className="mt-5 max-w-md leading-7 text-neutral-600 sm:text-lg">
        {c.intro}
      </p>
      <address className="mt-7 max-w-md divide-y divide-orange-100 not-italic">
        {links.map(({ Icon, text, url }, i) => (
          <a
            key={url}
            href={url}
            className="group flex items-center gap-3 py-4 focus-visible:outline-offset-4 sm:gap-4"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#FFE6DA] text-[#BC3100] transition-colors group-hover:bg-[#D83803] group-hover:text-white">
              <Icon aria-hidden size={19} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-neutral-600">
                {c.labels[i]}
              </span>
              <span className="text-sm font-semibold [overflow-wrap:anywhere] group-hover:text-[#B42D00] sm:text-base">
                {text}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="ml-auto size-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:rotate-45"
            />
          </a>
        ))}
      </address>
    </section>
  );
}
