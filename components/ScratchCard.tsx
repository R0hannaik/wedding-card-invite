"use client";

import { useEffect, useRef, useState } from "react";
import { burstPetals } from "@/lib/petals";

/** Gold "Save the date" foil that guests scratch away to reveal the date. */
export default function ScratchCard({ date, line }: { date: string; line: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    const b = boxRef.current?.getBoundingClientRect();
    if (b) burstPetals(b.left + b.width / 2, b.top + b.height / 2, 90);
  };

  useEffect(() => {
    const box = boxRef.current;
    const cv = cvRef.current;
    const ctx = cv?.getContext("2d", { willReadFrequently: true });
    if (!box || !cv || !ctx) return;

    const fontVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const paint = () => {
      if (doneRef.current) return;
      const r = window.devicePixelRatio || 1;
      const w = box.clientWidth;
      const h = box.clientHeight;
      cv.width = w * r;
      cv.height = h * r;
      ctx.setTransform(r, 0, 0, r, 0, 0);
      const g = ctx.createLinearGradient(0, 0, w, h);
      [["0", "#b8893a"], [".3", "#f3dc9a"], [".55", "#c99b4c"], [".8", "#f6e3a8"], ["1", "#a9782c"]].forEach(([o, c]) => g.addColorStop(+o, c));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(0, 0, w, h, 14);
      ctx.fill();
      ctx.strokeStyle = "rgba(90,40,10,.35)";
      ctx.lineWidth = 1;
      ctx.strokeRect(8.5, 8.5, w - 17, h - 17);
      ctx.fillStyle = "#6b3a12";
      ctx.textAlign = "center";
      ctx.font = `46px ${fontVar("--font-script") || "cursive"}`;
      ctx.fillText("Save the date", w / 2, h / 2 + 6);
      ctx.font = `italic 15px ${fontVar("--font-serif") || "serif"}`;
      ctx.fillText("scratch to reveal ✦", w / 2, h / 2 + 34);
    };

    let down = false;
    let moves = 0;
    const scratch = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(e.clientX - b.left, e.clientY - b.top, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      if (++moves % 12 === 0) {
        const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
        let clear = 0;
        let n = 0;
        for (let i = 3; i < d.length; i += 64) {
          n++;
          if (d[i] === 0) clear++;
        }
        if (clear / n > 0.45) finish();
      }
    };
    const onDown = (e: PointerEvent) => {
      down = true;
      cv.setPointerCapture(e.pointerId);
      scratch(e);
    };
    const onMove = (e: PointerEvent) => down && scratch(e);
    const onUp = () => (down = false);

    paint();
    document.fonts.ready.then(paint);
    const ro = new ResizeObserver(paint);
    ro.observe(box);
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      ro.disconnect();
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    // finish is stable enough via refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className={`scratch${done ? " done" : ""}`} ref={boxRef}>
        <div className="d">{date}</div>
        <div className="w">{line}</div>
        <canvas ref={cvRef} aria-label="Scratch to reveal the date" />
      </div>
      <button className="reveal" onClick={finish} style={{ visibility: done ? "hidden" : "visible" }}>
        or tap here to reveal the date
      </button>
    </>
  );
}
