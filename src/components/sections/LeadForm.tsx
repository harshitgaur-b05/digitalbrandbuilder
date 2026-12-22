"use client";

import { useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";

const fieldClass =
  "w-full h-12 scroll-mt-32 rounded-lg border border-border bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground/60 outline-none transition-[border-color,box-shadow] duration-150 focus:border-primary focus:ring-2 focus:ring-primary/30 user-valid:border-primary/60 user-invalid:border-destructive";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name", placeholder: "Rahul Verma", required: true },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel", placeholder: "98765 43210", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@business.com", required: true },
  // Plain text, not type="url": people type "mybrand.in" and many have no site yet.
  { name: "website", label: "Website (optional)", type: "text", autoComplete: "url", placeholder: "yourbusiness.in", required: false },
] as const;

const empty = { name: "", phone: "", email: "", website: "" };

export default function LeadForm({ idPrefix }: { idPrefix: string }) {
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          service: "Free Audit",
          message: `Free audit request (${idPrefix} form). Website: ${data.website || "none given"}`,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", { form: idPrefix });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="enter flex min-h-[320px] flex-col items-center justify-center text-center">
        <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-6">
            <path className="draw" pathLength="1" d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <p className="text-xl font-semibold text-foreground">Request received</p>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
          Thanks, {data.name.split(" ")[0]}. We will contact you on {data.phone} within 2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
      {fields.map(({ name, label, ...input }) => (
        <div key={name} className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-${name}`} className="text-sm font-medium text-foreground">
            {label}
          </label>
          <div className="relative">
          <input
            {...input}
            id={`${idPrefix}-${name}`}
            name={name}
            value={data[name]}
            onChange={(e) => setData((prev) => ({ ...prev, [name]: e.target.value }))}
            {...(name === "phone" && { pattern: "[0-9+\\(\\)\\s\\-]{8,}", title: "Enter a phone number with at least 8 digits" })}
            className={`peer pr-10 ${fieldClass}`}
          />
          {/* Confirms a filled field once the visitor moves on; empty optional fields stay quiet */}
          <Check
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 scale-75 text-primary opacity-0 transition-[opacity,transform] duration-150 ease-out ${
              data[name] ? "peer-user-valid:scale-100 peer-user-valid:opacity-100" : ""
            }`}
          />
          </div>
        </div>
      ))}

      {status === "error" && (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-foreground">
          That did not send. Please try again, or call{" "}
          <a href="tel:+919211074113" className="font-semibold underline">+91 92110 74113</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cta text-base font-semibold text-cta-foreground transition-[transform,opacity] duration-150 ease-out active:scale-[0.97] disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="size-4 animate-spin [animation-duration:600ms]" />
            Sending…
          </>
        ) : (
          <>
            Get my free audit
            <ArrowRight className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-muted-foreground">Free, with no obligation.</p>
    </form>
  );
}
