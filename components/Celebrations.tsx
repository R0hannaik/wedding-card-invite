"use client";

import { useEffect, useRef, useState } from "react";
import { EventIcon } from "./art";
import { wedding } from "@/lib/wedding";

export default function Celebrations() {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(null);
    opener.current?.focus();
  };

  const ev = open === null ? null : wedding.events[open];

  return (
    <section className="band" id="events">
      <h2 className="h2">Every celebration tells its own story</h2>
      <p className="sub">Three chapters, three moods, one beautiful union.</p>
      <div className="rule" />
      <div className="wear">
        <h3>What to wear</h3>
        <p>Come in the colours you love and the outfit you feel most yourself in. There are no strict themes — just bring your biggest smile.</p>
        <p>If you’d like a little inspiration, each celebration below has a colour palette and a few wardrobe ideas to help you plan.</p>
      </div>
      <p className="hint">Tap a celebration to see its details</p>
      <div className="chapters">
        {wedding.events.map((e, i) => (
          <button
            key={e.id}
            className={`ch t-${e.theme}`}
            onClick={(evt) => {
              opener.current = evt.currentTarget;
              setOpen(i);
            }}
          >
            <EventIcon id={e.id} />
            <small>{e.chapter}</small>
            <strong>{e.title}</strong>
            <span>{e.when}</span>
            <em>Tap to open</em>
          </button>
        ))}
      </div>

      {ev && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className={`sheet t-${ev.theme}`}>
            <button className="x" aria-label="Close" onClick={close} ref={closeRef}>×</button>
            <small style={{ fontStyle: "italic" }}>{ev.chapter}</small>
            <h3 id="mTitle">{ev.title}</h3>
            <p className="meta">{ev.when}<br />{ev.place}</p>
            <p>{ev.about}</p>
            <h4>COLOUR PALETTE</h4>
            <div className="sw">
              {ev.palette.map(([c, n]) => (
                <div key={n}><i style={{ background: c }} />{n}</div>
              ))}
            </div>
            <h4>WARDROBE IDEAS</h4>
            <p>{ev.wear}</p>
          </div>
        </div>
      )}
    </section>
  );
}
