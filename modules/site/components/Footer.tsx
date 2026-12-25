import { SocialLinks } from "@/components/shared/SocialLinks";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { servicesOverview } from "@/modules/services/data/services";
import { allProjects } from "@/modules/projects/data/projects";

import { pages, navigationLinks, office } from "../data/navigation";

const groups = [
  { title: "Explore", links: navigationLinks },
  {
    title: pages.services.label,
    links: servicesOverview.items.map(
      (s) => [s.title, `${pages.services.href}/${s.slug}`] as const,
    ),
  },
  {
    title: pages.projects.label,
    links: allProjects.items.map(
      (p) => [p.name, `${pages.projects.href}/${p.slug}`] as const,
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
      className="relative isolate overflow-hidden rounded-t-[2rem] border-t border-orange-100 bg-linear-to-b from-white via-[#fffaf8] to-[#ffe1d3] text-neutral-950 sm:rounded-t-[3rem] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-orange-700"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[linear-gradient(#eb420a0b_1px,transparent_1px),linear-gradient(90deg,#eb420a0b_1px,transparent_1px)] bg-size-[52px_52px] mask-t-from-20%"
      />
      <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:pt-16">
        <div className="grid grid-cols-[1fr_1.6fr] gap-x-5 gap-y-10 sm:grid-cols-[1fr_1.7fr_1fr] lg:grid-cols-[2fr_1fr_1.65fr_.8fr] lg:gap-10">
          <div className="col-span-full lg:col-span-1">
            <h2 className="text-4xl font-semibold tracking-[-.055em]">
              Let’s talk<span className="text-[#EB420A]">.</span>
            </h2>
            <address className="mt-4 text-sm text-stone-700 not-italic">
              {details.map(({ icon: Icon, text, href }) => (
                <a
                  key={href}
                  href={href}
                  className="flex min-h-10 w-fit items-center gap-3 hover:text-[#b42d00]"
                >
                  <Icon
                    aria-hidden
                    size={17}
                    className="shrink-0 text-[#D83803]"
                  />
                  <span className="wrap-anywhere">{text}</span>
                </a>
              ))}
            </address>
            <Link
              href={pages.contact.href}
              className="group mt-5 inline-flex items-center gap-1 rounded-full text-sm font-semibold"
            >
              <span className="rounded-full border border-[#d83803] px-5 py-3 text-[#bb3100] transition-colors group-hover:bg-[#d83803] group-hover:text-white">
                Start a project
              </span>
              <span className="grid size-[46px] place-items-center rounded-full bg-[#d83803] text-white">
                <ArrowUpRight
                  aria-hidden
                  size={20}
                  className="motion-safe:transition-transform group-hover:rotate-45"
                />
              </span>
            </Link>
            <SocialLinks variant="footer" className="mt-5" />
          </div>
          {groups.map(({ title, links }, i) => (
            <nav
              key={title}
              aria-label={`Footer ${title}`}
              className={i === 2 ? "col-span-full sm:col-span-1" : ""}
            >
              <h2 className="mb-4 text-base font-semibold">
                <span aria-hidden className="mr-2 text-[#eb420a]"></span>
                {title}
              </h2>
              <ul className={i === 2 ? "grid grid-cols-2 sm:block" : ""}>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex min-h-10 items-center py-1 text-sm text-stone-600 hover:text-[#b42d00] motion-safe:transition motion-safe:hover:translate-x-1"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <Link
          href={pages.home.href}
          aria-label="Orbinex IT home"
          className="my-10 block text-center text-[min(17vw,15rem)] leading-none font-bold tracking-[-.075em] whitespace-nowrap text-neutral-950 sm:my-14"
        >
          Orbin<span className="text-[#EB420A]">e</span>x{" "}
          <span className="text-[#EB420A]">IT</span>
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-orange-950/15 py-6 text-sm text-stone-700">
          <small className="text-xs sm:text-sm">
            © {new Date().getFullYear()} Orbinex IT. All rights reserved.
          </small>
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center gap-3 font-medium"
          >
            {contact?.back || "Back to top"}
            <ArrowUp
              aria-hidden
              className="size-10 rounded-full bg-white p-2.5 text-[#d83803] shadow-sm motion-safe:transition-transform group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
