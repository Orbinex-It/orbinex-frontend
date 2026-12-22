import type { ReactNode } from "react";

import { Header } from "@/modules/site/components/Header";
import { Footer } from "@/modules/site/components/Footer";
import { getSite } from "@/modules/site/siteApi";

export default async function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { contact } = await getSite();

  return (
    <div id="top" className="flex min-h-dvh flex-col bg-white text-foreground">
      <Header />

      <main className="flex-1">{children}</main>

      <Footer contact={contact} />
    </div>
  );
}
