import "./globals.css";

import { Inter } from "next/font/google";
import type { Metadata } from "next";

import { ReduxProvider } from "@/redux/ReduxProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildWebSiteSchema } from "@/lib/seo/structured-data";
import { seoConfig } from "@/lib/seo/seo.config";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  description: seoConfig.defaultDescription,
  metadataBase: new URL(seoConfig.siteUrl),
  title: {
    default: seoConfig.defaultTitle,
    template: seoConfig.titleTemplate,
  },
  applicationName: seoConfig.siteName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={seoConfig.locale.replace("_", "-")} suppressHydrationWarning>
      <body className={inter.className}>
        <JsonLd data={buildWebSiteSchema()} />

        <ThemeProvider>
          <TooltipProvider>
            <ReduxProvider>{children}</ReduxProvider>
          </TooltipProvider>

          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
