"use client";

import { useState } from "react";
import { asset } from "@/lib/site";

type Look = { id: string; name: string; title: string; text: string; imgs: [string, string][]; points: [string, string][] };

const LOOKS: Look[] = [
  {
    id: "fantasy",
    name: "Fantasy",
    title: "Sixteen class themes",
    text: "Carved, gilded and tooled. Every class gets its own heraldic colors and a textured background, from a paladin's polished plate to a necromancer's bone and shadow.",
    imgs: [
      ["fantasy-paladin", "Paladin"],
      ["fantasy-necromancer", "Necromancer"],
    ],
    points: [
      ["Engraved metal medallions", "for the toolbar, the EQL and store buttons and the difficulty selector"],
      ["Ten fantasy textures", "leather, marble, plate, stone, bark, wood, damask, hide, star chart and fur"],
      ["A target ring for every class", "always in your target's con color"],
      ["Grimoire spellbook", "and fantasy cursors to match"],
    ],
  },
  {
    id: "neon",
    name: "Neon",
    title: "Glowing lines in the dark",
    text: "Clean, bright and easy to read in the middle of a raid. Neon borders glow in your colors over deep nebula and starfield backgrounds.",
    imgs: [
      ["neon-purple", "Neon Purple"],
      ["neon-cyan", "Neon Cyan"],
    ],
    points: [
      ["Glowing neon borders", "and title bars with a pulsing gem"],
      ["Neon line icons", "glass buttons and rounded scrollbars"],
      ["Plasma target rings", "and a galaxy spellbook"],
      ["Liquid health and mana bars", "that shimmer as they move"],
    ],
  },
  {
    id: "classic",
    name: "Classic",
    title: "The game you know, in your colors",
    text: "Keep the familiar shapes of the game's own UI and make them yours: rich colors, textured backgrounds and every quality-of-life feature EQL Forge has.",
    imgs: [
      ["classic-velvet", "Royal Velvet"],
      ["classic-leather", "Leather"],
    ],
    points: [
      ["Eight classic color sets", "Leather, Stone, Iron, Forest, Deep Sea, Ember, Royal Velvet and Bone"],
      ["The game's own art", "recolored to match, or mixed with any neon or fantasy part"],
      ["All the extras", "one-window bags, stats panel, attack and con borders, and more"],
      ["Always one command away", "from the game's default UI"],
    ],
  },
];

export default function LooksTabs() {
  const [cur, setCur] = useState(0);
  const l = LOOKS[cur];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Starting looks">
        {LOOKS.map((x, i) => (
          <button key={x.id} id={`tab-${x.id}`} role="tab" className="tab" aria-selected={i === cur} aria-controls="look-panel" onClick={() => setCur(i)}>
            {x.name}
          </button>
        ))}
      </div>
      <div id="look-panel" role="tabpanel" aria-labelledby={`tab-${l.id}`} className="look" key={l.id}>
        <div className="look-imgs">
          {l.imgs.map(([f, alt]) => (
            <img key={f} src={asset(`/img/looks/${f}.webp`)} alt={`${alt} look`} width={360} height={606} loading="lazy" />
          ))}
        </div>
        <div>
          <span className="eyebrow">{l.name}</span>
          <h3 style={{ fontSize: "clamp(28px, 3.2vw, 38px)", color: "var(--text)" }}>{l.title}</h3>
          <p className="muted">{l.text}</p>
          <ul>
            {l.points.map(([b, t]) => (
              <li key={b}>
                <b>{b}</b> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
