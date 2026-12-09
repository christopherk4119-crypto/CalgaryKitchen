import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { MAX_PHOTOS, MAX_UPLOAD_BYTES, validateQuote, type QuoteFields } from "@/lib/quote";
import { site } from "@/lib/site";

/**
 * Quote requests.
 *  1. LOG: every submission is saved as JSON (plus its photos) to Vercel Blob → retrievable in
 *     Vercel → Storage → Blob → leads/. Needs BLOB_READ_WRITE_TOKEN (added automatically when you
 *     connect a Blob store to the project). BLOB_ACCESS defaults to "private".
 *  2. EMAIL: sent to site.email through Resend's HTTPS API (not SMTP), photos attached, reply-to set
 *     to the customer. Needs RESEND_API_KEY; RESEND_FROM must be an address on a domain verified in Resend.
 *  Also written to the function log as a last resort.
 *  In production, if NEITHER is configured, the form returns 503 and tells the visitor to call,
 *  so a lead is never silently dropped.
 */
export const runtime = "nodejs";
export const maxDuration = 30;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_UPLOAD_BYTES + 200_000) return NextResponse.json({ ok: false, error: "Upload too large. Please send fewer photos." }, { status: 413 });

  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form data" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (String(data.get("company_website") || "")) return NextResponse.json({ ok: true });

  const s = (k: string, max = 200) => String(data.get(k) || "").trim().slice(0, max);
  const fields: QuoteFields = {
    name: s("name"),
    phone: s("phone", 40),
    email: s("email"),
    community: s("community"),
    projectType: s("projectType", 40),
    budget: s("budget", 60),
    timeline: s("timeline", 60),
    description: s("description", 5000),
  };
  const errors = validateQuote(fields);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const photos = data
    .getAll("photos")
    .filter((f): f is File => typeof f === "object" && f !== null && "arrayBuffer" in f && f.size > 0 && /^image\//.test(f.type))
    .slice(0, MAX_PHOTOS);

  const hasBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
  const hasResend = !!process.env.RESEND_API_KEY;
  if (!hasBlob && !hasResend && process.env.VERCEL_ENV === "production") {
    console.error("[quote] NOT CONFIGURED: lead could not be delivered", JSON.stringify(fields));
    return NextResponse.json(
      { ok: false, error: `Sorry, our form isn't working right now. Please call ${site.phone} or email ${site.email}.` },
      { status: 503 },
    );
  }

  const receivedAt = new Date().toISOString();
  const id = `${receivedAt.replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`;
  const page = s("page", 200);
  const buffers = await Promise.all(photos.map(async (p) => ({ name: p.name.replace(/[^\w.-]+/g, "-").slice(-80) || "photo.jpg", type: p.type, buf: Buffer.from(await p.arrayBuffer()) })));

  console.log("[quote]", id, JSON.stringify({ ...fields, page, photos: buffers.length }));

  let stored = false;
  let emailed = false;

  if (hasBlob) {
    try {
      const access = (process.env.BLOB_ACCESS === "public" ? "public" : "private") as "private";
      const day = receivedAt.slice(0, 10);
      const photoPaths = await Promise.all(
        buffers.map((b, i) => put(`leads/${day}/${id}/photo-${i + 1}-${b.name}`, b.buf, { access, contentType: b.type }).then((r) => r.pathname)),
      );
      await put(`leads/${day}/${id}/lead.json`, JSON.stringify({ id, receivedAt, page, ...fields, photos: photoPaths }, null, 2), {
        access,
        contentType: "application/json",
      });
      stored = true;
    } catch (e) {
      console.error("[quote] blob storage failed", e);
    }
  }

  if (hasResend) {
    try {
      const rows: [string, string][] = [
        ["Name", fields.name],
        ["Phone", fields.phone],
        ["Email", fields.email || "(not given)"],
        ["Community", fields.community || "(not given)"],
        ["Project", fields.projectType],
        ["Budget", fields.budget || "(not given)"],
        ["Timeline", fields.timeline || "(not given)"],
        ["Sent from", page || "(unknown)"],
      ];
      const html = `<h2>New quote request</h2><table cellpadding="6" style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><strong>${esc(v)}</strong></td></tr>`)
        .join("")}</table><h3>Project description</h3><p style="white-space:pre-wrap">${esc(fields.description || "(none)")}</p><p>${buffers.length} photo(s) attached. Lead ID ${id}</p>`;
      const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${fields.description}\n\n${buffers.length} photo(s). Lead ID ${id}`;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || `${site.name} <onboarding@resend.dev>`,
          to: [site.email],
          ...(fields.email ? { reply_to: fields.email } : {}),
          subject: `Quote request: ${fields.projectType} – ${fields.name}${fields.community ? ` (${fields.community})` : ""}`,
          html,
          text,
          attachments: buffers.map((b) => ({ filename: b.name, content: b.buf.toString("base64") })),
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
      emailed = true;
    } catch (e) {
      console.error("[quote] email failed", e);
    }
  }

  if ((hasBlob || hasResend) && !stored && !emailed) {
    return NextResponse.json(
      { ok: false, error: `Sorry, something went wrong sending your request. Please call ${site.phone} or email ${site.email}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true, id, ...(hasBlob || hasResend ? {} : { demo: true }) });
}
