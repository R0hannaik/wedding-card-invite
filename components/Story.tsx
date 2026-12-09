"use client";

import { useEffect, useRef, useState } from "react";
import { STAMPS } from "./art";
import { wedding } from "@/lib/wedding";

const ROT = [-3, 4, -5, 2];

/** Pinned section: postage stamps drop onto the pile as you scroll. */
export default function Story() {
  const { chapters, subtitle, badge } = wedding.story;
  const sectionRef = useRef<HTMLElement>(null);
  const stampRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let ticking = false;
    const n = chapters.length;

    const frame = () => {
      ticking = false;
      const r = section.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / span)) * n;
      stampRefs.current.forEach((s, i) => {
        if (!s) return;
        const t = i === 0 ? 1 : Math.min(1, Math.max(0, (p - i + 0.35) / 0.65));
        const e = 1 - Math.pow(1 - t, 3);
        s.style.transform = `translateY(${(1 - e) * 120}vh) rotate(${ROT[i % ROT.length] + (1 - e) * 18}deg)`;
      });
      setIdx(Math.min(n - 1, Math.floor(p + 0.35)));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [chapters.length]);

  // Cross-fade the caption when the chapter changes.
  useEffect(() => {
    if (idx === shown) return;
    setFading(true);
    const t = window.setTimeout(() => {
      setShown(idx);
      setFading(false);
    }, 200);
    return () => clearTimeout(t);
  }, [idx, shown]);

  return (
    <section className="story" id="story" ref={sectionRef}>
      <div className="pin">
        <div>
          <h2 className="h2">Their story</h2>
          <p className="sub">{subtitle}</p>
        </div>
        <div className="stage">
          <div className="coin"><b>{badge.place}</b><i>{badge.note}</i></div>
          {chapters.map((c, i) => {
            const Art = STAMPS[i % STAMPS.length];
            return (
              <div
                key={c.stampLabel}
                className="stamp"
                style={{ zIndex: i + 1, transform: i === 0 ? `rotate(${ROT[0]}deg)` : "translateY(120vh)" }}
                ref={(el) => { stampRefs.current[i] = el; }}
              >
                <Art label={c.stampLabel} />
              </div>
            );
          })}
        </div>
        <div>
          <p className="cap" style={{ opacity: fading ? 0 : 1 }} aria-live="polite">{chapters[shown].caption}</p>
          <div className="dots" aria-hidden="true">
            {chapters.map((c, i) => <i key={c.stampLabel} className={i <= idx ? "on" : ""} />)}
          </div>
          <p className="hint" style={{ margin: "10px 0 0" }}>keep scrolling</p>
        </div>
      </div>
    </section>
  );
}
