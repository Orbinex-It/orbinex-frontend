import Link from "next/link";
import { LoginForm } from "@/modules/auth/components/LoginForm";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <LoginForm />
      <Link className="block text-sm underline" href="/register">Create account</Link>
    </section>
  );
}
