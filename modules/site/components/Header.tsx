"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useEffect, useRef, useState } from "react";

import { ArrowUpRight, Menu, X } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { navigationLinks } from "../data/navigation";

export function Header() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Main Navigation
  const mainNavigation = navigationLinks.filter(
    ([, href]) => href !== "/contact",
  );

  // Active Page Detection
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Navbar Scroll Shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close Mobile Menu on Outside Click
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isMenuOpen]);

  // Close Mobile Menu on Desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 64rem)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
      className={`
        sticky top-0 z-50
        w-full
        border-b
        transition-all duration-300
        motion-reduce:transition-none
        ${
          isScrolled || isMenuOpen
            ? "border-brand-500/10 bg-white/95 shadow-[0_8px_35px_rgba(66,17,0,0.09)] backdrop-blur-xl"
            : "border-transparent bg-white"
        }
      `}
    >
      <Container
        className={`
          flex max-w-7xl
          items-center justify-between
          gap-3
          transition-all duration-300
          motion-reduce:transition-none
          ${isScrolled ? "h-16 lg:h-[76px]" : "h-[74px] lg:h-[100px]"}
        `}
      >
        {/* =========================
            COMPANY LOGO
        ========================== */}

        <Link
          href="/"
          aria-label="Orbinex IT Home"
          onClick={closeMenu}
          className="
            group flex shrink-0
            items-center
            whitespace-nowrap
            rounded-lg
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-brand-500
          "
        >
          <span
            className="
              text-[26px]
              leading-none
              font-semibold
              tracking-[-0.055em]
              text-[#171717]
              sm:text-[30px]
              xl:text-[34px]
            "
          >
            Orbin
            <span
              className="
                text-brand-500
                transition-colors duration-300
                group-hover:text-brand-600
              "
            >
              e
            </span>
            x
          </span>

          <span
            className="
              ml-1.5
              text-[26px]
              leading-none
              font-semibold
              tracking-[-0.055em]
              text-brand-500
              sm:text-[30px]
              xl:text-[34px]
            "
          >
            IT
          </span>
        </Link>

        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}

        <nav
          aria-label="Main navigation"
          className="
            hidden items-center
            rounded-full
            bg-[#F6F6F6]
            lg:flex
          "
        >
          {mainNavigation.map(([label, href]) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`
                  relative flex
                  h-[48px]
                  items-center justify-center
                  whitespace-nowrap
                  rounded-full
                  px-4
                  text-sm font-medium
                  transition-all duration-300
                  xl:h-[52px]
                  xl:px-6
                  xl:text-[15px]
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-brand-500
                  ${
                    active
                      ? "bg-brand-500 text-brand-950 shadow-[0_4px_14px_rgba(235,66,10,0.18)]"
                      : "text-[#383838] hover:bg-brand-500/10 hover:text-brand-text"
                  }
                `}
              >
                <span className="relative z-10">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* =========================
            RIGHT SIDE ACTIONS
        ========================== */}

        <div className="flex shrink-0 items-center gap-3">
          {/* Contact Us Button */}
          <Link
            href="/contact"
            onClick={closeMenu}
            aria-current={isActive("/contact") ? "page" : undefined}
            className="
              group hidden
              items-center gap-1
              rounded-full
              sm:inline-flex
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-brand-500
            "
          >
            {/* Outline Pill Button */}
            <span
              className={`
                flex h-[48px]
                items-center justify-center
                whitespace-nowrap
                rounded-full
                border border-brand-500
                px-6
                text-sm font-medium
                transition-all duration-300
                xl:h-[52px]
                xl:px-8
                xl:text-[15px]
                ${
                  isActive("/contact")
                    ? "bg-brand-500 text-brand-950"
                    : "bg-transparent text-brand-text group-hover:bg-brand-500 group-hover:text-brand-950"
                }
              `}
            >
              Contact Us
            </span>

            {/* Circular Arrow Button */}
            <span
              className="
                flex size-[48px]
                shrink-0 items-center
                justify-center
                rounded-full
                bg-brand-500
                text-white
                transition-all duration-300
                group-hover:bg-brand-600
                group-hover:shadow-lg
                group-hover:shadow-brand-500/25
                xl:size-[52px]
              "
            >
              <ArrowUpRight
                size={23}
                strokeWidth={1.6}
                aria-hidden="true"
                className="
                  transition-transform
                  duration-300
                  motion-safe:group-hover:rotate-45
                "
              />
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`
              flex size-11
              shrink-0 items-center
              justify-center
              rounded-full
              border
              transition-all duration-300
              lg:hidden
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-brand-500
              ${
                isMenuOpen
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-brand-500/20 bg-brand-50 text-brand-text hover:bg-brand-500/15"
              }
            `}
          >
            {isMenuOpen ? (
              <X size={23} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu size={23} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* =========================
          MOBILE NAVIGATION
      ========================== */}

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="
            navbar-mobile-menu
            absolute inset-x-0
            top-full
            max-h-[calc(100dvh-80px)]
            overflow-y-auto
            border-t border-brand-500/10
            bg-white
            shadow-[0_20px_40px_rgba(66,17,0,0.10)]
            lg:hidden
          "
        >
          <Container className="max-w-7xl py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {mainNavigation.map(([label, href], index) => {
                const active = isActive(href);

                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`
                        group flex
                        items-center justify-between
                        rounded-2xl
                        px-5 py-4
                        text-base font-medium
                        transition-all duration-300
                        ${
                          active
                            ? "bg-brand-500 text-brand-950"
                            : "bg-[#F8F8F8] text-[#252525] hover:bg-brand-50 hover:text-brand-text"
                        }
                      `}
                  >
                    <div className="flex items-center gap-4">
                      {/* Menu Number */}
                      <span
                        aria-hidden="true"
                        className={`
                            font-mono text-xs
                            ${active ? "text-brand-950" : "text-brand-text"}
                          `}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span>{label}</span>
                    </div>

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="
                          transition-transform
                          duration-300
                          motion-safe:group-hover:translate-x-1
                          motion-safe:group-hover:-translate-y-1
                        "
                    />
                  </Link>
                );
              })}

              {/* Mobile Contact Button */}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="
                  group mt-3
                  flex items-center
                  gap-1 rounded-full
                  sm:hidden
                "
              >
                <span
                  className="
                    flex h-13 flex-1
                    items-center justify-center
                    rounded-full
                    border border-brand-500
                    text-base font-semibold
                    text-brand-text
                    transition-all duration-300
                    group-hover:bg-brand-500
                    group-hover:text-brand-950
                  "
                >
                  Contact Us
                </span>

                <span
                  className="
                    flex size-13
                    shrink-0 items-center
                    justify-center
                    rounded-full
                    bg-brand-500 text-white
                  "
                >
                  <ArrowUpRight
                    size={23}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </nav>
          </Container>
        </div>
      )}

      {/* Mobile Menu Animation */}
      <style>
        {`
          .navbar-mobile-menu {
            animation: navbarSlideDown 0.3s ease-out;
          }

          @keyframes navbarSlideDown {
            from {
              opacity: 0;
              transform: translateY(-12px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .navbar-mobile-menu {
              animation: none;
            }
          }
        `}
      </style>
    </header>
  );
}
