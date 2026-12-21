import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center gap-4 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link className="underline" href="/">Return home</Link>
    </main>
  );
}
