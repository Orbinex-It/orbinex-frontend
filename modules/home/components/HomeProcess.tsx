import {
  Search,
  CodeXml,
  Rocket,
  Lightbulb,
  Layers,
  ShieldCheck,
} from "lucide-react";

import { Container } from "@/components/layout/Container";
import type { HomeData } from "../types";

// Process Icons
const processIcons = [Search, CodeXml, Rocket, Lightbulb, Layers, ShieldCheck];

export function HomeProcess({ process }: Pick<HomeData, "process">) {
  return (
    <section
      id="process"
      className="
        relative isolate overflow-hidden
        scroll-mt-20
        bg-section text-foreground
        py-16 sm:py-20 lg:py-28
        transition-colors duration-300
      "
    >
      {/* =========================
          BACKGROUND EFFECTS
      ========================== */}

      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="
          orbinex-grid
          pointer-events-none
          absolute inset-0 -z-10
        "
      />

      {/* Center Orange Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          -z-10 h-80 w-[70%]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-brand-500/10
          blur-[150px]
          dark:bg-brand-500/15
        "
      />

      {/* Left Ambient Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 top-0
          -z-10 size-96
          rounded-full
          bg-brand-300/10
          blur-[140px]
          dark:bg-brand-600/10
        "
      />

      {/* Right Ambient Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 bottom-0
          -z-10 size-96
          rounded-full
          bg-brand-400/10
          blur-[140px]
        "
      />

      <Container className="max-w-7xl">
        {/* =========================
            SECTION HEADER
        ========================== */}

        <div className="mx-auto max-w-2xl text-center">
          {/* Section Label */}
          <div className="flex items-center justify-center gap-3">
            <span
              className="
                h-px w-10
                bg-linear-to-r
                from-transparent
                to-brand-500
              "
            />

            <p
              className="
                text-xs font-semibold
                tracking-[0.2em]
                text-brand-text
                uppercase sm:text-sm
              "
            >
              {process.label}
            </p>

            <span
              className="
                h-px w-10
                bg-linear-to-l
                from-transparent
                to-brand-500
              "
            />
          </div>

          {/* Section Heading */}
          <h2
            className="
              mt-4 text-4xl
              leading-tight font-bold
              tracking-[-0.045em]
              text-foreground
              sm:text-5xl lg:text-6xl
            "
          >
            {process.title}

            <span className="text-brand-500">.</span>
          </h2>

          {/* Section Description */}
          <p
            className="
              mx-auto mt-5 max-w-xl
              text-base leading-relaxed
              text-muted-foreground
              sm:text-lg
            "
          >
            From the first conversation to product launch, we keep you involved
            at every step.
          </p>
        </div>

        {/* =========================
            PROCESS TIMELINE
        ========================== */}

        <ol
          className="
            relative mx-auto
            mt-14 max-w-2xl
            lg:mt-20 lg:flex lg:max-w-none
          "
        >
          {process.steps.map((step, index) => {
            const Icon = processIcons[index % processIcons.length];

            const isLast = index === process.steps.length - 1;

            return (
              <li
                key={`${step.title}-${index}`}
                className="
                  group relative flex
                  min-w-0 gap-5
                  pb-12 last:pb-0
                  sm:gap-7
                  lg:flex-1 lg:flex-col
                  lg:items-center lg:gap-0
                  lg:pb-0 lg:text-center
                "
              >
                {/* =========================
                    CONNECTING LINES
                ========================== */}

                {!isLast && (
                  <>
                    {/* Desktop Horizontal Line */}
                    <div
                      aria-hidden="true"
                      className="
                        absolute left-1/2 top-10
                        hidden h-[2px] w-full
                        overflow-hidden
                        lg:block
                      "
                    >
                      {/* Gradient Track */}
                      <div
                        className="
                          absolute inset-0
                          bg-linear-to-r
                          from-brand-500/30
                          via-brand-300/60
                          to-brand-500/30
                          dark:from-brand-500/40
                          dark:via-brand-300/60
                          dark:to-brand-500/40
                        "
                      />

                      {/* Travelling Orange Light */}
                      <div
                        className="
                          process-horizontal-light
                          absolute top-0
                          h-full w-24
                          rounded-full
                          bg-linear-to-r
                          from-transparent
                          via-brand-500
                          to-transparent
                          dark:via-brand-200
                        "
                        style={{
                          animationDelay: `${index * 1.2}s`,
                        }}
                      />
                    </div>

                    {/* Mobile Vertical Line */}
                    <div
                      aria-hidden="true"
                      className="
                        absolute top-8 left-8
                        h-full w-[2px]
                        overflow-hidden
                        lg:hidden
                      "
                    >
                      {/* Gradient Track */}
                      <div
                        className="
                          absolute inset-0
                          bg-linear-to-b
                          from-brand-500/30
                          via-brand-300/60
                          to-brand-500/30
                          dark:from-brand-500/40
                          dark:via-brand-300/60
                          dark:to-brand-500/40
                        "
                      />

                      {/* Travelling Orange Light */}
                      <div
                        className="
                          process-vertical-light
                          absolute left-0
                          h-16 w-full
                          rounded-full
                          bg-linear-to-b
                          from-transparent
                          via-brand-500
                          to-transparent
                          dark:via-brand-200
                        "
                        style={{
                          animationDelay: `${index * 1.2}s`,
                        }}
                      />
                    </div>
                  </>
                )}

                {/* =========================
                    PROCESS ICON
                ========================== */}

                <div
                  className="
                    relative z-10
                    flex size-16 shrink-0
                    items-center justify-center
                    lg:size-20
                  "
                >
                  {/* Icon Background Glow */}
                  <div
                    aria-hidden="true"
                    className="
                      absolute inset-0
                      rounded-full
                      bg-brand-500/20
                      opacity-50 blur-xl
                      transition-all duration-500
                      group-hover:opacity-100
                      motion-safe:group-hover:scale-125
                    "
                  />

                  {/* Outer Circle */}
                  <div
                    className="
                      relative flex size-full
                      items-center justify-center
                      rounded-full
                      border border-brand-500/30
                      bg-card
                      shadow-[var(--card-shadow)]
                      transition-all duration-500
                      group-hover:border-brand-500
                      group-hover:shadow-[0_0_35px_rgba(235,66,10,0.3)]
                      motion-safe:group-hover:scale-110
                    "
                  >
                    {/* Inner Circle */}
                    <div
                      className="
                        flex size-12
                        items-center justify-center
                        rounded-full
                        bg-brand-500/10
                        text-brand-text
                        transition-all duration-500
                        group-hover:bg-brand-500
                        group-hover:text-brand-950
                        lg:size-16
                        dark:bg-brand-500/15
                        dark:text-brand-300
                        dark:group-hover:bg-brand-500
                        dark:group-hover:text-brand-950
                      "
                    >
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.7}
                        className="
                          size-6 lg:size-8
                          transition-transform duration-500
                          motion-safe:group-hover:-rotate-6
                          motion-safe:group-hover:scale-110
                        "
                      />
                    </div>
                  </div>

                  {/* Animated Status Dot */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute top-1 right-1
                      flex size-2.5
                      lg:top-1.5 lg:right-1.5
                    "
                  >
                    <span
                      className="
                        absolute inline-flex
                        size-full rounded-full
                        bg-brand-500
                        opacity-60
                        motion-safe:animate-ping
                      "
                    />

                    <span
                      className="
                        relative inline-flex
                        size-2.5 rounded-full
                        bg-brand-500
                        shadow-[0_0_10px_rgba(235,66,10,0.6)]
                        dark:bg-brand-300
                      "
                    />
                  </span>
                </div>

                {/* =========================
                    PROCESS CONTENT
                ========================== */}

                <div className="min-w-0 pt-1 lg:mt-8 lg:px-5 lg:pt-0">
                  {/* Step Number */}
                  <div className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="
                        hidden h-px w-5
                        bg-brand-500/40
                        lg:block
                      "
                    />

                    <p
                      className="
                        font-mono text-xs
                        font-semibold
                        tracking-[0.18em]
                        text-brand-text
                        uppercase
                      "
                    >
                      Step {String(index + 1).padStart(2, "0")}
                    </p>

                    <span
                      aria-hidden="true"
                      className="
                        h-px w-5
                        bg-brand-500/40
                      "
                    />
                  </div>

                  {/* Step Title */}
                  <h3
                    className="
                      mt-3 text-xl
                      font-semibold
                      tracking-tight
                      text-foreground
                      transition-colors duration-300
                      sm:text-2xl
                    "
                  >
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p
                    className="
                      mt-3 max-w-md
                      text-sm leading-7
                      text-muted-foreground
                      sm:text-base
                      lg:mx-auto lg:max-w-xs
                    "
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>

      {/* Bottom Divider */}
      <div
        aria-hidden="true"
        className="
          orbinex-divider
          absolute inset-x-0 bottom-0
          mx-auto max-w-7xl
        "
      />

      {/* =========================
          TIMELINE ANIMATION CSS
      ========================== */}

      <style>
        {`
          /* Desktop Horizontal Animation */

          .process-horizontal-light {
            animation:
              processHorizontalLight
              4s ease-in-out infinite;

            opacity: 0;
          }

          /* Mobile Vertical Animation */

          .process-vertical-light {
            animation:
              processVerticalLight
              4s ease-in-out infinite;

            opacity: 0;
          }

          /* Horizontal Travelling Light */

          @keyframes processHorizontalLight {
            0% {
              left: -100px;
              opacity: 0;
            }

            20% {
              opacity: 1;
            }

            80% {
              opacity: 1;
            }

            100% {
              left: 100%;
              opacity: 0;
            }
          }

          /* Vertical Travelling Light */

          @keyframes processVerticalLight {
            0% {
              top: -70px;
              opacity: 0;
            }

            20% {
              opacity: 1;
            }

            80% {
              opacity: 1;
            }

            100% {
              top: 100%;
              opacity: 0;
            }
          }

          /* Accessibility */

          @media (prefers-reduced-motion: reduce) {
            .process-horizontal-light,
            .process-vertical-light {
              animation: none;
              opacity: 0;
            }
          }
        `}
      </style>
    </section>
  );
}
