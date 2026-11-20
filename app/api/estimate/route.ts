import { NextResponse } from "next/server";

// REPLACE WITH YOUR FORM ENDPOINT
// DEMO HANDLER: this only validates and logs the lead to the server logs (Vercel → Logs).
// It does NOT email anyone. Before launch, either:
//   a) set NEXT_PUBLIC_FORM_ENDPOINT to a Formspree (or similar) URL, so this file is never called, or
//   b) wire this handler to an email/CRM service (Resend, Postmark, HubSpot…).
export async function POST(req: Request) {
  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form data" }, { status: 400 });
  }

  // Honeypot (also checked client-side)
  if (String(data.get("company_website") || "")) return NextResponse.json({ ok: true });

  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const phone = String(data.get("phone") || "").replace(/\D/g, "");
  if (name.length < 2 || !email.includes("@") || phone.length < 10) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 422 });
  }

  const lead: Record<string, string> = {};
  data.forEach((value, key) => {
    if (typeof value === "string") lead[key] = value.slice(0, 2000);
  });
  console.log("[estimate] new lead (demo handler, not emailed):", JSON.stringify(lead));

  return NextResponse.json({ ok: true, demo: true });
}
