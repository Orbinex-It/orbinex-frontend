"use client";

import { useState } from "react";
import { ArrowUpRight, LoaderCircle, Plus } from "lucide-react";
import { contact } from "../data/contact";

const f = contact.form;
const field =
  "mt-2 block w-full min-w-0 rounded-xl border border-neutral-200 bg-neutral-50/70 px-4 py-3 text-base font-normal outline-none focus:border-[#EB420A] focus:ring-2 focus:ring-orange-100";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      aria-labelledby="enquiry-title"
      method="post"
      aria-busy={busy}
      onChange={() => setStatus("")}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const form = e.currentTarget;
        const values = new FormData(form);
        setBusy(true);
        setStatus(f.sending);
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: values.get("name"),
              email: values.get("email"),
              services: values.getAll("services"),
              message: values.get("message"),
              website: values.get("website"),
            }),
          });
          if (response.ok && (await response.json()).ok === true) {
            form.reset();
            setStatus(f.success);
          } else
            setStatus(
              response.status === 429
                ? f.limit
                : response.status === 400
                  ? f.invalid
                  : f.error,
            );
        } catch {
          setStatus(f.error);
        } finally {
          setBusy(false);
        }
      }}
      className="relative isolate min-w-0 overflow-hidden rounded-[1.75rem] border border-orange-100 bg-white p-5 shadow-[0_22px_70px_-32px_#75200033] motion-safe:transition-[translate,opacity] motion-safe:duration-700 sm:p-9 motion-safe:starting:translate-y-6 motion-safe:starting:opacity-0"
    >
      <div
        aria-hidden
        className="absolute -top-40 -right-20 -z-10 size-60 rounded-full border border-[#F69C7E]/50 ring-[18px] ring-[#FFF4F0]"
      />
      <h2
        id="enquiry-title"
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {f.title}
      </h2>
      <fieldset disabled={busy} className="min-w-0">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="min-w-0 text-sm font-semibold">
            {f.name}
            <input
              required
              autoComplete="name"
              name="name"
              maxLength={70}
              className={field}
            />
          </label>
          <label className="min-w-0 text-sm font-semibold">
            {f.email}
            <input
              required
              type="email"
              autoComplete="email"
              name="email"
              maxLength={150}
              className={field}
            />
          </label>
        </div>
        <fieldset className="mt-6 min-w-0">
          <legend className="text-sm font-semibold">
            {f.services}{" "}
            <span className="font-normal text-neutral-500">{f.hint}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {f.options.map((option) => (
              <label
                key={option}
                className="flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 px-3 text-sm hover:border-orange-300 has-checked:border-[#EB420A] has-checked:bg-[#FFF4F0] has-checked:text-[#AF2D00] has-focus-visible:outline-2"
              >
                <input
                  type="checkbox"
                  name="services"
                  value={option}
                  className="peer sr-only"
                />
                <Plus
                  aria-hidden
                  size={15}
                  className="motion-safe:transition-transform peer-checked:rotate-45"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-6 block text-sm font-semibold">
          {f.message}
          <textarea
            required
            name="message"
            maxLength={1200}
            rows={4}
            placeholder={f.placeholder}
            className={field}
          />
        </label>
        <button
          type="submit"
          className="group mt-6 inline-flex min-h-13 cursor-pointer items-center justify-center gap-3 rounded-full bg-[#d83803] px-8 font-semibold text-white! hover:bg-[#aa2900] disabled:cursor-wait disabled:opacity-70 max-sm:w-full"
        >
          {busy ? f.sending : f.submit}
          {busy ? (
            <LoaderCircle
              aria-hidden
              size={19}
              className="motion-safe:animate-spin"
            />
          ) : (
            <ArrowUpRight
              aria-hidden
              size={19}
              className="motion-safe:transition-transform group-hover:rotate-45"
            />
          )}
        </button>
      </fieldset>
      <p
        role="status"
        className={`mt-3 text-sm ${status === f.success ? "text-green-800" : status && !busy ? "text-red-800" : "text-neutral-600"}`}
      >
        {status || f.note}
      </p>
    </form>
  );
}
