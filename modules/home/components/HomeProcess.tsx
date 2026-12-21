import { Container } from "@/components/layout/Container";
import type { HomeData } from "../types";

export function HomeProcess({ process }: Pick<HomeData, "process">) {
  return (
    <section id="process" className="bg-slate-50 py-16 lg:py-20">
      <Container className="grid max-w-7xl gap-8 md:grid-cols-[2fr_3fr]">
        <div>
          <p className="text-xs font-bold tracking-widest text-indigo-700 uppercase">{process.label}</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight">{process.title}</h2>
        </div>
        <ol className="divide-y divide-slate-200">
          {process.steps.map((step, index) => (
            <li key={step.title} className="flex gap-6 py-6 first:pt-0 last:pb-0">
              <span className="font-mono text-indigo-700">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
