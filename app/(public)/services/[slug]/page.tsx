import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Check,
  PanelsTopLeft,
  Smartphone,
  Workflow,
  PenTool,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  serviceDetails as copy,
  servicesOverview as data,
} from "@/modules/services/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return data.items.map(({ slug }) => ({ slug }));
}

async function getService({ params }: Props) {
  const { slug } = await params;
  return data.items.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const service = await getService(props);
  return { title: service.title, description: service.summary };
}

const icons = {
  web: PanelsTopLeft,
  mobile: Smartphone,
  systems: Workflow,
  design: PenTool,
  shop: ShoppingBag,
  ai: Sparkles,
};

export default async function ServiceDetails(props: Props) {
  const service = await getService(props);
  const info = copy.items[service.slug];
  const index = data.items.indexOf(service);
  const next = data.items[(index + 1) % data.items.length];
  const Icon = icons[service.icon];
  return (
    <article className="mx-auto max-w-7xl bg-white px-5 py-10 text-neutral-950 sm:px-8 lg:py-16">
      <Link
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-[#b42d00]"
        href="/services#our-services"
      >
        <ArrowLeft size={17} aria-hidden />
        {data.back}
      </Link>
      <div className="mt-6 grid items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-14 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#bb3100]">
            {copy.label} / 0{index + 1}
          </p>
          <h1 className="mt-5 text-[clamp(2rem,8.3vw,4.8rem)] leading-[1.02] font-semibold tracking-[-.065em] wrap-anywhere lg:text-[clamp(3rem,5.4vw,4.8rem)]">
            {service.title}
            <span className="text-[#eb420a]">.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-neutral-600">
            {service.summary}
          </p>
          <Link
            href={data.contact.href}
            className="group mt-7 inline-flex items-center gap-4 rounded-full bg-[#d83803] px-6 py-4 text-sm font-semibold text-white hover:bg-[#ac2a00]"
          >
            {data.contact.label}
            <ArrowUpRight
              size={18}
              aria-hidden
              className="motion-safe:transition-transform group-hover:rotate-45"
            />
          </Link>
        </div>
        <div
          aria-hidden
          className="relative isolate grid aspect-[1.42] place-items-center overflow-hidden rounded-[2rem] bg-linear-to-br from-[#fff4f0] via-[#ffdac6] to-[#ff9867]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(#fff6_1px,transparent_1px),linear-gradient(90deg,#fff6_1px,transparent_1px)] bg-size-[32px_32px]" />
          <div className="absolute aspect-square w-[88%] rounded-full border border-white/70 ring-[40px] ring-white/15" />
          <div className="relative grid aspect-square w-[40%] place-items-center">
            {[
              "translate-y-[26%] bg-white/50",
              "translate-y-[9%] bg-white/80",
              "-translate-y-[8%] bg-linear-to-br from-[#ffa17c] via-[#eb420a] to-[#be2800]",
            ].map((style, i) => (
              <div
                key={i}
                className={`absolute grid size-full -rotate-12 place-items-center rounded-[24%] border border-white/80 shadow-[0_16px_32px_#9b24002b] ${style}`}
              >
                {i === 2 && (
                  <Icon strokeWidth={1.4} className="size-1/2 text-white" />
                )}
              </div>
            ))}
          </div>
          <Sparkles className="absolute top-[15%] right-[14%] size-[10%] text-white motion-safe:animate-pulse" />
        </div>
      </div>
      <section className="mt-14 border-t border-stone-200 pt-10 lg:mt-20">
        <h2 className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">
          {data.scope}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {service.deliverables.map((line) => (
            <li
              key={line}
              className="rounded-3xl border border-stone-200 p-6 text-lg font-medium tracking-tight hover:border-orange-300 motion-safe:transition-all motion-safe:hover:-translate-y-1"
            >
              <Check
                aria-hidden
                className="mb-6 size-10 rounded-full bg-[#fff0e9] p-2 text-[#d83803]"
              />
              {line}
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-6 grid gap-8 rounded-3xl bg-[#fff4f0] p-6 sm:p-10 md:grid-cols-2">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">
            {data.example}
          </h2>
          <p className="mt-3 leading-7 text-stone-700">{service.example}</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">
            {copy.brief}
          </h2>
          <p className="mt-3 leading-7 text-stone-700">{info.brief}</p>
        </section>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
        <section>
          <h2 className="font-semibold">{copy.tools}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {info.tools.map((t) => (
              <li
                key={t}
                className="rounded-full border border-stone-200 px-4 py-2 text-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>
        <Link
          className="group flex items-center gap-4"
          href={`/services/${next.slug}`}
        >
          <span>
            <span className="block text-sm text-neutral-600">{copy.next}</span>
            <strong className="text-xl tracking-tight">{next.title}</strong>
          </span>
          <ArrowRight
            aria-hidden
            className="shrink-0 text-[#eb420a] motion-safe:transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
