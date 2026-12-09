"use client";

import { useEffect, useRef, useState } from "react";
import { Lotus, WaxSeal } from "./art";
import { burstPetals, prefersReducedMotion, startAmbientPetals } from "@/lib/petals";
import { wedding, coupleNames } from "@/lib/wedding";

/** The sealed envelope guests tap to open the invitation. */
export default function Intro() {
  const [stage, setStage] = useState<"closed" | "open" | "gone" | "removed">("closed");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.body.classList.add("locked");
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  const open = () => {
    if (stage !== "closed") return;
    setStage("open");
    const reduce = prefersReducedMotion();
    timers.current.push(
      window.setTimeout(() => {
        setStage("gone");
        document.body.classList.remove("locked");
        document.body.classList.add("ready");
        burstPetals(window.innerWidth / 2, window.innerHeight * 0.45, window.innerWidth < 600 ? 120 : 200);
        startAmbientPetals();
      }, reduce ? 50 : 3000),
      window.setTimeout(() => setStage("removed"), reduce ? 700 : 3800),
    );
  };

  if (stage === "removed") return null;
  const [a, b] = wedding.couple.initials;

  return (
    <div className={`intro${stage !== "closed" ? " open" : ""}${stage === "gone" ? " gone" : ""}`} role="dialog" aria-label="Wedding invitation envelope">
      <div className="intro-head">
        <Lotus />
        <div className="deva" style={{ fontSize: 17 }}>॥ श्री गणेशाय नमः ॥</div>
        <p className="intro-fam">The {wedding.families} Families</p>
        <p className="intro-inv">request the pleasure of your company</p>
      </div>
      <div className="env">
        <div className="back" />
        <div className="letter">
          <span className="f-deva">॥ शुभ विवाह ॥</span>
          <b>{coupleNames}</b>
          <small>{wedding.dateDigits}</small>
        </div>
        <svg className="front" viewBox="0 0 380 262" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ecdb" /><stop offset="1" stopColor="#eadbc0" /></linearGradient>
          </defs>
          <path d="M0 0 190 150 380 0v262H0z" fill="url(#fr)" />
          <path d="M0 262 175 140M380 262 205 140" stroke="#d6c19c" strokeWidth="1.2" />
          <path d="M10 252h360M10 20v232M370 20v232" stroke="#c9a86a" strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" />
        </svg>
        <svg className="flap" viewBox="0 0 380 262" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe2ca" /><stop offset="1" stopColor="#f8f0e2" /></linearGradient>
          </defs>
          <path d="M0 0h380L190 152z" fill="url(#fl)" stroke="#d2bb92" strokeWidth="1" />
          <path d="M18 8h344L190 140z" fill="none" stroke="#c9a86a" strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" />
        </svg>
        <button className="seal" onClick={open} aria-label="Open the invitation" autoFocus>
          <WaxSeal a={a} b={b} />
        </button>
      </div>
      <p className="tap">tap the seal to open</p>
    </div>
  );
}
