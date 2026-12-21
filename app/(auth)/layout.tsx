import Link from "next/link";
import { seoConfig } from "@/lib/seo/seo.config";
import { AuthSessionProvider } from "@/modules/auth/components/AuthSessionProvider";
import type { Metadata } from "next";
import { GuestOnlyRoute } from "@/modules/auth/components/GuestOnlyRoute";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AuthSessionProvider>
      <main className="mx-auto w-full max-w-md space-y-6 px-5 py-12">
        <Link className="font-semibold" href="/">{seoConfig.siteName}</Link>
        <GuestOnlyRoute>{children}</GuestOnlyRoute>
      </main>
    </AuthSessionProvider>
  );
}
