"use client";

import { useState } from "react";
import { BrideArt, GroomArt } from "./art";
import { wedding } from "@/lib/wedding";

export default function RoyalCards() {
  const [flipped, setFlipped] = useState<[boolean, boolean]>([false, false]);
  const cards = [
    { rank: "K", name: wedding.couple.first, ...wedding.royals.groom, Art: GroomArt },
    { rank: "Q", name: wedding.couple.second, ...wedding.royals.bride, Art: BrideArt },
  ];

  return (
    <section className="band" id="royals">
      <h2 className="h2">The King &amp; Queen of Hearts</h2>
      <p className="sub">Meet the two people this whole party is for</p>
      <div className="rule" />
      <div className="cards">
        {cards.map(({ rank, name, role, lines, Art }, i) => (
          <button
            key={rank}
            className={`pc${flipped[i] ? " flipped" : ""}`}
            aria-pressed={flipped[i]}
            aria-label={`${name}, ${role} — tap to turn over`}
            onClick={() => setFlipped((f) => (i === 0 ? [!f[0], f[1]] : [f[0], !f[1]]))}
          >
            <div className="fr">
              <span className="cn">{rank}<br />♥</span>
              <span className="cn r">{rank}<br />♥</span>
              <Art />
            </div>
            <div className="bk">
              <i>{role}</i>
              <b>{name}</b>
              {lines.map((l) => <p key={l}>{l}</p>)}
            </div>
          </button>
        ))}
      </div>
      <p className="hint" style={{ marginTop: 26 }}>tap a card to turn it over</p>
    </section>
  );
}
