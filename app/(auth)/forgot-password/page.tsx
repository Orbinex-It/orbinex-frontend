import { ForgotPasswordForm } from "@/modules/auth/components/ForgotPasswordForm";

export const metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-semibold">Reset password</h1>
      <ForgotPasswordForm />
    </section>
  );
}
