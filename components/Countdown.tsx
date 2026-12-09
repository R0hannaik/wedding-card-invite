"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({ to }: { to: string }) {
  // Start at null so the server render and first client render match.
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date(to).getTime();
    const tick = () => setLeft(Math.max(0, Math.floor((target - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);

  const s = left ?? 0;
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "days"],
    [Math.floor((s % 86400) / 3600), "hours"],
    [Math.floor((s % 3600) / 60), "minutes"],
    [s % 60, "seconds"],
  ];

  return (
    <div className="count" role="timer" aria-label="Countdown to the wedding">
      {parts.map(([v, label]) => (
        <div key={label}>
          <b>{left === null ? "--" : pad(v)}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
