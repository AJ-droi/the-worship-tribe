import { NextResponse } from "next/server";
import { Resend } from "resend";
import { prayer, site } from "@/content/site";
import { validatePrayer } from "@/lib/prayer";

// Receives the prayer request form and emails it to the prayer team with Resend.
// Nothing is stored on the website. Environment variables (see .env.example):
//   RESEND_API_KEY  required
//   PRAYER_FROM     sender on a domain verified in Resend
//   PRAYER_TO       prayer team inbox(es), comma-separated (falls back to prayer.to in content/site.ts)

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const fail = (status: number, error: string, message: string, extra: object = {}) =>
  NextResponse.json({ ok: false, error, message, ...extra }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return fail(429, "rate_limited", "You've sent several requests in a short time. Please wait a few minutes and try again.");

  let body: unknown;
  try { body = await req.json(); } catch { return fail(400, "bad_request", prayer.error); }

  const result = validatePrayer(body);
  if (!result.ok) return fail(422, "invalid_fields", "Please check the highlighted fields.", { errors: result.errors });
  const d = result.data;
  if (d.website) return NextResponse.json({ ok: true }); // spam trap

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.PRAYER_TO || prayer.to).split(",").map((s) => s.trim()).filter(Boolean);
  if (!apiKey || !to.length) {
    console.error("[prayer] RESEND_API_KEY or PRAYER_TO is not set — the request was not sent.");
    return fail(503, "not_configured", prayer.error);
  }

  const who = d.name || "Anonymous";
  const contactLine = d.contactOk ? `Yes — at ${d.email}` : "No, please don't contact";
  const rows: [string, string][] = [["Name", who], ["Email", d.email || "—"], ["May we contact them?", contactLine]];
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", d.request].join("\n");
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#111">
      <h2 style="margin:0 0 16px;font-size:20px">New prayer request — ${esc(site.shortName)} website</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:20px">
        ${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#555">${k}</td><td><strong>${esc(v)}</strong></td></tr>`).join("")}
      </table>
      <div style="padding:16px 18px;background:#f5f5f5;white-space:pre-wrap">${esc(d.request)}</div>
      <p style="margin-top:20px;color:#555;font-size:13px">Confidential: please keep this request within the prayer team.</p>
    </div>`;

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: process.env.PRAYER_FROM || `${site.shortName} <onboarding@resend.dev>`,
    to,
    ...(d.contactOk && d.email ? { replyTo: d.email } : {}),
    subject: `Prayer request — ${who}`,
    text,
    html,
  });
  if (error) {
    console.error("[prayer] Resend error:", error);
    return fail(502, "send_failed", prayer.error);
  }
  return NextResponse.json({ ok: true, id: data?.id });
}
