"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { pages, navigationLinks } from "../data/navigation";

export function Header() {
  const path = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath !== null && menuPath === path;
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setMenuPath(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    const wide = window.matchMedia("(min-width: 64rem)");
    const dismiss = () => setMenuPath(null);
    const outside = (e: Event) => {
      if (e.target instanceof Node && !bar.current?.contains(e.target))
        dismiss();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    wide.addEventListener("change", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      window.removeEventListener("scroll", update);
      wide.removeEventListener("change", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuPath(null);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  function current(href: string) {
    if (path === href) return "page" as const;
    if (href !== "/" && path?.startsWith(href + "/"))
      return "location" as const;
  }
  const active = "bg-[#D83803] text-white! shadow-sm hover:text-white!";
  function items(mobile: boolean) {
    return navigationLinks.map(([label, href]) => {
      if (!mobile && href === pages.contact.href) return null;
      const selected = current(href);
      return (
        <Link
          key={href}
          href={href}
          aria-current={selected}
          onClick={close}
          className={`flex items-center justify-between font-medium motion-safe:transition-colors ${mobile ? "min-h-12 rounded-2xl px-5" : "min-h-11 rounded-full px-5 text-sm xl:px-6"} ${selected ? active : "text-neutral-700 hover:bg-[#FFF0E9] hover:text-[#AD2A00]"}`}
        >
          {label}
          {mobile && <ArrowUpRight aria-hidden size={17} />}
        </Link>
      );
    });
  }
  return (
    <header
      ref={bar}
      id="top"
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-xl motion-safe:transition-shadow [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 ${scrolled || open ? "border-stone-100 shadow-[0_8px_28px_#42110010]" : "border-transparent"}`}
    >
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:min-h-[92px]">
        <Link
          href={pages.home.href}
          onClick={close}
          aria-label="Orbinex IT home"
          className="relative block h-10 w-[min(40vw,144px)] shrink-0 sm:h-12 sm:w-40 xl:w-44"
        >
          <Image
            src="/images/brand/orbinex-logo.svg"
            alt="Orbinex IT"
            fill
            unoptimized
            priority
            className="object-contain object-left"
          />
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden rounded-full bg-neutral-100 p-1 lg:flex"
        >
          {items(false)}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href={pages.contact.href}
            onClick={close}
            aria-current={current(pages.contact.href)}
            className="group hidden items-center gap-1 rounded-full sm:flex"
          >
            <span
              className={`rounded-full border border-[#D83803] px-5 py-3 text-sm font-semibold motion-safe:transition-colors group-hover:bg-[#D83803] group-hover:text-white! ${current(pages.contact.href) ? active : "text-[#BE3100]"}`}
            >
              {pages.contact.label}
            </span>
            <span className="grid size-[46px] place-items-center rounded-full bg-[#D83803] text-white!">
              <ArrowUpRight
                aria-hidden
                size={21}
                className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
              />
            </span>
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            ref={toggle}
            onClick={() => setMenuPath(open ? null : path)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-stone-200 bg-stone-50 text-neutral-900 aria-expanded:bg-[#D83803] aria-expanded:text-white! lg:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain rounded-b-3xl bg-white px-5 pt-2 pb-5 shadow-xl shadow-black/10 sm:px-8 lg:hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200"
      >
        <div className="grid gap-1">{items(true)}</div>
      </nav>
    </header>
  );
}
export default Header;
