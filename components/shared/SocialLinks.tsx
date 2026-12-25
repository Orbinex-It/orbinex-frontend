import {
  FaFacebookF,
  FaLinkedinIn,
  FaThreads,
  FaBehance,
  FaDribbble,
} from "react-icons/fa6";
import { socialLinks } from "@/modules/site/data/socials";

const icons = {
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
  Threads: FaThreads,
  Behance: FaBehance,
  Dribbble: FaDribbble,
};

type Props = { variant?: "hero" | "footer"; className?: string };

export function SocialLinks({ variant = "footer", className = "" }: Props) {
  const hero = variant === "hero";
  const item = `grid place-items-center rounded-full border bg-white text-neutral-500 hover:border-[#EB420A] hover:bg-[#FFF4F0] hover:text-[#EB420A]! focus-visible:text-[#EB420A]! focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-all motion-safe:duration-200 ${hero ? "size-9 border-[#ccc] [@media(max-height:650px)]:size-[30px]" : "size-11 border-stone-200 motion-safe:hover:-translate-y-1"}`;
  return (
    <ul
      aria-label="Social media"
      className={`flex flex-wrap ${hero ? "mx-auto justify-center gap-2.5 lg:absolute lg:top-[48%] lg:left-[3%] lg:z-[8] lg:mx-0 lg:-translate-y-1/2 lg:flex-col" : "gap-2"} ${className}`}
    >
      {socialLinks.map(({ name, href }) => {
        const Icon = icons[name];
        const url = href.trim();
        const icon = <Icon aria-hidden size={hero ? 17 : 19} />;
        return (
          <li key={name}>
            {/^https:\/\/[^/\s]+/i.test(url) ? (
              <a
                href={url}
                aria-label={name}
                title={name}
                target="_blank"
                rel="noopener noreferrer"
                className={item}
              >
                {icon}
              </a>
            ) : (
              <span role="img" aria-label={name} title={name} className={item}>
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
