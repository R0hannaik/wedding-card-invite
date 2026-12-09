import { wedding, type EventId } from "./wedding";

/** What the RSVP form sends to /api/rsvp */
export type RsvpInput = {
  name: string;
  phone: string;
  attending: "yes" | "no";
  guests: number;
  events: EventId[];
  performance: string;
  dietary: string;
  blessing: string;
  /** Honeypot — real people never see or fill this */
  website?: string;
};

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function parseRsvp(body: unknown): { ok: true; data: RsvpInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Something went wrong — please try again." };
  const b = body as Record<string, unknown>;

  const name = clip(b.name, 120);
  const phone = clip(b.phone, 30);
  const attending = b.attending === "no" ? "no" : "yes";
  const validIds = wedding.events.map((e) => e.id);
  const events = Array.isArray(b.events)
    ? [...new Set(b.events.filter((id): id is EventId => validIds.includes(id as EventId)))]
    : [];
  const guestsRaw = Number(b.guests);
  const guests = Number.isFinite(guestsRaw) ? Math.min(wedding.maxGuests, Math.max(1, Math.round(guestsRaw))) : 1;
  const performance = wedding.performanceOptions.includes(String(b.performance)) ? String(b.performance) : "";

  if (!name) return { ok: false, error: "Please add your name." };
  if (phone.replace(/\D/g, "").length < 8) return { ok: false, error: "Please add a phone number we can reach you on." };
  if (attending === "yes" && events.length === 0) return { ok: false, error: "Pick at least one celebration you’ll attend." };

  return {
    ok: true,
    data: {
      name,
      phone,
      attending,
      guests: attending === "yes" ? guests : 0,
      events: attending === "yes" ? events : [],
      performance: attending === "yes" ? performance : "",
      dietary: attending === "yes" ? clip(b.dietary, 200) : "",
      blessing: clip(b.blessing, 1000),
      website: clip(b.website, 200),
    },
  };
}

/** One row for the Google Sheet. Keys become column headers. */
export function toSheetRow(r: RsvpInput): Record<string, string | number> {
  const row: Record<string, string | number> = {
    Name: r.name,
    Phone: r.phone,
    Attending: r.attending === "yes" ? "Yes" : "No",
    Guests: r.guests,
  };
  for (const e of wedding.events) row[e.title] = r.events.includes(e.id) ? r.guests : 0;
  row["Sangeet performance"] = r.performance;
  row["Dietary needs"] = r.dietary;
  row["Blessing"] = r.blessing;
  return row;
}
