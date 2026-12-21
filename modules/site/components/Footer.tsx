import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import type { SiteData } from "../types";

export function Footer({ contact }: Pick<SiteData, "contact">) {
  return (
    <footer id="contact" className="bg-slate-950 py-16 text-white">
      <Container className="flex max-w-7xl flex-wrap items-end justify-between gap-8">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{contact.title}</h2>
          <a className="mt-6 inline-flex items-center gap-2 text-xl text-indigo-200 hover:underline" href={`mailto:${contact.email}`}>
            {contact.email}<ArrowUpRight aria-hidden />
          </a>
        </div>
        <a className="flex items-center gap-2 text-sm hover:underline" href="#top">{contact.back}<ArrowUp aria-hidden size={16} /></a>
      </Container>
    </footer>
  );
}
