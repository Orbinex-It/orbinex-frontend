import Link from "next/link";
import { ArrowUpRight, Orbit } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { seoConfig } from "@/lib/seo/seo.config";
import type { SiteData } from "../types";

export function Header({ navigation }: Pick<SiteData, "navigation">) {
  return (
    <header id="top" className="border-b border-slate-200/75 bg-white">
      <Container className="flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-3 py-4">
        <Link href="/#top" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Orbit aria-hidden className="size-8 text-indigo-600" />{seoConfig.siteName}
        </Link>
        <nav className="order-last flex w-full gap-7 text-sm font-medium text-slate-600 sm:order-none sm:w-auto">
          <Link href="/#services" className="hover:text-indigo-700">{navigation.services}</Link>
          <Link href="/#process" className="hover:text-indigo-700">{navigation.process}</Link>
        </nav>
        <Link href="#contact" className="flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700">
          {navigation.contact}<ArrowUpRight aria-hidden size={17} />
        </Link>
      </Container>
    </header>
  );
}
