"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Plus } from "lucide-react";
import { contact } from "../data/contact";

const f = contact.form;
const field =
  "mt-2 block w-full min-w-0 rounded-xl border border-neutral-200 bg-neutral-50/70 px-4 py-3 text-base font-normal outline-none focus:border-[#EB420A] focus:ring-2 focus:ring-orange-100";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [backup, setBackup] = useState("");
  return (
    <form
      aria-labelledby="enquiry-title"
      method="post"
      onChange={() => {
        setStatus("");
        setBackup("");
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        const values = new FormData(e.currentTarget);
        const read = (key: string) => String(values.get(key) ?? "").trim();
        const choices = values.getAll("services").join(", ");
        if (!read("name") || !read("message")) {
          setStatus(f.required);
          return;
        }
        const body = [
          f.name + ": " + read("name"),
          f.email + ": " + read("email"),
          ...(choices ? [f.services + " " + choices] : []),
          "",
          read("message"),
        ].join("\r\n");
        const submitter = (e.nativeEvent as SubmitEvent).submitter;
        if (submitter?.getAttribute("value") === "copy") {
          try {
            await navigator.clipboard.writeText(body);
            setStatus(f.copied);
          } catch {
            setBackup(body);
            setStatus(f.fallback);
          }
          return;
        }
        setBackup(body);
        window.location.href =
          "mailto:" +
          contact.email +
          "?subject=" +
          encodeURIComponent(f.subject) +
          "&body=" +
          encodeURIComponent(body);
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
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
        <button
          type="submit"
          value="email"
          className="group flex cursor-pointer items-center gap-3 rounded-full bg-[#D83803] px-5 py-4 text-white hover:bg-[#AA2900]"
        >
          {f.submit}
          <ArrowUpRight
            aria-hidden
            size={18}
            className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"
          />
        </button>
        <button
          type="submit"
          value="copy"
          className="flex min-h-11 cursor-pointer items-center gap-2 hover:text-[#B42D00]"
        >
          <Copy aria-hidden size={16} />
          {f.copy}
        </button>
      </div>
      <p className="mt-3 text-sm text-neutral-600" role="status">
        {status || f.note}
      </p>
      {backup && (
        <textarea
          readOnly
          aria-label={f.subject}
          value={backup}
          onFocus={(e) => e.target.select()}
          rows={6}
          className={field}
        />
      )}
    </form>
  );
}
