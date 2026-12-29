import { SocialLinks } from "@/components/shared/SocialLinks";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { servicesOverview } from "@/modules/services/data/services";

import { pages, navigationLinks, office } from "../data/navigation";

const groups = [
  {
    title: "Explore",
    links: navigationLinks.filter(([, href]) => href !== pages.projects.href),
  },
  {
    title: pages.services.label,
    links: servicesOverview.items.map(
      (s) => [s.title, `${pages.services.href}/${s.slug}`] as const,
    ),
  },
];

type Props = { contact?: { back?: string; email?: string } };

export function Footer({ contact }: Props) {
  const email = contact?.email?.trim() || office.email;
  const details = [
    { icon: Mail, text: email, href: `mailto:${email}` },
    { icon: Phone, text: office.phone, href: office.tel },
    {
      icon: MapPin,
      text: office.location,
      href: office.map,
    },
  ];
  return (
    <footer
      id="contact"
      className="isolate overflow-hidden rounded-t-[2rem] border-t border-[#f5ded4] bg-linear-to-b from-[#fff5ee] via-white to-[#fff1e8] text-[#211d1b] sm:rounded-t-[3rem] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#bf3200]"
    >
      <style>{`
@keyframes ox-footer-wave {
  0%,100% { transform:translateY(0) }
  38% { transform:translateY(-.145em) rotate(-3deg) }
  70% { transform:translateY(.028em) rotate(1deg) }
}
@media (prefers-reduced-motion:no-preference) {
  .ox-footer-home:is(:hover,:focus-visible) .ox-footer-word > span {
    animation: ox-footer-wave 620ms ease-in-out both;
  }
}
`}</style>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative isolate flex flex-col items-start justify-between gap-6 overflow-hidden border-b border-[#42110020] py-10 sm:flex-row sm:items-center sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-[-12%] -z-10 aspect-square w-[68%] -translate-y-1/2 bg-[radial-gradient(ellipse,#ffbc9380,transparent_68%)] sm:right-[3%] sm:w-[44%]"
          >
            {Array.from({ length: 22 }, (_, i) => (
              <span
                key={i}
                className="absolute inset-x-0 top-[32%] h-[36%] rounded-[100%] border border-[#eb420a]/20"
                style={{ transform: `rotate(${i * 3 - 52}deg)` }}
              />
            ))}
          </div>
          <h2 className="text-[clamp(2.35rem,5vw,4.75rem)] leading-[1.04] font-semibold tracking-[-.065em]">
            Have a project
            <br /> <span className="text-[#da3904]">in mind?</span>
          </h2>
          <Link
            href={pages.contact.href}
            className="group inline-flex items-center gap-4 rounded-full bg-[#cf3604] py-2 pr-2 pl-6 font-semibold text-white! shadow-lg shadow-orange-700/15 transition-colors hover:bg-[#ad2a00] sm:gap-7"
          >
            Start a project
            <span className="grid size-11 place-items-center rounded-full bg-white text-[#d83803]">
              <ArrowUpRight
                aria-hidden
                className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
              />
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-[1fr_1.45fr] gap-x-4 gap-y-8 pt-10 md:grid-cols-[1.55fr_.8fr_1.2fr] lg:grid-cols-[1.75fr_.85fr_1.1fr] lg:gap-8 lg:pt-14">
          <div className="col-span-full md:col-span-1">
            <h3 className="text-xs font-semibold tracking-[.15em] text-[#a3330e] uppercase">
              Get in touch
            </h3>
            <address className="mt-4 not-italic">
              {details.map(({ icon: Icon, text, href }) => (
                <a
                  key={href}
                  href={href}
                  className="flex min-h-10 w-fit items-center gap-3 text-sm font-medium hover:text-[#bc3200]! sm:text-base"
                >
                  <Icon
                    aria-hidden
                    size={17}
                    className="shrink-0 text-[#db3d07]"
                  />
                  <span className="[overflow-wrap:anywhere]">{text}</span>
                </a>
              ))}
            </address>
            <SocialLinks variant="footer" className="mt-5" />
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title}`}>
              <h3 className="mb-4 text-xs font-semibold tracking-[.15em] text-[#a3330e] uppercase">
                {title}
              </h3>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex min-h-10 items-center py-1 text-sm text-stone-700! hover:text-[#bf3200]! motion-safe:transition-all motion-safe:hover:translate-x-1 xl:text-[15px]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="relative my-8 [container-type:inline-size] sm:my-12">
          <Link
            href={pages.home.href}
            aria-label="Orbinex IT home"
            className="ox-footer-home block w-fit mx-auto text-center text-[length:20cqw] leading-none font-bold tracking-[-.085em] whitespace-nowrap text-[#211d1b]!"
          >
            <span aria-hidden="true" className="ox-footer-word inline-flex">
              {Array.from("OrbinexIT").map((letter, i) => (
                <span
                  key={i}
                  style={{ animationDelay: i * 76 + "ms" }}
                  className={
                    i >= 7
                      ? "bg-linear-to-br from-[#ff7942] to-[#d43500] bg-clip-text text-transparent " +
                        (i === 7 ? "ml-[.22em]" : "")
                      : i === 5
                        ? "text-[#eb420a]"
                        : ""
                  }
                >
                  {letter}
                </span>
              ))}
            </span>
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#42110024] py-5 text-sm text-stone-700">
          <small className="max-w-[60%] text-xs sm:text-sm">
            © {new Date().getFullYear()} Orbinex IT. All rights reserved.
          </small>
          <a
            href="#top"
            className="group inline-flex items-center gap-3 font-medium"
            aria-label={contact?.back || "Back to top"}
          >
            <span className="hidden sm:inline">
              {contact?.back || "Back to top"}
            </span>
            <ArrowUp
              aria-hidden
              className="size-11 rounded-full bg-white p-3 text-[#d83803] shadow-sm transition-colors group-hover:bg-[#d83803] group-hover:text-white"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
