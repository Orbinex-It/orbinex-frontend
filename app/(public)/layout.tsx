import type { ReactNode } from "react";
import { Header } from "@/modules/site/components/Header";
import { Footer } from "@/modules/site/components/Footer";
import { getSite } from "@/modules/site/siteApi";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const { navigation, contact } = await getSite();

  return (
    <div className="flex min-h-dvh flex-col bg-white text-slate-950">
      <Header navigation={navigation} />
      <main className="flex-1">{children}</main>
      <Footer contact={contact} />
    </div>
  );
}
