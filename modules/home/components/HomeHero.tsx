import {
  FaFacebookF,
  FaLinkedinIn,
  FaThreads,
  FaBehance,
  FaDribbble,
} from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import type { HomeData } from "../types";
import styles from "./HomeHero.module.css";

const photos = ["outer", "inner", "center", "right", "far-right"];
const socials = [
  { name: "Facebook", Icon: FaFacebookF, href: "" },
  { name: "LinkedIn", Icon: FaLinkedinIn, href: "" },
  { name: "Threads", Icon: FaThreads, href: "" },
  { name: "Behance", Icon: FaBehance, href: "" },
  { name: "Dribbble", Icon: FaDribbble, href: "" },
];

export function HomeHero({ hero }: Pick<HomeData, "hero">) {
  return (
    <section
      className={`${styles.hero} relative isolate overflow-hidden bg-white px-4 text-center`}
    >
      <div
        aria-hidden
        className="orbinex-grid pointer-events-none absolute inset-0 -z-10"
      />

      <h1 className="font-normal tracking-[-0.065em] text-[#222]">
        WE BUILD SOFTWARE
      </h1>

      <div className={styles.stage}>
        <div className={styles.deck}>
          {/* <div aria-hidden className={styles.word}>
            ORBINEX IT
          </div> */}
          {photos.map((name, i) => (
            <div key={name} className={`${styles.shot} ${styles[`shot${i}`]}`}>
              <Image
                src={`/images/hero/${name}.png`}
                alt=""
                fill
                priority={i === 2}
                sizes="(max-width: 640px) 55vw, (max-width: 1440px) 32vw, 440px"
                className="object-cover"
              />
              {i === 2 && (
                <Link href="/projects" className={styles.caption}>
                  <strong>Orbit One ↗</strong>
                  <small>Concept · Mobile design</small>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
      <p className={styles.copy}>{hero.description}</p>
      <div
        className={`${styles.actions} flex flex-wrap items-center justify-center`}
      >
        <Link className="orbinex-button" href="/contact">
          {hero.primary} ↗
        </Link>
        <Link className="font-medium hover:text-brand-text" href="/services">
          {hero.secondary} →
        </Link>
      </div>

      <ul aria-label="Social media" className={styles.socials}>
        {socials.map(({ name, Icon, href }) => (
          <li key={name}>
            {href ? (
              <a
                href={href}
                aria-label={name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden size={17} />
              </a>
            ) : (
              <span role="img" aria-label={name}>
                <Icon aria-hidden size={17} />
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
