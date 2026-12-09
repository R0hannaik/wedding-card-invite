"use client";

import { useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

export default function Itinerary() {
  const days = wedding.itinerary;
  const [cur, setCur] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const d = days[cur];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + days.length) % days.length;
    setCur(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <section className="band" id="itinerary">
      <h2 className="h2">The itinerary</h2>
      <p className="sub">Three days of celebrations, hour by hour</p>
      <div className="rule" />
      <div className="tabs" role="tablist" onKeyDown={onKey}>
        {days.map((day, i) => (
          <button
            key={day.tab}
            role="tab"
            id={`tab${i}`}
            aria-selected={i === cur}
            tabIndex={i === cur ? 0 : -1}
            onClick={() => setCur(i)}
            ref={(el) => { tabRefs.current[i] = el; }}
          >
            {day.tab}
          </button>
        ))}
      </div>
      <div className="day" role="tabpanel" aria-labelledby={`tab${cur}`}>
        <h3>{d.title}</h3>
        <ol className="tl">
          {d.items.map((it) => (
            <li key={it.time + it.title} className={it.highlight ? "key" : undefined}>
              <time>{it.time}</time>
              <b>{it.title}</b>
              {it.note && <i>{it.note}</i>}
              <small>{it.place}</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
