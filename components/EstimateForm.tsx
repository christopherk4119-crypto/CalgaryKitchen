"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { serviceOptions } from "@/lib/nav";
import { site, telHref } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

// REPLACE WITH YOUR FORM ENDPOINT
// Set NEXT_PUBLIC_FORM_ENDPOINT (e.g. https://formspree.io/f/xxxx). If empty, the built-in
// route handler at /api/estimate/ is used. It only LOGS the lead (demo mode); it does not email anyone.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/api/estimate/";
// Photo upload is hidden unless the endpoint supports files (Formspree paid plans do).
const UPLOADS = process.env.NEXT_PUBLIC_FORM_UPLOADS === "true";

const areaOptions = ["Calgary NW", "Calgary NE", "Calgary SW", "Calgary SE", "Airdrie", "Cochrane", "Chestermere", "Okotoks", "Other"];
const projectTypes = ["Full renovation", "Partial update", "Cabinets only", "Countertops & backsplash only", "Not sure"];
const timelines = ["ASAP", "1–3 months", "3–6 months", "Just planning"];
const budgets = ["Under $25k", "$25–50k", "$50–75k", "$75k+", "Not sure"];

type Errors = Partial<Record<"name" | "email" | "phone" | "form", string>>;

const inputBase =
  "mt-1.5 block w-full rounded-[3px] border bg-white px-3.5 py-3 text-[0.95rem] text-charcoal placeholder:text-stone/70 transition-colors focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/30";

function Field({
  label,
  id,
  error,
  required,
  children,
  hint,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.8rem] font-medium text-ink">
        {label}
        {required ? <span className="text-gold-deep"> *</span> : null}
        {hint ? <span className="font-normal text-stone"> {hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[0.8rem] text-[#a3361f]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const phone = String(data.get("phone") || "").replace(/\D/g, "");
  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "That email doesn't look quite right. Please check it.";
  if (phone.length < 10 || phone.length > 11) errors.phone = "Please enter a 10-digit phone number so we can call you back.";
  return errors;
}

export default function EstimateForm({ variant = "compact" }: { variant?: "compact" | "full" }) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const full = variant === "full";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never fill this hidden field.
    if (String(data.get("company_website") || "")) {
      setStatus("done");
      return;
    }

    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    data.delete("company_website");
    data.append("form_variant", variant);
    data.append("page", window.location.pathname);
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      trackEvent("generate_lead", { form: variant, service: String(data.get("service") || "") });
      setStatus("done");
      form.reset();
    } catch {
      setStatus("idle");
      setErrors({ form: `Sorry, something went wrong sending your request. Please try again, or call us at ${site.phoneDisplay}.` });
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-start gap-4 py-6" role="status" aria-live="polite">
        <CheckCircle2 aria-hidden className="h-10 w-10 text-gold" strokeWidth={1.4} />
        <p className="font-heading text-2xl font-semibold text-charcoal">Thanks! We&apos;ll be in touch shortly to talk about your kitchen.</p>
        <p className="text-stone">
          Need us sooner? Call{" "}
          <a href={telHref} className="font-semibold text-gold-deep underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const err = (k: keyof Errors) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${id(k)}-error` } : {});
  const border = (k: keyof Errors) => (errors[k] ? "border-[#a3361f]" : "border-line");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4" aria-label="Request an estimate">
      {/* Honeypot (hidden from people and screen readers) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("hp")}>Leave this field empty</label>
        <input id={id("hp")} type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={`grid gap-4 ${full ? "sm:grid-cols-2" : ""}`}>
        <Field label="Full Name" id={id("name")} required error={errors.name}>
          <input id={id("name")} name="name" type="text" autoComplete="name" required className={`${inputBase} ${border("name")}`} {...err("name")} />
        </Field>
        {full ? (
          <Field label="Phone" id={id("phone")} required error={errors.phone}>
            <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(403) 000-0000" required className={`${inputBase} ${border("phone")}`} {...err("phone")} />
          </Field>
        ) : null}
        <Field label="Email" id={id("email")} required error={errors.email}>
          <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" required className={`${inputBase} ${border("email")}`} {...err("email")} />
        </Field>
        {!full ? (
          <Field label="Phone" id={id("phone")} required error={errors.phone}>
            <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(403) 000-0000" required className={`${inputBase} ${border("phone")}`} {...err("phone")} />
          </Field>
        ) : null}

        {full ? (
          <Field label="City / Area" id={id("area")}>
            <select id={id("area")} name="area" defaultValue="" className={`${inputBase} border-line`}>
              <option value="">Choose your area</option>
              {areaOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
        ) : null}

        <Field label={full ? "Service" : "What service are you interested in?"} id={id("service")}>
          <select id={id("service")} name="service" defaultValue="" className={`${inputBase} border-line`}>
            <option value="">Choose a service</option>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>

        {full ? (
          <>
            <Field label="Project type" id={id("type")}>
              <select id={id("type")} name="project_type" defaultValue="" className={`${inputBase} border-line`}>
                <option value="">Choose one</option>
                {projectTypes.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
            <Field label="Timeline" id={id("timeline")}>
              <select id={id("timeline")} name="timeline" defaultValue="" className={`${inputBase} border-line`}>
                <option value="">Choose one</option>
                {timelines.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
            <Field label="Budget range" id={id("budget")} hint="(optional)">
              <select id={id("budget")} name="budget" defaultValue="" className={`${inputBase} border-line`}>
                <option value="">Prefer not to say</option>
                {budgets.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          </>
        ) : null}
      </div>

      <Field label={full ? "Message" : "Tell us about your project"} id={id("message")}>
        <textarea
          id={id("message")}
          name="message"
          rows={full ? 5 : 3}
          placeholder="Size of the kitchen, what you'd like to change, anything that bugs you about it today…"
          className={`${inputBase} border-line resize-y`}
        />
      </Field>

      {full && UPLOADS ? (
        <Field label="Photos of your current kitchen" id={id("photos")} hint="(optional)">
          <input
            id={id("photos")}
            name="photos"
            type="file"
            accept="image/*"
            multiple
            className="mt-1.5 block w-full text-sm text-stone file:mr-4 file:rounded-[3px] file:border-0 file:bg-sand file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-charcoal hover:file:bg-line"
          />
        </Field>
      ) : null}

      {errors.form ? (
        <p className="rounded-[3px] bg-[#fbeee9] px-4 py-3 text-sm text-[#7d2814]" role="alert">
          {errors.form}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 inline-flex w-full items-center justify-center gap-2.5 rounded-[3px] bg-gold-deep px-6 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold-deeper disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Get my estimate <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.75} />
          </>
        )}
      </button>
      <p className="text-xs text-stone">
        We&apos;ll only use your details to reply about your kitchen. No spam, no mailing lists.
      </p>
    </form>
  );
}
