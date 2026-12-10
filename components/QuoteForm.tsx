"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, CheckCircle2, ImagePlus, Loader2, X } from "lucide-react";
import { budgets, MAX_PHOTOS, MAX_UPLOAD_BYTES, projectTypes, timelines, validateQuote, type QuoteFields } from "@/lib/quote";
import { site, telHref } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

type Errors = Partial<Record<keyof QuoteFields | "form" | "photos", string>>;

const inputBase =
  "mt-1.5 block w-full rounded-[3px] border bg-white px-3.5 py-3 text-base text-charcoal placeholder:text-stone/70 transition-colors focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/30";

/** Shrinks a photo to ~1600px JPEG in the browser so uploads stay under the server's body limit. */
async function compress(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.8));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file; // e.g. HEIC on a browser that can't decode it: send as-is
  }
}

export default function QuoteForm({ idPrefix = "quote" }: { idPrefix?: string }) {
  const uid = useId();
  const id = (n: string) => `${idPrefix}-${uid}-${n}`;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [photos, setPhotos] = useState<File[]>([]);
  const [preparing, setPreparing] = useState(false);
  const [photosDropped, setPhotosDropped] = useState(false);

  async function addPhotos(list: FileList | null) {
    if (!list?.length) return;
    setPreparing(true);
    const room = MAX_PHOTOS - photos.length;
    const picked = Array.from(list).filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name)).slice(0, room);
    const done = await Promise.all(picked.map(compress));
    setPhotos((p) => [...p, ...done]);
    setErrors((e) => ({ ...e, photos: list.length > room ? `Up to ${MAX_PHOTOS} photos. The extras were skipped.` : undefined }));
    setPreparing(false);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") || "")) return; // honeypot (Formspree's own field name, also filtered on their side)
    const fields = Object.fromEntries(
      ["name", "phone", "email", "community", "projectType", "budget", "timeline", "description"].map((k) => [k, String(data.get(k) || "")]),
    ) as QuoteFields;
    const errs: Errors = validateQuote(fields);
    const total = photos.reduce((n, p) => n + p.size, 0);
    if (total > MAX_UPLOAD_BYTES) errs.photos = "Those photos are too large to send together. Please remove a few.";
    setErrors(errs);
    if (Object.keys(errs).filter((k) => errs[k as keyof Errors]).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    data.delete("photos");
    data.set("page", window.location.href);
    data.set("_subject", `Quote request: ${fields.projectType} – ${fields.name}${fields.community ? ` (${fields.community})` : ""}`);
    setStatus("sending");

    const send = async (withPhotos: boolean) => {
      const body = new FormData();
      data.forEach((v, k) => body.append(k, v));
      if (withPhotos) photos.forEach((p) => body.append("photos", p, p.name));
      else if (photos.length) body.set("photos_note", `${photos.length} photo(s) were selected but could not be attached. Ask the customer to text or email them.`);
      const res = await fetch(site.formEndpoint, { method: "POST", body, headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => ({}));
      return { ok: res.ok && json.ok !== false, json };
    };

    try {
      let result = await send(photos.length > 0);
      let photosDropped = false;
      // If the Formspree plan doesn't accept file uploads (or the files are rejected), don't lose the lead:
      // send the details without photos and tell the customer how to send them.
      if (!result.ok && photos.length) {
        result = await send(false);
        photosDropped = result.ok;
      }
      if (!result.ok) {
        const msg = (result.json.errors as { message?: string }[] | undefined)?.map((x) => x.message).filter(Boolean).join(" ");
        throw new Error(msg ? `${msg} Please call ${site.phone} or email ${site.email}.` : "");
      }
      trackEvent("generate_lead", { form: "quote", project_type: fields.projectType, page: window.location.pathname });
      setPhotosDropped(photosDropped);
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setErrors((e2) => ({
        ...e2,
        form: (err as Error).message || `Sorry, something went wrong sending your request. Please call ${site.phone} or email ${site.email}.`,
      }));
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-[3px] border border-line bg-white p-8">
        <CheckCircle2 aria-hidden className="h-10 w-10 text-gold-deep" strokeWidth={1.5} />
        <h3 className="mt-4 text-2xl text-charcoal">Thanks, we&apos;ve got your request.</h3>
        <p className="mt-3 text-stone">Here&apos;s what happens next:</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-stone">
          <li>We read through your details and any photos you sent.</li>
          <li>We call you at the number you gave to talk through the project and book a time to see the space.</li>
          <li>After the visit you get a written estimate.</li>
        </ol>
        {photosDropped ? (
          <p className="mt-5 rounded-[3px] bg-sand p-4 text-ink">
            Your details went through, but the photos couldn&apos;t be attached. Please email them to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
              {site.email}
            </a>
            .
          </p>
        ) : null}
        <p className="mt-5 text-stone">
          Rather talk now? Call{" "}
          <a href={telHref} className="font-semibold text-gold-deep underline underline-offset-4">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  const field = (name: keyof QuoteFields, label: string, input: React.ReactNode, opts: { required?: boolean; hint?: string } = {}) => (
    <div>
      <label htmlFor={id(name)} className="text-[0.85rem] font-medium text-ink">
        {label}
        {opts.required ? <span className="text-gold-deep"> *</span> : null}
        {opts.hint ? <span className="font-normal text-stone"> {opts.hint}</span> : null}
      </label>
      {input}
      {errors[name] ? (
        <p id={`${id(name)}-error`} className="mt-1.5 text-[0.85rem] text-[#a3361f]" role="alert">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );
  const cls = (name: keyof QuoteFields) => `${inputBase} ${errors[name] ? "border-[#a3361f]" : "border-line"}`;
  const aria = (name: keyof QuoteFields) => ({ "aria-invalid": !!errors[name] || undefined, "aria-describedby": errors[name] ? `${id(name)}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Request a free estimate">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", <input id={id("name")} name="name" autoComplete="name" required className={cls("name")} {...aria("name")} />, { required: true })}
        {field("phone", "Phone", <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={cls("phone")} {...aria("phone")} />, { required: true })}
        {field("email", "Email", <input id={id("email")} name="email" type="email" autoComplete="email" className={cls("email")} {...aria("email")} />)}
        {field(
          "community",
          "Calgary community",
          <input id={id("community")} name="community" placeholder="e.g. Tuscany, Airdrie" autoComplete="address-level3" className={cls("community")} />,
        )}
        {field(
          "projectType",
          "Project type",
          <select id={id("projectType")} name="projectType" defaultValue="" required className={cls("projectType")} {...aria("projectType")}>
            <option value="" disabled>
              Choose one
            </option>
            {projectTypes.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>,
          { required: true },
        )}
        {field(
          "budget",
          "Budget",
          <select id={id("budget")} name="budget" defaultValue="" className={cls("budget")}>
            <option value="">Prefer not to say</option>
            {budgets.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>,
        )}
        {field(
          "timeline",
          "Timeline",
          <select id={id("timeline")} name="timeline" defaultValue="" className={cls("timeline")}>
            <option value="">Not sure</option>
            {timelines.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>,
        )}
      </div>
      {field(
        "description",
        "Tell us about the project",
        <textarea id={id("description")} name="description" rows={4} className={cls("description")} placeholder="What do you want changed? Anything you love or hate about the space now?" />,
      )}

      <div>
        <label htmlFor={id("photos")} className="text-[0.85rem] font-medium text-ink">
          Photos of the space <span className="font-normal text-stone">(optional, up to {MAX_PHOTOS})</span>
        </label>
        <label
          htmlFor={id("photos")}
          className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-dashed border-stone/50 bg-white px-4 py-5 text-[0.95rem] text-stone hover:border-gold-deep"
        >
          {preparing ? <Loader2 aria-hidden className="h-5 w-5 animate-spin" /> : <ImagePlus aria-hidden className="h-5 w-5 text-gold-deep" />}
          {preparing ? "Preparing photos…" : "Add photos"}
        </label>
        <input
          id={id("photos")}
          name="photos"
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(e) => {
            addPhotos(e.target.files);
            e.target.value = "";
          }}
        />
        {photos.length ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {photos.map((p, i) => (
              <li key={`${p.name}-${i}`} className="flex items-center gap-1.5 rounded-[3px] bg-sand py-1 pl-3 pr-1 text-sm text-ink">
                <span className="max-w-[12rem] truncate">{p.name}</span>
                <button type="button" onClick={() => setPhotos((ps) => ps.filter((_, j) => j !== i))} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white">
                  <X aria-hidden className="h-4 w-4" />
                  <span className="sr-only">Remove {p.name}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {errors.photos ? (
          <p className="mt-1.5 text-[0.85rem] text-[#a3361f]" role="alert">
            {errors.photos}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company website
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {errors.form ? (
        <p role="alert" className="rounded-[3px] border border-[#a3361f]/30 bg-[#a3361f]/5 p-4 text-[0.95rem] text-[#a3361f]">
          {errors.form}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending" || preparing}
          className="inline-flex items-center justify-center gap-2.5 rounded-[3px] bg-gold-deep px-7 py-4 text-[0.85rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-gold-deeper disabled:opacity-70"
        >
          {status === "sending" ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> : null}
          {status === "sending" ? "Sending…" : "Get my free estimate"}
          {status === "sending" ? null : <ArrowRight aria-hidden className="h-4 w-4" />}
        </button>
        <p className="text-sm text-stone">
          Or call{" "}
          <a href={telHref} className="font-semibold text-charcoal underline underline-offset-4">
            {site.phone}
          </a>
        </p>
      </div>
      <p className="text-xs text-stone">
        We only use your details to reply about your project. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
