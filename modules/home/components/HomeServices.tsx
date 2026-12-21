import { PanelsTopLeft, Smartphone, Workflow } from "lucide-react";
import { Container } from "@/components/layout/Container";
import type { HomeData } from "../types";

const icons = { web: PanelsTopLeft, mobile: Smartphone, systems: Workflow };

export function HomeServices({ services }: Pick<HomeData, "services">) {
  return (
    <section id="services" className="py-16 lg:py-20">
      <Container className="max-w-7xl">
        <p className="text-xs font-bold tracking-widest text-indigo-700 uppercase">{services.label}</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight">{services.title}</h2>
        <ul className="mt-9 grid gap-5 md:grid-cols-3">
          {services.items.map(({ icon, title, description }) => {
            const Icon = icons[icon];
            return (
              <li key={title} className="rounded-2xl border border-slate-200 p-6 lg:p-8">
                <Icon aria-hidden className="size-12 rounded-xl bg-indigo-50 p-3 text-indigo-700" />
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
