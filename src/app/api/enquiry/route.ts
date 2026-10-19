import { EMAIL } from "@/lib/data";

/**
 * Receives the enquiry form and emails it to the estate through Resend.
 * Needs RESEND_API_KEY in the Vercel project settings. Optional: ENQUIRY_TO, ENQUIRY_FROM.
 */
const FIELDS = ["name", "email", "phone", "occasion", "villas", "arrival", "departure", "guests", "message"] as const;

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (data.company) return Response.json({ ok: true });

  const f = Object.fromEntries(FIELDS.map((k) => [k, String(data[k] ?? "").trim().slice(0, 2000)])) as Record<(typeof FIELDS)[number], string>;
  if (!f.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    return Response.json({ error: "missing" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "not-configured" }, { status: 503 });

  const rows = FIELDS.filter((k) => k !== "message")
    .map((k) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${escape(f[k] || "-")}</td></tr>`)
    .join("");
  const html = `<table>${rows}</table><p style="white-space:pre-wrap">${escape(f.message || "")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM || "Lovina Beach Estate <onboarding@resend.dev>",
      to: [process.env.ENQUIRY_TO || EMAIL],
      reply_to: f.email,
      subject: `Enquiry: ${f.villas || "stay"} — ${f.name}`,
      html,
    }),
  });

  if (!res.ok) return Response.json({ error: "send-failed" }, { status: 502 });
  return Response.json({ ok: true });
}
