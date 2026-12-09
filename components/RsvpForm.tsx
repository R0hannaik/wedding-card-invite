"use client";

import { useEffect, useState } from "react";
import { burstPetals } from "@/lib/petals";
import { coupleNames, wedding, type EventId } from "@/lib/wedding";

type Form = {
  name: string;
  phone: string;
  attending: "yes" | "no";
  guests: number;
  events: EventId[];
  performance: string;
  dietary: string;
  blessing: string;
  website: string; // honeypot
};

const DRAFT_KEY = "rsvp-draft";
const empty: Form = {
  name: "",
  phone: "",
  attending: "yes",
  guests: 1,
  events: wedding.events.map((e) => e.id),
  performance: wedding.performanceOptions[2],
  dietary: "",
  blessing: "",
  website: "",
};

export default function RsvpForm() {
  const [f, setF] = useState<Form>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [updated, setUpdated] = useState(false);

  // Restore an unsent draft (or the last reply) from this browser.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      if (saved && typeof saved === "object") setF({ ...empty, ...saved, website: "" });
    } catch {}
  }, []);

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setF((prev) => {
      const next = { ...prev, [k]: v };
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...next, website: undefined }));
      } catch {}
      return next;
    });

  const toggleEvent = (id: EventId) =>
    set("events", f.events.includes(id) ? f.events.filter((x) => x !== id) : [...f.events, id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!f.name.trim()) return setError("Please add your name.");
    if (f.phone.replace(/\D/g, "").length < 8) return setError("Please add a phone number we can reach you on.");
    if (f.attending === "yes" && f.events.length === 0) return setError("Pick at least one celebration you’ll attend.");

    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; action?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "We couldn’t send your RSVP. Please try again in a moment.");
      setUpdated(data.action === "updated");
      setStatus("sent");
      if (f.attending === "yes") burstPetals(window.innerWidth / 2, window.innerHeight * 0.4, 140);
      requestAnimationFrame(() => document.getElementById("thanks")?.scrollIntoView({ block: "center" }));
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Something went wrong — please try again.");
    }
  }

  if (status === "sent") {
    const yes = f.attending === "yes";
    return (
      <section className="band" id="rsvp">
        <h2 className="h2">Will you join us?</h2>
        <div className="rule" />
        <div className="thanks" id="thanks" aria-live="polite">
          <h3>{yes ? "Thank you!" : "You’ll be missed"}</h3>
          <p>
            {yes ? "We can’t wait to celebrate with you." : "Thank you for letting us know."}{" "}
            {updated ? "We’ve updated your earlier reply." : "Your RSVP has reached the family."}
          </p>
          <dl>
            <dt>Name</dt><dd>{f.name}</dd>
            <dt>Phone</dt><dd>{f.phone}</dd>
            <dt>Attending</dt><dd>{yes ? `Yes — ${f.guests} guest${f.guests > 1 ? "s" : ""}` : "Sadly not"}</dd>
            {yes && (<><dt>Celebrations</dt><dd>{wedding.events.filter((e) => f.events.includes(e.id)).map((e) => e.title).join(", ")}</dd></>)}
          </dl>
          <button type="button" onClick={() => setStatus("idle")}>Change my reply</button>
        </div>
      </section>
    );
  }

  return (
    <section className="band" id="rsvp">
      <h2 className="h2">Will you join us?</h2>
      <p className="sub">Let us know by filling this in — it takes under a minute. Kindly reply by {wedding.rsvpBy}.</p>
      <div className="rule" />
      <form className="form" onSubmit={submit} noValidate>
        <div>
          <label htmlFor="f-name">Your name</label>
          <input type="text" id="f-name" autoComplete="name" placeholder="e.g. Priya & Rohan Mehta" value={f.name} onChange={(e) => set("name", e.target.value)} />
        </div>
        <div>
          <label htmlFor="f-phone">Phone number <small>(so we can reach you)</small></label>
          <input type="tel" id="f-phone" autoComplete="tel" inputMode="tel" placeholder="e.g. 98200 12345" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
        </div>
        <fieldset>
          <legend>Can you make it?</legend>
          <div className="pills">
            {([["yes", "Joyfully accepting"], ["no", "Regretfully declining"]] as const).map(([v, label]) => (
              <label key={v}>
                <input type="radio" name="att" value={v} checked={f.attending === v} onChange={() => set("attending", v)} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {f.attending === "yes" && (
          <>
            <div>
              <label id="gl">Number of guests, including you</label>
              <div className="step" role="group" aria-labelledby="gl">
                <button type="button" aria-label="Fewer guests" onClick={() => set("guests", Math.max(1, f.guests - 1))}>−</button>
                <output aria-live="polite">{f.guests}</output>
                <button type="button" aria-label="More guests" onClick={() => set("guests", Math.min(wedding.maxGuests, f.guests + 1))}>+</button>
              </div>
            </div>
            <fieldset>
              <legend>Which celebrations will you attend?</legend>
              <div className="opts">
                {wedding.events.map((e) => (
                  <label className="opt" key={e.id}>
                    <input type="checkbox" checked={f.events.includes(e.id)} onChange={() => toggleEvent(e.id)} />
                    <span>{e.title}</span>
                    <i>{e.day}</i>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="stagebox">
              <h3>The Sangeet stage is yours</h3>
              <p>Got a dance, a song or a secret talent up your sleeve? Tell us if you’d like a slot and we’ll make some filmi memories together.</p>
              <div className="pills">
                {wedding.performanceOptions.map((o) => (
                  <label key={o}>
                    <input type="radio" name="perf" value={o} checked={f.performance === o} onChange={() => set("performance", o)} />
                    {o}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="f-diet">Any dietary needs? <small>(optional)</small></label>
              <input type="text" id="f-diet" placeholder="e.g. Jain, vegan, nut allergy" value={f.dietary} onChange={(e) => set("dietary", e.target.value)} />
            </div>
          </>
        )}

        <div>
          <label htmlFor="f-msg">A blessing for {coupleNames} <small>(optional)</small></label>
          <textarea id="f-msg" placeholder="Write a few words for the couple…" value={f.blessing} onChange={(e) => set("blessing", e.target.value)} />
        </div>
        <div className="hp" aria-hidden="true">
          <label htmlFor="f-web">Leave this empty</label>
          <input type="text" id="f-web" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
        </div>
        <p className="err" role="alert">{error}</p>
        <button className="submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send RSVP"}
        </button>
      </form>
    </section>
  );
}
