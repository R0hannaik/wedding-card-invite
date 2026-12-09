import { parseRsvp, toSheetRow } from "@/lib/rsvp";

/**
 * POST /api/rsvp
 * Validates the reply, then hands it to the Google Apps Script web app
 * attached to your Google Sheet. The script URL and secret stay on the server.
 */
export async function POST(request: Request) {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.RSVP_SECRET;
  if (!scriptUrl || !secret) {
    console.error("RSVP: GOOGLE_SCRIPT_URL or RSVP_SECRET is not set");
    return Response.json({ ok: false, error: "RSVPs aren’t switched on yet. Please contact the family directly." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Something went wrong — please try again." }, { status: 400 });
  }

  const parsed = parseRsvp(body);
  if (!parsed.ok) return Response.json({ ok: false, error: parsed.error }, { status: 400 });

  // Bots fill the hidden field; pretend it worked and drop it.
  if (parsed.data.website) return Response.json({ ok: true, action: "added" });

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, row: toSheetRow(parsed.data) }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const text = await res.text();
    let out: { ok?: boolean; action?: string; error?: string } = {};
    try {
      out = JSON.parse(text);
    } catch {
      console.error("RSVP: Apps Script returned non-JSON", res.status, text.slice(0, 300));
    }
    if (!res.ok || !out.ok) {
      console.error("RSVP: sheet write failed", res.status, out.error);
      return Response.json({ ok: false, error: "We couldn’t save your RSVP just now. Please try again in a minute." }, { status: 502 });
    }
    return Response.json({ ok: true, action: out.action === "updated" ? "updated" : "added" });
  } catch (err) {
    console.error("RSVP: could not reach Apps Script", err);
    return Response.json({ ok: false, error: "We couldn’t save your RSVP just now. Please try again in a minute." }, { status: 502 });
  }
}
