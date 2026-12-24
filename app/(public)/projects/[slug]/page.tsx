import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import {
  allProjects,
  featuredProjects as featured,
  projectDetails as copy,
} from "@/modules/projects/data/projects";
import { Artwork } from "@/modules/projects/components/FeaturedProjects";
import { Preview } from "@/modules/projects/components/AllProjects";

type Props = { params: Promise<{ slug: string }> };
const items = allProjects.items;

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }));
}
async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return items.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const p = await getProject(params);
  return { title: p.name + " | " + p.category, description: p.description };
}

export default async function ProjectPage({ params }: Props) {
  const p = await getProject(params);
  const next = items[(items.indexOf(p) + 1) % items.length];
  const feature = featured.items.find((item) => item.id === p.slug);
  const live =
    "liveUrl" in p &&
    typeof p.liveUrl === "string" &&
    p.liveUrl.startsWith("https://")
      ? p.liveUrl
      : null;
  return (
    <article className="mx-auto max-w-7xl bg-white px-5 py-10 text-[#201e1d] sm:px-8 lg:py-16">
      <Link
        href="/projects#all-projects"
        className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#D83803]"
      >
        <ArrowLeft size={17} />
        {copy.back}
      </Link>
      <div className="mt-9 grid items-center gap-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#bc3200]">
            {copy.concept} · {p.category}
          </p>
          <h1 className="mt-5 text-[clamp(2.75rem,7vw,6rem)] leading-none font-semibold tracking-[-.075em]">
            {p.name}
            <span className="text-[#EB420A]">.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-stone-600">
            {p.description}
          </p>
          <div
            className="mt-7 flex flex-wrap gap-2"
            aria-label={featured.stack}
            role="group"
          >
            {p.stack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-orange-200 bg-[#fff4f0] px-4 py-2 text-sm text-[#751d00]"
              >
                {t}
              </span>
            ))}
          </div>
          {live && (
            <a href={live} className="mt-6 inline-flex gap-2 underline">
              {copy.live}
              <ArrowUpRight />
            </a>
          )}
        </div>
        <div className="group min-w-0">
          {feature ? <Artwork p={feature} /> : <Preview p={p} />}
        </div>
      </div>
      <h2 className="mt-16 border-t border-stone-200 pt-10 text-3xl font-semibold tracking-tight sm:text-4xl">
        {copy.overview}
      </h2>
      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {[
          [featured.challenge, p.challenge],
          [featured.solution, p.solution],
          [featured.test, p.test],
        ].map(([title, text], i) => (
          <section
            key={title}
            className="rounded-3xl border border-stone-200 bg-stone-50 p-6 transition-colors hover:border-orange-300 hover:bg-[#fff4f0] lg:p-8"
          >
            <span className="font-mono text-sm text-[#bd3200]">/ 0{i + 1}</span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">
              {title}
            </h3>
            <p className="mt-3 leading-7 text-stone-600">{text}</p>
          </section>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <Link
          className="inline-flex items-center gap-3 rounded-full bg-[#D83803] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#ac2900]"
          href={copy.contactHref}
        >
          {copy.contact}
          <ArrowUpRight size={18} />
        </Link>
        <Link
          className="group flex items-center gap-5"
          href={`/projects/${next.slug}`}
        >
          <span>
            <span className="block text-sm text-stone-500">{copy.next}</span>
            <strong className="text-2xl tracking-tight">{next.name}</strong>
          </span>
          <ArrowRight className="text-[#EB420A] motion-safe:transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
