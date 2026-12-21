import Link from "next/link";
import { RegisterForm } from "@/modules/auth/components/RegisterForm";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <RegisterForm />
      <Link className="block text-sm underline" href="/login">Sign in</Link>
    </section>
  );
}
