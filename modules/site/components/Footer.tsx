import Link from "next/link";

import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

import { Container } from "@/components/layout/Container";
import type { SiteData } from "../types";

// Company Contact Information
const companyContact = {
  email: "orbinexit19@gmail.com",
  phone: "01613543559",
  phoneLink: "+8801613543559",
  location: "Mirpur-6, Dhaka, Bangladesh",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Mirpur-6%2C+Dhaka%2C+Bangladesh",
};

// Footer Navigation
const footerLinks = [
  {
    label: "Home",
    href: "/#top",
  },
  {
    label: "Services",
    href: "/#services",
  },
  {
    label: "Our Process",
    href: "/#process",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

// Floating Technology Badges
const floatingBadges = [
  {
    title: "UI/UX Design",
    rotation: "18deg",
    position: "2%",
    bottom: "10%",
    delay: "0s",
  },
  {
    title: "AI Development",
    rotation: "-14deg",
    position: "18%",
    bottom: "0%",
    delay: "-1s",
  },
  {
    title: "Web Development",
    rotation: "12deg",
    position: "36%",
    bottom: "20%",
    delay: "-2s",
  },
  {
    title: "WordPress",
    rotation: "-12deg",
    position: "56%",
    bottom: "2%",
    delay: "-3s",
  },
  {
    title: "Shopify",
    rotation: "24deg",
    position: "70%",
    bottom: "24%",
    delay: "-4s",
  },
  {
    title: "App Development",
    rotation: "-15deg",
    position: "83%",
    bottom: "35%",
    delay: "-5s",
  },
];

export function Footer({ contact }: Pick<SiteData, "contact">) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="
        relative isolate overflow-hidden
        scroll-mt-20
        rounded-t-[28px]
        border-t border-brand-500/15
        bg-[#FFF4F0]
        text-foreground
        transition-colors duration-300
        sm:rounded-t-[40px]
        dark:bg-[#0F0400]
      "
    >
      {/* =========================
          BACKGROUND EFFECTS
      ========================== */}

      {/* Left Orange Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-[18%] top-[12%]
          -z-10
          h-[70%] w-[55%]
          rounded-full
          bg-brand-300/35
          blur-[120px]
          dark:bg-brand-500/25
        "
      />

      {/* Right Orange Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-[15%] -top-[20%]
          -z-10
          h-[80%] w-[55%]
          rounded-full
          bg-brand-400/25
          blur-[150px]
          dark:bg-brand-500/30
        "
      />

      {/* Center Ambient Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-[20%]
          -z-10
          h-[40%] w-[70%]
          -translate-x-1/2
          rounded-full
          bg-brand-200/20
          blur-[120px]
          dark:bg-brand-800/20
        "
      />

      <Container className="max-w-7xl">
        {/* =========================
            FOOTER CONTACT INFORMATION
        ========================== */}

        <div
          className="
            grid grid-cols-1
            gap-8
            pt-16
            sm:grid-cols-2
            sm:pt-20
            lg:grid-cols-[0.8fr_1.3fr_1fr_1.4fr]
            lg:gap-0
            lg:pt-28
          "
        >
          {/* Contact Icons */}
          <div className="flex items-start gap-3 lg:pr-6">
            {/* Email */}
            <a
              href={`mailto:${companyContact.email}`}
              aria-label="Email Orbinex IT"
              className="footer-social-icon"
            >
              <Mail size={20} strokeWidth={1.8} />
            </a>

            {/* Phone */}
            <a
              href={`tel:${companyContact.phoneLink}`}
              aria-label="Call Orbinex IT"
              className="footer-social-icon"
            >
              <Phone size={20} strokeWidth={1.8} />
            </a>

            {/* Location */}
            <a
              href={companyContact.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Orbinex IT location"
              className="footer-social-icon"
            >
              <MapPin size={20} strokeWidth={1.8} />
            </a>
          </div>

          {/* Email Address */}
          <div
            className="
              min-w-0
              lg:border-r lg:border-brand-500/20
              lg:px-5
              xl:px-8
            "
          >
            <p
              className="
                mb-3 text-sm
                text-muted-foreground
              "
            >
              Email
            </p>

            <a
              href={`mailto:${companyContact.email}`}
              className="
                break-all text-base
                font-medium
                text-foreground
                transition-colors duration-300
                hover:text-brand-text
                xl:text-lg
              "
            >
              {companyContact.email}
            </a>
          </div>

          {/* Phone Number */}
          <div
            className="
              min-w-0
              lg:border-r lg:border-brand-500/20
              lg:px-5
              xl:px-8
            "
          >
            <p
              className="
                mb-3 text-sm
                text-muted-foreground
              "
            >
              Phone number
            </p>

            <a
              href={`tel:${companyContact.phoneLink}`}
              className="
                text-base font-medium
                text-foreground
                transition-colors duration-300
                hover:text-brand-text
                xl:text-lg
              "
            >
              {companyContact.phone}
            </a>
          </div>

          {/* Company Location */}
          <div className="min-w-0 lg:pl-5 xl:pl-8">
            <p
              className="
                mb-3 text-sm
                text-muted-foreground
              "
            >
              Location
            </p>

            <a
              href={companyContact.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-base leading-relaxed
                font-medium
                text-foreground
                transition-colors duration-300
                hover:text-brand-text
                xl:text-lg
              "
            >
              {companyContact.location}
            </a>
          </div>
        </div>

        {/* =========================
            GLASS COPYRIGHT BAR
        ========================== */}

        <div
          className="
            mt-12 flex flex-col
            items-center justify-between
            gap-5
            rounded-2xl
            border border-white/70
            bg-white/50
            px-5 py-6
            shadow-[0_8px_32px_rgba(66,17,0,0.04)]
            backdrop-blur-xl
            sm:flex-row
            sm:px-8
            sm:py-7
            lg:mt-16
            lg:rounded-3xl
            lg:px-10
            dark:border-white/10
            dark:bg-white/[0.065]
            dark:shadow-none
          "
        >
          {/* Back To Top */}
          <a
            href="#top"
            className="
              group inline-flex
              items-center gap-4
              text-sm font-medium
              text-foreground
              transition-colors duration-300
              hover:text-brand-text
              sm:text-base
            "
          >
            {contact.back}

            <span
              className="
                flex size-10
                items-center justify-center
                rounded-full
                border border-brand-500/20
                bg-brand-500/10
                text-brand-text
                transition-all duration-300
                group-hover:border-brand-500
                group-hover:bg-brand-500
                group-hover:text-brand-950
                group-hover:shadow-lg
                group-hover:shadow-brand-500/20
              "
            >
              <ArrowUp
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:-translate-y-1
                "
              />
            </span>
          </a>

          {/* Copyright */}
          <p
            className="
              text-center
              text-xs leading-relaxed
              text-muted-foreground
              sm:text-right sm:text-sm
            "
          >
            © {currentYear} Orbinex IT. All rights reserved.
          </p>
        </div>

        {/* =========================
            FOOTER NAVIGATION
        ========================== */}

        <div
          className="
            mt-6 flex flex-col
            items-center justify-between
            gap-5
            px-2
            sm:mt-7 sm:px-6
            lg:flex-row lg:px-10
          "
        >
          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="
              flex flex-wrap
              items-center justify-center
              gap-x-7 gap-y-4
              sm:gap-x-9
            "
          >
            {footerLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="
                  group relative
                  text-sm font-medium
                  text-muted-foreground
                  transition-colors duration-300
                  hover:text-brand-text
                "
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className="
                    absolute -bottom-1
                    left-0 h-px w-full
                    origin-left scale-x-0
                    bg-brand-500
                    transition-transform duration-300
                    group-hover:scale-x-100
                  "
                />
              </Link>
            ))}
          </nav>

          {/* Contact Links */}
          <div
            className="
              flex flex-wrap
              items-center justify-center
              gap-x-7 gap-y-4
            "
          >
            <a
              href={`mailto:${companyContact.email}`}
              className="
                text-sm text-muted-foreground
                transition-colors duration-300
                hover:text-brand-text
              "
            >
              Email Us
            </a>

            <a
              href={`tel:${companyContact.phoneLink}`}
              className="
                text-sm text-muted-foreground
                transition-colors duration-300
                hover:text-brand-text
              "
            >
              Call Us
            </a>

            <a
              href={companyContact.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-sm text-muted-foreground
                transition-colors duration-300
                hover:text-brand-text
              "
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* =========================
            LARGE BRAND SECTION
        ========================== */}

        <div className="footer-brand-area relative mt-12 lg:mt-16">
          {/* Desktop Floating Badges */}
          <div
            aria-hidden="true"
            className="
              relative z-10
              hidden h-32
              lg:block
            "
          >
            {floatingBadges.map((badge) => (
              <div
                key={badge.title}
                className="absolute"
                style={{
                  left: badge.position,
                  bottom: badge.bottom,
                  transform: `rotate(${badge.rotation})`,
                }}
              >
                <div
                  className="footer-floating-badge"
                  style={{
                    animationDelay: badge.delay,
                  }}
                >
                  {badge.title}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile & Tablet Badges */}
          <div
            aria-hidden="true"
            className="
              mb-7 flex flex-wrap
              items-center justify-center
              gap-3
              lg:hidden
            "
          >
            {floatingBadges.map((badge, index) => (
              <div
                key={badge.title}
                className="
                  rounded-full
                  border border-brand-500/15
                  bg-white/60
                  px-4 py-2
                  text-xs font-medium
                  text-foreground
                  shadow-sm backdrop-blur-lg
                  sm:px-5 sm:py-3 sm:text-sm
                  dark:border-white/10
                  dark:bg-white/10
                "
                style={{
                  transform: index % 2 === 0 ? "rotate(-5deg)" : "rotate(5deg)",
                }}
              >
                {badge.title}
              </div>
            ))}
          </div>

          {/* Huge Brand Typography */}
          <Link
            href="/#top"
            aria-label="Orbinex IT home"
            className="
              group relative block
              w-full text-center
              lg:-mt-5
            "
          >
            <h2 className="footer-brand-title">
              <span className="footer-brand-gradient">ORBIN</span>

              <span className="footer-brand-highlight">E</span>

              <span className="footer-brand-gradient">X IT</span>
            </h2>
          </Link>
        </div>
      </Container>

      {/* =========================
          FOOTER CUSTOM STYLES
      ========================== */}

      <style>
        {`
          /* Contact Icon Buttons */

          .footer-social-icon {
            display: flex;

            width: 48px;
            height: 48px;

            flex-shrink: 0;
            align-items: center;
            justify-content: center;

            border-radius: 50%;

            color: var(--foreground);

            background: rgba(255, 255, 255, 0.55);

            border: 1px solid rgba(235, 66, 10, 0.15);

            backdrop-filter: blur(15px);

            transition:
              transform 0.3s ease,
              color 0.3s ease,
              border-color 0.3s ease,
              background-color 0.3s ease,
              box-shadow 0.3s ease;
          }

          .dark .footer-social-icon {
            background: rgba(255, 255, 255, 0.08);

            border-color: rgba(255, 255, 255, 0.12);
          }

          .footer-social-icon:hover {
            transform: translateY(-5px);

            color: #0f0400;

            background: #eb420a;

            border-color: #eb420a;

            box-shadow:
              0 8px 25px rgba(235, 66, 10, 0.3);
          }

          /* Brand Area */

          .footer-brand-area {
            container-type: inline-size;
          }

          /* Large Brand Typography */

          .footer-brand-title {
            display: flex;

            align-items: center;
            justify-content: center;

            width: 100%;

            margin: 0;

            font-size: 16.5cqw;

            line-height: 1.05;

            font-weight: 900;

            letter-spacing: -0.075em;

            white-space: pre;

            padding-right: 0.075em;

            padding-bottom: 0.05em;

            user-select: none;
          }

          /* Light Theme Brand Text */

          .footer-brand-gradient {
            background: linear-gradient(
              180deg,
              #0f0400 10%,
              #421100 50%,
              #b68b7c 100%
            );

            background-clip: text;
            -webkit-background-clip: text;

            color: transparent;
          }

          /* Dark Theme Brand Text */

          .dark .footer-brand-gradient {
            background: linear-gradient(
              180deg,
              #ffffff 12%,
              #fff4f0 30%,
              #a8958e 68%,
              #554641 100%
            );

            background-clip: text;
            -webkit-background-clip: text;

            color: transparent;
          }

          /* Orange Highlight Letter */

          .footer-brand-highlight {
            color: #eb420a;

            transition:
              color 0.4s ease,
              text-shadow 0.4s ease;
          }

          .dark .footer-brand-highlight {
            color: #f55019;
          }

          .footer-brand-title:hover
          .footer-brand-highlight {
            text-shadow:
              0 0 35px rgba(235, 66, 10, 0.4);
          }

          /* Floating Technology Badges */

          .footer-floating-badge {
            display: inline-flex;

            align-items: center;
            justify-content: center;

            white-space: nowrap;

            padding: 1.2cqw 1.8cqw;

            border-radius: 9999px;

            font-size: 1.35cqw;

            font-weight: 500;

            color: var(--foreground);

            background: rgba(255, 255, 255, 0.55);

            border: 1px solid rgba(235, 66, 10, 0.16);

            box-shadow:
              0 8px 25px rgba(66, 17, 0, 0.06),
              inset 0 1px 2px rgba(255, 255, 255, 0.4);

            backdrop-filter: blur(18px);

            animation:
              footerBadgeFloat 6s ease-in-out infinite;

            transition:
              background-color 0.3s ease,
              border-color 0.3s ease,
              color 0.3s ease;
          }

          /* Dark Theme Floating Badges */

          .dark .footer-floating-badge {
            background: rgba(255, 255, 255, 0.08);

            border-color: rgba(255, 255, 255, 0.12);

            box-shadow:
              0 8px 25px rgba(0, 0, 0, 0.12),
              inset 0 1px 2px rgba(255, 255, 255, 0.08);
          }

          /* Badge Hover */

          .footer-floating-badge:hover {
            animation-play-state: paused;

            color: #0f0400;

            background: #eb420a;

            border-color: #eb420a;
          }

          /* Floating Animation */

          @keyframes footerBadgeFloat {
            0%, 100% {
              transform: translateY(0);
            }

            50% {
              transform: translateY(-12px);
            }
          }

          /* Mobile Optimization */

          @media (max-width: 640px) {
            .footer-social-icon {
              width: 44px;
              height: 44px;
            }

            .footer-brand-title {
              font-size: 16cqw;
              padding-bottom: 0.15em;
            }
          }

          /* Accessibility */

          @media (prefers-reduced-motion: reduce) {
            .footer-floating-badge {
              animation: none;
            }

            .footer-social-icon {
              transition: none;
            }

            .footer-social-icon:hover {
              transform: none;
            }
          }
        `}
      </style>
    </footer>
  );
}
